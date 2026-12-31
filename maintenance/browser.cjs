const {chromium}=require('playwright');
const {pathToFileURL}=require('url'),path=require('path'),assert=require('node:assert/strict');
const fs=require('node:fs');
const pkg=path.join(__dirname,'..');
const probe=fs.readFileSync(path.join(pkg,'ui-design/references/inspect.js'),'utf8');
(async()=>{
 const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||undefined,headless:true,args:['--disable-background-networking']});
 try{
 const p=await browser.newPage({offline:true,reducedMotion:'reduce',viewport:{width:1240,height:890}});
 p.setDefaultTimeout(5000);const errors=[],overflow=[];
 p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)});p.on('requestfailed',r=>errors.push(r.url()));

 await p.goto(pathToFileURL(path.join(pkg,'ui-design/references/preview.html')).href);
 await p.evaluate(()=>document.fonts.ready);
 const first=p.locator('.copy h2');
 assert.equal(await first.innerText(),'岛屿来信');

 await p.locator('[data-action="next"]').click();
 assert.equal(await first.innerText(),'山的背面');
 await p.locator('[data-action="prev"]').click();
 const actions=['next','sort','next','guides','save','2','0','next'];
 const names=['editorial','minimal','east-asian','industrial','commercial','organic','experimental','futurist'];
 for(let i=0;i<8;i++){
  await p.locator('#directions button').nth(i).click();
  assert.equal(await p.getAttribute('#demo','class'),names[i]);
  const before=await p.locator('#demo').innerHTML();
  const control=p.locator('[data-action="'+actions[i]+'"]');
  await control.click();
  assert.notEqual(await p.locator('#demo').innerHTML(),before);
  assert(await control.evaluate(n=>document.activeElement===n));
 }
 await p.locator('summary').click();
 await p.check('#filter');await p.click('#apply');assert.equal(await p.textContent('#result'),'雪落松林');
 await p.locator('summary').click();
 const ids=await p.locator('#palette option').evaluateAll(options=>options.map(o=>o.value).filter(Boolean));
 assert.equal(ids.length,22);
 await p.click('#directions [data-mode="4"]');
 await p.click('summary');
 await p.click('[data-action="save"]');
 assert.equal(await p.textContent('#result'),'岛屿来信 · 雪落松林');
 await p.click('#language');assert.equal(await p.textContent('#result'),'Island Letters · Pines in Snow');
 await p.click('[data-action="save"]');assert.equal(await p.textContent('#result'),'Pines in Snow');
 await p.click('#language');await p.click('summary');
 for(const scheme of ['light','dark']){
 await p.click('#directions [data-mode="4"]');
 if(scheme==='dark')await p.click('#theme');
 await p.focus('#palette');await p.keyboard.press('Tab');
 assert.equal(await p.evaluate(()=>document.activeElement.dataset.action),'save');
 const findings=await p.evaluate(probe);
 assert.deepEqual(findings.issues.filter(f=>/contrast|overflow|obscured|focus-style/.test(f.code)),[]);
 await p.keyboard.press('Space');assert(await p.locator('.buy').evaluate(b=>b===document.activeElement));
 const combos=await p.evaluate(ids=>{
  const all=new Set();
  const pal=document.getElementById('palette');
  for(const id of ids){
    pal.value=id;pal.dispatchEvent(new Event('change'));
    for (const b of document.querySelectorAll('#directions button')){
     b.click();
     if(document.getElementById('sample').dataset.ui!==id) throw Error('unlocked');
     const codes=[...document.querySelectorAll('.chip code')].map(n=>n.textContent);
     if(codes.length!==16||codes.some(c=>!/^#[A-F0-9]{6}$/.test(c)))throw Error('invalid token '+id);
     for(const button of document.querySelectorAll('#demo button')){
       button.focus({preventScroll:true});
       const s=getComputedStyle(button);
       if(!button.matches(':focus-visible')||s.outlineStyle==='none') throw Error('No focus ring '+id);
       const inside=parseFloat(s.outlineOffset)<0;
       let layer=inside?button:button.parentElement;
       while(layer&&getComputedStyle(layer).backgroundColor==='rgba(0, 0, 0, 0)')layer=layer.parentElement;
       const L=value=>value.match(/[0-9]+/g).slice(0,3).reduce((sum,x,k)=>{
        x=Number(x)/255;return sum+[.2126,.7152,.0722][k]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)
       },.05);
       const x=L(s.outlineColor),y=L(getComputedStyle(layer).backgroundColor);
       if(Math.max(x/y,y/x)<3)throw Error('Focus contrast: '+[id,document.getElementById('demo').className,button.dataset.action,s.outlineColor,getComputedStyle(layer).backgroundColor]);
     }
     all.add(codes.join(',')+'-'+document.getElementById('demo').className)
    }
  }
  return all.size
 },ids);
 assert.equal(combos,176);console.log(scheme,'176 combinations, 16 roles and focus rings OK');
 }
 await p.click('#theme');
 await p.selectOption('#palette','');
 await p.evaluate(()=>{Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async val=>window.clip=val}})});
 await p.click('#copyAll');
 assert.equal(await p.evaluate(()=>window.clip.match(/--[a-z-]+:/g).length),16);
 await p.locator('.chip').nth(2).click();
 assert.equal(await p.evaluate(()=>window.clip),await p.locator('.chip code').nth(2).textContent());
 for(let lang of ['zh-CN','en']){
  if(lang==='en')await p.click('#language');
  for(const width of [1240,992,860,821,768,621,600,390,320]){
    await p.setViewportSize({width,height:850});
    const problems=await p.evaluate(()=>{
     const result=[];
     for(const [i,opt] of [...document.getElementById('compact').options].entries()){
      const s=document.getElementById('compact');s.value=i;s.dispatchEvent(new Event('change'));
      const targets=document.querySelectorAll('body,#demo,.rail,.foot,.copy,.entry,.spread,.gridline,.tabs,.techbody,.tall,.head,button,.by,h2,select,.mast,.workspace');
      for(let e of targets)if(e.clientWidth&&e.scrollWidth>e.clientWidth+3)result.push([i,e.className||e.id||e.tagName,e.scrollWidth-e.clientWidth]);
     }return result
    });
    if(problems.length)overflow.push([lang,width,problems.slice(0,6)]);
  }
 }
 console.log('layout issues',JSON.stringify(overflow),'errors',errors);
 assert.equal(errors.length,0);assert.equal(overflow.length,0);
 await p.goto(pathToFileURL(path.join(pkg,'maintenance/cases.html')).href);
 const fits=()=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
 assert(await fits());
 await p.setViewportSize({width:1200,height:890});
 for(const count of [0,1,24,25,26,500]){
  await p.selectOption('#size',String(count));
  assert.equal(await p.locator('#body tr').count(),Math.min(count,25));
  assert.equal(await p.isDisabled('#next'),count<=25);
 }
 const read=()=>p.locator('#body tr').evaluateAll(rows=>rows.map(row=>[row.querySelector('input').value,...[...row.cells].slice(2,5).map(c=>c.textContent==='缺失'?null:Math.round(Number(c.textContent.replaceAll(',',''))*100))]));
 const seen=new Set();let sum=0,miss=0;
 for(let n=0;n<20;n++){
  const records=await read();
  for (const [id,a,b,d] of records){
   assert.equal(d,b===null?null:a-b);
   sum+=d??0;miss+=d===null?1:0;seen.add(id)
  }
  if(n<2)await p.locator('#body input').first().check();
  if(n!==19)await p.click('#next');
 }
 assert.equal(seen.size,500);assert.equal(miss,30);
 assert.equal(+(await p.getAttribute('#tableMsg','data-total')),sum);
 assert.match(await p.innerText('#selected'),/2 笔/);
 await p.selectOption('#phase','partial');assert.match(await p.innerText('#tableMsg'),/失败 100 笔/);
 await p.click('#retry');assert.equal(await p.locator('#phase').inputValue(),'ready');
 await p.selectOption('#phase','loading');assert.equal(await p.getAttribute('#body','aria-busy'),'true');
 await p.selectOption('#phase','error');await p.click('#retry');assert.match(await p.innerText('#selected'),/2 笔/);
 await p.check('#exception');assert.match(await p.innerText('#selected'),/0 笔/);
 assert((await read()).every(r=>r[3]!==0));
 await p.uncheck('#exception');
 for(const width of [320,390,650,651,820,1200]){
   await p.setViewportSize({width,height:800});
   for(const id of ['ledger','lamp','fix']){
    await p.click('[data-view="'+id+'"]');
    assert(await fits(),id+' at '+width);
   }
 }
 await p.setViewportSize({width:360,height:780});
 await p.click('[data-view="lamp"]');
 await p.focus('#brightness');await p.keyboard.press('ArrowRight');
 assert.equal(await p.textContent('#light'),'66%');
 await p.check('#offline');assert(await p.isDisabled('#power'));assert(await p.isDisabled('#brightness'));
 await p.uncheck('#offline');assert.equal(await p.textContent('#light'),'66%');
 await p.click('#power');assert(await p.isDisabled('#warmth'));
 await p.click('[data-view="fix"]');
 await p.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async x=>window.copied=x}}));
 const value='分公司🌿 / '+('Unbroken'.repeat(24));
 await p.fill('#caseText',value);await p.click('#copy');
 assert.equal(await p.evaluate(()=>window.copied),value);assert(await fits());
 const control=await p.locator('#copy').boundingBox(),text=await p.locator('#after').boundingBox();
 assert(text.x+text.width<=control.x);
 // Positive controls: ensure the probe catches a deliberately broken test page.
 await p.setContent('<html><head><title>Fixture</title></head><body style="background:white"><main style="width:1800px"><p style="color:#eee">Sample</p><button></button><img></main></body></html>');
 const codes=(await p.evaluate(probe)).issues.map(x=>x.code);
 for(const c of ['missing-language','page-overflow','text-contrast','check-name'])assert(codes.includes(c),c);
 assert.equal(errors.length,0);
 console.log('500-row reconciliation, device controls, local refinement and defect detection OK.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e.stack);process.exitCode=1})
