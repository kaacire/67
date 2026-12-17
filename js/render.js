const D=window.PATIO27, $=id=>document.getElementById(id);
const photo=id=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=85`;
const card=(t,d,btn,img)=>`<div class="card"><div class="card__in">${btn?`<div class="ph"><img src="${photo(img)}" alt="Ambiente de evento: ${t}" loading="lazy"></div>`:''}<div class="card__body"><h3>${t}</h3><p>${d}</p>${btn?'<a class="btn btn--ghost" href="#contato">Conhecer detalhes</a>':''}</div></div></div>`;
$('exp-list').innerHTML=D.experiencias.map(([t,d],i)=>card(t,d,true,D.experienciaFotos[i])).join('');
$('esp-list').innerHTML=D.espaco.map(([t,d])=>card(t,d,false)).join('');
$('gas-list').innerHTML=D.gastronomia.map(([t,d])=>`<div><h3>${t}</h3><p>${d}</p></div>`).join('');
$('gal-list').innerHTML=D.galeria.map(([t,c],i)=>`<div class="ph ${c}" data-cat="${t}" tabindex="0" role="button" aria-label="Ampliar foto"><img src="${photo(D.galeriaFotos[i])}" alt="Evento: ${t}" loading="lazy"></div>`).join('');

// Inclinação 3D dos cards (só com cursor e sem reduced-motion)
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.querySelectorAll('.card').forEach(c=>{
    const i=c.firstElementChild;
    c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      i.style.transform=`rotateY(${x*8}deg) rotateX(${-y*8}deg)`});
    c.addEventListener('pointerleave',()=>i.style.transform='');
  });
}
// Entrada no scroll
document.querySelectorAll('.sec h2,.card,.menu div').forEach(el=>el.classList.add('rv'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
