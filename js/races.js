/* Races pages: marks the open subrace tab in the sidebar menu (the menu links to race.html#subrace).
   tabs.js does the tab switching; this only keeps the menu highlight in step with it. */
(function(){
var side=document.querySelector('.side');
if(!side)return;
function sync(){
  var sel=document.querySelector('.tocbar [role=tab][aria-selected=true]');
  var id=sel&&sel.getAttribute('data-tab');
  [].forEach.call(side.querySelectorAll('nav a[href*="#"]'),function(a){
    var h=a.getAttribute('href'),k=h.slice(h.indexOf('#')+1);
    if(id&&id!=='overview'&&k===id)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');
  });
}
var bar=document.querySelector('.tocbar');
if(bar&&window.MutationObserver)new MutationObserver(sync).observe(bar,{attributes:true,subtree:true,attributeFilter:['aria-selected']});
window.addEventListener('hashchange',sync);
window.addEventListener('load',sync);
sync();
})();
