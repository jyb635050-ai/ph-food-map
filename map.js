/* 地图：卡通陆地、装饰、盘子图钉 */
window.MAP=(function(){
const M={},G=LASA_GEO,dark=()=>document.documentElement.dataset.theme==='dark',zh=()=>document.documentElement.lang!=='en';
const still=matchMedia('(prefers-reduced-motion:reduce)'),phone=()=>innerWidth<=760;
const PAL=()=>dark()?{sea:'#15252d',sh2:'#1b303a',sh1:'#213b46',edge:'#22332a',land:'#3d5443',line:'#4b6551',near:'#1d3038',hi:'#6d5a96',hov:'#4a6650',tx:'#dfe9df',halo:'rgba(38,54,43,.95)'}
 :{sea:'#cfe9f0',sh2:'#c0e2eb',sh1:'#def3f5',edge:'#a9c78f',land:'#e4f0d3',line:'#d1e1bb',near:'#c3dfe5',hi:'#d9c8f0',hov:'#d6e8be',tx:'#55704a',halo:'rgba(238,246,226,.95)'};
const ring=a=>{const o=[];for(let i=0;i<a.length;i+=2)o.push([a[i],a[i+1]]);const f=o[0],l=o[o.length-1];if(f[0]!==l[0]||f[1]!==l[1])o.push(f);return o};
const area=r=>{let s=0;for(let i=1;i<r.length;i++)s+=r[i-1][0]*r[i][1]-r[i][0]*r[i-1][1];return Math.abs(s)/2};
const inside=(x,y,r)=>{let c=false;for(let i=1;i<r.length;i++){const[a,b]=r[i-1],[d,e]=r[i];if((b>y)!==(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};
const provs=G.prov.map(p=>({id:p.id,n:p.n,z:p.z,r:p.p.map(ring)}));
const fc=f=>({type:'FeatureCollection',features:f});
// 每道菜属于哪个省（用来点亮）。圆润过的海岸线可能把港口切到海里，所以找不到时取最近的
LASA.forEach(d=>{let h=provs.find(p=>p.r.some(r=>inside(d.ll[0],d.ll[1],r)));if(!h){let b=9;provs.forEach(p=>p.r.forEach(r=>r.forEach(q=>{const k=(q[0]-d.ll[0])**2+(q[1]-d.ll[1])**2;if(k<b){b=k;h=p}})))}d.prov=h.n});
const DEC=[['boat',119.0,16.9,1],['boat',124.5,15.2,.85],['boat',119.3,11.9,.8],['boat',127.6,9.4,.9],['whale',126.6,13.1,1.2],['whale',118.9,7.6,1],['turtle',120.6,8.6,.8],['turtle',123.1,19.2,.8],['volcano',125.27,6.98,1],['terrace',121.06,16.9,.9],['palm',121.5,15.75,.8],['palm',117.95,8.95,.75],['palm',125.35,11.95,.8],['palm',126.2,7.6,.75],['pine',124.95,7.95,.75],['pine',121.9,16.75,.7],['buff',121.0,12.95,.85],['palm',122.6,7.75,.7]];
const WAV=[[117.6,14.5],[118.2,18.6],[120.2,19.6],[124.2,17.8],[126.3,16.4],[123.2,16],[118.4,13.2],[116.8,11.4],[127.6,11.6],[126.9,15],[120.9,10.1],[119.6,9.3],[122.1,9.2],[118.2,6.1],[123.1,5.9],[127.5,7.6],[124,4.6],[119.9,4.4],[117.2,16.6],[125.6,19],[123.9,10.9],[116.2,8.4]];
let map,pins=[],sel=null,lastZ=null,ready=false;
function style(){const c=PAL();return{version:8,sources:{
 land:{type:'geojson',data:fc([{type:'Feature',properties:{},geometry:{type:'MultiPolygon',coordinates:provs.flatMap(p=>p.r.map(r=>[r]))}}])},
 prov:{type:'geojson',promoteId:'n',data:fc(provs.map(p=>({type:'Feature',properties:{n:p.n},geometry:{type:'MultiPolygon',coordinates:p.r.map(r=>[r])}})))},
 near:{type:'geojson',data:fc(G.near.map(a=>({type:'Feature',properties:{},geometry:{type:'Polygon',coordinates:[ring(a)]}})))},
 dec:{type:'geojson',data:fc(DEC.map(d=>({type:'Feature',properties:{i:d[0],s:d[3]},geometry:{type:'Point',coordinates:[d[1],d[2]]}})).concat(WAV.map(w=>({type:'Feature',properties:{i:'wave',s:.6},geometry:{type:'Point',coordinates:w}}))))},
 lab:{type:'geojson',data:fc(provs.filter((p,i)=>provs.findIndex(q=>q.n===p.n)===i).map(p=>{const r=p.r.slice().sort((a,b)=>area(b)-area(a))[0];let x=0,y=0,A=0;for(let i=1;i<r.length;i++){const k=r[i-1][0]*r[i][1]-r[i][0]*r[i-1][1];A+=k;x+=(r[i-1][0]+r[i][0])*k;y+=(r[i-1][1]+r[i][1])*k}return{type:'Feature',properties:{n:p.n},geometry:{type:'Point',coordinates:[x/(3*A),y/(3*A)]}}}))}},
 layers:[{id:'bg',type:'background',paint:{'background-color':c.sea}},
 {id:'near',type:'fill',source:'near',paint:{'fill-color':c.near}},
 {id:'sh2',type:'line',source:'land',layout:{'line-join':'round'},paint:{'line-color':c.sh2,'line-width':['interpolate',['exponential',1.6],['zoom'],5,26,8,80,12,160]}},
 {id:'sh1',type:'line',source:'land',layout:{'line-join':'round'},paint:{'line-color':c.sh1,'line-width':['interpolate',['exponential',1.6],['zoom'],5,12,8,34,12,70]}},
 {id:'edge',type:'fill',source:'land',paint:{'fill-color':c.edge,'fill-translate':[0,4],'fill-antialias':true}},
 {id:'edgel',type:'line',source:'land',layout:{'line-join':'round'},paint:{'line-color':c.edge,'line-width':3,'line-translate':[0,4]}},
 {id:'landl',type:'line',source:'land',layout:{'line-join':'round'},paint:{'line-color':c.land,'line-width':3}},
 {id:'land',type:'fill',source:'prov',paint:{'fill-color':['case',['boolean',['feature-state','sel'],false],c.hi,c.land]}},
 {id:'pl',type:'line',source:'prov',layout:{'line-join':'round'},paint:{'line-color':c.line,'line-width':['interpolate',['linear'],['zoom'],5,.8,8,2.4,12,7]}}]}}
function paint(){if(!ready)return;const c=PAL(),s=(l,k,v)=>map.setPaintProperty(l,k,v);s('bg','background-color',c.sea);s('near','fill-color',c.near);s('sh2','line-color',c.sh2);s('sh1','line-color',c.sh1);s('edge','fill-color',c.edge);s('edgel','line-color',c.edge);s('landl','line-color',c.land);s('land','fill-color',['case',['boolean',['feature-state','sel'],false],c.hi,c.land]);s('pl','line-color',c.line);if(map.getLayer('dec'))s('dec','icon-opacity',op());names()}
function names(){const c=PAL();provs.forEach(p=>{const t=zh()?p.z:p.n,k='n-'+p.n,cv=document.createElement('canvas'),x=cv.getContext('2d'),f='600 26px -apple-system,"PingFang SC",sans-serif';x.font=f;cv.width=Math.ceil(x.measureText(t).width)+20;cv.height=44;x.font=f;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.strokeStyle=c.halo;x.lineWidth=7;x.strokeText(t,cv.width/2,22);x.fillStyle=c.tx;x.fillText(t,cv.width/2,22);const im=x.getImageData(0,0,cv.width,44);if(map.hasImage(k))map.removeImage(k);map.addImage(k,im,{pixelRatio:2})});
 if(map.getLayer('lab'))map.removeLayer('lab');map.addLayer({id:'lab',type:'symbol',source:'lab',minzoom:6.8,layout:{'icon-image':['concat','n-',['get','n']],'icon-padding':6},paint:{'icon-opacity':['interpolate',['linear'],['zoom'],6.8,0,7.3,.9]}});hideLab()}
const op=()=>['interpolate',['linear'],['zoom'],6.9,dark()?.72:1,7.6,0];
const img=(k,src)=>new Promise(r=>{const i=new Image(160,160);i.onload=()=>{const c=document.createElement('canvas');c.width=c.height=160;c.getContext('2d').drawImage(i,0,0,160,160);if(!map.hasImage(k))map.addImage(k,c.getContext('2d').getImageData(0,0,160,160),{pixelRatio:3});r()};i.onerror=r;i.src=src});
const WSVG='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="160" height="160"><path d="M8 46q10-12 21 0t21 0 21 0 21 0M30 64q10-12 21 0t21 0" fill="none" stroke="#8cc3d1" stroke-width="5" stroke-linecap="round"/></svg>');
/* ---- 图钉：太近的自动叠成一盘，右上角显示数量 */
const rank={sisig:1,bulalo:1,lechon:1,batchoy:1,inasal:1,halohalo:1,adobo:2,laing:2,ubejam:2,empanada:2,uvud:2,batilpatung:2,chaolong:2,curacha:2,piaparan:2,kinilaw:2,pastel:2,binagol:2,silvanas:2,choriburger:2,tiyulaitum:2,pastil:2,habhab:2,peanutkisses:3,pichipichi:2,hopia:3,bibingka:3,pinikpikan:2,viganlongganisa:3,sannicolas:3,tupig:3,cabagan:3,tulingan:3,rosquillos:2,kalamay:2,tunapanga:2,sinuglaw:3,moron:3,siliicecream:3,guapplepie:3,sansrival:3,palapa:3};
function pin(d){const e=document.createElement('button');e.className='pin';e.type='button';e.innerHTML='<div class="in"><div class="pl"><img alt="" draggable="false" src="photos/s/'+d.id+'.jpg"></div><span class="ct"></span><span class="lb"></span></div>';
 const p={d,e,lb:e.querySelector('.lb'),ct:e.querySelector('.ct'),mk:null,kids:[],on:true,show:true};
 e.addEventListener('click',ev=>{ev.stopPropagation();if(p.kids.length)M.fit([p,...p.kids].map(k=>k.d.ll),12.6);else M.onpick(d.id)});
 p.mk=new maplibregl.Marker({element:e,anchor:'center'}).setLngLat(d.ll).addTo(map);return p}
function group(force){const z=map.getZoom();if(!force&&lastZ!==null&&Math.abs(z-lastZ)<.12)return;lastZ=z;const k=512*Math.pow(2,z)/360,sm=z<6.1,W=phone()?(sm?42:54):(sm?48:62),H=phone()?(sm?44:60):(sm?50:70);document.getElementById('map').classList.toggle('small',sm);
 const xy=p=>{const[a,b]=p.d.ll;return[a*k,Math.log(Math.tan(Math.PI/4+b*Math.PI/360))*180/Math.PI*k]};
 const L=[];pins.forEach(p=>{p.kids=[]});
 pins.filter(p=>p.show).sort((a,b)=>(b.d.id===sel)-(a.d.id===sel)||(rank[a.d.id]||5)-(rank[b.d.id]||5)).forEach(p=>{const[x,y]=xy(p);let best=null,bd=1e9;L.forEach(l=>{const dx=Math.abs(l.x-x)/W,dy=Math.abs(l.y-y)/H;if(dx<1&&dy<1){const q=dx*dx+dy*dy;if(q<bd){bd=q;best=l}}});if(best){if(best.p.d.id!==sel||!sel)best.p.kids.push(p);p.on=false}else{p.on=true;L.push({p,x,y})}});
 pins.forEach(p=>{const off=!p.on||!p.show;p.e.classList.toggle('off',off);p.e.tabIndex=off?-1:0;p.e.setAttribute('aria-hidden',off);p.ct.textContent=p.kids.length?p.kids.length+1:'';label(p)});
 const R=sm?24:30,bx=[];L.forEach(l=>{const w=l.p.lb.textContent.split('').reduce((a,c)=>a+(c>'\u2e80'?12.5:7),0)/2+3,t=-l.y+R-2,b={a:l.x-w,b:l.x+w,t,u:t+17};const hit=bx.some(o=>o.a<b.b&&o.b>b.a&&o.t<b.u&&o.u>b.t)||L.some(o=>o!==l&&Math.abs(o.x-l.x)<w+R-4&&-o.y-R<b.u&&-o.y+R>b.t+1);l.p.lb.style.visibility=hit?'hidden':'';if(!hit)bx.push(b)});
 document.getElementById('map').classList.toggle('zoomed',z>6.9)}
function label(p){const n=p.d.n.split('|'),t=zh()?n[1]:n[0].split(' / ')[0];p.lb.textContent=t;p.e.setAttribute('aria-label',p.kids.length?(zh()?t+' 等 '+(p.kids.length+1)+' 道菜，放大查看':t+' and '+p.kids.length+' more, zoom in'):t)}
/* ---- 镜头 */
M.sheet=()=>0;
const pad=()=>phone()?{left:34,right:34,top:74,bottom:Math.min(M.sheet(),innerHeight*.56)+54}:{left:document.getElementById('panel').offsetWidth+70,right:80,top:60,bottom:72};
const go=(c,z,o)=>{const d=still.matches||(o&&o.jump)?0:Math.min(1500,620+Math.abs(map.getZoom()-z)*190);d?map.flyTo({center:c,zoom:z,duration:d,curve:1.25,essential:true,easing:t=>1-Math.pow(1-t,3.4)}):map.jumpTo({center:c,zoom:z})};
M.fit=(ll,max,o)=>{const x=ll.map(p=>p[0]),y=ll.map(p=>p[1]),c=map.cameraForBounds([[Math.min(...x),Math.min(...y)],[Math.max(...x),Math.max(...y)]],{padding:pad(),maxZoom:max||12});if(c)go(c.center,c.zoom,o)};
M.home=o=>M.fit([[117.6,5.1],[126.5,20.7]],12,o);
M.focus=ll=>{const z=Math.max(map.getZoom(),8.2),p=pad(),s=512*Math.pow(2,z)/360,rad=Math.PI/180,my=v=>Math.log(Math.tan(Math.PI/4+v*rad/2))/rad;const dx=(p.left-p.right)/2,dy=(p.top-p.bottom)/2;const y=my(ll[1])+dy/s;go([ll[0]-dx/s,(2*Math.atan(Math.exp(y*rad))-Math.PI/2)/rad],z)};
const hideLab=()=>{if(ready&&map.getLayer('lab'))map.setFilter('lab',['!=',['get','n'],sel?LASA.find(d=>d.id===sel).prov:''])};
M.select=id=>{if(sel){const o=pins.find(p=>p.d.id===sel);o.e.classList.remove('sel');if(ready)map.setFeatureState({source:'prov',id:o.d.prov},{sel:false})}sel=id;if(id){const p=pins.find(p=>p.d.id===id);p.e.classList.add('sel');if(ready)map.setFeatureState({source:'prov',id:p.d.prov},{sel:true})}hideLab();group(true)};
M.filter=ids=>{pins.forEach(p=>p.show=ids.has(p.d.id));group(true)};
M.zoom=d=>map.easeTo({zoom:map.getZoom()+d,duration:still.matches?0:320,padding:{}});
M.theme=paint;M.lang=()=>{pins.forEach(label);isl();if(ready)names()};
const IS=[['吕宋','LUZON',123.75,17.45],['米沙鄢','VISAYAS',127.9,11.5],['棉兰老','MINDANAO',128,6.3]];let im=[];
function isl(){im.forEach((e,i)=>e.textContent=IS[i][zh()?0:1])}
M.init=cb=>{map=M.map=new maplibregl.Map({container:'map',style:style(),center:[121.5,12.6],zoom:5,minZoom:3.6,maxZoom:13.5,maxBounds:[[80,-42],[164,56]],attributionControl:false,dragRotate:false,pitchWithRotate:false,touchPitch:false,fadeDuration:150});
 map.touchZoomRotate.disableRotation();map.keyboard.disableRotation();
 IS.forEach(s=>{const w=document.createElement('div'),e=document.createElement('div');e.className='isl';w.style.pointerEvents='none';w.append(e);im.push(e);new maplibregl.Marker({element:w}).setLngLat([s[2],s[3]]).addTo(map)});isl();
 pins=LASA.map(pin);M.home({jump:1});group(true);map.on('zoom',()=>group());map.on('zoomend',()=>group(true));map.on('click',()=>M.onblank&&M.onblank());
 map.on('load',async()=>{ready=true;if(sel)map.setFeatureState({source:'prov',id:pins.find(p=>p.d.id===sel).d.prov},{sel:true});await Promise.all(ART.decor.map(k=>img(k,ART.duri(k))).concat(img('wave',WSVG)));map.addLayer({id:'dec',type:'symbol',source:'dec',maxzoom:7.6,layout:{'icon-image':['get','i'],'icon-size':['interpolate',['linear'],['zoom'],4,['*',.45,['get','s']],6,['*',.8,['get','s']],9,['*',1.5,['get','s']]],'icon-allow-overlap':true,'icon-ignore-placement':true},paint:{'icon-opacity':op()}});paint()});cb&&cb()};
return M})();
