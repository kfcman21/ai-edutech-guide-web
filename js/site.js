document.addEventListener('DOMContentLoaded',()=>{
const b=document.querySelector('.menu-btn'),m=document.querySelector('nav.menu');if(b)b.addEventListener('click',()=>{const o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
document.querySelectorAll('[role=tablist]').forEach(tl=>{const tabs=[...tl.querySelectorAll('[role=tab]')];tabs.forEach(t=>t.addEventListener('click',()=>{tabs.forEach(x=>{x.setAttribute('aria-selected',x===t);document.getElementById(x.getAttribute('aria-controls')).hidden=x!==t});}));
const h=location.hash.replace('#','');const pre=tabs.find(t=>t.dataset.key===h);if(pre)pre.click();});
const lb=document.createElement('div');lb.className='lightbox';lb.innerHTML='<img alt="">';document.body.appendChild(lb);lb.addEventListener('click',()=>lb.classList.remove('on'));
document.querySelectorAll('figure img').forEach(i=>i.addEventListener('click',()=>{lb.querySelector('img').src=i.src;lb.querySelector('img').alt=i.alt;lb.classList.add('on')}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')});
const q=document.getElementById('qr');if(q&&window.qrcode){const c=qrcode(0,'M');c.addData(q.dataset.url||location.origin+'/');c.make();q.innerHTML=c.createSvgTag({cellSize:4,margin:0,scalable:true});}
});
/* mobile helpers */
document.addEventListener('DOMContentLoaded',()=>{
document.querySelectorAll('.tbl table').forEach(t=>{const hs=[...t.querySelectorAll('thead th')].map(h=>h.textContent.trim());t.querySelectorAll('tbody tr').forEach(r=>[...r.children].forEach((c,i)=>{if(hs[i])c.setAttribute('data-label',hs[i])}))});
const m=document.querySelector('nav.menu'),b=document.querySelector('.menu-btn');
if(m&&b){m.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{m.classList.remove('open');b.setAttribute('aria-expanded','false')}));
document.addEventListener('click',e=>{if(m.classList.contains('open')&&!m.contains(e.target)&&!b.contains(e.target)){m.classList.remove('open');b.setAttribute('aria-expanded','false')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){m.classList.remove('open');b.setAttribute('aria-expanded','false')}});}
const cur=location.pathname.replace(/^\//,'')||'index.html';
const items=[['index.html','홈','HOME'],['elementary.html','초등','학교급'],['middle.html','중등','학교급'],['high.html','고등','학교급'],['outputs.html','결과물','자료']];
const nav=document.createElement('nav');nav.className='mnav';nav.setAttribute('aria-label','빠른 이동');
nav.innerHTML=items.map(([f,t,s])=>'<a href="/'+f+'"'+(cur===f||(cur===''&&f==='index.html')?' class="on" aria-current="page"':'')+'><b>'+t+'</b><span>'+s+'</span></a>').join('');
document.body.appendChild(nav);
const top=document.createElement('button');top.className='totop';top.type='button';top.setAttribute('aria-label','맨 위로');top.textContent='↑';top.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));document.body.appendChild(top);
addEventListener('scroll',()=>top.classList.toggle('show',scrollY>600),{passive:true});
document.querySelectorAll('[role=tab]').forEach(t=>t.addEventListener('click',()=>{const tb=t.closest('.tabs');if(tb&&innerWidth<=720){const y=tb.getBoundingClientRect().top+scrollY-62;if(scrollY>y)scrollTo({top:y,behavior:'smooth'})}}));
});