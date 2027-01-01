// 地图上的装饰插画（船、鲸、海龟、椰子树……）
(function(){
const O='#4a2f2b';
const R=(x,y,w,h,r,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const E=(x,y,a,b,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const C=(x,y,r,f,e='')=>E(x,y,r,r,f,e);
const P=(d,f='none',e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const N='stroke="none"';
const L=(d,c,w=3)=>P(d,'none',`stroke="${c}" stroke-width="${w}"`);
const ol=(d,c,w)=>L(d,O,w+4)+L(d,c,w);                     // 带描边的粗线
const DK={
boat:P('M12 60H88Q82 78 66 80H34Q18 78 12 60Z','#fff')+P('M12 60H88L86 66H14Z','#ef5a3c')+ol('M6 86H30M70 86H94','#e9c58c',3)+L('M24 62L16 84M76 62l8 22',O,2.6)+L('M50 60V16',O,3)+P('M50 16L82 54H50Z','#ffc24a')+P('M46 22L22 54H46Z','#fff'),
whale:P('M8 54C12 34 40 28 62 36 74 40 80 48 86 44L96 34 95 52 97 68 86 60C76 74 24 78 8 54Z','#6d9fc4')+P('M12 58C26 74 64 72 82 60 60 62 30 62 12 58Z','#eaf4fa',N)+[[34,42],[46,40],[58,44],[40,50],[54,52],[68,50]].map(p=>C(p[0],p[1],2,'#eaf4fa',N)).join('')+P('M46 34l8-14 6 16z','#6d9fc4')+C(20,50,2,O,N),
turtle:E(50,52,28,20,'#7cc35c')+P('M36 44l14-8 14 8v14l-14 8-14-8z','#a6dc86')+C(86,48,9,'#b9dca0')+C(88,46,1.6,O,N)+P('M66 36q8-16 18-12-2 14-12 18zM66 68q8 14 18 10-4-12-12-16zM32 36q-8-12-16-8 2 10 10 14zM32 68q-8 12-16 8 2-8 10-14z','#b9dca0'),
palm:L('M50 90Q46 60 54 40',O,9)+L('M50 90Q46 60 54 40','#c08a55',4.6)+P('M54 40C40 20 22 22 14 34 28 30 42 34 54 40ZM54 40C50 18 64 8 78 12 68 20 60 30 54 40ZM54 40C68 28 84 32 90 46 78 40 66 40 54 40ZM54 40C40 42 30 52 32 64 40 54 48 48 54 40Z','#6dbb5a')+C(50,46,4,'#8a5a3c')+C(58,47,4,'#8a5a3c'),
volcano:P('M6 84Q30 74 40 34H60Q70 74 94 84Z','#a58d9e')+P('M40 34H60L64 50 57 46 50 54 43 46 36 50Z','#ff8a4a')+P('M44 24a8 8 0 0 1 4-14 9 9 0 0 1 16 5 6 6 0 0 1-3 11z','#fff'),
terrace:P('M6 84Q6 66 24 64 24 50 42 48 44 32 60 34 78 34 78 52 94 54 94 84Z','#8fcf70')+L('M24 64Q50 56 80 66M42 48Q60 42 78 52M14 74Q50 66 92 76','#5aa348',3),
pine:P('M50 10L70 40H60L78 66H22L40 40H30Z','#58a86a')+R(44,66,12,20,3,'#a8764a'),
buff:P('M22 46C22 34 40 32 58 34 76 34 84 42 84 56V82H74V68H42V82H32V68Q22 62 22 46Z','#7d7488')+C(26,48,15,'#8f8699')+P('M14 38Q2 30 8 16 12 26 24 32ZM36 34Q50 28 46 14 40 24 28 30Z','#fff6e6')+E(24,55,8,5.5,'#cfc6d6')+C(20,46,1.7,O,N)+C(30,46,1.7,O,N)};
window.ART={decor:Object.keys(DK),duri:k=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-3 -3 106 106" width="160" height="160"><g stroke="${O}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${DK[k]}</g></svg>`)};
})();
