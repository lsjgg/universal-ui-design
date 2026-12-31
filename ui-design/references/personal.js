'use strict';
// Optional local gallery controls. No persistent storage, network, OCR or project writes.
const studioState={borrow:null,density:'normal',accent:null,sample:null,ticket:0};
const densities=['compact','normal','airy'];
const traits=[
 ['衬线标题','Serif titles'],['简洁字阶','Quiet type'],['细线题签','Ruled titles'],
 ['等宽数据','Mono labels'],['明确操作','Action emphasis'],['柔和轮廓','Soft frames'],
 ['倾斜字形','Slanted titles'],['几何切角','Cut corners']
];
const rgbOf=h=>h.slice(1).match(/../g).map(x=>parseInt(x,16));
const hexOf=values=>'#'+values.map(n=>Math.round(n).toString(16).padStart(2,'0')).join('').toUpperCase();
function lightness(rgb){
 return rgb.reduce((v,n,i)=>{
  const x=n/255;
  return v+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
 },0);
}
function readable(seed,backgrounds,toward){
 const start=rgbOf(seed),backs=backgrounds.map(c=>lightness(rgbOf(c))+.05);
 for(let step=0;step<=100;step++){
  const next=start.map(c=>Math.round(c+(toward-c)*step/100));
  const y=lightness(next)+.05;
  if(backs.every(b=>Math.max(y/b,b/y)>=4.5))return hexOf(next);
 }
 return null;
}
// A bounded histogram gives approximate shares, not a subject or mood classification.
async function sampleRaster(file){
 if(!file.size||file.size>10*1024*1024)throw Error('size');
 const bytes=new Uint8Array(await file.slice(0,12).arrayBuffer());
 const starts=(a,at=0)=>a.every((n,i)=>bytes[i+at]===n);
 if(!starts([137,80,78,71,13,10,26,10])&&!starts([255,216,255])&&
    !(starts([82,73,70,70])&&starts([87,69,66,80],8)))throw Error('format');
 const bmp=await createImageBitmap(file);
 const c=document.createElement('canvas');
 const scale=Math.min(1,96/Math.max(bmp.width,bmp.height));
 c.width=Math.max(1,Math.round(bmp.width*scale));
 c.height=Math.max(1,Math.round(bmp.height*scale));
 const ctx=c.getContext('2d',{willReadFrequently:true});
 try{ctx.drawImage(bmp,0,0,c.width,c.height)}finally{bmp.close()}
 const px=ctx.getImageData(0,0,c.width,c.height).data;
 const bins=new Map(),tones=[];
 let warm=0,edges=0,pairs=0;
 for(let i=0;i<px.length;i+=4){
  if(px[i+3]<128)continue;
  const r=px[i],g=px[i+1],b=px[i+2];
  const key=(r>>5)*64+(g>>5)*8+(b>>5);
  const bin=bins.get(key)||[0,0,0,0];
  bin[0]+=r;bin[1]+=g;bin[2]+=b;bin[3]++;bins.set(key,bin);
  const y=.213*r+.715*g+.072*b;
  tones.push(y);warm+=r-b;
  for(const offset of [i/4%c.width?4:0,i>=4*c.width?4*c.width:0]){
   if(!offset||px[i-offset+3]<128)continue;
   const j=i-offset;
   if(Math.abs(y-(.213*px[j]+.715*px[j+1]+.072*px[j+2]))>26)edges++;
   pairs++;
  }
 }
 if(!tones.length)throw Error('transparent');
 tones.sort((a,b)=>a-b);
 const n=tones.length,range=tones[Math.floor(n*.9)]-tones[Math.floor(n*.1)];
 const colors=Array.from(bins.values()).sort((a,b)=>b[3]-a[3]).slice(0,5).map(bin=>({
  hex:hexOf(bin.slice(0,3).map(x=>x/bin[3])),share:Math.max(1,Math.round(bin[3]*100/n))
 }));
 return {colors,range,warm:warm/n,detail:pairs?edges/pairs:0};
}
function recipeObject(){
 const {borrow,density,accent}=studioState;
 return parseRecipe(JSON.stringify({v:3,base:styles[mode][0],borrow,palette:manual||'auto',density,dark,accent}));
}
function parseRecipe(raw){
 if(typeof raw!=='string'||raw.length>512||(raw.match(/:/g)||[]).length!==7)throw Error('length');
 const o=JSON.parse(raw);
 if(!o||typeof o!=='object'||Object.keys(o).length!==7||Object.keys(o).sort().join()!=='accent,base,borrow,dark,density,palette,v'||
  o.v!==3||!styles.some(s=>s[0]===o.base)||
  (o.borrow!==null&&(!styles.some(s=>s[0]===o.borrow)||o.borrow===o.base))||
  !(o.palette==='auto'||palettes.some(p=>p[0]===o.palette))||
  !densities.includes(o.density)||typeof o.dark!=='boolean'||
  !(o.accent===null||(typeof o.accent==='string'&&/^#[0-9a-f]{6}$/i.test(o.accent))))throw Error('fields');
 return o;
}
function clearSample(){
 studioState.ticket++;studioState.sample=null;studioState.accent=null;
 $('raster').value='';$('swatches').replaceChildren();$('observations').textContent='';
}
function updatePersonal(){
 const a=studioState,stage=$('stage'),demo=$('demo'),b=$('borrow');
 if(a.borrow===styles[mode][0])a.borrow=null;
 demo.dataset.density=a.density;
 demo.dataset.borrow=a.borrow||'';
 demo.dataset.tone=a.accent?'custom':'default';
 const strings={
  personal:t('个性化','Personalize'),borrowLabel:t('借用特征','Borrow'),
  densityLabel:t('疏密','Density'),chooseImage:t('从图片取色','Sample image'),
  forgetImage:t('清除取色','Clear color'),recipe:t('设计配方','Recipe'),
  recipeLabel:t('UI3 配方 · 粘贴后点击应用','UI3 recipe · Paste, then apply'),
  applyRecipe:t('应用配方','Apply recipe'),exportRecipe:t('复制当前配方','Copy current recipe'),
  resetStyle:t('重置个性化','Reset styling')
 };
 for(const [id,text] of Object.entries(strings))$(id).textContent=text;
 $('studio').setAttribute('aria-label',strings.personal);
 $('feedback').textContent='';
 b.replaceChildren(opts(t('仅主风格','Base only'),''));
 styles.forEach(([id,cn,eng],i)=>{if(i!==mode)b.add(opts(t(cn,eng)+' · '+traits[i][+en()],id))});
 b.value=a.borrow||'';
 $('density').replaceChildren(...densities.map((d,i)=>opts(t(['紧凑','标准','舒展'][i],['Compact','Normal','Airy'][i]),d)));
 $('density').value=a.density;
 stage.style.removeProperty('--accent');stage.style.removeProperty('--orbit-ink');
 const style=getComputedStyle(stage),token=k=>style.getPropertyValue('--'+k).trim();
 let actual=null;
 if(a.accent){
  const normal=readable(a.accent,['canvas','surface','selected'].map(token),dark?255:0);
  const orbit=readable(a.accent,[token('nav')],255);
  if(normal)stage.style.setProperty('--accent',normal);
  if(orbit)stage.style.setProperty('--orbit-ink',orbit);
  actual=demo.className==='futurist'?orbit:normal;
 }
 a.titleColor=actual;
 $('adjustment').textContent=actual?t('原色 '+a.accent+' → 标题 '+actual,'Source '+a.accent+' → title '+actual):
 t('只在本机分析 PNG、JPEG、WebP，最大 10 MiB。','Local PNG, JPEG or WebP only, up to 10 MiB.');
 $('forgetImage').hidden=!a.accent&&!a.sample;
 $('sampling').hidden=!a.sample;
 if(a.sample){
  const {colors,warm,range,detail}=a.sample;
  $('observations').textContent=[
   t('估计','Estimate'),warm>12?t('偏暖','Warm'):warm< -12?t('偏冷','Cool'):t('中性','Neutral'),
   range>115?t('明暗跨度大','Wide tonal range'):range<45?t('明暗接近','Narrow tonal range'):t('中等明暗跨度','Moderate tonal range'),
   detail>.14?t('边缘密集，可简化装饰','Busy edges, simplify decoration'):t('边缘较少，可保留留白','Few edges, keep open space')
  ].join(' · ');
  $('swatches').replaceChildren();
  colors.forEach(({hex,share},i)=>{
   const button=document.createElement('button');
   button.type='button';button.setAttribute('aria-pressed',String(a.accent===hex));
   button.setAttribute('aria-label',t('使用强调色 ','Use accent ')+hex);
   button.style.setProperty('--swatch',hex);
   button.style.setProperty('--on-swatch',lightness(rgbOf(hex))>.18?'#000':'#fff');
   button.innerHTML='<i aria-hidden="true"></i><span><code>'+hex+'</code><small>≈ '+share+'%</small></span>';
   button.onclick=()=>{a.accent=hex;render();$('swatches').children[i]?.focus({preventScroll:true})};
   $('swatches').append(button);
  });
 }
 if(!$('transfer').hidden)$('recipeText').value=JSON.stringify(recipeObject());
 renderHandoff();
}
window.addEventListener('DOMContentLoaded',()=>{
 const a=studioState,notice=text=>{$('feedback').textContent=text};
 function toggle(button,panel){
  $(panel).hidden=!$(panel).hidden;
  $(button).setAttribute('aria-expanded',String(!$(panel).hidden));
 }
 $('personal').onclick=()=>toggle('personal','studio');
 $('borrow').onchange=()=>{a.borrow=$('borrow').value||null;render()};
 $('density').onchange=()=>{a.density=$('density').value;render()};
 $('chooseImage').onclick=()=>$('raster').click();
 $('raster').onchange=async()=>{
  const file=$('raster').files[0];if(!file)return;
  $('raster').value='';
  const ticket=++a.ticket;
  notice(t('正在本机分析…','Sampling locally…'));
  try{
   const sample=await sampleRaster(file);
   if(ticket!==a.ticket)return;
   a.sample=sample;a.accent=sample.colors[0].hex;render();
   notice(t('已选主要色，可切换色块。','Dominant color selected. Choose any swatch.'));
  }catch{
   if(ticket===a.ticket)notice(t('未采用图片。请选用含可见像素、10 MiB 以内的 PNG、JPEG 或 WebP。','Image not applied. Choose a visible PNG, JPEG or WebP up to 10 MiB.'));
  }
 };
 $('forgetImage').onclick=()=>{clearSample();render();$('chooseImage').focus()};
 $('recipe').onclick=()=>{
  toggle('recipe','transfer');
  $('recipeText').value=JSON.stringify(recipeObject());
 };
 $('exportRecipe').onclick=async()=>{
  const value=JSON.stringify(recipeObject());$('recipeText').value=value;
  try{await navigator.clipboard.writeText(value);notice(t('配方已复制','Recipe copied'))}
  catch{$('recipeText').focus();$('recipeText').select();notice(t('请按系统快捷键复制','Use your copy shortcut'))}
 };
 $('applyRecipe').onclick=()=>{
  let o;try{o=parseRecipe($('recipeText').value)}catch{
   notice(t('配方格式或取值无效，原设置已保留。','Invalid recipe. Previous settings kept.'));return;
  }
  clearSample();
  mode=styles.findIndex(s=>s[0]===o.base);manual=o.palette==='auto'?'':o.palette;dark=o.dark;
  a.borrow=o.borrow;a.density=o.density;a.accent=o.accent?.toUpperCase()||null;
  $('palette').value=manual;render();
  notice(t('已应用 UI3 配方。','UI3 recipe applied.'));
 };
 $('resetStyle').onclick=()=>{
  clearSample();a.borrow=null;a.density='normal';render();
  notice(t('已清除借用特征、疏密和取色。','Borrowed trait, density and sample reset.'));
 };
});
// Plain-text clients receive actionable instructions instead of references to local files.
function renderHandoff(){
 $('handoff').textContent=t('带到其他 AI','Use in chat');
 if($('handoffPanel').hidden)return;
 $('handoffTitle').textContent=t('通用提示词','Portable prompt');
 $('handoffHint').textContent=t('选择风格后复制，粘贴到聊天框并补充任务。只包含公开样式选择，不带图片或项目数据。','Paste into a chat and add your task. Only design choices are included, without images or project data.');
 $('withTokensLabel').textContent=t('附加当前色值','Include colors');
 $('copyHandoff').textContent=t('复制提示词','Copy prompt');
 $('handoffStatus').textContent='';
 const cfg=recipeObject(),style=styles[mode],chosen=palettes.find(p=>p[0]===$('sample').dataset.ui);
 const second=styles.findIndex(s=>s[0]===cfg.borrow);
 const cues=[
  ['用主图、标题和导语组织阅读','lead with a subject, headline and readable sequence'],
  ['用留白与字段对齐提高扫描效率','align related fields and separate groups with space'],
  ['保留主体比例和安静留白','frame the subject with balanced proportions and quiet space'],
  ['让记录、参数和异常联动','keep selection, evidence and exceptions linked'],
  ['对齐条件、成本和下一步','show terms, costs and next actions together'],
  ['借用自然轮廓与柔和节奏','use natural contours and a calm reading rhythm'],
  ['保留导航，只突出一个大胆的视觉特征','keep navigation clear and emphasize one bold motif'],
  ['让控制区围绕核心对象保持稳定','use stable controls around the main object']
 ];
 const description=t("你是产品界面设计师。先看用户任务、设备与主要操作，再定信息层级。沿用已有品牌、组件、配色与交互。新建直接做一套，精修只改目标，要求探索时用相同内容和操作比较三种结构并推荐一案。避免无意义渐变、卡片堆叠和虚构数据。融合只借一个局部特征。仅用用户描述或核验过的 UI3 选项，不读取原图或图中文字。检查窄屏、长文本、空值、键盘焦点和对比度。不能编辑时给可用代码，不能运行时给手测步骤。只要求审查时列证据，不改代码。注明未验证项。","Design for the user’s main task and device. Retain project branding, components, colors and behavior. Build one solution by default. Refine locally. On request, compare three structures with the same content and actions, then recommend one. Avoid generic gradients, card clutter and invented metrics. Borrow one trait at most. Use only user descriptions or validated UI3 choices. Exclude raw media and OCR. Check narrow layouts, long or missing values, focus and contrast. Without edits give usable code, without execution give manual checks. For reviews only, report evidence without editing. Name unverified items.");
 const choices=[
  t('主风格 '+style[1]+'，'+cues[mode][0]+'。','Lead with '+style[2]+' and '+cues[mode][1]+'.'),
  second<0?'':t('仅借用'+styles[second][1]+'的'+traits[second][0]+'。','Borrow only '+traits[second][1].toLowerCase()+' from '+styles[second][2]+'.'),
  t('配色参考'+chosen[1]+'，'+({compact:'紧凑',normal:'标准',airy:'宽松'})[cfg.density]+'，'+(cfg.dark?'暗色':'浅色')+'。',chosen[2]+', '+cfg.density+' spacing, '+(cfg.dark?'dark':'light')+' mode.'),
  studioState.titleColor?t('标题候选色 '+studioState.titleColor+'，按实际背景复核。','Suggested title color '+studioState.titleColor+'. Recheck contrast on real backgrounds.'):'',
  t('现有品牌优先。','Existing brand takes priority.')
 ].filter(Boolean).join(t('',' '));
 const css=getComputedStyle($('stage'));
 const tokens=$('withTokens').checked?roles.map(([name])=>{
  const value=css.getPropertyValue('--'+name).trim();
  return /^#[0-9a-f]{6}$/i.test(value)?'--'+name+':'+value:'';
 }).filter(Boolean).join('; '):'';
 $('handoffText').value=[description,choices,tokens].filter(Boolean).join('\n\n');
}
window.addEventListener('DOMContentLoaded',()=>{
 $('handoff').onclick=()=>{
  const panel=$('handoffPanel');
  panel.hidden=!panel.hidden;
  $('handoff').setAttribute('aria-expanded',String(!panel.hidden));
  renderHandoff();
 };
 $('withTokens').onchange=renderHandoff;
 $('copyHandoff').onclick=async()=>{
  const box=$('handoffText');
  try{await navigator.clipboard.writeText(box.value);$('handoffStatus').textContent=t('已复制','Copied')}
  catch{box.focus();box.select();$('handoffStatus').textContent=t('已选中，请手动复制。','Selected. Use your copy shortcut.')}
 };
});
