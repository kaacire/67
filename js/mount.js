(()=>{
const $=id=>document.getElementById(id),svg=$('m-svg');
const W=600,H=360,C='#FFFFFF',CU='#16F792',SG='#F2F3AE';
const LAY={round:'Mesas redondas',long:'Mesa imperial',rows:'Plateia'},DEC={none:'sem decoração',floral:'arranjos florais',lights:'cordão de luzes'};
function draw(){
  const lay=$('m-lay').value,n=+$('m-n').value,deco=$('m-deco').value;let s='';
  s+=`<rect x="20" y="20" width="${W-40}" height="${H-40}" fill="none" stroke="${SG}" stroke-dasharray="6 6"/>`;
  if(deco==='lights'){for(let i=0;i<24;i++){const x=40+i*(W-80)/23;s+=`<circle cx="${x}" cy="${34+Math.sin(i)*3}" r="3" fill="${CU}"/>`}}
  const top=60,bh=H-top-30;
  if(lay==='round'){
    const cols=Math.ceil(Math.sqrt(n*1.7)),rows=Math.ceil(n/cols);
    for(let i=0;i<n;i++){const cx=(W/cols)*(i%cols+.5),cy=top+bh/rows*(Math.floor(i/cols)+.5);
      for(let k=0;k<6;k++){const a=k*Math.PI/3;s+=`<circle cx="${cx+Math.cos(a)*30}" cy="${cy+Math.sin(a)*30}" r="5" fill="${SG}"/>`}
      s+=`<circle cx="${cx}" cy="${cy}" r="20" fill="none" stroke="${C}" stroke-width="1.5"/>`;
      if(deco==='floral')s+=`<circle cx="${cx}" cy="${cy}" r="7" fill="${CU}"/>`}
  }else if(lay==='long'){
    const L=n>8?2:1,per=Math.ceil(n/L);
    for(let r=0;r<L;r++){const y=top+bh/L*(r+.5);
      s+=`<rect x="60" y="${y-12}" width="${W-120}" height="24" fill="none" stroke="${C}" stroke-width="1.5"/>`;
      const m=Math.min(per,n-r*per)+4;
      for(let k=0;k<m;k++){const x=70+k*(W-140)/(m-1);s+=`<circle cx="${x}" cy="${y-20}" r="5" fill="${SG}"/><circle cx="${x}" cy="${y+20}" r="5" fill="${SG}"/>`}
      if(deco==='floral')for(let k=1;k<5;k++)s+=`<circle cx="${60+k*(W-120)/5}" cy="${y}" r="5" fill="${CU}"/>`}
  }else{
    const rows=Math.min(n,10),cols=12;
    for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
      s+=`<rect x="${60+c*(W-120)/cols}" y="${top+r*bh/rows}" width="${(W-120)/cols-6}" height="${Math.min(14,bh/rows-6)}" fill="${SG}"/>`}
    if(deco==='floral')s+=`<circle cx="${W/2}" cy="${H-40}" r="8" fill="${CU}"/>`;
  }
  svg.innerHTML=s;$('m-nout').textContent=n;
}
['m-lay','m-n','m-deco'].forEach(i=>$(i).addEventListener('input',draw));
$('m-send').onclick=()=>{const D=window.PATIO27;
  const t=`Olá! Montei uma ideia de ambiente no site do Pátio 67 (ilustrativa):\n• Disposição: ${LAY[$('m-lay').value]}\n• Quantidade: ${$('m-n').value}\n• Decoração: ${DEC[$('m-deco').value]}`;
  window.open(`https://wa.me/${D.whatsapp}?text=${encodeURIComponent(t)}`,'_blank','noopener')};
draw();
})();
