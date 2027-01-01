(function(){
const $=s=>document.querySelector(s),H=document.documentElement,zh=()=>H.lang!=='en',t=s=>s.split('|')[zh()?0:1],by={};LASA.forEach(d=>by[d.id]=d);
const phone=()=>innerWidth<=760,save=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const named=LASA.filter(d=>d.k==='named').length;
const UI={title:'菲律宾美食起源地图|Where Filipino food began',sub:`${LASA.length} 道菜，从哪里来，谁做出来的|${LASA.length} dishes and the people behind them`,search:'搜索菜名、地名或人名|Search dish, place or person',all:'全部|All',main:'正餐|Meals',snack:'小吃|Snacks',sweet:'甜点|Sweets',maker:'有创始人|Creators',L:'吕宋与巴拉望|Luzon and Palawan',V:'米沙鄢群岛|Visayas',M:'棉兰老岛与苏禄|Mindanao and Sulu',none:'没有找到|No matches',noneS:'换个菜名、省份或人名试试。|Try another dish, province or name.',clear:'清除筛选|Clear filters',back:'全部菜|All dishes',story:'来历|Story',cook:'做法|Recipe',founder:'创始人|Creator',open:'说法不一|Origins disputed',folk:'没有单一发明者|No single inventor',why:'灵感与由来|How it came about',src:'资料来源|Sources',ing:'食材|Ingredients',steps:'步骤|Method',note:'家常做法，按常见配方整理，咸淡火候请自己微调。|A home version based on common recipes. Adjust seasoning and heat to taste.',near:'附近的味道|Nearby',approx:'位置为示意|Approximate',see:'在地图上看|Show on map',light:'切换到浅色|Switch to light',dark:'切换到深色|Switch to dark',zin:'放大|Zoom in',zout:'缩小|Zoom out',zhome:'看全国|Whole country',qx:'清除搜索|Clear search',grab:'展开或收起面板|Expand or collapse panel',map:'菲律宾美食地图|Map of Filipino food',cats:'分类|Category',photo:'摄影|Photo',crop:'已裁切|cropped',
foot:'多数传统菜没有单一发明者，页面会直接写明。有争议的起源会列出不同说法，每道菜都附资料来源，整理于 2027 年 1 月。<br>省界：<a href="https://github.com/faeldon/philippines-json-maps" target="_blank" rel="noopener">philippines-json-maps</a>（MIT），轮廓经过圆润处理。邻国海岸：Natural Earth。<br>照片：来自维基共享资源和 Flickr 的开放授权作品，作者见各菜品页。|Most traditional dishes have no single inventor, and the page says so. Disputed origins list the competing accounts, and every dish cites its sources. Compiled January 2027.<br>Provinces: <a href="https://github.com/faeldon/philippines-json-maps" target="_blank" rel="noopener">philippines-json-maps</a> (MIT), softened for style. Nearby coastlines: Natural Earth.<br>Photos: Wikimedia Commons and Flickr under open licences, credited on each dish page.'};
const u=k=>t(UI[k]);
const I={person:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4.5 20c.8-4 3.700-6 7.500-6s6.700 2 7.500 6"/></svg>',pin:'<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.200-7-11.500a7 7 0 0 1 14 0C19 14.800 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.500"/></svg>',time:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/></svg>',out:'<svg viewBox="0 0 24 24"><path d="M8 16 17 7M9 7h8v8"/></svg>',ok:'<svg viewBox="0 0 24 24"><path d="m5 12.500 4.500 4.500L19 7.500"/></svg>'};
const nm=d=>{const n=d.n.split('|');return zh()?[n[1],n[0]]:[n[0],n[2]]};
const small=id=>`photos/s/${id}.jpg`;
const dish=d=>`<span class="dish" style="flex:none"><img alt="" loading="lazy" decoding="async" src="${small(d.id)}"></span>`;
let cat='all',q='',cur=null,tab='story',focusRow=null;const done={};

/* ---- 列表 */
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const hay={};LASA.forEach(d=>{const p=(MAP_PROV=>MAP_PROV?MAP_PROV.n+' '+MAP_PROV.z:'')(LASA_GEO.prov.find(p=>p.n===d.prov));hay[d.id]=norm([d.n,d.p,d.by||'',p].join(' '))});
const hits=()=>LASA.filter(d=>(cat==='all'||(cat==='maker'?d.k==='named':d.c===cat))&&norm(q).split(/\s+/).every(w=>hay[d.id].includes(w)));
function rows(){const h=hits();$('#rows').innerHTML=h.length?['L','V','M'].map(r=>{const a=h.filter(d=>d.r===r);return a.length?`<h2>${u(r)}</h2>`+a.map(d=>{const n=nm(d),s=cat==='maker'?t(d.by)+' · '+t(d.p):(zh()?n[1]:n[1])+' · '+t(d.p);return `<button class="row" data-id="${d.id}">${dish(d)}<span><b>${n[0]}</b><small>${s}</small></span></button>`}).join(''):''}).join('')+`<div class="foot">${u('foot')}</div>`:`<div class="empty"><b>${u('none')}</b>${u('noneS')}<br><button id="clr">${u('clear')}</button></div>`;MAP.filter(new Set(h.map(d=>d.id)))}
function seg(el,role){const a=el.querySelector(`[${role}=true]`),i=el.querySelector('i');if(a&&i&&a.offsetWidth){i.style.width=a.offsetWidth+'px';i.style.transform=`translateX(${a.offsetLeft-2}px)`}}
function cats(){$('#cats').innerHTML='<i></i>'+['all','main','snack','sweet','maker'].map(c=>`<button role="radio" data-c="${c}" aria-checked="${c===cat}" tabindex="${c===cat?0:-1}">${u(c)}</button>`).join('');seg($('#cats'),'aria-checked')}
function setCat(c){cat=c;document.querySelectorAll('#cats button').forEach(b=>{b.setAttribute('aria-checked',b.dataset.c===c);b.tabIndex=b.dataset.c===c?0:-1});seg($('#cats'),'aria-checked');rows();$('#rows').scrollTop=0}

/* ---- 详情 */
const initials=s=>s.replace(/（.*|\(.*/,'').replace(/^The /,'').split(/\s+/).filter(w=>/^[A-ZÀ-Ž]/.test(w)).map(w=>w[0]).filter((c,i,a)=>i===0||i===a.length-1).join('');
function ck(d,k,i,s){const key=d.id+k+i;return `<button class="ck ${k}" data-k="${key}" aria-pressed="${!!done[key]}"><u>${k==='st'?i+1:''}${I.ok}</u><span>${esc(t(s))}</span></button>`}
const shot=d=>{const p=PHOTO[d.id];return `<figcaption>${p.note?`<b>${esc(t(p.note))}</b>`:''}<span>${u('photo')} <a href="${p.pg}" target="_blank" rel="noopener">${esc(p.by)}</a> · ${p.licu?`<a href="${p.licu}" target="_blank" rel="noopener">${p.lic}</a>`:p.lic} · ${u('crop')}</span></figcaption>`};
function detail(d){const n=nm(d),near=LASA.filter(x=>x!==d).sort((a,b)=>dist(a,d)-dist(b,d)).slice(0,3);
 $('#dtitle').textContent=n[0];$('#dbody').innerHTML=`<figure class="hero"><img src="photos/${d.id}.jpg" width="800" height="600" alt="${esc(PHOTO[d.id].note?t(PHOTO[d.id].note):n[0])}">${shot(d)}</figure>
<h2 tabindex="-1" id="dh">${n[0]}</h2><div class="alt">${n[1]}</div><p class="tag">${esc(t(d.t))}</p>
<div class="meta"><button id="loc">${I.pin}<span>${t(d.p)}${d.ap?` <small>${u('approx')}</small>`:''}</span><i>${u('see')}</i></button><div>${I.time}<span>${t(d.yr)}</span></div></div>
<div class="seg" id="tabs" role="tablist"><i></i><button role="tab" data-v="story" aria-controls="p-story">${u('story')}</button><button role="tab" data-v="cook" aria-controls="p-cook">${u('cook')}</button></div>
<div class="tabp" id="p-story" role="tabpanel">${d.k==='named'?`<div class="maker"><div class="av" aria-hidden="true">${initials(d.by.split('|')[1])}</div><div><small>${u('founder')}</small><b>${esc(t(d.by))}</b></div></div>`:`<h3 style="margin-top:0">${u(d.k)}</h3>`}<p>${esc(t(d.who))}</p>
<h3>${u('why')}</h3><p>${esc(t(d.why))}</p><h3>${u('src')}</h3><div class="links">${d.src.map(s=>{const[a,b]=s.split('|');return `<a href="${b}" target="_blank" rel="noopener">${a}${I.out}</a>`}).join('')}</div></div>
<div class="tabp" id="p-cook" role="tabpanel"><div class="sv">${t(d.sv)}</div><h3>${u('ing')}</h3>${d.ing.map((s,i)=>ck(d,'ing',i,s)).join('')}<h3>${u('steps')}</h3>${d.st.map((s,i)=>ck(d,'st',i,s)).join('')}<p class="note">${u('note')}</p></div>
<h3>${u('near')}</h3><div class="near">${near.map(x=>`<button data-id="${x.id}">${dish(x)}${nm(x)[0].split(' / ')[0]}</button>`).join('')}</div>`;setTab(tab)}
const dist=(a,b)=>((a.ll[0]-b.ll[0])*.97)**2+(a.ll[1]-b.ll[1])**2;
function setTab(v){tab=v;document.querySelectorAll('#tabs button').forEach(b=>{b.setAttribute('aria-selected',b.dataset.v===v);b.tabIndex=b.dataset.v===v?0:-1});$('#p-story').hidden=v!=='story';$('#p-cook').hidden=v!=='cook';seg($('#tabs'),'aria-selected')}
function render(){const id=location.hash.replace(/^#\/?/,''),d=by[id]||null,was=cur;cur=d;$('#list').inert=!!d;$('#detail').inert=!d;
 if(d){if(d!==was)tab='story';detail(d);$('#dbody').scrollTop=0;$('#dnav').classList.remove('on');document.title=nm(d)[0]+' · Lasa';if(phone()&&(det===0||!was))snap(1);MAP.select(d.id);MAP.focus(d.ll);if(was!==d)setTimeout(()=>{if(cur===d&&!phone())$('#dh').focus({preventScroll:true})},60)}
 else{document.title='Lasa · '+u('title');MAP.select(null);if(was){const r=document.querySelector(`.row[data-id="${was.id}"]`);if(r&&!phone())r.focus({preventScroll:true})}}}
const open=id=>{if(cur&&cur.id===id)return MAP.focus(cur.ll);history.pushState({in:1},'','#/'+id);render()};
const close=()=>{history.pushState({},'',location.pathname+location.search);render()};
MAP.onpick=open;

/* ---- 手机底部面板：三段停靠 */
let det=0;const P=$('#panel'),ht=()=>innerHeight-54,stops=()=>[ht()-136,Math.round(ht()-innerHeight*.5),0];
function snap(i){det=i;if(!phone())return H.style.removeProperty('--sheet');H.style.setProperty('--sheet',stops()[i]+'px')}
MAP.sheet=()=>phone()?ht()-stops()[det]:0;
(function(){let y0=null,s0,last,v,moved,live;const down=e=>{if(!phone()||e.button>0||e.target.closest('input,#back,#cats,#qx'))return;y0=e.clientY;s0=stops()[det];last=[e.timeStamp,y0];v=0;moved=false;live=e.pointerId};
 const mv=e=>{if(y0===null||e.pointerId!==live)return;const dy=e.clientY-y0;if(!moved&&Math.abs(dy)<5)return;if(!moved){moved=true;P.classList.add('drag')}let y=s0+dy;if(y<0)y=-Math.sqrt(-y)*2;y=Math.min(y,stops()[0]+20);H.style.setProperty('--sheet',y+'px');const dt=e.timeStamp-last[0];if(dt>0)v=.6*v+.4*(e.clientY-last[1])/dt;last=[e.timeStamp,e.clientY]};
 const up=e=>{if(y0===null||e.pointerId!==live)return;y0=null;P.classList.remove('drag');if(!moved)return;const at=parseFloat(H.style.getPropertyValue('--sheet'))+v*180,s=stops();snap(s.reduce((b,x,i)=>Math.abs(x-at)<Math.abs(s[b]-at)?i:b,0));const c=x=>{x.stopPropagation();x.preventDefault()};P.addEventListener('click',c,{capture:true,once:true});setTimeout(()=>P.removeEventListener('click',c,{capture:true}),60)};
 ['#grab','#lhead','#dnav'].forEach(s=>{$(s).addEventListener('pointerdown',down)});addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up);
 $('#grabb').onclick=()=>snap(det===2?1:2)})();

/* ---- 语言、外观 */
function chrome(){$('#title').textContent=u('title');$('#sub').textContent=u('sub');$('#q').placeholder=u('search');$('#q').setAttribute('aria-label',u('search'));$('#back span').textContent=u('back');$('#blang').textContent=zh()?'EN':'中文';$('#blang').setAttribute('aria-label',zh()?'Switch to English':'切换到中文');$('#blang').lang=zh()?'en':'zh-CN';
 const th=H.dataset.theme==='dark';[['#btheme',th?'light':'dark'],['#zin','zin'],['#zout','zout'],['#zhome','zhome'],['#qx','qx'],['#grabb','grab']].forEach(([s,k])=>{$(s).setAttribute('aria-label',u(k));if(s!=='#grabb')$(s).title=u(k)});$('#cats').setAttribute('aria-label',u('cats'));$('.maplibregl-canvas')&&$('.maplibregl-canvas').setAttribute('aria-label',u('map'));$('meta[name=theme-color]').content=th?'#15252d':'#cfe9f0';cats()}
$('#blang').onclick=()=>{H.lang=zh()?'en':'zh-CN';save('lasa-lang',zh()?'zh':'en');chrome();rows();MAP.lang();if(cur){const s=$('#dbody').scrollTop,k=tab;detail(cur);setTab(k);$('#dbody').scrollTop=s;document.title=nm(cur)[0]+' · Lasa'}else document.title='Lasa · '+u('title')};
const theme=v=>{H.dataset.theme=v;MAP.theme();chrome()};
$('#btheme').onclick=()=>{const v=H.dataset.theme==='dark'?'light':'dark';save('lasa-theme',v);theme(v)};
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',e=>{let s;try{s=localStorage.getItem('lasa-theme')}catch(x){}if(!s)theme(e.matches?'dark':'light')});

/* ---- 事件 */
$('#zin').onclick=()=>MAP.zoom(1);$('#zout').onclick=()=>MAP.zoom(-1);$('#zhome').onclick=()=>MAP.home();
$('#rows').onclick=e=>{const r=e.target.closest('.row');if(r)open(r.dataset.id);else if(e.target.id==='clr'){q=$('#q').value='';$('#qx').hidden=true;setCat('all')}};
$('#cats').onclick=e=>{const b=e.target.closest('button');if(b)setCat(b.dataset.c)};
const arrows=(el,sel,fn)=>el.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(!k||!e.target.matches(sel))return;e.preventDefault();const a=[...el.querySelectorAll(sel)],b=a[(a.indexOf(e.target)+k+a.length)%a.length];fn(b);b.focus()});
arrows($('#cats'),'#cats button',b=>setCat(b.dataset.c));arrows($('#dbody'),'#tabs button',b=>setTab(b.dataset.v));
$('#q').oninput=()=>{q=$('#q').value.trim();$('#qx').hidden=!q;rows();$('#rows').scrollTop=0};$('#q').onfocus=()=>{if(phone())snap(2)};
$('#qx').onclick=()=>{q=$('#q').value='';$('#qx').hidden=true;rows();$('#q').focus()};
$('#back').onclick=close;
$('#dbody').onclick=e=>{const c=e.target.closest('.ck'),b=e.target.closest('[data-v]'),n=e.target.closest('.near button');
 if(c){const k=c.dataset.k;done[k]=!done[k];c.setAttribute('aria-pressed',done[k])}else if(b)setTab(b.dataset.v);else if(n)open(n.dataset.id);else if(e.target.closest('#loc')){if(phone())snap(1);MAP.focus(cur.ll)}};
$('#rows').addEventListener('scroll',()=>$('#lhead').classList.toggle('on',$('#rows').scrollTop>4),{passive:true});
$('#dbody').addEventListener('scroll',()=>$('#dnav').classList.toggle('on',$('#dh').getBoundingClientRect().bottom<$('#dbody').getBoundingClientRect().top+4),{passive:true});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(e.target.id==='q'&&q)$('#qx').click();else if(cur)close()}else if(e.key==='/'&&!cur&&!/INPUT/.test(e.target.tagName)){e.preventDefault();$('#q').focus()}});
addEventListener('popstate',render);let rw=innerWidth;addEventListener('resize',()=>{snap(det);seg($('#cats'),'aria-checked');if(cur)seg($('#tabs'),'aria-selected');if((rw>760)!==(innerWidth>760)&&!cur)MAP.home();rw=innerWidth});

snap(0);MAP.init();chrome();rows();render();setTimeout(()=>document.body.classList.remove('init'),350);
document.fonts&&document.fonts.ready.then(()=>seg($('#cats'),'aria-checked'));
})();
