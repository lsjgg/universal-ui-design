// Optional tests for chat-only handoff in an offline Chromium browser.
'use strict';
const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const { strict: assert } = require('node:assert');
const path = require('node:path');
const fs = require('node:fs');
const repo = path.resolve(__dirname, '..');
const prompt = lang => fs.readFileSync(path.join(repo, 'portable', 'prompt.' + lang + '.md'), 'utf8').trim();
(async () => {
  const browser = await chromium.launch({channel: process.env.BROWSER_CHANNEL || undefined});
  try {
    const page = await browser.newPage({offline: true, viewport: {width: 1240, height: 960}});
    page.setDefaultTimeout(10000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('request', r => { if (!r.url().startsWith('file:')) errors.push(r.url()) });
    await page.goto(pathToFileURL(path.join(repo, 'ui-design/references/preview.html')).href);
    const read = () => page.inputValue('#handoffText');
    assert(await page.isHidden('#handoffPanel'));
    await page.focus('#handoff');
    await page.keyboard.press('Enter');
    assert((await read()).startsWith(prompt('zh')));
    assert(!(await read()).includes('--canvas:'));
    const outputs = new Set();
    for (let i=0;i<8;i++) {
      await page.locator('#directions button').nth(i).click();
      outputs.add(await read());
    }
    assert.equal(outputs.size, 8);
    await page.click('#language');
    await page.click('#personal');
    await page.selectOption('#borrow','editorial');
    await page.selectOption('#density','compact');
    await page.selectOption('#palette','ink');
    await page.click('#theme');
    await page.check('#withTokens');
    const text = await read();
    assert(text.startsWith(prompt('en')));
    for (const phrase of ['Futurist','serif titles','compact','dark mode','Ink on rice paper']) assert(text.includes(phrase),phrase);
    assert.equal(text.match(/--[a-z-]+:/g).length,16);
    assert(!/file:|references\/|data:image|\.codex|Island Letters|ui-design\//.test(text));
    await page.evaluate(() => Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async value=>window.copied=value}}));
    await page.click('#copyHandoff');
    assert.equal(await page.evaluate(()=>window.copied), text);
    await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:null}));
    await page.click('#copyHandoff');
    assert(await page.locator('#handoffText').evaluate(n=>n.selectionEnd-n.selectionStart===n.value.length));
    for (let lang of ['en','zh']) {
      if (lang==='zh') await page.click('#language');
      for (let width of [320,390,620,821,1240]) {
        await page.setViewportSize({width,height:840});
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),lang+' '+width);
        assert((await read()).startsWith(prompt(lang)));
      }
    }
    await page.uncheck('#withTokens');
    assert(!(await read()).includes('--canvas:'));
    assert.deepEqual(errors,[]);
    console.log('Chat export OK: 8 directions, 2 languages, 5 widths, optional tokens, clipboard + fallback, no network.');
  } finally { await browser.close() }
})().catch(e=>{console.error(e.stack);process.exitCode=1});
