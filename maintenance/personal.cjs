// Optional maintainer regression tests. Run with Playwright and a Chromium browser.
'use strict';
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const ref=path.resolve(__dirname,'../ui-design/references');
const url=pathToFileURL(path.join(ref,'preview.html')).href;
const inspect=fs.readFileSync(path.join(ref,'fingerprint.js'),'utf8');

(async()=>{
 const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||undefined,headless:true});
 try{
  const page=await browser.newPage({viewport:{width:1240,height:930},offline:true,reducedMotion:'reduce'});
  page.setDefaultTimeout(8000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(!r.url().startsWith('file:'))errors.push('External request')});
  await page.goto(url);
  const $=id=>page.locator('#'+id);
  const select=(id,value)=>$(id).selectOption(value);
  const profile=()=>page.evaluate(()=>recipeObject());
  const pic=await page.locator('#demo .plate').screenshot();
  const art={name:'private-reference.png',mimeType:'image/png',buffer:pic};
  await $('personal').click();
  await select('borrow','east-asian');
  await select('density','airy');
  await select('palette','newsprint');
  await $('raster').setInputFiles(art);
  await page.waitForFunction(()=>document.querySelectorAll('#swatches button').length>1);
  await page.locator('#swatches button').nth(1).click();
  assert.equal(await $('raster').inputValue(),'');
  assert.match(await $('adjustment').textContent(),/#[A-F0-9]{6} →/);
  await $('recipe').click();
  await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async s=>window.copied=s}}));
  await $('exportRecipe').click();
  const raw=await page.evaluate(()=>window.copied),value=JSON.parse(raw);
  assert.deepEqual(value,await profile());
  assert.deepEqual(Object.keys(value).sort(),['accent','base','borrow','dark','density','palette','v']);
  assert(!raw.includes('private')&&!raw.includes('data:')&&raw.length<200);
  assert.equal(value.borrow,'east-asian');
  assert.match(value.accent,/^#[0-9A-F]{6}$/);
  await $('language').click();assert.deepEqual(await profile(),value);
  await $('theme').click();assert((await profile()).dark);
  await $('resetStyle').click();
  assert.equal((await profile()).accent,null);
  assert.equal(await $('swatches').locator('button').count(),0);
  await $('recipeText').fill(raw);await $('applyRecipe').click();
  assert.deepEqual(await profile(),value);
  for(const bad of ['{',JSON.stringify({...value,base:'unknown'}),JSON.stringify({...value,borrow:value.base}),
   JSON.stringify({...value,v:2}),JSON.stringify({...value,accent:'url(bad)'}),JSON.stringify({...value,language:'zh'}),
   JSON.stringify({...value,dark:1}),JSON.stringify({...value,density:'tiny'}),JSON.stringify({...value,palette:'no-such-palette'})]){
   await $('recipeText').fill(bad);await $('applyRecipe').click();
   assert.match(await $('feedback').textContent(),/Invalid recipe/);
   assert.deepEqual(await profile(),value);
  }
  await $('raster').setInputFiles({name:'invalid.png',mimeType:'image/png',buffer:Buffer.from('not an image')});
  await page.waitForFunction(()=>document.getElementById('feedback').textContent.includes('not applied'));
  assert.deepEqual(await profile(),value);
  await $('recipe').click();
  await $('raster').setInputFiles(art);await $('sampling').waitFor({state:'visible'});
  const sample=await page.evaluate(async()=>{
   const make=async(type,empty=false)=>{
    const c=document.createElement('canvas');c.width=16;c.height=16;
    if(!empty){const x=c.getContext('2d');x.fillStyle='#ED5815';x.fillRect(0,0,16,16)}
    const blob=await new Promise(resolve=>c.toBlob(resolve,type));
    return sampleRaster(blob);
   };
   const raster=[];
   for(const format of ['image/png','image/jpeg','image/webp']){
    const s=await make(format);
    raster.push([s.colors[0].hex,s.colors[0].share,s.warm>12]);
   }
   try{await make('image/png',true);return null}catch(e){if(e.message!=='transparent')throw e}
   return raster;
  });
  assert.equal(sample[0][0],'#ED5815');
  assert(sample.every(([,share,warm])=>share===100&&warm));
  const ratios=await page.evaluate(()=>{
   let count=0;
   const lum=h=>lightness(rgbOf(h))+.05;
   for(const p of palettes)for(const night of [false,true]){
    manual=p[0];dark=night;render();
    const css=getComputedStyle(document.getElementById('stage'));
    for(const seed of ['#FFFFFF','#000000','#EEEEEE','#BBBBBB','#ED5815','#00FFFF','#0000FF']){
     studioState.accent=seed;updatePersonal();
     for(const [a,b] of [['accent','canvas'],['accent','surface'],['accent','selected'],['orbit-ink','nav']]){
      const x=lum(css.getPropertyValue('--'+a).trim()),y=lum(css.getPropertyValue('--'+b).trim());
      if(Math.max(x/y,y/x)<4.5)throw Error([p[0],night,seed,a,b].join(' '));
      count++;
     }
    }
   }return count;
  });
  console.log('Accent contrast pairs:',ratios);
  await page.evaluate(()=>{manual='';dark=false;renderMenu();render()});
  for(const width of [1240,821,621,390,320]){
   await page.setViewportSize({width,height:850});
   if(width===621||width===320)await $('language').click();
   const count=await page.evaluate(()=>{
    let count=0;
    for(const [i,s] of styles.entries()){
     mode=i;render();
     for(const option of [...document.getElementById('borrow').options].slice(1)){
      const b=document.getElementById('borrow');b.value=option.value;b.dispatchEvent(new Event('change'));
      if(document.getElementById('demo').className!==s[0]||document.getElementById('demo').dataset.borrow!==option.value)throw Error('Base lost');
      if(document.documentElement.scrollWidth>innerWidth+1)throw Error([innerWidth,s[0],option.value,'overflow'].join(' '));
      count++;
     }
    }
    return count;
   });
   assert.equal(count,56);
  }
  await page.evaluate(()=>{mode=1;studioState.borrow='industrial';render()});
  await select('compact','3');
  assert.equal((await profile()).borrow,null);
  assert.deepEqual(errors,[]);
  await page.setContent('<main><h1>Private test</h1><button id="private-id" style="border-radius:8px">Not for export</button><input value="hidden-data"><button hidden>ignored</button></main>');
  const before=await page.content(),result=await page.evaluate(inspect);
  assert.equal(result.controls.count,2);
  assert(result.controls.radius.some(x=>x.value==='8px'));
  assert(!/private|hidden-data|not for export|\.html/i.test(JSON.stringify(result)));
  assert.equal(await page.content(),before);
  console.log('56 ordered style pairs at 5 widths, PNG/JPEG/WebP, roundtrip, invalid input and read-only CSS evidence OK.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e.stack);process.exitCode=1});
