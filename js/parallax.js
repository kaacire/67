// Mouse Parallax: pointer events + requestAnimationFrame + translate3d
(function(){
  const stage=document.getElementById('stage');
  const layers=[...stage.querySelectorAll('.layer')];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasCursor=matchMedia('(hover:hover) and (pointer:fine)').matches;
  if(reduce||!hasCursor) return;

  let tx=0,ty=0,cx=0,cy=0,raf=null;
  stage.addEventListener('pointermove',e=>{
    const r=stage.getBoundingClientRect();
    tx=(e.clientX-r.left-r.width/2);
    ty=(e.clientY-r.top-r.height/2);
    if(!raf) raf=requestAnimationFrame(tick);
  });
  stage.addEventListener('pointerleave',()=>{tx=ty=0;if(!raf) raf=requestAnimationFrame(tick)});

  function tick(){
    cx+=(tx-cx)*.08; cy+=(ty-cy)*.08;
    layers.forEach(l=>{
      const d=parseFloat(l.dataset.depth);
      l.style.transform=`translate3d(${(-cx*d).toFixed(2)}px,${(-cy*d).toFixed(2)}px,0)`;
    });
    raf=(Math.abs(tx-cx)>.1||Math.abs(ty-cy)>.1)?requestAnimationFrame(tick):null;
  }
})();
