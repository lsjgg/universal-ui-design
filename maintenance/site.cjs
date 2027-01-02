// Optional maintainer test. Use a checked-out index.html or the public Pages URL.
'use strict';
const assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs'),{pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const repo=path.join(__dirname,'..');
const live=process.argv.includes('--live');
const url=live?'https://lsjgg.github.io/universal-ui-design/':pathToFileURL(path.join(repo,'index.html')).href;
const file=name=>fs.readFileSync(path.join(repo,name),'utf8').replaceAll('\r','');
const offline=file('ui-design/references/preview.html'),site=file('index.html');
const body=s=>s.split('<aside>')[1].split('</main>')[0];
assert.equal(body(site),body(offline),'Gallery markup drift');
assert(site.includes('Universal UI Design <small>4.0.0</small>'));
for(const [,link] of site.matchAll(/(?:src|href)="(\.\/[^"]+)"/g))assert(fs.statSync(path.join(repo,link)).isFile(),link);
(async()=>{
 const b=await chromium.launch({channel:process.env.BROWSER_CHANNEL||undefined,headless:true});
 try{
 const page=await b.newPage({viewport:{width:1240,height:860},reducedMotion:'reduce',offline:!live});
 const errors=[];page.setDefaultTimeout(16000);
 page.on('pageerror',e=>errors.push(e.stack));
 page.on('requestfailed',r=>errors.push(r.url()));
 page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
 page.on('request',r=>{if(!r.url().startsWith(url.split('index.html')[0])||r.method()!=='GET')errors.push(r.method()+' '+r.url())});
 await page.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async x=>window.copied=x}}));
 await page.goto(url);
 const el=id=>page.locator('#'+id);
 const click=id=>el(id).click();
 const text=id=>el(id).innerText();
 const shown=async id=>el(id).waitFor({state:'visible'});
 const fit=async label=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),label);
 const siteCmd='npx skills add lsjgg/universal-ui-design --skill ui-design';
 await shown('identityTitle');
 assert.equal(await text('hCode'),siteCmd);
 assert.equal(await text('installCommand'),siteCmd);
 await click('getCommand');
 assert.equal(await page.evaluate(()=>window.copied),siteCmd);
 const landing = async (lang) => {
  await page.goto(url+'#home?lang='+lang);
  await shown('identityTitle');
  await page.waitForFunction(l=>document.documentElement.lang.startsWith(l),lang);
 };
 for(const lang of ['zh','en']){
  await landing(lang);
  for(const w of [320,375,390,540,660,760,768,941,1024,1280,1536]){
   await page.setViewportSize({width:w,height:880});
   await fit('home '+w+' '+lang);
   assert(await page.evaluate(()=>Array.from(document.querySelectorAll('.h-nav, .h-actions, .pair, .directions, .terminal')).every(n=>n.scrollWidth<=n.clientWidth+1)),'home containers '+w+' '+lang);
   if(w===375) {
    await click('navSwitch');await shown('sections');await page.keyboard.press('Escape');
    assert.equal(await el('navSwitch').getAttribute('aria-expanded'),'false');
   }
  }
 }
 await click('locale');
 await page.waitForFunction(()=>document.documentElement.lang==='zh-CN');
 await click('nextPrint');assert.equal(await text('bookLabel'),'数字工业');
 await page.keyboard.press('ArrowRight');assert.equal(await text('bookLabel'),'实验艺术');
 await click('prevPrint');await click('prevPrint');
 assert.equal(await text('bookLabel'),'人文主义');
 await page.locator('#sections a[href^="#compare"]').click();
 await page.waitForFunction(()=>document.activeElement.id==='compare');
 await click('showPrompt');await click('copyBrief');
 assert.equal(await page.evaluate(()=>window.copied),await text('promptText'));
 for(const readme of ['README.md','README.en.md']){
  assert(file(readme).includes(await text('promptText')));
 }
 await page.locator('[data-screen="0"]').click();await shown('zoomScreen');
 await page.keyboard.press('ArrowRight');
 assert((await el('largeShot').getAttribute('src')).endsWith('/guided.png'));
 await page.keyboard.press('Escape');
 assert(await el('zoomScreen').isHidden());
 await page.setViewportSize({width:375,height:810});
 await page.locator('[data-screen="1"]').click();await shown('zoomScreen');
 await page.locator('[data-choice="0"]').click();
 assert((await el('fullPng').getAttribute('href')).endsWith('/baseline.png'));
 await click('exitZoom');
 await page.locator('.pair img').evaluateAll(async imgs=>Promise.all(imgs.map(i=>i.decode())));
 assert(await page.evaluate(()=>Array.from(document.querySelectorAll('#homeView img')).every(i=>i.complete && i.naturalWidth)));
 await landing('zh');
 await click('navSwitch');await page.locator('#sections a[href^="#gallery"]').click();
 await shown('current');await click('studioHome');await shown('identityTitle');
 await page.setViewportSize({width:1240,height:860});
 await page.locator('.h-actions a').click();
 await shown('current');
 assert.equal(await page.locator('#directions button').count(),8);
 assert.equal(await page.locator('#palette option').count(),23);
 assert.equal(await page.locator('#demo h2').first().innerText(),'岛屿来信');
 await click('personal');await el('borrow').selectOption('east-asian');await el('density').selectOption('airy');
 await el('palette').selectOption('sage');await click('theme');await click('language');await click('share');
 const link=await el('shareUrl').inputValue();
 assert(link.startsWith('https://lsjgg.github.io/universal-ui-design/#gallery?'));
 assert(!/file:|private|data:image|workspace_codex/.test(link));
 assert.equal(link,await page.evaluate(()=>window.copied));
  assert.equal(await text('shareText'),'Copied');
 await page.goto(url+new URL(link).hash);await page.reload();
 await shown('current');
 assert.deepEqual(await page.evaluate(()=>recipeObject()),{v:3,base:'editorial',borrow:'east-asian',palette:'sage',density:'airy',dark:true,accent:null});
 assert.equal(await page.locator('html').getAttribute('lang'),'en');
 await page.goto(url+'#gallery?design=bad');await shown('shareText');assert.match(await text('shareText'),/Invalid/);
 await click('tabBusiness');await shown('review');
 const details=()=>page.locator('.inspector dd').allInnerTexts();
 for(const [n,expected] of ['EUR -0.50','EUR 0.00','EUR 0.12','EUR 200.00','Unavailable'].entries()){
  await page.click('[data-claim="'+n+'"]');assert.equal((await details()).at(-1),expected);
 }
 await click('onlyMismatch');assert.equal(await page.locator('[data-claim]').count(),4);
 await click('review');assert.equal(await el('review').getAttribute('aria-pressed'),'true');
 await click('language');assert.equal(await el('review').getAttribute('aria-pressed'),'true');
 await click('review');await click('resetClaims');
 assert.equal(await page.locator('[data-claim]').count(),5);
 await click('versionLink');await shown('copyPinned');
 for(const [i,tag] of ['v3.6.0','v3.5.0','v3.0.0','v2.5.0','v2.0.0'].entries()){
  await page.click('[data-release="'+i+'"]');await click('copyPinned');
  assert.equal(await page.evaluate(()=>window.copied),'Use $skill-installer to install ui-design from https://github.com/lsjgg/universal-ui-design/tree/'+tag+'/ui-design');
 }
 await click('repairLink');await shown('testSave');
 await el('testSave').focus();await page.keyboard.press('Space');
 assert.equal(await el('testSave').getAttribute('aria-pressed'),'true');
 await click('tabInstall');await shown('copyCmd');await click('copyCmd');
 assert.equal(await page.evaluate(()=>window.copied),'npx skills add lsjgg/universal-ui-design --skill ui-design');
 await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:null}));await click('copyCmd');
 assert.equal(await page.evaluate(()=>getSelection().toString()),await text('installCommand'));
 assert.match(await text('installStatus'),/请手动复制/);
 for(let lang of ['zh','en']){
  if(lang==='en')await click('language');
  for(let w of [320,390,680,681,821,990,1240]){
   await page.setViewportSize({width:w,height:800});
   for(const [hash,control] of [['gallery','current'],['expenses','review'],['versions','copyPinned'],['refine','testSave'],['install','copyCmd']]){
    await page.goto(url+'#'+hash);await shown(control);
    await fit([w,hash,lang].join(' '));
    if(w===320&&hash==='expenses'){
     await el('claimPick').selectOption('2');assert.equal((await details()).at(-1),'EUR 0.12');
    }
    if(w===320&&hash==='versions'){
     await el('versionPick').selectOption('2');assert.match(await text('pinned'),/v3\.0\.0/);
    }
   }
  }
 }
 await click('labLink');await page.waitForLoadState('load');await shown('toggle');
 assert.equal(await text('title'),'Interface checks');
 assert.equal(await text('result'),'FAIL');await click('toggle');assert.equal(await text('result'),'PASS');
 assert.equal(await text('status'),'WARN');
 await el('source').fill('<img src="trap" onerror="throw 1"><p>safe</p>');await click('run');
 assert.equal(await text('status'),'PASS');assert.equal(await page.locator('img').count(),0);
 await el('kind').selectOption('css');await click('example');assert.match(await text('issues'),/L3.+gradients/);
 for(let language=0;language<2;language++){
  for(const width of [320,390,680,850,1280]){
   await page.setViewportSize({width,height:820});await fit('audit '+width);
  }
  await click('lang');
 }
 await click('home');await shown('identityTitle');
 await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:null}));
 await click('getCommand');await shown('fallbackCmd');
 assert.equal(await page.evaluate(()=>getSelection().toString()),siteCmd);
 assert.deepEqual(errors,[]);
 console.log(live?'Public site':'Local site','OK: home, comparison, checks lab, 5 studio routes, 2 languages, 11 home widths and 7 studio widths, sharing, conversion, filters, undo, pinned versions, keyboard and copy fallback.');
 }finally{await b.close()}
})().catch(e=>{console.error(e.stack);process.exitCode=1});
