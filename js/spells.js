/* Spell list: reads the plain text in spells-data.js, builds one collapsible card per spell,
   and handles filtering (class / school / level) and sorting (name or level, ascending or descending). */
(function(){
'use strict';
var SRC=/^([A-Za-z]+?)p(\d+)$/;
var SMALL={of:1,the:1,a:1,an:1,to:1,in:1,and:1,or:1};
var META=/^(Casting Time|Range|Components|Duration):\s*(.*)$/;

/* ---------- parse ---------- */
var raw=(window.SPELL_TEXT||'').replace(/\r/g,'').split('\n').map(function(l){return l.trim()});
var starts=[],i;
for(i=0;i<raw.length-1;i++){if(raw[i]&&!SRC.test(raw[i])&&SRC.test(raw[i+1]))starts.push(i)}
var spells=[],seen={};
function uniq(a){var o=[];a.forEach(function(x){if(x!==''&&x!=null&&o.indexOf(x)<0)o.push(x)});return o}
function slug(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
function cap(s){return s?s.charAt(0).toUpperCase()+s.slice(1).toLowerCase():''}
starts.forEach(function(s,k){
  var e=k+1<starts.length?starts[k+1]:raw.length,L=raw.slice(s,e).filter(Boolean),m=L[1].match(SRC),a;
  var sp={name:L[0],id:slug(L[0]),book:m[1],page:m[2],meta:[],body:[],classes:[],level:0,school:'',alt:''};
  if(seen[sp.id])return;            /* ignore a spell pasted twice */
  if((a=L[2].match(/^Level (\d)\s+([A-Za-z]+)(?:\s*\(([A-Za-z]+)\))?$/))){sp.level=+a[1];sp.school=cap(a[2]);sp.alt=cap(a[3])}
  else if((a=L[2].match(/^([A-Za-z]+)\s+Cantrip(?:\s*\(([A-Za-z]+)\))?$/))){sp.level=0;sp.school=cap(a[1]);sp.alt=cap(a[2])}
  else{console.warn('Spell skipped, level line not understood:',sp.name,L[2]);return}
  for(var j=3;j<L.length;j++){
    var t=L[j],mm=t.match(META);
    if(mm&&!sp.body.length)sp.meta.push([mm[1],mm[2]]);
    else if(/^Classes:/.test(t))sp.classes=uniq(t.replace(/^Classes:\s*/,'').split(/\s*,\s*/));
    else sp.body.push(t);
  }
  seen[sp.id]=1;spells.push(sp);
});

/* ---------- build cards ---------- */
var list=document.getElementById('spell-list');
function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
function leadIn(t){
  var m=t.match(/^([^.]{3,48})\.\s+(?=\S)/);
  if(!m||/[,;:()]/.test(m[1]))return null;
  var w=m[1].split(' ');
  if(w.length>6)return null;
  for(var k=0;k<w.length;k++){if(!/^[A-Z]/.test(w[k])&&!SMALL[w[k]])return null}
  return m[1];
}
function levelText(sp){return (sp.level?'Level '+sp.level:'Cantrip')+' \u00b7 '+sp.school+(sp.alt?' (or '+sp.alt+')':'')}
var nodes={};
spells.forEach(function(sp){
  var d=el('details','spell');d.id=sp.id;
  var sum=el('summary');
  sum.appendChild(el('span','sn',sp.name));
  sum.appendChild(el('span','ss',sp.book+' \u00b7 p'+sp.page));
  sum.appendChild(el('span','sl',levelText(sp)));
  d.appendChild(sum);
  var body=el('div','sbody');
  var ul=el('ul','smeta');
  sp.meta.forEach(function(p){var li=el('li');li.appendChild(el('b',null,p[0]));li.appendChild(document.createTextNode(p[1]));ul.appendChild(li)});
  body.appendChild(ul);
  var bullets=null;
  sp.body.forEach(function(t){
    if(/^-\s+/.test(t)){
      if(!bullets){bullets=el('ul','sbul');body.appendChild(bullets)}
      bullets.appendChild(el('li',null,t.replace(/^-\s+/,'')));
      return;
    }
    bullets=null;
    var p=el('p'),ld=leadIn(t);
    if(ld){p.appendChild(el('b','lead',ld+'.'));p.appendChild(document.createTextNode(' '+t.slice(ld.length+1).trim()))}
    else p.textContent=t;
    body.appendChild(p);
  });
  if(sp.classes.length){
    var cl=el('ul','sclasses');cl.setAttribute('aria-label','Classes');
    sp.classes.forEach(function(c){cl.appendChild(el('li',null,c))});
    body.appendChild(cl);
  }
  d.appendChild(body);
  nodes[sp.id]=d;sp.node=d;
  list.appendChild(d);
});

/* ---------- controls ---------- */
var fClass=document.getElementById('f-class'),fSchool=document.getElementById('f-school'),fLevel=document.getElementById('f-level'),
    fSort=document.getElementById('f-sort'),
    bReset=document.getElementById('s-reset'),bToggle=document.getElementById('s-toggle'),
    count=document.getElementById('s-count'),empty=document.getElementById('s-empty');
function fill(sel,first,opts){
  sel.textContent='';
  sel.appendChild(new Option(first,''));
  opts.forEach(function(o){sel.appendChild(new Option(o[1],o[0]))});
}
var cls=uniq([].concat.apply([],spells.map(function(s){return s.classes}))).sort(function(a,b){
  return a.replace(/\s*\(.*\)/,'').localeCompare(b.replace(/\s*\(.*\)/,''))||a.localeCompare(b)});
var clsOpts=[];
cls.forEach(function(c){
  if(/^Bender \(/.test(c)&&!clsOpts.some(function(o){return o[0]==='Bender*'}))clsOpts.push(['Bender*','Bender (any)']);
  clsOpts.push([c,c]);
});
fill(fClass,'Any class',clsOpts);
fill(fSchool,'Any school',uniq([].concat.apply([],spells.map(function(s){return [s.school,s.alt]}))).sort().map(function(x){return [x,x]}));
fill(fLevel,'Any level',uniq(spells.map(function(s){return s.level})).sort(function(a,b){return a-b}).map(function(n){return [String(n),n?'Level '+n:'Cantrip']}));

function matches(sp){
  var c=fClass.value;
  if(c){
    if(c==='Bender*'){if(!sp.classes.some(function(x){return /^Bender/.test(x)}))return false}
    else if(sp.classes.indexOf(c)<0)return false;
  }
  if(fSchool.value&&sp.school!==fSchool.value&&sp.alt!==fSchool.value)return false;
  if(fLevel.value!==''&&sp.level!==+fLevel.value)return false;
  return true;
}
function byName(a,b){return a.name.localeCompare(b.name,'en',{sensitivity:'base'})}
function apply(){
  var sv=fSort.value.split('-'),by=sv[0],dir=sv[1]==='desc'?-1:1;
  var sorted=spells.slice().sort(function(a,b){
    if(by==='level'){return (a.level-b.level)*dir||byName(a,b)}
    return byName(a,b)*dir;
  });
  var shown=0;
  sorted.forEach(function(sp){
    var ok=matches(sp);sp.node.hidden=!ok;if(ok)shown++;
    list.appendChild(sp.node);
  });
  count.textContent='Showing '+shown+' of '+spells.length+' spells';
  empty.hidden=shown>0;
  syncToggle();
}
function visible(){return spells.filter(function(s){return !s.node.hidden}).map(function(s){return s.node})}
function syncToggle(){
  var v=visible();
  bToggle.disabled=!v.length;
  bToggle.textContent=v.length&&v.every(function(n){return n.open})?'Collapse all':'Expand all';
}
[fClass,fSchool,fLevel,fSort].forEach(function(s){s.addEventListener('change',apply)});
bReset.addEventListener('click',function(){fClass.value=fSchool.value=fLevel.value='';apply()});
empty.querySelector('button').addEventListener('click',function(){bReset.click()});
bToggle.addEventListener('click',function(){
  var v=visible(),open=!v.every(function(n){return n.open});
  v.forEach(function(n){n.open=open});syncToggle();
});
list.addEventListener('toggle',syncToggle,true);

/* ---------- two pages in one file: #list shows the spell list, anything else shows the overview ---------- */
var secOverview=document.getElementById('overview'),secList=document.getElementById('list'),
    hero=document.querySelector('.hero'),h1=hero.querySelector('h1'),lead=hero.querySelector('p'),
    introText=lead.textContent,baseTitle=document.title.replace(/^[^|]*\|\s*/,'');
var ovCount=document.getElementById('ov-count');if(ovCount)ovCount.textContent=spells.length;
function show(view){
  var isList=view==='list';
  secOverview.hidden=isList;secList.hidden=!isList;
  h1.textContent=isList?'Spell list':'Spells';
  lead.textContent=isList?'Filter the spells by class, school or level, and sort them by name or level.':introText;
  document.title=(isList?'Spell list':'Spells')+' | '+baseTitle;
}
function route(initial){
  var id='';try{id=decodeURIComponent((location.hash||'').slice(1))}catch(e){}
  var n=nodes[id];
  if(id==='list'||n){
    show('list');
    if(n){
      if(n.hidden){fClass.value=fSchool.value=fLevel.value='';apply()}
      n.open=true;
      requestAnimationFrame(function(){n.scrollIntoView({block:'start'})});
    }else if(!initial)window.scrollTo(0,0);
  }else{
    show('overview');
    if(!initial)window.scrollTo(0,0);
  }
}
apply();route(true);
window.addEventListener('hashchange',function(){route(false)});
})();
