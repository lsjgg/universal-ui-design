// Evaluate this expression in an existing local browser test, after layout settles.
// Read-only heuristics. No page text, URLs, IDs or form values in the result.
(() => {
  const root = document.documentElement;
  const width = root.clientWidth;
  const issues = [];
  const add = (code, index, measurements = {}) => {
    if (issues.length < 100) issues.push({code, index, ...measurements});
  };
  if (root.scrollWidth > width + 1) add('page-overflow', -1, {extra: root.scrollWidth - width});
  if (!root.lang.trim()) add('missing-language', -1);
  if (!document.title.trim()) add('missing-title', -1);
  if (document.querySelectorAll('main:not([hidden])').length !== 1) add('check-main', -1);

  const rgb = color => {
    const m = color.match(/^rgba?\(([^)]+)\)$/);
    if (!m) return null;
    const values = m[1].split(',').map(Number);
    return values.every(Number.isFinite) ? values : null;
  };
  const lum = color => color.slice(0,3).reduce((total, v, i) => {
    const x = v / 255;
    return total + [0.2126,0.7152,0.0722][i] * (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
  }, 0.05);
  function contrast(el, color, minimum, code, index) {
    const fg = rgb(color);
    if (!fg || fg[3] < 1) return add('inspect-composite',index);
    for (let node = el; node; node = node.parentElement) {
      const css = getComputedStyle(node);
      const bg = rgb(css.backgroundColor);
      if (!bg || css.backgroundImage !== 'none' || +css.opacity !== 1) return add('inspect-composite',index);
      if (bg[3] === 0) continue;
      if (bg[3] < 1) return add('inspect-composite',index);
      const ratio = Math.max(lum(fg),lum(bg)) / Math.min(lum(fg),lum(bg));
      if (ratio < minimum) add(code,index,{ratio:+ratio.toFixed(3),minimum});
      return;
    }
    add('inspect-backdrop',index);
  }
  const query = 'a[href],button,input:not([type=hidden]),select,textarea,summary,[role=button],[tabindex],img,h1,h2,h3,p,th,td,label,[role=status]';
  const elements = document.querySelectorAll(query);
  let inspected = 0;
  for (const [i, el] of elements.entries()) {
    if (issues.length === 100 || inspected >= 1500) break;
    const box = el.getBoundingClientRect();
    if (!box.width || !box.height || el.closest('[inert]')) continue;
    const css = getComputedStyle(el);
    if (css.visibility !== 'visible') continue;
    inspected++;
    if (el.tagName === 'IMG') {
      if (!el.hasAttribute('alt')) add('missing-alt',i);
      continue;
    }
    if (el.scrollWidth > el.clientWidth + 2 && el.clientWidth && ['hidden','clip'].includes(css.overflowX)) add('check-truncation',i);
    const field = el.matches('input,select,textarea');
    if (el.matches('a[href],button,input,select,textarea,summary,[role=button],[tabindex]')) {
      const labelled = el.getAttribute('aria-labelledby')?.trim().split(/\s+/).some(id => document.getElementById(id)?.textContent.trim());
      const named = labelled || el.getAttribute('aria-label')?.trim() || el.labels?.length ||
        (!field && (el.textContent.trim() || el.querySelector('img[alt]:not([alt=""])'))) ||
        el.matches('input[type=submit],input[type=reset]') || el.title;
      if (!named && !el.matches('[tabindex="-1"]')) add('check-name',i);
      if (el.tabIndex > 0) add('positive-tabindex',i);
      if (!el.disabled && (box.width < 24 || box.height < 24)) add('check-target-or-spacing',i);
      if (el === document.activeElement && el.matches(':focus-visible')) {
        if (css.outlineStyle === 'none' || !parseFloat(css.outlineWidth)) add('check-focus-style',i);
        else contrast(parseFloat(css.outlineOffset) < 0 ? el : el.parentElement,css.outlineColor,3,'focus-contrast',i);
        const x=box.x+box.width/2, y=box.y+box.height/2;
        if (!el.contains(document.elementFromPoint(x,y))) add('check-focus-obscured',i);
      }
    }
    if (!field && !el.disabled && el.textContent.trim()) {
      const size = parseFloat(css.fontSize);
      const large = size >= 24 || (size >= 18.667 && +css.fontWeight >= 700);
      contrast(el,css.color,large ? 3 : 4.5,'text-contrast',i);
    }
  }
  return {width,query,inspected,limited:issues.length===100||inspected>=1500,issues};
})()
