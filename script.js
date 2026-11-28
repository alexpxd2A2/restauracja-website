document.documentElement.classList.add('js');
const header=document.querySelector('.header');
const progress=document.querySelector('.scroll-progress span');
const nav=document.querySelector('.nav');
const toggle=document.querySelector('.nav-toggle');
let scrollTick=false;
function updateScroll(){
  const max=document.documentElement.scrollHeight-window.innerHeight;
  const amount=max>0?(window.scrollY/max)*100:0;
  progress.style.width=amount+'%';
  header.classList.toggle('is-scrolled',window.scrollY>30);
  scrollTick=false;
}
window.addEventListener('scroll',()=>{if(!scrollTick){window.requestAnimationFrame(updateScroll);scrollTick=true;}},{passive:true});
updateScroll();

const revealItems=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const siblings=[...entry.target.parentElement.querySelectorAll(':scope > .reveal')];
        const index=Math.max(0,siblings.indexOf(entry.target));
        entry.target.style.setProperty('--delay',Math.min(index*90,360)+'ms');
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.12,rootMargin:'0px 0px -35px 0px'});
  revealItems.forEach(item=>observer.observe(item));
}else{
  revealItems.forEach(item=>item.classList.add('is-in'));
}

function closeMenu(){
  nav.classList.remove('is-open');
  toggle.setAttribute('aria-expanded','false');
  toggle.setAttribute('aria-label','Otwórz menu');
  document.body.classList.remove('menu-open');
}
toggle.addEventListener('click',()=>{
  const open=toggle.getAttribute('aria-expanded')!=='true';
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'Zamknij menu':'Otwórz menu');
  nav.classList.toggle('is-open',open);
  document.body.classList.toggle('menu-open',open);
});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
window.addEventListener('resize',()=>{if(window.innerWidth>760)closeMenu();});

const tabs=document.querySelectorAll('.menu-tab');
const dishes=document.querySelectorAll('.dish-card');
tabs.forEach(tab=>tab.addEventListener('click',()=>{
  const filter=tab.dataset.filter;
  tabs.forEach(item=>{
    const active=item===tab;
    item.classList.toggle('is-active',active);
    item.setAttribute('aria-pressed',String(active));
  });
  dishes.forEach(dish=>{
    const visible=filter==='all'||dish.dataset.category===filter;
    dish.hidden=!visible;
    if(visible){dish.classList.remove('is-in');requestAnimationFrame(()=>dish.classList.add('is-in'));}
  });
}));

const track=document.querySelector('.gallery-track');
document.querySelector('.gallery-next').addEventListener('click',()=>track.scrollBy({left:track.clientWidth*.72,behavior:'smooth'}));
document.querySelector('.gallery-prev').addEventListener('click',()=>track.scrollBy({left:-track.clientWidth*.72,behavior:'smooth'}));

document.querySelectorAll('.faq-list details').forEach(detail=>{
  detail.addEventListener('toggle',()=>{
    if(detail.open){
      document.querySelectorAll('.faq-list details').forEach(other=>{if(other!==detail)other.open=false;});
    }
  });
});
document.getElementById('year').textContent=new Date().getFullYear();
