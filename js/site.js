document.addEventListener('DOMContentLoaded',()=>{
const b=document.querySelector('.menu-btn'),m=document.querySelector('nav.menu');if(b)b.addEventListener('click',()=>{const o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
document.querySelectorAll('[role=tablist]').forEach(tl=>{const tabs=[...tl.querySelectorAll('[role=tab]')];tabs.forEach(t=>t.addEventListener('click',()=>{tabs.forEach(x=>{x.setAttribute('aria-selected',x===t);document.getElementById(x.getAttribute('aria-controls')).hidden=x!==t});}));
const h=location.hash.replace('#','');const pre=tabs.find(t=>t.dataset.key===h);if(pre)pre.click();});
const lb=document.createElement('div');lb.className='lightbox';lb.innerHTML='<img alt="">';document.body.appendChild(lb);lb.addEventListener('click',()=>lb.classList.remove('on'));
document.querySelectorAll('figure img').forEach(i=>i.addEventListener('click',()=>{lb.querySelector('img').src=i.src;lb.querySelector('img').alt=i.alt;lb.classList.add('on')}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')});
const q=document.getElementById('qr');if(q&&window.qrcode){const c=qrcode(0,'M');c.addData(q.dataset.url||location.origin+'/');c.make();q.innerHTML=c.createSvgTag({cellSize:4,margin:0,scalable:true});}
});