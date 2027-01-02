// Called by the site's existing router. No storage, tracking or CDN.
const projectHome = (() => {
  const home = document.getElementById('homeView');
  const ids = id => document.getElementById(id);
  const captions = [...home.querySelectorAll('[data-en]')].map(node => [node,node.textContent,node.dataset.en]);
  const covers = [...home.querySelectorAll('.jacket')];
  const stylesByIndex = [['人文主义','Editorial'],['数字工业','Industrial'],['实验艺术','Experimental']];
  const gallery = ids('zoomScreen');
  const photos = [...home.querySelectorAll('[data-screen] img')];
  const choices = [...home.querySelectorAll('[data-choice]')];
  let cover = 0, english = false, shot = 0;
  const words = (zh,en) => english ? en : zh;
  const setName = (id,zh,en) => ids(id).setAttribute('aria-label',words(zh,en));
  function fan(n) {
    cover = (n + covers.length) % covers.length;
    covers.forEach((book,i) => {
      const pos = ['front','left','right'][(i-cover+3)%3];
      book.dataset.pos = pos;
      const next = pos === 'front' ? (cover+1)%3 : i;
      book.setAttribute('aria-label',words('切换到','Show ') + words(...stylesByIndex[next]));
    });
    ids('noBook').textContent = '0'+(cover+1)+' / 03';
    ids('bookLabel').textContent = words(...stylesByIndex[cover]);
  }
  covers.forEach((book,i)=>{book.onclick = () => fan(i === cover ? i+1 : i)});
  ids('prevPrint').onclick = () => fan(cover-1);
  ids('nextPrint').onclick = () => fan(cover+1);
  home.querySelector('.press').onkeydown = event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      fan(cover + (event.key === 'ArrowRight' ? 1 : -1));
    }
  };

  const nav = ids('sections'), menu = ids('navSwitch');
  function expand(open) {
    nav.classList.toggle('expanded',open);
    menu.setAttribute('aria-expanded',String(open));
  }
  menu.onclick = () => {
    const open = !nav.classList.contains('expanded');
    expand(open);
    if (open) nav.querySelector('a').focus();
  };
  home.querySelector('.h-nav').addEventListener('focusout',event=>{
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) expand(false);
  });
  home.addEventListener('click',event => {
    if (!menu.contains(event.target)) expand(false);
    const section=event.target.closest('a[href^="#"]');
    if (section && section.hash===location.hash) {
      if (section.hash.startsWith('#compare')) ids('compare').scrollIntoView();
      else window.scrollTo(0,0);
    }
  });
  home.addEventListener('keydown',event=>{
    if (event.key === 'Escape' && nav.classList.contains('expanded')) {
      expand(false);
      menu.focus();
    }
  });
  const promptToggle = ids('showPrompt');
  promptToggle.onclick = () => {
    const open = ids('testWords').hidden;
    ids('testWords').hidden = !open;
    promptToggle.setAttribute('aria-expanded',String(open));
  };
  const timers = new Map();
  async function copy(node,statusId) {
    const status = ids(statusId);
    clearTimeout(timers.get(statusId));
    try {
      await navigator.clipboard.writeText(node.textContent);
      status.textContent = words('已复制','Copied');
      if (statusId==='announceCopy') ids('cmdLabel').textContent=words('安装命令已复制','Command copied');
      timers.set(statusId,setTimeout(()=>{
        status.textContent='';
        if (statusId==='announceCopy') ids('cmdLabel').textContent=words('复制安装命令','Copy install command');
      },2300));
    } catch {
      if (statusId==='announceCopy') {
        ids('fallbackCmd').textContent=node.textContent;
        node=ids('fallbackCmd');
        node.hidden=false;
      }
      const range=document.createRange(),selection=getSelection();
      range.selectNodeContents(node);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent=words('已选中，请手动复制','Selected. Copy manually.');
    }
  }
  ids('getCommand').onclick = () => copy(ids('hCode'),'announceCopy');
  ids('copyLine').onclick = () => copy(ids('hCode'),'lineStatus');
  ids('copyBrief').onclick = () => copy(ids('promptText'),'briefStatus');

  function show(n) {
    shot=n;
    ids('largeShot').src=photos[n].src;
    ids('largeShot').alt=photos[n].alt;
    ids('fullPng').href=photos[n].src;
    choices.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===n)));
  }
  photos.forEach((img,i)=> {
    img.parentElement.onclick = () => {
      show(i);
      gallery.showModal();
      choices[i].focus();
      gallery.querySelector('.scroll-shot').scrollTo(0,0);
    };
    choices[i].onclick = () => show(i);
  });
  ids('exitZoom').onclick = () => gallery.close();
  gallery.onkeydown = event => {
    if (event.target.matches('[data-choice]') && ['ArrowLeft','ArrowRight'].includes(event.key)) {
      event.preventDefault();
      show(1-shot);
      choices[shot].focus();
    }
  };
  gallery.onclick = e => {
    if (e.target !== gallery) return;
    const r=gallery.getBoundingClientRect();
    if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) gallery.close();
  };

  function display(view,isEnglish) {
    const on = view === 'home' || view === 'compare';
    if(gallery.open) gallery.close();
    document.body.classList.toggle('at-home',on);
    home.hidden=!on;
    ids('studioViews').hidden=on;
    if (on) document.body.classList.remove('dark');
    english=isEnglish;
    ids('studioHome').textContent=words('← 官网','← Home');
    ids('studioHome').href='#home?lang='+words('zh','en');
    if (!on) return;
    document.title='Universal UI Design · '+words('开源 UI 设计 Skill','Open-source UI design skill');
    for(const [node,zh,en] of captions) node.textContent=words(zh,en);
    for(const link of home.querySelectorAll('[data-lab]')) link.href='./audit.html'+(english?'?lang=en':'');
    for(const link of home.querySelectorAll('a[href^="#"]')) link.href=link.getAttribute('href').split('?')[0]+'?lang='+words('zh','en');
    ids('locale').lang=words('en','zh-CN');
    ids('locale').textContent=words('English','中文');
    setName('navSwitch','菜单','Menu');
    setName('sections','主导航','Navigation');
    setName('prevPrint','上一种风格','Previous style');
    setName('nextPrint','下一种风格','Next style');
    setName('exitZoom','关闭','Close');
    setName('zoomScreen','界面截图对照','Compare the screenshots');
    setName('copyLine','复制安装命令','Copy install command');
    home.querySelector('.press').setAttribute('aria-label',words('同一期刊的三种封面','Three cover designs for the same issue'));
    photos[0].alt=words('Folio 的退款行与合计栏，放大','Folio refund row and totals. Enlarge.');
    photos[1].alt=words('Daybook 并排金额与凭证，放大','Daybook receipt and paired amounts. Enlarge.');
    ids('fallbackCmd').hidden=true;
    for(const id of ['announceCopy','briefStatus','lineStatus']) ids(id).textContent='';
    fan(cover);
    expand(false);
  }
  ids('locale').onclick=()=>{
    const key=location.hash.startsWith('#compare')?'compare':'home';
    location.hash=key+'?lang='+words('en','zh');
  };
  return {display};
})();
