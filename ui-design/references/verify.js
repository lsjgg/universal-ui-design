// Browser measurements + optional CommonJS adapter for an existing Playwright page.
'use strict';
const uiVerify = (() => {
  const fields = ['ink','surface','font','size','weight','leading','radius','padding','height','box'];
  // Self-contained so Playwright can serialize the function. No page content in the result.
  function capture({selectors, theme = 'default'}) {
    if (selectors.length > 24 || !['default','light','dark'].includes(theme)) throw Error('Check scope');
    const px = n => Math.round(n * 10) / 10;
    function id(s) {
      let value = 0;
      for (const c of s) value = (Math.imul(31,value) + c.codePointAt(0)) >>> 0;
      return value;
    }
    const slots = selectors.map(selector => {
      const matches = document.querySelectorAll(selector);
      if (matches.length !== 1) return {error:matches.length ? 'ambiguous' : 'missing'};
      const el = matches[0], r = el.getBoundingClientRect(), s = getComputedStyle(el);
      if (!r.width || !r.height || s.visibility !== 'visible' || +s.opacity === 0) return {error:'hidden'};
      return {
        ink:id(s.color), surface:id(s.backgroundColor), font:id(s.fontFamily),
        size:id(s.fontSize), weight:id(s.fontWeight), leading:id(s.lineHeight),
        radius:id(s.borderRadius), padding:id(s.padding), height:px(r.height),
        box:[r.x,r.y,r.width,r.height].map(px)
      };
    });
    return {v:1, theme, viewport:[innerWidth,innerHeight,devicePixelRatio], slots};
  }
  function compare(base, next, {locks = [], geometry = false, tolerance = 2} = {}) {
    if (!Number.isFinite(tolerance) || tolerance < 0 || locks.some(k => !fields.includes(k)))
      throw Error('Check tolerance or locks');
    const issues = [];
    const valid = s => s?.v === 1 && Array.isArray(s.slots) && s.slots.length > 0 &&
      s.slots.length <= 24 && ['default','light','dark'].includes(s.theme) &&
      s.viewport?.length === 3 && Array.isArray(s.viewport) && s.viewport.every(Number.isFinite) &&
      s.slots.every(o => o && !o.error && fields.slice(0,-1).every(k => Number.isFinite(o[k])) &&
        Array.isArray(o.box) && o.box.length === 4 && o.box.every(Number.isFinite));
    if (!valid(base) || !valid(next) || base.theme !== next.theme ||
        base.viewport.some((n,i) => n !== next.viewport[i]) || base.slots.length !== next.slots.length)
      return {status:'SKIP', issues:[{code:'check-scope'}]};
    base.slots.forEach((a,slot) => {
      const b = next.slots[slot];
      for (const field of fields) {
        const locked = locks.includes(field);
        if (field === 'box' && !geometry && !locked) continue;
        const drift = field === 'box' ? a.box.some((n,i) => Math.abs(n-b.box[i]) > tolerance) :
          field === 'height' ? Math.abs(a.height-b.height) > tolerance : a[field] !== b[field];
        if (drift) issues.push({code:'drift', slot, field, locked});
      }
    });
    return {status:issues.some(i=>i.locked) ? 'FAIL' : issues.length ? 'WARN' : 'PASS', issues};
  }
  return {capture,compare};
})();

if (typeof module === 'object' && module.exports) {
  const inspect = require('node:fs').readFileSync(require('node:path').join(__dirname,'inspect.js'),'utf8');
  // Caller controls the page, fixture, viewport, state and readiness. No navigation or writes.
  async function verify(page, options = {}) {
    const {selectors = [], theme, baseline} = options;
    const scan = await page.evaluate(inspect);
    const snapshot = await page.evaluate(uiVerify.capture, {selectors,theme});
    const issues = scan.issues.map(({code,index,extra,ratio,minimum}) => ({code,index,extra,ratio,minimum}));
    if (scan.limited) issues.push({code:'scan-limit'});
    if (!scan.inspected) issues.push({code:'no-targets'});
    snapshot.slots.forEach((s,slot) => { if (s.error) issues.push({code:s.error,slot}); });
    const dna = baseline === undefined ? null : uiVerify.compare(baseline,snapshot,options);
    if (dna) issues.push(...dna.issues);
    const incomplete = scan.limited || !scan.inspected || snapshot.slots.some(s=>s.error) || dna?.status === 'SKIP';
    const fail = dna?.status === 'FAIL' || scan.issues.some(i => i.code === 'page-overflow');
    const status = fail ? 'FAIL' : incomplete ? 'SKIP' : issues.length ? 'WARN' : 'PASS';
    return {status, incomplete, width:scan.width, inspected:scan.inspected, dna:dna?.status || null, issues, snapshot};
  }
  module.exports = {...uiVerify,verify};
}
