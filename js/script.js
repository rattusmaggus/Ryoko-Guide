(function(){
var root=document.documentElement;
try{if(localStorage.getItem('ryokko-nav')==='1')root.classList.add('open')}catch(e){}
document.addEventListener('DOMContentLoaded',function(){
var b=document.getElementById('menu-btn');
function sync(){b.setAttribute('aria-expanded',root.classList.contains('open'));b.setAttribute('aria-label',root.classList.contains('open')?'Collapse menu':'Expand menu')}
b.addEventListener('click',function(){root.classList.toggle('open');try{localStorage.setItem('ryokko-nav',root.classList.contains('open')?'1':'0')}catch(e){}sync()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&root.classList.contains('open')){b.click();b.focus()}});
sync();requestAnimationFrame(function(){root.classList.add('ready')});
});
})();
