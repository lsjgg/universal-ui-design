'use strict';
// All illustrations and interactions run locally. No fonts, analytics or libraries are fetched.
const $ = id => document.getElementById(id);
const en = () => document.documentElement.lang === 'en';
const t = (zh,english) => en()?english:zh;
const styles=[
 ['editorial','人文主义','Editorial','newsprint','用刊号、插画和导语引导阅读。','Let the illustration and opening lines set the pace.','M3 4h8v20H3zM15 4h11v9H15zM15 18h11M15 23h9'],
 ['minimal','极简主义','Minimal','morandi','对齐字段，按日期查找和比较。','Scan aligned records and sort by date.','M3 6h22M3 14h22M3 22h22'],
 ['east-asian','东方美学','East Asian','ink','用题签与留白突出作品。','Give the subject space with a quiet caption.','M15 4a10 10 0 1 1-1 0M3 22h22'],
 ['industrial','数字工业','Industrial','lunar','选中一项，查看参数和封面安全区。','Inspect metadata and cover guides in a split view.','M3 4h22v20H3zM11 4v20M3 11h8M3 17h8M15 9h6M15 14h5'],
 ['commercial','现代商业','Commercial','navy','突出内容价值和收藏操作。','Show what the issue offers and make saving easy.','M3 5h22v18H3zM3 11h22M8 16h6M8 19h11'],
 ['organic','自然主义','Organic','garden','按季节探索，图形呼应自然轮廓。','Browse by season with soft, organic shapes.','M5 24Q0 6 24 4Q26 25 5 24ZM5 24L18 11'],
 ['experimental','实验艺术','Experimental','klein','用编号、几何和强烈的尺度对比识别刊期。','Use bold numbers and geometry to identify each issue.','M2 24L12 4L22 24ZM18 4h8v8h-8z'],
 ['futurist','未来主义','Futurist','midnight','在深色视野中聚焦一册，保留清晰的前后导航。','Focus on a single issue with clear navigation.','M7 14a7 7 0 1 1 14 0a7 7 0 1 1-14 0M2 21Q-1 17 14 10Q30 3 26 9L24 11M3 19Q10 20 24 11']
];
const palettes=[["sage","鼠尾草绿","Sage"],
  ["civic","政务亮蓝","Civic blue"],
  ["vermilion","庄重朱红","Vermilion"],
  ["space","深空黑金","Space black & gold"],
  ["coral","青碧珊瑚","Teal & coral"],
  ["ochre","赭石暖棕","Warm ochre"],
  ["emerald","生态翠绿","Emerald"],
  ["navy","藏青鎏金","Navy & gold"],
  ["indigo","靛紫科技","Indigo"],
  ["klein","克莱因蓝","Klein blue"],
  ["plum","暮光梅紫","Twilight plum"],
  ["morandi","莫兰迪灰","Morandi gray"],
  ["ink","宣纸墨色","Ink on rice paper"],
  ["kyoto","京都秋暮","Kyoto dusk"],
  ["fog","北欧晨雾","Nordic mist"],
  ["newsprint","巴黎旧报","Paris newsprint"],
  ["lunar","月球表面","Lunar surface"],
  ["dune","沙漠日落","Desert sunset"],
  ["midnight","午夜图书馆","Midnight library"],
  ["garden","春日花园","Spring garden"],
  ["tokyo","东京街头","Tokyo streets"],
  ["mono","黑白摄影","Monochrome"]];
