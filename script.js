const phone='5546999061324';
const msg=encodeURIComponent('Olá! Vi o site da Straal Fit e gostaria de conhecer os planos e agendar uma visita.');
document.querySelectorAll('[data-whatsapp]').forEach(a=>{a.href=`https://wa.me/${phone}?text=${msg}`;a.target='_blank';a.rel='noopener'});
const header=document.querySelector('.nav-wrap');window.addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>30));
const toggle=document.querySelector('.menu-toggle');toggle.addEventListener('click',()=>{header.classList.toggle('menu-active');document.body.classList.toggle('menu-open')});document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>{header.classList.remove('menu-active');document.body.classList.remove('menu-open')}));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const cards=[...document.querySelectorAll('.scene-card')];const progress=document.querySelector('.progress i');let index=1;
function render(){cards.forEach((c,i)=>{const d=(i-index+cards.length)%cards.length;c.style.zIndex=d===0?3:1;if(d===0)c.style.transform='translateX(-50%) translateZ(100px)';else if(d===1)c.style.transform='translateX(10%) rotateY(-32deg) scale(.82)';else c.style.transform='translateX(-110%) rotateY(32deg) scale(.82)';c.style.opacity=d===0?'1':'.65'});progress.style.transform=`translateX(${index*100}%)`}
document.querySelector('#next').onclick=()=>{index=(index+1)%cards.length;render()};document.querySelector('#prev').onclick=()=>{index=(index-1+cards.length)%cards.length;render()};render();
