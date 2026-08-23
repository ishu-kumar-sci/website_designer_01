
const nav=document.querySelector('.nav'), menu=document.querySelector('.menu');
if(menu) menu.onclick=()=>nav.classList.toggle('open');
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>nav?.classList.remove('open')));
