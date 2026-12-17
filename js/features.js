(()=>{
const D=window.PATIO27,$=id=>document.getElementById(id);
const wa=t=>window.open(`https://wa.me/${D.whatsapp}?text=${encodeURIComponent(t)}`,'_blank','noopener');
const sn=v=>v?'Sim':'Não';

// Comparador de pacotes
const P=D.pacotes;
$('pkg').innerHTML=`<thead><tr><th></th>${P.cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${P.rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>`;

// Selects de tipo de evento
const opts=D.tipos.map(t=>`<option>${t}</option>`).join('');
$('w-tipo').innerHTML=opts;$('q-tipo').innerHTML=opts;$('v-tipo').innerHTML=opts;

// Assistente
$('wiz').addEventListener('submit',e=>{
  e.preventDefault();const f=new FormData(e.target);
  const msg=`Olá! Resumo do meu evento (Pátio 67 — demonstração):\n• Tipo: ${f.get('tipo')}\n• Convidados: ${f.get('n')}\n• Data: ${f.get('data')||'a definir'}\n• Buffet: ${sn(f.get('buffet'))}\n• Decoração: ${sn(f.get('deco'))}\n• Serviços adicionais: ${f.get('extra')||'nenhum'}`;
  const o=$('w-out');o.hidden=false;o.textContent=msg;wa(msg);
});
// Visita
$('visit').addEventListener('submit',e=>{
  e.preventDefault();const f=new FormData(e.target);
  wa(`Olá! Gostaria de agendar uma visita ao Pátio 67:\n• Nome: ${f.get('nome')}\n• Contato: ${f.get('contato')}\n• Evento: ${f.get('tipo')}\n• Data desejada: ${f.get('data')||'a definir'}\n• Período: ${f.get('per')}`);
});

// Filtros da galeria
$('filters').addEventListener('click',e=>{
  const b=e.target.closest('.chip');if(!b)return;
  document.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===b));
  document.querySelectorAll('#gal-list .ph').forEach(p=>p.hidden=b.dataset.f&&p.dataset.cat!==b.dataset.f);
});
// Tela ampliada
const lb=$('lb');
const open=p=>{$('lb-ph').innerHTML=p.innerHTML;lb.showModal()};
$('gal-list').addEventListener('click',e=>{const p=e.target.closest('.ph');if(p)open(p)});
$('gal-list').addEventListener('keydown',e=>{if(e.key==='Enter'){const p=e.target.closest('.ph');if(p)open(p)}});
$('lb-x').onclick=()=>lb.close();
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});

// Orçamento
$('quote').addEventListener('submit',e=>{
  e.preventDefault();const f=new FormData(e.target);
  wa(`Olá! Gostaria de um orçamento no Pátio 67 (demonstração):\n• Nome: ${f.get('nome')}\n• Contato: ${f.get('contato')}\n• Evento: ${f.get('tipo')}\n• Convidados: ${f.get('n')||'a definir'}\n• Data desejada: ${f.get('data')||'a definir'}\n• Mensagem: ${f.get('msg')||'—'}`);
});
// WhatsApp direto e atalho para a visita
$('wa-direct').href=`https://wa.me/${D.whatsapp}`;
})();
