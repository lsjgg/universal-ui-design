'use strict';
(() => {
  const el = id => document.getElementById(id);
  let en = location.search === '?lang=en';
  const t = (zh,eng) => en ? eng : zh;
  const examples = {
    html: '<section class="card">\n  <article class="card">A</article>\n  <article class="card">B</article>\n  <article class="card">C</article>\n</section>',
    css: ['.hero','.stats','.footer'].map(k=>k+' { background: linear-gradient(#fff, #ddd) }').join('\n')
  };
  const fixes = {
    cards:'操作相同的项目可以试试共享列表或对比表。',nested:'试着用留白或小标题代替内层边框。',
    pills:'保留有状态的标签，其他内容可以用普通文字。',gradients:'试着只给一个视觉重点保留渐变。',
    glass:'检查模糊是否有助于定位，和实色背景对比。',radii:'根据组件尺寸统一圆角层级。',
    shadows:'优先给浮层使用阴影。',outline:'检查键盘焦点是否仍清晰可见。',empty:'未识别到可检测的标记或样式，请检查输入。'
  };
  function show(id,status) {
    el(id).dataset.status = status;
    el(id).textContent = status;
  }
  function lint() {
    const report = uiAudit.lint(el('source').value,el('kind').value);
    show('status',report.status);
    const list = el('issues');
    list.replaceChildren();
    for (const {line,code,count,fix} of report.issues) {
      const item = document.createElement('li');
      const title = document.createElement('b');
      title.textContent = 'L'+line+'  '+code+' ×'+count;
      item.append(title, document.createElement('br'), t(fixes[code],fix));
      list.append(item);
    }
    if (!report.issues.length) {
      const item = document.createElement('li');
      item.textContent = t('未触发规则。请继续检查实际渲染和交互。','No matching signals. Check rendering and interaction next.');
      list.append(item);
    }
  }
  function compare() {
    const sample = id => uiVerify.capture({selectors:['#'+id]});
    const result = uiVerify.compare(sample('original'),sample('revision'),{locks:['ink','font']});
    const keys = {ink:'文字色',font:'字体',size:'字号',weight:'字重',height:'高度',leading:'行高'};
    show('result',result.status);
    el('fields').textContent = result.issues.map(i=>t(keys[i.field],i.field)+(i.locked?' *':'')).join(' / ') || t('已与基准一致','Matches the reference');
    el('toggle').textContent = el('revision').classList.contains('changed') ? t('恢复基准样式','Restore styles') : t('模拟样式漂移','Simulate drift');
  }
  function render() {
    document.documentElement.lang = en?'en':'zh-CN';
    const terms = {
      lang:['English','中文'],title:['界面检测室','Interface checks'],
      intro:['试着修复一笔账单的样式偏差，或检查自己的 HTML 和 CSS。','Restore the style of a billing total or check your own HTML and CSS.'],
      dna:['设计 DNA 漂移','Design DNA drift'],context:['同一金额，浏览器实时测量。带 * 的文字色和字体已锁定，改变任意一项就会失败。','The same total, measured live. Ink and font are locked (*). Changing either fails this check.'],
      before:['对账单 / 基准','Statement / Reference'],after:['对账单 / 新页面','Statement / Candidate'],
      lint:['模板感检测','Template signals'],note:['只在本页检查文本，不执行、不上传。规则用于发现重复设计，不能鉴定 AI 作者。','Text stays here. Input is never run or uploaded. These signals flag repetition and cannot identify authorship.'],
      run:['检查代码','Check code'],example:['加载示例','Load example'],guide:['查看命令行与自动验收用法 ↗','CLI and visual test guide ↗']
    };
    for(const [id,pair] of Object.entries(terms)) el(id).textContent=t(...pair);
    el('home').href = './index.html#gallery'+(en?'?lang=en':'');
    el('kind').setAttribute('aria-label',t('输入类型','Source type'));
    document.title = el('title').textContent+' · Universal UI Design';
    compare();
    lint();
  }
  el('toggle').onclick = () => { el('revision').classList.toggle('changed'); compare(); };
  el('example').onclick = () => { el('source').value = examples[el('kind').value]; lint(); };
  el('source').oninput = el('kind').onchange = () => { el('issues').replaceChildren(); show('status','—'); };
  el('run').onclick = lint;
  el('lang').onclick = () => { en = !en; render(); };
  el('source').value = examples.html;
  render();
})();
