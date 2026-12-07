/* Live filter for the feat lists: type to show only feats whose name, prerequisite or text match. */
(function(){
var input=document.getElementById('feat-filter');
if(!input)return;
var feats=[].slice.call(document.querySelectorAll('.feat'));
var count=document.getElementById('feat-count');
var empty=document.getElementById('feat-empty');
var total=feats.length;
function run(){
  var words=input.value.toLowerCase().split(/\s+/).filter(Boolean);
  var shown=0;
  feats.forEach(function(f){
    var hay=f.getAttribute('data-search');
    var ok=words.every(function(w){return hay.indexOf(w)>-1});
    f.hidden=!ok;
    if(ok)shown++;
  });
  count.textContent=words.length?(shown+' of '+total+' feats'):(total+' feats');
  if(empty)empty.hidden=shown>0;
}
input.addEventListener('input',run);
input.addEventListener('keydown',function(e){if(e.key==='Escape'){input.value='';run()}});
run();
/* a link to #feat-name must still land on its card even if a filter hid it */
function openHash(){
  var id=location.hash.slice(1),el=id&&document.getElementById(id);
  if(el&&el.classList.contains('feat')&&el.hidden){input.value='';run();el.scrollIntoView()}
}
window.addEventListener('hashchange',openHash);openHash();
})();
