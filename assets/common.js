'use strict';
const nav=document.querySelector('.nav'),toggle=document.querySelector('.nav-toggle');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
const filters=document.querySelector('[data-sources]');
if(filters){
 const q=document.querySelector('#source-search'),type=document.querySelector('#source-type'),entries=[...filters.querySelectorAll('li')],count=document.querySelector('#source-count');
 function update(){let n=0;for(const e of entries){const show=e.textContent.toLowerCase().includes(q.value.toLowerCase().trim())&&(!type.value||e.dataset.kind===type.value);e.hidden=!show;if(show)n++;}count.textContent=n+(n===1?' source shown':' sources shown');}
 q.addEventListener('input',update);type.addEventListener('change',update);update();
}
