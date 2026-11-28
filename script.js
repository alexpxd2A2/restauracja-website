const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));document.querySelectorAll('.tab').forEach(tab=>tab.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(t=>{t.classList.remove('active');t.setAttribute('aria-selected','false');});tab.classList.add('active');tab.setAttribute('aria-selected','true');const category=tab.dataset.category;document.querySelectorAll('.dish').forEach(dish=>{dish.hidden=category!=='wszystko'&&dish.dataset.type!==category;});}));document.getElementById('year').textContent=new Date().getFullYear();
const revealItems=document.querySelectorAll('[data-reveal]');
if('IntersectionObserver' in window){
 const revealObserver=new IntersectionObserver((entries,observer)=>{
  entries.forEach((entry,index)=>{if(entry.isIntersecting){entry.target.style.transitionDelay=(index%4)*90+'ms';entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});
 },{threshold:.12,rootMargin:'0px 0px -35px 0px'});
 revealItems.forEach(item=>revealObserver.observe(item));
}else{revealItems.forEach(item=>item.classList.add('is-visible'));}
