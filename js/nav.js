(()=>{
const nav=document.querySelector('.nav'),btn=document.getElementById('nav-toggle');
const set=o=>{nav.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);btn.setAttribute('aria-label',o?'Fechar menu':'Abrir menu')};
btn.addEventListener('click',()=>set(!nav.classList.contains('open')));
nav.querySelectorAll('.nav__links a').forEach(a=>a.addEventListener('click',()=>set(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){set(false);btn.focus()}});
})();
