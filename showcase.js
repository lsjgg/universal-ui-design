// Static GitHub Pages shell. All examples are local. No image or input is uploaded.
(() => {
'use strict';
const repo='https://github.com/lsjgg/universal-ui-design';
const version='v4.0.0';
const channels=['expenses','versions','refine'];
let view='gallery';
function link(url,label){return '<a href="'+url+'">'+label+'</a>'}
function opening(kicker,heading,lead){
 return '<div class="eyebrow">'+kicker+'</div><h2>'+heading+'</h2><p class="intro">'+lead+'</p>';
}
function closing(note,ref){
 return '<div class="caseBottom"><p>'+note+'</p>'+ref+'</div>';
}
function announce(node,txt){node.textContent=txt}
async function copyValue(text,source,report){
 try{
  await navigator.clipboard.writeText(text);
  announce(report,t('已复制','Copied'));
 }catch{
  if(source.select){source.focus();source.select()}
  else{const sel=getSelection(),range=document.createRange();range.selectNodeContents(source);sel.removeAllRanges();sel.addRange(range)}
  announce(report,t('已选中，请手动复制','Selected. Use your copy shortcut.'));
 }
}
function mark(container,id){
 for(const a of $(container).querySelectorAll('a')){
  if(a.id===id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 }
}
function labels(){
 const isCase=channels.includes(view);
 const words={
  tabGallery:['设计画廊','Gallery'],tabBusiness:['业务案例','Cases'],labLink:['界面检测','Checks'],tabInstall:['一行安装','Install'],
  share:['分享方案','Share design'],caseLabel:['业务案例','Cases'],
  expLink:['外币报销','Expenses'],versionLink:['版本核验','Releases'],repairLink:['焦点修复','Focus fix'],
  installTitle:['一行安装 UI Design','Install UI Design'],
  installInfo:['在目标项目目录执行下方命令，按提示选择客户端和安装范围。已有用户请保留本地定制，避免重复安装。','Run this in the project directory and choose your client and scope. Preserve any existing local edits and avoid duplicate copies.'],
  copyCmd:['复制命令','Copy command'],
  privacy:['图片与交互数据留在本机','Images and demo data stay on this device']
 };
 for(const [id,values] of Object.entries(words))$(id).textContent=values[+en()];
 $('siteNav').setAttribute('aria-label',t('页面导航','Navigation'));
 $('shareUrl').setAttribute('aria-label',t('当前方案的分享链接','Share link for current design'));
 ['expLink','versionLink','repairLink'].forEach((id,i)=>$(id).dataset.no='0'+(i+1));
 $('installNote').innerHTML=t('这条命令需要 Node.js 和 npx。Skills CLI 默认发送匿名安装统计，详见','The command requires Node.js and npx. The Skills CLI sends anonymous installation telemetry by default. See ')+
  link('https://skills.sh/docs/cli',t('官方说明','CLI documentation'))+
  t('。可设置 <code>DISABLE_TELEMETRY=1</code> 退出。也可下载 ZIP 手动安装，使用技能无需额外运行依赖。','. Set <code>DISABLE_TELEMETRY=1</code> to opt out. For a manual install, download the ZIP. The skill needs no extra runtime.');
 $('downloadLine').innerHTML=link(repo+'/releases/download/'+version+'/ui-design-'+version+'.zip',t('下载独立技能包','Download skill ZIP'))+
  link(repo+'/blob/main/portable/README.md',t('客户端兼容指南','Client guide'))+
  link(repo+'/blob/main/portable/prompt.'+t('zh','en')+'.md',t('纯聊天提示词','Chat prompt'));
 $('installStatus').textContent='';
 $('galleryView').hidden=view!=='gallery';
 $('businessView').hidden=!isCase;
 $('installView').hidden=view!=='install';
 for(const id of ['personal','handoff','share'])$(id).hidden=view!=='gallery';
 $('linkPanel').hidden=true;
 $('labLink').href='./audit.html'+(en()?'?lang=en':'');
 $('tabBusiness').href=isCase?'#'+view:'#expenses';
 mark('siteNav',isCase?'tabBusiness':view==='install'?'tabInstall':'tabGallery');
 mark('caseNav',['expLink','versionLink','repairLink'][channels.indexOf(view)]);
 if(view==='expenses')expenses();
 if(view==='versions')versions();
 if(view==='refine')repair();
 document.title='Universal UI Design · '+
   (isCase?$('caseNav').querySelector('[aria-current]').textContent:$(view==='install'?'tabInstall':'tabGallery').textContent);
 projectHome.display(view,en());
}
// Published ECB reference rates, expressed as foreign currency per euro.
// Claims are invented. All calculations use integer minor units, rounded half away from zero.
const rates={USD:'1.1750',JPY:'184.09',GBP:'0.87260',CNY:'8.2262'};
const claims=[
 ['EX-21','差旅住宿','Hotel','USD',11750,9950],
 ['EX-22','设备租赁','Equipment','JPY',18409,10000],
 ['EX-23','会议交通','Transit','CNY',41131,5012],
 ['EX-24','取消退款','Refund','GBP',-8726,10000],
 ['EX-25','展会物料','Supplies','USD',4999,null]
].map(([id,zh,eng,unit,amount,claimed])=>{
 const precision=unit==='JPY'?1:100;
 const rate=rates[unit],den=Number(rate.replace('.',''))*precision;
 const num=Math.abs(amount)*100*10**rate.split('.')[1].length;
 const expected=Math.sign(amount)*Math.floor((num+den/2)/den);
 return {id,zh,eng,unit,amount,precision,expected,claimed,delta:claimed===null?null:claimed-expected};
});
let current=0,exceptionOnly=false;
const reviewed=new Set();
function cash(n,unit='EUR',scale=100){
 return n===null?t('缺失','Missing'):unit+' '+(n/scale).toFixed(scale===1?0:2);
}
function picker(id,caption,choices,index){
 return '<label class="compactCase">'+caption+'<select id="'+id+'">'+choices.map(([i,name])=>'<option value="'+i+'" '+(i===index?'selected':'')+'>'+name+'</option>').join('')+'</select></label>';
}
const field=(label,txt)=>'<div><dt>'+label+'</dt><dd>'+txt+'</dd></div>';
function expenses(focus){
 const list=claims.map((c,i)=>[c,i]).filter(([c])=>!exceptionOnly||c.delta!==0);
 if(!list.some(([,i])=>i===current))current=list[0][1];
 const item=claims[current];
 const rows=list.map(([c,i])=>{
  const state=reviewed.has(i)?t('✓ 已复核','✓ Reviewed'):c.delta===null?t('待补录','Missing'):c.delta===0?t('一致','Match'):t('有差额','Mismatch');
  return '<button data-claim="'+i+'" aria-pressed="'+(current===i)+'"><strong>'+t(c.zh,c.eng)+'</strong><span class="money">'+cash(c.amount,c.unit,c.precision)+'</span><small>'+c.id+'</small><small class="'+(reviewed.has(i)?'done':c.delta!==0?'flag':'')+'">'+state+'</small></button>';
 }).join('');
 const decision=item.delta===null?t('待补录欧元申报额','Enter the missing claim amount'):item.delta===0?t('折算一致','Amounts match'):item.claimed*item.expected<0?t('退款方向相反','Refund sign reversed'):t('申报与折算不符','Amounts differ');
 $('caseContent').innerHTML=opening('01 / '+t('财务运营','FINANCE'),t('外币报销复核','Review travel expenses'),
 t('核对申报额与折算额。汇率采用欧洲央行 2025 年 12 月 31 日的历史参考值，5 笔报销均为模拟。','Compare each claim with its converted amount. Five synthetic claims use ECB reference rates from 31 December 2025.'))+
 '<div class="ledgerHead"><label><input type="checkbox" id="onlyMismatch" '+(exceptionOnly?'checked':'')+'>'+t('仅看差异或缺失','Differences and missing values')+'</label><span>'+t('已复核 ','Reviewed ')+reviewed.size+' / 5</span><button class="plain" id="resetClaims">'+t('重置样例','Reset example')+'</button></div>'+
 picker('claimPick',t('报销单','Claim'),list.map(([c,i])=>[i,c.id+' · '+t(c.zh,c.eng)+' · '+cash(c.amount,c.unit,c.precision)]),current)+
 '<div class="ledger"><div class="queue">'+rows+'</div><div class="inspector"><div class="eyebrow">'+item.id+'</div><h3>'+decision+'</h3><dl>'+
 field(t('参考汇率','Rate'),'1 EUR = '+rates[item.unit]+' '+item.unit)+
 field(t('折算额','Converted'),cash(item.expected))+
 field(t('申报额','Claimed'),cash(item.claimed))+
 field(t('申报 − 折算','Claimed − converted'),item.delta===null?t('不可计算','Unavailable'):cash(item.delta))+
 '</dl><button class="primary" id="review" aria-pressed="'+reviewed.has(current)+'">'+(reviewed.has(current)?t('撤销复核','Undo review'):t('标记已复核','Mark reviewed'))+'</button></div></div>'+
 '<p role="status" id="expenseLive"></p>'+
 closing(t('原币金额除以汇率，四舍五入到欧分。缺失值不记作零。复核仅改变本页标记，不提交付款。','Divide by the reference rate and round to euro cents. Missing is distinct from zero. Review changes a local flag only.'),
 link('https://www.ecb.europa.eu/stats/exchange/eurofxref/shared/pdf/2025/12/20251231.pdf',t('欧洲央行原始汇率 ↗','ECB reference rates ↗')));
 $('caseContent').querySelectorAll('[data-claim]').forEach(b=>b.onclick=()=>{
  current=Number(b.dataset.claim);
  expenses('[data-claim="'+current+'"]');
  $('expenseLive').textContent=claims[current].id+' · '+$('caseContent').querySelector('h3').textContent;
 });
 $('claimPick').onchange=()=>{current=Number($('claimPick').value);expenses('#claimPick')};
 $('onlyMismatch').onchange=()=>{exceptionOnly=$('onlyMismatch').checked;expenses('#onlyMismatch')};
 $('review').onclick=()=>{
  if(reviewed.has(current))reviewed.delete(current);else reviewed.add(current);
  expenses('#review');
  $('expenseLive').textContent=item.id+(reviewed.has(current)?t(' 已标记复核',' marked reviewed'):t(' 已撤销标记',' review undone'));
 };
 $('resetClaims').onclick=()=>{current=0;reviewed.clear();exceptionOnly=false;expenses('#resetClaims')};
 if(focus)$('caseContent').querySelector(focus).focus({preventScroll:true});
}
// Actual tagged snapshots of the ui-design folder. Counts exclude repository tools.
const releases=[
 ['3.6.0','9832018',25,112073,'交互式画廊','Live gallery'],
 ['3.5.0','09c1b96',25,112135,'跨平台安装','Portable installation'],
 ['3.0.0','f21ba2a',24,104933,'个性化设计','Personalization'],
 ['2.5.0','f0e3c81',20,82923,'质量验收','Quality checks'],
 ['2.0.0','1416d29',15,62011,'设计流派','Design directions']
];
let selectedVersion=0;
function versions(focus=false){
 const [v,sha,count,bytes,label,caption]=releases[selectedVersion];
 const url=repo+'/tree/v'+v+'/ui-design';
 const delta=releases[selectedVersion+1];
 $('caseContent').innerHTML=opening('02 / '+t('开发者工具','DEVELOPER TOOLS'),t('历史版本核验','Inspect a release'),
 t('给使用旧版项目的维护者。选中一条历史发布记录，核对版本与安装范围，再复制锁定版本的安装指令。','Select a real historical release, verify its scope and copy a version-pinned Codex installation prompt.'))+
 picker('versionPick',t('选择版本','Release'),releases.map(([tag,id,n,size,zh,eng],i)=>[i,'v'+tag+' · '+t(zh,eng)]),selectedVersion)+
 '<div class="ledger versions"><div class="queue">'+releases.map(([tag,id,n,size,zh,eng],i)=>
 '<button aria-pressed="'+(i===selectedVersion)+'" data-release="'+i+'"><strong>v'+tag+'</strong><span class="money">'+(size/1024).toFixed(1)+' KiB</span><small>'+t(zh,eng)+'</small><small>'+id+'</small></button>').join('')+
 '</div><div class="inspector"><div class="eyebrow">v'+v+'</div><h3>'+t(label,caption)+'</h3><dl>'+
 field(t('提交','Commit'),sha)+field(t('技能文件','Skill files'),count)+field(t('未压缩体积','Uncompressed'),bytes.toLocaleString('en-US')+' B')+
 field(t('相较前一版','Change from prior'),delta?'+'+((bytes-delta[3])/1024).toFixed(1)+' KiB':'—')+'</dl>'+
 link(repo+'/releases/tag/v'+v,t('核对发布说明 ↗','Read release notes ↗'))+'</div></div>'+
 '<div class="shell"><code id="pinned">Use $skill-installer to install ui-design from '+url+'</code><button id="copyPinned">'+t('复制指令','Copy prompt')+'</button></div><p id="copyStatus" role="status"></p>'+
 closing(t('数据来自 v2.0.0 至 v3.6.0 的 Git 快照，统计 ui-design 子目录的原始字节，未计入仓库工具。','Historical Git snapshots from v2.0.0 to v3.6.0. Counts use raw bytes in ui-design and exclude repository tools.'),link(url,t('查看原始文件 ↗','View source ↗')));
 $('caseContent').querySelectorAll('[data-release]').forEach(b=>b.onclick=()=>{selectedVersion=+b.dataset.release;versions(true)});
 $('versionPick').onchange=()=>{selectedVersion=Number($('versionPick').value);versions();$('versionPick').focus({preventScroll:true})};
 $('copyPinned').onclick=()=>copyValue($('pinned').textContent,$('pinned'),$('copyStatus'));
 if(focus)$('caseContent').querySelector('[data-release="'+selectedVersion+'"]').focus({preventScroll:true});
}
let collected=false;
function repair(){
 const label=t('加入收藏','Save issue');
 $('caseContent').innerHTML=opening('03 / '+t('产品修复','PRODUCT REPAIR'),t('找回消失的焦点','Find the missing focus ring'),
 t('在 v2.0.0 的现代商业样例中，白色按钮文字让外侧焦点框也变成了白色。下面用相同背景和按钮重现这次修复。','In the v2.0.0 Commercial example, white button text also made the outer focus ring white. Both reconstructions use the same button and background.'))+
 '<div class="compare"><section><h3>v2.0.0 · 1.00∶1</h3><p>'+t('焦点框继承白色文字','Outline inherits white text')+'</p><div class="proof"><span>'+label+'</span></div></section>'+
 '<section><h3>v2.5.0 · 11.01∶1</h3><p>'+t('焦点框单独使用深色','Outline uses a separate dark role')+'</p><div class="proof fixed"><span>'+label+'</span></div></section></div>'+
 '<div class="toolbox"><h3>'+t('试试键盘操作','Try the keyboard')+'</h3><p>'+t('按 Tab 找到按钮，用空格键切换收藏。','Tab to the button and press Space to toggle the saved state.')+'</p>'+
 '<div class="toolRow"><div class="proof" style="min-height:86px;padding:14px 24px"><button class="try" id="testSave" aria-pressed="'+collected+'">'+label+'</button></div><output id="savedText" for="testSave"></output></div></div>'+
 closing(t('比值只比较焦点框与相邻白底。上方是静态对照，下方是可操作的修复版。','Ratios compare the outline with the adjacent white background. The upper pair is illustrative. The lower example is interactive.'),link(repo+'/commit/6228c26a2b465e5b7af0bbcbaa52593f88aa98d5',t('查看修复提交 ↗','See the fix ↗')));
 const show=()=>{
  $('testSave').setAttribute('aria-pressed',String(collected));
  $('savedText').textContent=collected?t('✓ 已收藏','✓ Saved'):t('未收藏','Not saved');
 };
 $('testSave').onclick=()=>{collected=!collected;show()};show();
}
function route(){
 const [key,query]=location.hash.slice(1).split('?');
 view=channels.includes(key)||['install','gallery','compare'].includes(key)?key:'home';
 const params=new URLSearchParams(query);
 if(!key && !location.hash) params.set('lang',navigator.language.startsWith('zh')?'zh':'en');
 if(params.has('lang')){
  document.documentElement.lang=params.get('lang')==='en'?'en':'zh-CN';
  renderMenu();
 }
 let warning='';
 if(view==='gallery'&&params.has('design')){
  try{
   const cfg=parseRecipe(params.get('design'));
   clearSample();
   mode=styles.findIndex(s=>s[0]===cfg.base);
   manual=cfg.palette==='auto'?'':cfg.palette;dark=cfg.dark;
   studioState.borrow=cfg.borrow;studioState.density=cfg.density;studioState.accent=cfg.accent;
   $('palette').value=manual;
  }catch{warning=t('分享配方无效，保留当前设计。','Invalid shared recipe. Kept the current settings.')}
 }
 render();labels();
 if(view==='compare') {
  $('compare').scrollIntoView();
  $('compare').focus({preventScroll:true});
 } else window.scrollTo(0,0);
 if(warning){$('linkPanel').hidden=false;$('shareText').textContent=warning;$('shareUrl').hidden=true}
}
$('share').onclick=async()=>{
 const params=new URLSearchParams({lang:en()?'en':'zh',design:JSON.stringify(recipeObject())});
 const url=location.protocol==='file:'?'https://lsjgg.github.io/universal-ui-design/':location.href.split('#')[0].split('?')[0];
 const field=$('shareUrl');
 field.value=url+'#gallery?'+params.toString();
 $('linkPanel').hidden=false;field.hidden=false;
 await copyValue(field.value,field,$('shareText'));
};
$('copyCmd').onclick=()=>copyValue($('installCommand').textContent,$('installCommand'),$('installStatus'));
$('language').addEventListener('click',labels);
for(const event of ['change','click'])$('galleryView').addEventListener(event,()=>{$('linkPanel').hidden=true});
$('theme').addEventListener('click',()=>{$('linkPanel').hidden=true});
window.addEventListener('hashchange',route);
route();
})();
