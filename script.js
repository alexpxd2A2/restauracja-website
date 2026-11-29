document.documentElement.classList.add('js');
const header=document.querySelector('.header');
const progress=document.querySelector('.scroll-progress span');
const nav=document.querySelector('.nav');
const toggle=document.querySelector('.nav-toggle');
let scrollTick=false;
function updateScroll(){const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?window.scrollY/max*100:0)+'%';header.classList.toggle('is-scrolled',window.scrollY>30);scrollTick=false;}
window.addEventListener('scroll',()=>{if(!scrollTick){window.requestAnimationFrame(updateScroll);scrollTick=true;}},{passive:true});updateScroll();
const revealItems=document.querySelectorAll('.reveal');
if('IntersectionObserver'in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){const siblings=[...entry.target.parentElement.querySelectorAll(':scope > .reveal')];entry.target.style.setProperty('--delay',Math.min(Math.max(0,siblings.indexOf(entry.target))*90,360)+'ms');entry.target.classList.add('is-in');observer.unobserve(entry.target);}}),{threshold:0,rootMargin:'0px 0px -10px 0px'});revealItems.forEach(item=>observer.observe(item));}else revealItems.forEach(item=>item.classList.add('is-in'));
function closeMenu(){nav.classList.remove('is-open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Otwórz menu');document.body.classList.remove('menu-open');}
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Zamknij menu':'Otwórz menu');nav.classList.toggle('is-open',open);document.body.classList.toggle('menu-open',open);});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});window.addEventListener('resize',()=>{if(window.innerWidth>760)closeMenu();});

const catalog=document.getElementById('menu-catalog');
const count=document.getElementById('menu-count');
const search=document.getElementById('menu-search');
const tabs=[...document.querySelectorAll('.menu-tab')];
let activeFilter='all';
const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
function renderMenu(){
  const query=(search?.value||'').trim().toLocaleLowerCase('pl');
  const data=window.MORI_MENU||[];
  if(!Array.isArray(data)||!data.length){count.textContent='Pełne menu jest dostępne poniżej.';return;}
  const visible=data.filter(card=>{
    const byCategory=activeFilter==='all'||(activeFilter.startsWith('group:')?card.group===activeFilter.slice(6):card.category===activeFilter);
    const text=[card.title,card.subtitle,card.description,card.note,...card.items.flatMap(item=>[item.name,item.price,item.detail])].join(' ').toLocaleLowerCase('pl');
    return byCategory&&(!query||text.includes(query));
  });
  const rendered=visible.map(card=>`<article class="menu-panel" data-category="${escapeHTML(card.category)}" data-group="${escapeHTML(card.group)}">
    ${card.image?`<div class="menu-panel-photo"><img src="${escapeHTML(card.image)}" alt="${escapeHTML(card.imageAlt||card.title)}" loading="lazy" decoding="async"><span class="photo-label">ZDJĘCIE DANIA</span></div>`:""}
    ${card.image?`<div class="menu-panel-photo"><img src="${escapeHTML(card.image)}" alt="${escapeHTML(card.imageAlt||card.title)}" loading="lazy" decoding="async"><span class="photo-label">ZDJĘCIE DANIA</span></div>`:""}
    <header class="menu-panel-head"><div><span>${escapeHTML(card.subtitle||'')}</span><h3>${escapeHTML(card.title)}</h3></div><i>TC</i></header>
    ${card.description?`<p class="menu-panel-description">${escapeHTML(card.description)}</p>`:''}
    <ul class="menu-options">${card.items.map(item=>`<li><div><span>${escapeHTML(item.name)}</span>${item.detail?`<small>${escapeHTML(item.detail)}</small>`:''}</div><b>${escapeHTML(item.price)}</b></li>`).join('')}</ul>
    ${card.note?`<p class="menu-panel-note">${escapeHTML(card.note)}</p>`:''}
  </article>`);
  const split=Math.ceil(rendered.length/2);
  catalog.innerHTML=`<div class="menu-column">${rendered.slice(0,split).join('')}</div><div class="menu-column">${rendered.slice(split).join('')}</div>`;
  count.textContent=query||activeFilter!=='all'?(`Grupy w wynikach: ${visible.length} / ${data.length}`):(`Grupy menu: ${data.length}`);
  if(!visible.length)catalog.innerHTML='<p class="menu-empty">Nie znaleziono pozycji. Spróbuj innej nazwy.</p>';
}
tabs.forEach(tab=>tab.addEventListener('click',()=>{activeFilter=tab.dataset.filter;tabs.forEach(item=>{const selected=item===tab;item.classList.toggle('is-active',selected);item.setAttribute('aria-pressed',String(selected));});renderMenu();}));
search?.addEventListener('input',renderMenu);
document.addEventListener('keydown',event=>{if(event.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){event.preventDefault();search?.focus();}});
renderMenu();

const track=document.querySelector('.gallery-track');
document.querySelector('.gallery-next')?.addEventListener('click',()=>track.scrollBy({left:track.clientWidth*.72,behavior:'smooth'}));
document.querySelector('.gallery-prev')?.addEventListener('click',()=>track.scrollBy({left:-track.clientWidth*.72,behavior:'smooth'}));
document.querySelectorAll('.faq-list details').forEach(detail=>detail.addEventListener('toggle',()=>{if(detail.open)document.querySelectorAll('.faq-list details').forEach(other=>{if(other!==detail)other.open=false;});}));
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
