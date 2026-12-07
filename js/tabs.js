/* Tabs: the page's main buttons (nav.tocbar) switch sub-pages; second-row buttons (.pilltabs) switch tables.
   Works from the URL hash too, so a link to any heading or card inside a tab opens that tab first. */
(function(){
var root=document.documentElement;
var lists=[].slice.call(document.querySelectorAll('[data-tablist]'));
if(!lists.length)return;
function tabs(list){return [].slice.call(list.querySelectorAll('[role=tab]'))}
function panel(btn){return document.getElementById(btn.getAttribute('data-tab'))}
function select(list,id){
  tabs(list).forEach(function(b){
    var on=b.getAttribute('data-tab')===id,p=panel(b);
    b.setAttribute('aria-selected',on?'true':'false');
    b.tabIndex=on?0:-1;
    b.classList.toggle('on',on);
    if(p)p.hidden=!on;
  });
}
function activate(id,push){
  var el=document.getElementById(id);
  if(!el||el.getAttribute('role')!=='tabpanel')return false;
  var up=el.parentElement&&el.parentElement.closest('[role=tabpanel]');
  if(up)activate(up.id,false);
  var btn=document.getElementById('tab-'+id);
  if(!btn)return false;
  select(btn.closest('[data-tablist]'),id);
  if(push&&window.history&&history.replaceState){try{history.replaceState(null,'','#'+id)}catch(e){}}
  return true;
}
/* how far down the sticky bars reach, so content is never scrolled under them */
function barsHeight(extra){
  var cs=getComputedStyle(root);
  return (parseFloat(cs.getPropertyValue('--side-h'))||0)+(parseFloat(cs.getPropertyValue('--toc-h'))||0)+(extra||0);
}
function scrollBelowBars(el,extra,onlyIfPast){
  var y=el.getBoundingClientRect().top+window.pageYOffset-barsHeight(extra)-12;
  if(!onlyIfPast||window.pageYOffset>y)window.scrollTo(0,Math.max(0,y));
}
lists.forEach(function(list){
  list.hidden=false;
  select(list,list.getAttribute('data-default'));
  list.addEventListener('click',function(e){
    var b=e.target.closest('[role=tab]');
    if(!b)return;
    var id=b.getAttribute('data-tab');
    activate(id,true);
    /* after switching, if the reader had scrolled down, bring the new content back into view */
    var p=document.getElementById(id),isMain=list.classList.contains('tocbar');
    if(p)scrollBelowBars(p,isMain?0:list.offsetHeight,true);
  });
  list.addEventListener('keydown',function(e){
    var t=tabs(list),i=t.indexOf(document.activeElement),n;
    if(i<0)return;
    if(e.key==='ArrowRight'||e.key==='ArrowDown')n=(i+1)%t.length;
    else if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=(i-1+t.length)%t.length;
    else if(e.key==='Home')n=0;
    else if(e.key==='End')n=t.length-1;
    else return;
    e.preventDefault();
    t[n].focus();
    activate(t[n].getAttribute('data-tab'),true);
  });
});
/* open the right tab (and any hidden table) for #hash links, including links to cards inside a tab */
function fromHash(){
  var id=decodeURIComponent((location.hash||'').slice(1));
  if(!id)return;
  var el=document.getElementById(id);
  if(!el)return;
  var p=el.closest('[role=tabpanel]');
  if(p&&!activate(p.id,false))return;
  var d=el.closest('details');
  if(d&&!d.open)d.open=true;
  requestAnimationFrame(function(){scrollBelowBars(el,0,false)});
}
fromHash();
window.addEventListener('hashchange',fromHash);
/* printing shows every tab and every table */
var held=[];
window.addEventListener('beforeprint',function(){
  held=[].slice.call(document.querySelectorAll('[role=tabpanel]')).map(function(p){var h=p.hidden;p.hidden=false;return [p,h]});
  [].slice.call(document.querySelectorAll('details.tog')).forEach(function(d){d.setAttribute('data-was',d.open?'1':'0');d.open=true});
});
window.addEventListener('afterprint',function(){
  held.forEach(function(x){x[0].hidden=x[1]});
  [].slice.call(document.querySelectorAll('details.tog')).forEach(function(d){d.open=d.getAttribute('data-was')==='1'});
});
})();
