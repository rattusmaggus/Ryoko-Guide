(function(){
var bar=document.querySelector('[data-metatabs]');
if(!bar)return;
var btns=[].slice.call(bar.querySelectorAll('.pill'));
var rows=[].slice.call(document.querySelectorAll('table.metatbl tbody tr'));
function show(g){
  btns.forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-group')===g?'true':'false')});
  rows.forEach(function(r){r.hidden=!(g==='all'||r.getAttribute('data-group')===g)});
}
bar.addEventListener('click',function(e){
  var b=e.target.closest('.pill');
  if(b)show(b.getAttribute('data-group'));
});
show(btns[0].getAttribute('data-group'));
// printing shows every row
window.addEventListener('beforeprint',function(){show('all')});
// open the hide/show wrapper if a link targets inside it
function reveal(){
  var id=decodeURIComponent((location.hash||'').slice(1));
  var el=id&&document.getElementById(id);
  var d=el&&el.closest('details');
  if(d&&!d.open){d.open=true;el.scrollIntoView()}
}
reveal();
window.addEventListener('hashchange',reveal);
})();
