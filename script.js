(function(){
var root=document.documentElement,tb=document.getElementById('theme'),bar=document.getElementById('progress');
function label(){var d=root.dataset.theme==='dark';tb.innerHTML=(d?'☀ <span class="x">Chế độ </span>Sáng':'◐ <span class="x">Chế độ </span>Tối');tb.setAttribute('aria-label',d?'Chuyển sang chế độ sáng':'Chuyển sang chế độ tối')}
label();
tb.onclick=function(){root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}label()};
// Luôn in bằng giao diện sáng
var saved;
addEventListener('beforeprint',function(){saved=root.dataset.theme;root.dataset.theme='light'});
addEventListener('afterprint',function(){root.dataset.theme=saved;label()});
document.getElementById('print').onclick=function(){print()};
var links=[].slice.call(document.querySelectorAll('.toc a')),secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))}),toc=document.querySelector('.toc'),cur=-1,tick;
function upd(){tick=0;var max=root.scrollHeight-innerHeight;bar.style.transform='scaleX('+(max>0?Math.min(1,scrollY/max):0)+')';
var n=0;secs.forEach(function(s,i){if(s.getBoundingClientRect().top<innerHeight*.35)n=i});if(scrollY>=max-2)n=secs.length-1;
if(n!==cur){cur=n;links.forEach(function(a,i){a.classList.toggle('on',i===n);if(i===n)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
if(toc.scrollWidth>toc.clientWidth)toc.scrollTo({left:links[n].offsetLeft-toc.clientWidth/3,behavior:'smooth'})}}
function req(){if(!tick)tick=requestAnimationFrame(upd)}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);upd();
var fs=[].slice.call(document.querySelectorAll('.flt button')),cards=[].slice.call(document.querySelectorAll('.src'));
function filter(c){fs.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.c===c)});cards.forEach(function(s){s.hidden=c!=='all'&&s.dataset.c!==c})}
fs.forEach(function(b){b.onclick=function(){filter(b.dataset.c)}});
// Bấm mã nguồn [SRC-xx] thì hiện lại toàn bộ danh sách trước khi nhảy tới
document.addEventListener('click',function(e){if(e.target.closest('a.tag'))filter('all')});
})();
