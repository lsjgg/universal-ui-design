'use strict';
// Offline regression fixtures. No navigation, user data or snapshot files.
const {strict:assert} = require('node:assert');
const {spawnSync} = require('node:child_process');
const {join} = require('node:path');
const {chromium} = require('playwright');
const refs = join(__dirname,'..','ui-design','references');
const {lint} = require(join(refs,'audit.js'));
const {verify,compare} = require(join(refs,'verify.js'));
const cards = '<article class=product-card>secret</article>\n'.repeat(5);
const report = lint(cards);
assert.equal(report.status,'WARN');
assert.equal(report.issues[0].line,4);
assert.equal(report.issues[0].count,5);
assert.equal(JSON.stringify(report).includes('secret'),false);
assert.equal(lint('<script>'+cards+'</script><!--'+cards+'--><p>Use</p>').status,'PASS');
assert.equal(lint('<div class="card"><div class="card"></div></div>').issues[0].code,'nested');
assert.equal(lint('<span class="badge">1</span>'.repeat(4)).issues[0].code,'pills');
const gradient='linear-gradient(#fff,#eee)';
const rules = ['/*outline:none;*/','a{background:'+Array(3).fill(gradient).join(',')+'}',
  ...[1,2,3,4,5].map(i=>'b{border-radius:'+i+'px;box-shadow:0 0 0;backdrop-filter:blur(4px)}')].join('\n');
assert.deepEqual(lint(rules,'css').issues.map(i=>i.code),['gradients','glass','shadows','radii']);
assert.equal(lint('a{outline:0}','css').issues[0].code,'outline');
assert.equal(lint('','html').status,'SKIP');
const cli = (...args)=>spawnSync(process.execPath,[join(refs,'audit.js'),...args],{encoding:'utf8'});
const css=join(refs,'gallery.css');
const json=cli('--json',css);
assert.equal(json.status,0);
assert.equal(cli('--strict',css).status,JSON.parse(json.stdout)[0].issues.length ? 1 : 0);
assert.equal(cli(__filename).status,2);
assert.equal(cli('missing.html').status,2);
assert.equal(cli('https://example.org/page.html').status,2);

(async()=>{
 const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||undefined});
 try {
  const page=await browser.newPage({offline:true, reducedMotion:'reduce'});
  const scope={selectors:['h1','button'],theme:'light'};
  for (const width of [1280,375]) {
   await page.setViewportSize({width,height:800});
   await page.setContent('<html lang="en"><title>Private</title><style>body{background:white;color:black}button{font:16px sans-serif;background:white;color:black;height:44px;border-radius:4px;padding:4px 12px}</style><main><h1>Private</h1><button id="save-secret">Private</button></main></html>');
   const initial=await verify(page,scope);
   assert.equal(initial.status,'PASS');
   assert(!/private|secret/i.test(JSON.stringify(initial)));
   const baseline=initial.snapshot;
   const panel=page.locator('button');
   const shot=()=>panel.screenshot({animations:'disabled'});
   const image=await shot();
   const check=(opts={})=>verify(page,{...scope,baseline,...opts});
   assert.equal((await check()).status,'PASS');
   assert.equal((await check({theme:'dark'})).status,'SKIP');
   assert.equal((await check({selectors:['h1','a']})).status,'SKIP');
   assert.equal((await check({selectors:['h1','main *']})).status,'SKIP');
   assert.equal(compare({},baseline).status,'SKIP');
   await page.setViewportSize({width:width+1,height:800});
   assert.equal((await check()).dna,'SKIP');
   await page.setViewportSize({width,height:800});
   const shift=await page.addStyleTag({content:'button{transform:translateX(6px)}'});
   assert.equal((await check()).status,'PASS');
   assert.equal((await check({geometry:true,tolerance:6})).status,'PASS');
   assert.equal((await check({locks:['box']})).status,'FAIL');
   await shift.evaluate(el=>el.remove());
   const changed=await page.addStyleTag({content:'button{font:700 18px/28px serif;color:#444;background:#eee;padding:8px;height:56px;border-radius:28px}'});
   const delta=await check();
   assert.equal(delta.dna,'WARN');
   for(const key of ['font','weight','size','padding','radius','ink','surface','height','leading'])
    assert(delta.issues.some(i=>i.field===key && i.slot===1),key);
   assert.equal((await check({locks:['radius']})).status,'FAIL');
   assert(!(await shot()).equals(image));
   await changed.evaluate(el=>el.remove());
   assert.equal((await check()).status,'PASS');
   assert((await shot()).equals(image));
   await page.addStyleTag({content:'main{width:200vw}button{outline:none;color:#ddd}'});
   await page.keyboard.press('Tab');
   const failed=await verify(page);
   assert.equal(failed.status,'FAIL');
   for(const code of ['page-overflow','text-contrast','check-focus-style'])
    assert(failed.issues.some(i=>i.code===code),code);
  }
  await page.setContent('<main></main>');
  assert.equal((await verify(page)).status,'SKIP');
  console.log('OK: lint signals, CLI, 2 viewports, DNA locks, geometry, in-memory PNG change and recovery, overflow, focus, contrast and incomplete coverage.');
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
