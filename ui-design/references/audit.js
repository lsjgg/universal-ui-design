// Read-only heuristics for local HTML and CSS. Never execute input or echo source.
'use strict';
const uiAudit = (() => {
  const advice = {
    cards: 'Try a shared list or comparison if items have the same action.',
    nested: 'Use spacing or a heading in place of the inner frame.',
    pills: 'Keep chips for state or filters. Try plain labels elsewhere.',
    gradients: 'Reserve the strongest tonal change for one focal point.',
    glass: 'Check whether blur helps orientation. Test a solid surface.',
    radii: 'Align corner sizes with the component scale.',
    shadows: 'Reserve elevation for overlapping layers.',
    outline: 'Check for an equivalent visible keyboard focus treatment.',
    empty: 'No supported markup or declarations. Check the input.'
  };

  function lint(source, type = 'html') {
    if (!['html','css'].includes(type) || typeof source !== 'string' || source.length > 1048576)
      throw Error('Expected HTML or CSS up to 1 MiB');
    const counts = new Map(), issues = [], corners = new Set(), stack = [];
    let line = 1, seen = 0, depth = 0;
    function hit(code, threshold) {
      const n = (counts.get(code) || 0) + 1;
      counts.set(code, n);
      if (n === threshold) issues.push({code, line, fix:advice[code]});
    }
    function css(text) {
      for (const match of text.matchAll(/(?:^|[;{\s])([\w-]{1,64})\s*:\s*([^;{}]+)/g)) {
        const [, key, val] = match;
        seen++;
        if (/^background(-image)?$/.test(key)) {
          for (const _ of val.matchAll(/(?:linear|radial|conic)-gradient\(/g)) hit('gradients', 3);
        }
        if (key === 'backdrop-filter' && /blur\(/.test(val)) hit('glass', 2);
        if (key === 'box-shadow' && !/^none/.test(val)) hit('shadows', 4);
        if (key === 'outline' && /^(none\b|0(?:px)?\b)/.test(val)) hit('outline', 1);
        if (key === 'border-radius') {
          const size = val.trim().match(/^\d+(?:\.\d+)?px\b/)?.[0];
          if (size && parseFloat(size) >= 99) hit('pills', 4);
          else if (size && !corners.has(size)) { corners.add(size); hit('radii', 5); }
        }
      }
    }
    const blank = s => s.replace(/[^\n]/g, ' ');
    const text = source.toLowerCase().replace(/\/\*[\s\S]*?\*\//g, blank);
    const input = type === 'css' ? text : text.replace(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script\s*>/g, blank);
    let inStyle = false;
    for (const row of input.split('\n')) {
      if (type === 'css') css(row);
      else for (const [part] of row.matchAll(/<[^>]*>|[^<]+/g)) {
        const tag = part.match(/^<(\/?)([a-z][\w-]*)\b/);
        if (!tag) { if (inStyle) css(part); continue; }
        const [, close, name] = tag;
        if (name === 'style') { inStyle = !close; continue; }
        if (close) {
          if (stack.length && stack.pop()) depth--;
          continue;
        }
        seen++;
        const attr = part.match(/\sclass\s*=\s*(?:(["'])(.*?)\1|([^\s>]+))/);
        const classes = (attr?.[2] || attr?.[3] || '').split(/\s+/);
        const card = classes.some(x => /^(?:[\w-]+-)?card$/.test(x));
        if (card) { hit('cards', 4); if (depth) hit('nested', 1); }
        if (classes.some(x => /^(pill|badge|chip|rounded-full)$/.test(x))) hit('pills', 4);
        if (classes.some(x => /^bg-(?:linear|gradient)-/.test(x))) hit('gradients', 3);
        css(part.match(/\sstyle\s*=\s*(["'])(.*?)\1/)?.[2] || '');
        if (!/^(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/.test(name) && !part.endsWith('/>')) {
          stack.push(card);
          if (card) depth++;
        }
      }
      line++;
    }
    if (!seen) { line = 1; hit('empty', 1); }
    for (const issue of issues) issue.count = counts.get(issue.code);
    return {status:!seen ? 'SKIP' : issues.length ? 'WARN' : 'PASS', issues};
  }
  return {lint};
})();

if (typeof module === 'object' && module.exports) module.exports = uiAudit;
if (typeof process !== 'undefined' && process.versions?.node &&
    (typeof require === 'undefined' ? /[\\/]audit\.js$/.test(process.argv[1]) : require.main === module)) {
  (async () => {
    const fs = await import('node:fs');
    const args = process.argv.slice(2);
    const files = args.filter(x => !['--json','--strict'].includes(x));
    if (!files.length || files.length > 50) throw Error();
    const results = files.map((file, i) => {
      if (!/\.(html?|css)$/i.test(file) || /^(?:[\\/]{2}|[a-z]+:\/\/|-)/i.test(file)) throw Error();
      const stat = fs.lstatSync(file);
      if (!stat.isFile() || stat.size > 1048576) throw Error();
      return {file:i+1,...uiAudit.lint(fs.readFileSync(file,'utf8'), /\.css$/i.test(file) ? 'css' : 'html')};
    });
    if (args.includes('--json')) console.log(JSON.stringify(results));
    else for (const {file,status,issues} of results) {
      console.log('#'+file+' '+status);
      for (const {line,code,count,fix} of issues) console.log('  L'+line+' '+code+' ×'+count+' — '+fix);
    }
    if (results.some(r => r.status === 'SKIP')) process.exitCode = 2;
    else if (args.includes('--strict') && results.some(r => r.issues.length)) process.exitCode = 1;
  })().catch(() => {
    console.error('Check 1–50 local .html/.htm/.css files (≤1 MiB each). Usage: node audit.js [--json] [--strict] FILE ...');
    process.exitCode = 2;
  });
}