const volumes=[
 {id:'01',name:'花间小径',title:'In Bloom',season:'春',quarter:'Spring',date:'2026.03',writer:'叶青',author:'Ye Qing',pages:104,region:'江南',place:'Jiangnan',copy:'从第一朵山茶开花，到最后一场春雨，沿着石墙记下一条小径的花历。',story:'From the first camellia to the last spring rain, a stone wall keeps a calendar of flowers.',ink:'#762c38',sky:'#e6c7b7',sun:'#fff0bf',mid:'#bf6353'},
 {id:'02',name:'岛屿来信',title:'Island Letters',season:'夏',quarter:'Summer',date:'2026.06',writer:'林澈',author:'Lin Che',pages:128,region:'东海',place:'East China Sea',copy:'追着最后一班渡轮，在灯塔亮起之前，读完一座小岛写给海的信。',story:'On the last ferry, before the lighthouse comes on, I finish a letter from the island to the sea.',ink:'#163d52',sky:'#f5e9c9',sun:'#e55532',mid:'#639199'},
 {id:'03',name:'山的背面',title:'Beyond the Ridge',season:'秋',quarter:'Autumn',date:'2026.09',writer:'沈遥',author:'Shen Yao',pages:112,region:'横断山',place:'Hengduan',copy:'翻过垭口，风从另一面吹来。牧人把辨认回家方向的办法，教给了我们。',story:'Beyond the pass, the wind changes direction. A shepherd shows us how to find the way home.',ink:'#334638',sky:'#f3d69f',sun:'#cf602c',mid:'#989453'},
 {id:'04',name:'雪落松林',title:'Pines in Snow',season:'冬',quarter:'Winter',date:'2026.12',writer:'白川',author:'Bai Chuan',pages:96,region:'长白山',place:'Changbai',copy:'雪把远处的声音都收了起来。循着一行细小的足印，走进冬眠的森林。',story:'Snow muffles the sounds in the distance. A single trail of tiny prints leads into the sleeping forest.',ink:'#283e4e',sky:'#d2dfe7',sun:'#fff7d4',mid:'#8196ae'}
];
function picture(i){
 const a=volumes[i],{ink,mid,sky,sun}=a;
 let seed=239+i;
 const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const repeat=(n,fn)=>Array.from({length:n},(_,k)=>fn(k)).join('');
 const path=(d,c,o=1)=>'<path d="'+d+'" fill="'+c+'" opacity="'+o+'"/>';
 const dot=(x,y,r,c,o=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" opacity="'+o+'"/>';
 const pine=(x,y,h,c)=>'<g transform="translate('+x+' '+y+') scale('+h/100+')">'+path('M-2 0V-10L-25 -6L-12 -31L-21 -27L-10 -51L-16 -47L-7 -67L-11 -65L0 -100L11 -65L7 -67L16 -47L10 -51L21 -27L12 -31L25 -6L2 -10V0Z',c)+'</g>';
 let art=path('M0 0h360v320H0Z',sky)+dot(i===0?202:123,100,i===1?60:45,sun);
 if(i===1){
   art+=path('M0 169L37 151L61 153L97 137L151 166L192 157L210 164L259 135L327 150L360 143V192H0Z',mid,.46);
   art+=path('M0 162L29 175L83 168L112 166L144 177L188 182L265 159L360 174V203H0Z',mid);
   art+=path('M0 185H360V320H0Z',ink)+path('M0 185H360V253L0 270Z',mid,.55);
   art+=repeat(155,k=>{let x=rand()*360,y=186+rand()*125;return path('M'+x+' '+y+'l'+(3+rand()*36)+' -1v1.6Z',sky,.22+rand()*.55)});
   art+=repeat(42,k=>{let x=119+(rand()-.5)*(26+k*1.9),y=186+k*2.45;return path('M'+x+' '+y+'l'+(2+rand()*19)+' 0v1.6h-14Z',k%5?sky:sun,.77)});
   art+=path('M192 174L204 171L209 165L219 165L231 152L249 151L263 155L275 150L303 155L319 148L360 158V202L245 198L233 190L176 187Z',ink);
   art+=path('M227 154L232 99H246L252 154Z',ink)+path('M231 151L235 102H242L245 152Z',sky)+path('M226 102V98H230V85H248V98H252V102Z',ink)+path('M227 85L239 76L251 85Z M238 76V69H240V76Z',sun)+path('M233 89H245V96H233Z',sun)+path('M230 122H248V131H230Z',sun);
   art+=path('M257 150V136L266 129H280L289 136V153Z',sky)+path('M255 137L266 128H282L292 137Z M274 142H279V154H274Z M261 141H266V146H261Z',ink);
   art+=path('M0 250L30 246L59 258L72 257L94 271L124 279L159 286L186 304L242 313L268 320H0Z',ink);
   art+=repeat(11,k=>pine(k*8,256+k*.99,22+rand()*72*(1-k/12),ink));
   art+=repeat(4,k=>'<path d="M'+(152+k*13)+' '+(60-k*6+rand()*17)+'q4 -1 8 3q3 -6 10 -6" fill="none" stroke="'+ink+'" stroke-width="1.5"/>');
   art+=path('M73 212h26l-6 5H79Z M84 188V211H75Z',sky);
 } else if(i===0){
   art+=path('M0 223Q240 153 360 180V320H0Z',mid,.35);
   art+=repeat(19,k=>{let x=rand()*360,y=65+rand()*199,r=9+rand()*23;return '<g transform="translate('+x+' '+y+') rotate('+(rand()*80-40)+')"><path d="M0 0Q-20 91 17 284" fill="none" stroke="'+ink+'" stroke-width="2"/>'+path('M-8 110Q-60 87 -36 56Q-2 85 -8 110ZM-7 124Q-3 85 27 80Q35 117 -7 124Z',ink)+repeat(6,j=>'<g transform="rotate('+j*60+')">'+dot(0,r*.6,r*.56,k%3===0?sun:k%3===1?mid:ink)+'</g>')+dot(0,0,r*.35,k%3===2?sun:ink)+'</g>'});
 } else {
   for(let j=0;j<5;j++){
     let y=135+j*36,top=repeat(22,k=>{let x=k*18;return 'L'+x+' '+(y+Math.cos(j*4+x*.022)*34-rand()*28)});
     art+=path('M0 320'+top+'L360 320Z',j<2?mid:ink,.34+.145*j);
     if(j===1||j===3)art+=repeat(28,k=>pine(k*14,y+10+Math.cos(j*4+k*.308)*34,8+rand()*32,j===1?mid:ink));
   }
   art+=path('M0 296Q100 242 245 290L360 254V320H0Z',i===3?sky:ink);
   art+=repeat(11,k=>pine(12+k*32,300+rand()*28,(k%4===0?120:40)+rand()*73,ink));
   if(i===3)art+=repeat(185,()=>dot(rand()*360,rand()*320,.5+rand()*1.65,sun,.74));
 }
 art+=repeat(580,()=>dot(Math.floor(rand()*360),Math.floor(rand()*320),rand()>.8?.8:.47,rand()>.5?sky:ink,.28));
 return '<svg viewBox="0 0 360 320" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">'+art+'</svg>';
}
const arts=volumes.map((_,i)=>picture(i));
function poster(i){
 let marks='';
 for(let j=0;j<16;j++){
  const t=j/15;
  if(i===1)marks+='<path d="M0 '+(j*18)+'Q66 '+(j*18+68)+' 136 '+(j*18+10)+'T300 '+(j*18+10)+'" stroke="currentColor" fill="none" stroke-width="9"/>';
  if(i===2)marks+='<path d="M-10 '+(j*19+97)+'L150 '+j*19+'L310 '+(j*19+97)+'" stroke="currentColor" fill="none" stroke-width="9"/>';
  if(i===0)marks+='<ellipse transform="rotate('+j*11.25+' 150 150)" cx="150" cy="150" rx="145" ry="44" stroke="currentColor" fill="none" stroke-width="5"/>';
  if(i===3)marks+='<rect x="'+t*117+'" y="'+t*117+'" width="'+(300-t*234)+'" height="'+(300-t*234)+'" transform="rotate('+j*4+' 150 150)" stroke="currentColor" stroke-width="5" fill="none"/>';
 }
 return '<svg viewBox="0 0 300 300" preserveAspectRatio="none">'+marks+'</svg>';
}
const roles=[
 ['canvas','页面底色','Canvas'],['surface','内容底色','Surface'],['primary','主色','Primary'],['accent','强调色','Accent'],
 ['nav','导航底色','Navigation'],['ink','正文','Text'],['muted','辅助文字','Secondary'],['selected','选中','Selection'],
 ['control','控件边界','Control'],['line','分隔线','Divider'],['on-primary','按钮文字','On primary'],['primary-hover','悬停','Hover'],
 ['primary-pressed','按下','Pressed'],['focus','焦点','Focus'],['on-nav','深底文字','On nav'],['nav-accent','深底强调','Nav accent']
];
const saved=new Set();
let mode=0,vol=1,reverse=true,guides=false,manual='',sampleOnly=false,resultsOpen=false,dark=false;
const display=v=>t(v.name,v.title);
const title=()=>t('山海志','Field Journal');
const season=v=>t(v.season+'季号',v.quarter);
const opts=(label,value)=>new Option(label,value);
function renderMenu(){
 $('directions').replaceChildren();$('compact').replaceChildren();
 styles.forEach(([id,cn,eng,pid,desc,info,icon],i)=>{
  const b=document.createElement('button');
  b.type='button';b.dataset.mode=i;
  b.innerHTML='<svg aria-hidden="true" viewBox="0 0 28 28"><path d="'+icon+'" fill="none" stroke="currentColor" stroke-width="1.7"/></svg><span>'+t(cn,eng)+'<small>'+t(eng,cn)+'</small></span>';
  b.onclick=()=>{mode=i;render()};
  $('directions').append(b);$('compact').add(opts(t(cn,eng),i));
 });
 $('note').textContent=t('同一组虚构期刊内容，八种界面设计。手动选色后，切换流派会保留该配色。','Eight interpretations of one fictional journal. Select a palette to keep it across layouts.');
 $('language').textContent=t('English','简体中文');
 $('directionLabel').textContent=t('设计流派','Direction');
 $('paletteLabel').textContent=t('配色','Palette');
 $('tokens').textContent=t('核心色值','Color tokens');
 $('more').textContent=t('更多色值与控件示例','More tokens and sample controls');
 $('palette').replaceChildren(opts('', ''));
 palettes.forEach(([id,cn,eng])=>$('palette').add(opts(t(cn,eng),id)));
 $('palette').value=manual;
}
function render(){
 const [id,cn,eng,auto,desc,info]=styles[mode];
 $('current').textContent=t(cn,eng);
 $('hint').textContent=t(desc,info);
 $('compact').value=mode;
 $('directions').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(mode===i)));
 const c=palettes.find(p=>p[0]===auto);
 $('palette').options[0].textContent=t('跟随流派 · '+c[1],'Auto · '+c[2]);
 $('sample').dataset.ui=manual||auto;
 $('theme').textContent=t('暗色模式','Dark mode');
 $('theme').setAttribute('aria-pressed',String(dark));
 $('stage').dataset.scheme=dark?'dark':'light';
 document.body.classList.toggle('dark',dark);
 $('demo').className=id;
 updatePersonal();renderScreen();renderTokens();renderControls();
}
function renderScreen(focus){
 const v=volumes[vol],demo=$('demo');
 const a=display(v),who=t(v.writer,v.author),where=t(v.region,v.place);
 const caption=who+'　/　'+where+'　'+v.pages+t(' 页',' pp.');
 const lead='<p>'+t(v.copy,v.story)+'</p>';
 const h='<h2>'+a+'</h2>',by='<span class="by">'+caption+'</span>';
 const pic='<div class="plate" aria-hidden="true">'+arts[vol]+'</div>';
 const issue='2026 · '+season(v);
 const rail='<div class="rail"><b>'+title()+'</b><small>'+t('FIELD JOURNAL','QUARTERLY')+'　/　'+v.id+'</small></div>';
 const copy='<div class="copy"><span class="kicker">'+issue+'</span>'+h+lead+by+'</div>';
 const foot='<div class="foot">Vol. '+v.id+' / 04<div class="ctrl"><button data-action="prev">'+t('← 上一期','← Prev')+'</button><button data-action="next">'+t('下一期 →','Next →')+'</button></div></div>';
 const pick=(i,body,cls='')=>'<button class="'+cls+'" data-action="'+i+'" aria-pressed="'+(i===vol)+'">'+body+'</button>';
 const tabs=(seasonal=false)=>'<div class="tabs">'+volumes.map((p,i)=>pick(i,seasonal?season(p):display(p))).join('')+'</div>';
 const span=cells=>cells.map(s=>'<span>'+s+'</span>').join('');
 let markup='';
 switch(demo.className){
  case 'editorial':
   markup=rail+'<div class="spread">'+copy+pic+'</div>'+foot;break;
  case 'minimal':{
   const order=reverse?[3,2,1,0]:[0,1,2,3];
   markup='<div class="head"><h2>'+t('山海志 / 馆藏','Journal archive')+'</h2><button data-action="sort">'+t('按出版时间','Date')+(reverse?' ↓':' ↑')+'</button></div>'+
    '<div class="gridline labels">'+span(t(['期号','专题','出版日期','页数','主笔'],['No.','Title','Date','Pages','Author']))+'</div>'+
    order.map(i=>{const p=volumes[i];return pick(i,span([p.id,display(p),p.date,p.pages,t(p.writer,p.author)]),'gridline')}).join('')+
    '<div class="entry">'+pic+'<div><span class="kicker">'+season(v)+' · '+where+' · '+v.pages+t(' 页',' pp.')+'</span>'+h+lead+'</div></div>';break;
  }
  case 'east-asian':
   markup='<div class="eastBody"><div class="tall">'+h+'<small>'+title()+'</small></div>'+pic+'<div class="copy"><span class="kicker">'+issue+'</span>'+lead+by+'</div></div>'+foot;break;
  case 'industrial':
   markup='<div class="techbar"><b>'+t('山海志 / 出版校样','FIELD / PROOF DESK')+'</b><strong>VOL. '+v.id+'</strong></div>'+
    '<div class="techbody"><nav aria-label="'+t('校样','Proofs')+'">'+volumes.map((p,i)=>pick(i,'<small>'+p.date+'</small><strong>'+p.id+'　'+display(p)+'</strong>')).join('')+
    '</nav><div class="detail"><div class="techmeta"><strong>'+a+'</strong><button data-action="guides" aria-pressed="'+guides+'">'+(guides?t('隐藏安全区','Hide guides'):t('显示安全区','Show guides'))+'</button></div>'+
    (guides?pic.replace('class="plate"','class="plate guides"'):pic)+'<div class="techmeta">'+caption+'</div>'+lead+'</div></div>';break;
  case 'commercial':
   markup=rail+'<div class="spread"><div class="display"><div class="cover">'+title()+pic+'<small>'+issue+'</small></div></div><div class="copy"><span class="kicker">'+t('本季精选','FEATURED')+'</span>'+h+lead+by+
    '<button class="buy" data-action="save" aria-pressed="'+saved.has(vol)+'">'+(saved.has(vol)?t('✓ 已收藏','✓ Saved'):t('加入收藏','Save issue'))+'</button></div></div>'+tabs();break;
  case 'organic':
   markup=rail+'<div class="spread">'+pic+copy+'</div>'+tabs(true);break;
  case 'experimental':
   markup=rail+'<div class="spread"><div class="copy"><div class="number">'+v.id+'</div>'+h+'<span class="by">'+issue+'</span></div><div class="graphic" aria-hidden="true">'+poster(vol)+'</div></div>'+tabs();break;
  case 'futurist':
   markup=rail+'<div class="spread"><div class="orbit">'+pic+'</div>'+copy+'</div>'+foot;break;
 }
 demo.setAttribute('aria-label',title()+' · '+a);
 demo.innerHTML=markup;
 $('reading').textContent=title()+' · '+a+' · '+season(v);
 if(focus)demo.querySelector('[data-action="'+focus+'"]')?.focus({preventScroll:true});
}
$('demo').onclick=event=>{
 const b=event.target.closest('button[data-action]');if(!b)return;
 const k=b.dataset.action;
 if(k==='prev'||k==='next')vol=(vol+(k==='prev'?3:1))%4;
 else if(k==='sort')reverse=!reverse;
 else if(k==='guides')guides=!guides;
 else if(k==='save'){if(saved.has(vol))saved.delete(vol);else saved.add(vol)}
 else if(/^[0-3]$/.test(k))vol=Number(k);
 renderScreen(k);renderResults();
};
async function copyText(value,feedback){
 const m=$('message');
 try{await navigator.clipboard.writeText(value);m.textContent=feedback}
 catch{
  m.textContent=value;
  const range=document.createRange();range.selectNodeContents(m);
  const s=window.getSelection();s.removeAllRanges();s.addRange(range);
 }
}
function renderTokens(){
 const style=getComputedStyle($('stage'));
 const resolve=key=>style.getPropertyValue('--'+key).trim();
 $('chips').replaceChildren();$('extra').replaceChildren();$('message').textContent=t('点击色块复制色值','Click to copy');
 $('copyAll').textContent=t('复制全部 CSS','Copy all CSS');
 $('copyAll').onclick=()=>{
  const css=':root {\n'+roles.map(([key])=>'  --'+key+': '+resolve(key)+';').join('\n')+'\n}';
  copyText(css,t('已复制全部 16 个变量','Copied 16 variables'));
 };
 roles.forEach(([key,zh,eng],i)=>{
  const b=document.createElement('button'),hex=resolve(key);
  b.type='button';b.className='chip';b.style.setProperty('--tone',hex);
  b.innerHTML='<i></i>'+t(zh,eng)+'<code>'+hex+'</code>';
  b.title='--'+key;
  b.setAttribute('aria-label',t('复制 ','Copy ')+t(zh,eng)+' --'+key+' '+hex);
  b.onclick=()=>copyText(hex,t('已复制 ','Copied ')+hex);
  $(i<7?'chips':'extra').append(b);
 });
}
function renderResults(){
 if(!resultsOpen)return;
 const found=volumes.filter((v,i)=>!sampleOnly||saved.has(i));
 $('result').textContent=found.length?found.map(display).join(' · '):t('尚无收藏，可在现代商业样例中添加。','Save an issue in the Commercial example first.');
}
function renderControls(){
 $('states').replaceChildren();
 for(const [role,zh,eng] of [['success','✓ 成功','✓ Success'],['warning','! 待复核','! Review'],['danger','× 失败','× Failed'],['info','ⓘ 提示','ⓘ Info'],['disabled','— 不可用','— Unavailable']]){
  const s=document.createElement('span');
  s.textContent=t(zh,eng);s.style.color='var(--'+role+')';s.style.background='var(--'+role+'-bg)';
  $('states').append(s);
 }
 $('controls').innerHTML='<label><input type="checkbox" id="filter">'+t('仅看收藏','Saved only')+'</label><button type="button" id="apply">'+t('查看结果','Show results')+'</button><output id="result" for="filter" aria-live="polite"></output>';
 $('filter').checked=sampleOnly;
 $('filter').onchange=()=>{sampleOnly=$('filter').checked;renderResults()};
 $('apply').onclick=()=>{resultsOpen=true;renderResults()};
 renderResults();
}
$('theme').onclick=()=>{dark=!dark;render()};
$('language').onclick=()=>{document.documentElement.lang=t('en','zh-CN');renderMenu();render()};
$('palette').onchange=()=>{manual=$('palette').value;render()};
$('compact').onchange=()=>{mode=+$('compact').value;render()};
renderMenu();render();
