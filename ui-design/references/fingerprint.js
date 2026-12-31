// Optional Playwright expression. Aggregate style evidence only, not a user or device identifier.
(() => {
  const top = (xs,n=3) => {
    const counts=new Map();
    for(const x of xs) if(x) counts.set(x,(counts.get(x)||0)+1);
    return [...counts].sort((a,b)=>b[1]-a[1]).slice(0,n).map(([value,count])=>({value,count}));
  };
  const nodes=document.querySelectorAll('header,nav,main,section,article,h1,h2,h3,label,button,a,input,select,p,td,th,[role=button]');
  const rows=[];
  let scanned=0;
  for(const el of nodes){
    if(scanned>=600 || rows.length>=180) break;
    scanned++;
    const b=el.getBoundingClientRect();
    if(!b.width||!b.height||b.bottom<=0||b.top>=innerHeight||b.right<=0||b.left>=innerWidth)continue;
    const s=getComputedStyle(el);
    if(s.visibility!=='visible'||s.opacity==='0'||el.closest('[hidden],[inert],[aria-hidden=true]'))continue;
    rows.push({s,b,control:el.matches('button,input,select,[role=button]'),heading:el.matches('h1,h2,h3')});
  }
  const controls=rows.filter(r=>r.control);
  const tone=r=>r.s.backgroundColor==='rgba(0, 0, 0, 0)'?null:r.s.backgroundColor;
  const type=r=>r.s.fontSize+'/'+r.s.lineHeight+' '+r.s.fontWeight;
  return {
    sampled:rows.length,limited:scanned<nodes.length,
    type:top(rows.filter(r=>!r.heading).map(type)),
    headings:top(rows.filter(r=>r.heading).map(type)),
    text:top(rows.map(r=>r.s.color)),surfaces:top(rows.map(tone)),
    controls:{count:controls.length,fill:top(controls.map(tone)),
      radius:top(controls.map(r=>r.s.borderRadius)),
      height:top(controls.map(r=>Math.round(r.b.height))),
      padding:top(controls.map(r=>r.s.padding))},
    gaps:top(rows.map(r=>r.s.gap).filter(x=>x!=='normal'))
  };
})()
