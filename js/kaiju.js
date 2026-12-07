/* Sets two CSS variables that the sticky bars use to stack under each other:
   --side-h  height of the sticky top bar on small screens (0 on desktop)
   --toc-h   height of the tab bar, when the page has one */
(function(){
var root=document.documentElement,side=document.querySelector('.side'),bar=document.querySelector('.tocbar'),mq=window.matchMedia('(max-width:860px)');
function setH(){
root.style.setProperty('--side-h',(side&&mq.matches)?side.offsetHeight+'px':'0px');
root.style.setProperty('--toc-h',(bar&&!bar.hidden)?bar.offsetHeight+'px':'0px');
}
setH();
window.addEventListener('resize',setH);window.addEventListener('load',setH);
if(window.ResizeObserver){var ro=new ResizeObserver(setH);if(side)ro.observe(side);if(bar)ro.observe(bar)}
})();
