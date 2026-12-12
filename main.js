"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const V=[[1,1],[4,1],[2,3]],N=['A','B','C'],SF=['′','″','‴'];
const COL={translation:'#9B7BFF',rotation:'#4FD1E8',scaling:'#F5B84B'},BLUE='#388ecd';
const cl=n=>Math.abs(n)<1e-9?0:n;
const fmt=(n,d=3)=>{n=cl(n);const t=(+n.toFixed(d)).toString();return(t==='-0'?'0':t).replace('-','−')};
const pt=p=>`(${fmt(p[0])}, ${fmt(p[1])})`;
const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,v,k)=>s+v*B[k][j],0)));
const ap=(M,v)=>[M[0][0]*v[0]+M[0][1]*v[1],M[1][0]*v[0]+M[1][1]*v[1]].map(cl);
const Rm=d=>{const a=d*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return[[cl(c),cl(-s)],[cl(s),cl(c)]]};
const Sm=(a,b)=>[[a,0],[0,b]],Tm=(a,b)=>[[1,0,a],[0,1,b],[0,0,1]];
const h3=M=>[[M[0][0],M[0][1],0],[M[1][0],M[1][1],0],[0,0,1]];
const hap=(H,v)=>{const r=mm(H,[[v[0]],[v[1]],[1]]);return[cl(r[0][0]),cl(r[1][0])]};
const det=M=>M[0][0]*M[1][1]-M[0][1]*M[1][0];
const area=p=>Math.abs(p[0][0]*(p[1][1]-p[2][1])+p[1][0]*(p[2][1]-p[0][1])+p[2][0]*(p[0][1]-p[1][1]))/2;
const sides=p=>[[0,1],[1,2],[2,0]].map(([i,j])=>Math.hypot(p[i][0]-p[j][0],p[i][1]-p[j][1]));
const close=(a,b,t=1e-9)=>Math.abs(a-b)<=t;
const same=(P,Q)=>P.every((p,i)=>close(p[0],Q[i][0])&&close(p[1],Q[i][1]));
const pm=p=>[p.map(v=>v[0]),p.map(v=>v[1])];
const mx=(M,d=3)=>`<table class="mx">${M.map(r=>`<tr>${r.map(v=>`<td>${fmt(v,d)}</td>`).join('')}</tr>`).join('')}</table>`;
const D={tx:3,ty:2,ang:90,sx:2,sy:2,uni:true,showO:true,showT:true,coords:true,steps:false};
const s={tab:'translation',...D,hx:3,hy:2,hp:0,cmp:{translation:true,rotation:true,scaling:true}};
const RG={tx:[-6,6],ty:[-6,6],ang:[-180,180],sx:[-4,4],sy:[-4,4],hx:[-6,6],hy:[-6,6]};
const X={translation:()=>V.map(v=>[v[0]+s.tx,v[1]+s.ty]),rotation:()=>V.map(v=>ap(Rm(s.ang),v)),scaling:()=>V.map(v=>ap(Sm(s.sx,s.sy),v))};
const NM={translation:'Translation',rotation:'Rotation',scaling:'Scaling'};
function draw(svg,shapes,o={}){
 const W=600;let x0,y0,sp;
 if(o.b){x0=y0=o.b[0];sp=o.b[1]-o.b[0]}else{
  const al=shapes.filter(h=>h.show).flatMap(h=>h.p).concat([[0,0]]),xs=al.map(p=>p[0]),ys=al.map(p=>p[1]);
  const a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...ys),d=Math.max(...ys);
  sp=Math.max(b-a,d-c,4)+2;x0=(a+b)/2-sp/2;y0=(c+d)/2-sp/2}
 const X=x=>(x-x0)/sp*W,Y=y=>W-(y-y0)/sp*W,st=[1,2,5,10,20,50,100].find(t=>sp/t<=14)||200;
 let g='';
 for(let k=Math.ceil(x0/st);k*st<=x0+sp;k++){const v=k*st;g+=`<line x1="${X(v)}" y1="0" x2="${X(v)}" y2="${W}" stroke="#1a2832" stroke-width="${v===0?0:1}"/>`;if(v!==0)g+=`<text x="${X(v)}" y="${Math.min(W-4,Math.max(14,Y(0)+14))}" fill="#9aa8b4" font-size="11" text-anchor="middle" font-family="JetBrains Mono,monospace">${fmt(v)}</text>`}
 for(let k=Math.ceil(y0/st);k*st<=y0+sp;k++){const v=k*st;g+=`<line x1="0" y1="${Y(v)}" x2="${W}" y2="${Y(v)}" stroke="#1a2832" stroke-width="${v===0?0:1}"/>`;if(v!==0)g+=`<text x="${Math.max(24,Math.min(W-4,X(0)-6))}" y="${Y(v)+4}" fill="#9aa8b4" font-size="11" text-anchor="end" font-family="JetBrains Mono,monospace">${fmt(v)}</text>`}
 g+=`<line x1="0" y1="${Y(0)}" x2="${W}" y2="${Y(0)}" stroke="#5d7080" stroke-width="1.5"/><line x1="${X(0)}" y1="0" x2="${X(0)}" y2="${W}" stroke="#5d7080" stroke-width="1.5"/><circle cx="${X(0)}" cy="${Y(0)}" r="3.5" fill="#f2f5f7"/><text x="${X(0)+6}" y="${Y(0)+14}" fill="#f2f5f7" font-size="11" font-family="JetBrains Mono,monospace">O</text>`;
 for(const h of shapes){if(!h.show)continue;
  g+=`<polygon points="${h.p.map(p=>X(p[0])+','+Y(p[1])).join(' ')}" fill="${h.c}" fill-opacity=".14" stroke="${h.c}" stroke-width="2.4" stroke-linejoin="round" ${h.dash?'stroke-dasharray="6 5"':''}/>`;
  h.p.forEach((p,i)=>{g+=`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="4.5" fill="${h.c}"/><text x="${X(p[0])+8}" y="${Y(p[1])-9}" fill="#f2f5f7" font-size="12.5" font-weight="600" font-family="JetBrains Mono,monospace" paint-order="stroke" stroke="#0a1014" stroke-width="3">${N[i]+h.sf+(o.co?' '+pt(p):'')}</text>`})}
 svg.setAttribute('viewBox',`-20 -14 ${W+60} ${W+28}`);svg.innerHTML=g}
/* hero */
const red=matchMedia('(prefers-reduced-motion:reduce)').matches;
function hero(t){const e=red?1:(1-Math.cos(t/1000*Math.PI/4))/2,H=mm(Tm(3*e,2*e),mm(h3(Rm(90*e)),h3(Sm(1+e,1+e))));
 draw($('#hs'),[{p:V,c:BLUE,show:1,sf:'',dash:1},{p:V.map(v=>hap(H,v)),c:'#9B7BFF',show:1,sf:'′'}],{b:[-3,11]});
 $('#hm').innerHTML=mx(H,2);if(!red)requestAnimationFrame(hero)}
requestAnimationFrame(hero);
/* lab */
function act(){return s.tab==='compare'?Object.keys(NM).filter(k=>s.cmp[k]):[s.tab]}
function lab(){
 const ks=act(),shapes=[{p:V,c:BLUE,show:s.showO,sf:'',dash:1}];
 ks.forEach(k=>shapes.push({p:X[k](),c:COL[k],show:s.showT,sf:SF[Object.keys(NM).indexOf(k)]}));
 draw($('#gs'),shapes,{co:s.coords});
 $('#leg').innerHTML=`<span><i style="background:${BLUE}"></i>Original</span>`+ks.map(k=>`<span><i style="background:${COL[k]}"></i>${NM[k]}</span>`).join('');
 const mats={translation:null,rotation:Rm(s.ang),scaling:Sm(s.sx,s.sy)};
 let eq='';if(s.tab==='translation'){const t=[[s.tx,s.tx,s.tx],[s.ty,s.ty,s.ty]];eq=mx(pm(V))+'<b>+</b>'+mx(t)+'<b>=</b>'+mx(pm(X.translation()))}
 else if(s.tab!=='compare'){eq=mx(mats[s.tab])+'<b>·</b>'+mx(pm(V))+'<b>=</b>'+mx(pm(X[s.tab]()))}
 else eq='<span style="font-size:14px;color:var(--tx2)">Compare mode: translation uses P′ = P + t; rotation and scaling use P′ = MP.</span>';
 $('#eq').innerHTML=eq;
 const res=ks.map(k=>X[k]());
 $('#tb').innerHTML=`<table class="dt"><tr><th>Vertex</th><th>Original</th>${ks.map(k=>`<th style="color:${COL[k]}">${NM[k]}</th>`).join('')}</tr>${V.map((v,i)=>`<tr><td>${N[i]}</td><td>${pt(v)}</td>${res.map(r=>`<td>${pt(r[i])}</td>`).join('')}</tr>`).join('')}</table>`;
 let st='';
 if(s.steps){const c=fmt(Math.cos(s.ang*Math.PI/180)),sn=fmt(Math.sin(s.ang*Math.PI/180));
  st='<b style="color:var(--tx)">Step by step</b><br>'+ks.map(k=>V.map((v,i)=>{const r=X[k]()[i],[x,y]=v;
   if(k==='translation')return`${N[i]}′ = (${x} + ${fmt(s.tx)}, ${y} + ${fmt(s.ty)}) = ${pt(r)}`;
   if(k==='rotation')return`${N[i]}′ = (${c}·${x} − ${sn}·${y}, ${sn}·${x} + ${c}·${y}) = ${pt(r)}`;
   return`${N[i]}′ = (${fmt(s.sx)}·${x}, ${fmt(s.sy)}·${y}) = ${pt(r)}`}).join('<br>')).join('<br>')}
 $('#st').innerHTML=st;
 const a0=area(V);
 $('#pr').innerHTML=`<div class="mono" style="font-size:12px;color:var(--tx2)">Original: area ${fmt(a0)}, sides ${sides(V).map(x=>fmt(x)).join(', ')}</div>`+ks.map((k,i)=>`<div class="mono" style="font-size:12px;color:${COL[k]}">${NM[k]}: area ${fmt(area(res[i]))}, sides ${sides(res[i]).map(x=>fmt(x)).join(', ')}</div>`).join('');
 const sc=Math.abs(s.sx*s.sy),kind=(s.sx===s.sy?'Uniform':'Non-uniform')+(sc>1?' enlargement':sc<1?' reduction':' (same area)');
 $('#nt').innerHTML={translation:'Translation changes position but preserves side lengths, angles and area.',rotation:`Rotation about the origin (not the triangle’s centre) changes orientation and preserves distances and area. det R = ${fmt(det(Rm(s.ang)))}.`,
  scaling:`${kind}, about the origin. New area = original area × |sx × sy| = ${fmt(a0)} × |${fmt(s.sx)} × ${fmt(s.sy)}| = ${fmt(a0*sc)}.${s.sx<0||s.sy<0?' A negative factor also reflects the shape.':''}${sc===0?' A zero factor collapses the triangle to a line.':''}`,
  compare:'Translation changes position. Rotation changes orientation. Scaling changes size.'}[s.tab];
 vf()}
function vf(){
 const T=[];const add=(k,n,ok,got,exp)=>T.push({k,n,ok,got,exp});
 const t1=V.map(v=>[v[0]+3,v[1]+2]),r1=V.map(v=>ap(Rm(90),v)),s1=V.map(v=>ap(Sm(2,2),v));
 const sp=a=>a.map(pt).join(' ');
 add('default','Translation by (3, 2)',same(t1,[[4,3],[7,3],[5,5]]),sp(t1),'(4, 3) (7, 3) (5, 5)');
 add('default','Rotation by 90°',same(r1,[[-1,1],[-1,4],[-3,2]]),sp(r1),'(−1, 1) (−1, 4) (−3, 2)');
 add('default','Scaling by 2',same(s1,[[2,2],[8,2],[4,6]]),sp(s1),'(2, 2) (8, 2) (4, 6)');
 add('default','Area 3 → 12 under uniform scaling by 2',close(area(V),3)&&close(area(s1),12)&&close(area(s1)/area(V),4),`${fmt(area(V))} → ${fmt(area(s1))} (×${fmt(area(s1)/area(V))})`,'3 → 12 (×4)');
 const ho=V.map(v=>hap(Tm(s.tx,s.ty),v));
 add('live','Homogeneous translation = ordinary translation',same(ho,X.translation()),sp(ho),sp(X.translation()));
 const rr=X.rotation(),a=sides(V),b=sides(rr),dv=Math.max(...a.map((x,i)=>Math.abs(x-b[i])));
 add('live','Rotation preserves side lengths',dv<1e-9,`max difference ${dv.toExponential(1)}`,'0 within 1e-9');
 const d1=det(Rm(90)),d2=det(Rm(s.ang));
 add('default','det R(90°) = 1',close(d1,1),fmt(d1,6),'1');
 add('live','det R(θ) = 1 at current angle',close(d2,1),fmt(d2,6),'1');
 const sr=area(X.scaling())/area(V);
 add('live','Area ratio = |sx × sy|',close(sr,Math.abs(s.sx*s.sy)),fmt(sr,6),fmt(Math.abs(s.sx*s.sy),6));
 $('#vf').innerHTML=T.map(t=>`<div class="vr"><span class="b ${t.ok?'pass':'fail'}">${t.ok?'PASS':'FAIL'}</span><div>${t.n} <span style="color:var(--tx2)">(${t.k})</span><small>computed: ${t.got}</small><small>expected: ${t.exp}</small></div></div>`).join('')}
/* homogeneous */
function hom(){
 const T=Tm(s.hx,s.hy),v=V[s.hp],r=mm(T,[[v[0]],[v[1]],[1]]),o=[v[0]+s.hx,v[1]+s.hy],all=V.map(p=>hap(T,p));
 $('#hh').innerHTML=`<div class="eq">${mx(T)}<b>·</b>${mx([[v[0]],[v[1]],[1]])}<b>=</b>${mx(r)}</div><p class="mono" style="font-size:13px">Homogeneous: ${N[s.hp]}′ = (${fmt(r[0][0])}, ${fmt(r[1][0])})<br>Ordinary: (${fmt(v[0])} + ${fmt(s.hx)}, ${fmt(v[1])} + ${fmt(s.hy)}) = ${pt(o)}<br>Match: ${close(r[0][0],o[0])&&close(r[1][0],o[1])?'yes':'NO'}</p>`;
 draw($('#hg'),[{p:V,c:BLUE,show:1,sf:'',dash:1},{p:all,c:COL.translation,show:1,sf:'′'}],{co:1})}
/* wiring */
function sync(){$$('[data-k]').forEach(e=>{if(e===document.activeElement&&e.type==='number')return;e.value=s[e.dataset.k]});
 $$('[data-f]').forEach(e=>e.checked=s[e.dataset.f]);$$('[data-c]').forEach(e=>e.checked=s.cmp[e.dataset.c]);
 $$('[data-tab]').forEach(e=>e.setAttribute('aria-selected',e.dataset.tab===s.tab));
 ['translation','rotation','scaling','compare'].forEach(k=>$('#c-'+k).hidden=k!==s.tab);$('#hp').value=s.hp}
const all=()=>{lab();hom()};
document.addEventListener('input',e=>{const t=e.target,k=t.dataset.k;if(!k)return;const v=parseFloat(t.value);if(isNaN(v)){t.classList.add('bad');return}t.classList.remove('bad');
 s[k]=Math.min(RG[k][1],Math.max(RG[k][0],v));if(s.uni&&(k==='sx'||k==='sy'))s.sx=s.sy=s[k];sync();all()});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.f){s[t.dataset.f]=t.checked;if(t.dataset.f==='uni'&&t.checked)s.sy=s.sx}
 else if(t.dataset.c)s.cmp[t.dataset.c]=t.checked;else if(t.id==='hp')s.hp=+t.value;else return;sync();all()});
$$('[data-tab]').forEach(b=>b.onclick=()=>{s.tab=b.dataset.tab;sync();all()});
$$('[data-go]').forEach(a=>a.onclick=()=>{s.tab=a.dataset.go;sync();all()});
$('#reset').onclick=()=>{Object.assign(s,D);sync();all()};
$('#orig').onclick=()=>{s.showO=true;s.showT=false;sync();all()};
/* nav */
const nv=$('#nav'),nl=$('#nl');addEventListener('scroll',()=>nv.classList.toggle('sc',scrollY>10),{passive:true});
$('#mb').onclick=e=>{const o=nl.classList.toggle('open');e.target.setAttribute('aria-expanded',o)};
nl.addEventListener('click',e=>{if(e.target.tagName==='A'){nl.classList.remove('open');$('#mb').setAttribute('aria-expanded',false)}});
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){const id=en.target.id;$$('.nl a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+(id==='concept'?'home':id)&&!a.classList.contains('btn')))}}),{rootMargin:'-40% 0px -55% 0px'});
['home','concept','lab','homogeneous','applications','about'].forEach(i=>io.observe($('#'+i)));
/* quiz */
const Q=[['Translating (1, 1) by t = (3, 2) gives:',['(3, 2)','(4, 3)','(2, 3)'],1,'Add each component: (1 + 3, 1 + 2) = (4, 3).'],
['A 90° counter-clockwise rotation about the origin sends (x, y) to:',['(−y, x)','(y, −x)','(−x, −y)'],0,'R(90°) = [[0, −1],[1, 0]], so (x, y) becomes (−y, x).'],
['Scaling uniformly by 3 multiplies area by:',['3','6','9'],2,'Area scales by |sx × sy| = 3 × 3 = 9.'],
['Why use 3 × 3 homogeneous matrices in 2D graphics?',['Translation becomes matrix multiplication','They add a third spatial dimension','They make rotation faster'],0,'The extra coordinate is bookkeeping that lets translation be a matrix product, so transformations can be combined.'],
['The determinant of a rotation matrix is:',['0','1','cos θ'],1,'Rotations preserve area and orientation, so det R = 1.']];
let qi=0,qs=0,qd=false;
function quiz(){const q=Q[qi];$('#qs').textContent=`Score ${qs}/${Q.length}`;
 if(!q){$('#qq').textContent='Quiz complete';$('#qa').innerHTML='';$('#qf').textContent=`You scored ${qs} out of ${Q.length}. Press Restart to try again.`;return}
 qd=false;$('#qq').textContent=`${qi+1}. ${q[0]}`;$('#qf').textContent='';
 $('#qa').innerHTML=q[1].map((o,i)=>`<button class="qo" data-i="${i}">${o}</button>`).join('')}
$('#qa').onclick=e=>{const b=e.target.closest('.qo');if(!b||qd)return;qd=true;const q=Q[qi],i=+b.dataset.i;
 $$('.qo').forEach((x,j)=>{x.disabled=true;if(j===q[2])x.classList.add('ok');else if(j===i)x.classList.add('no')});
 if(i===q[2])qs++;$('#qf').innerHTML=(i===q[2]?'Correct. ':'Not quite. ')+q[3]+' <a href="#quiz" id="qn" style="margin-left:6px">'+(qi<Q.length-1?'Next →':'Finish →')+'</a>';
 $('#qs').textContent=`Score ${qs}/${Q.length}`;$('#qn').onclick=ev=>{ev.preventDefault();qi++;quiz()}};
$('#qr').onclick=()=>{qi=0;qs=0;quiz()};
(function(){
const g=id=>document.getElementById(id);
const AM='#F5B84B',VIO='#9B7BFF',CY='#4FD1E8',BL='#388ecd',GRN='#4ADE80',RED='#FF6B6B',MUT='#9aa8b4',INK='#f2f5f7';
const RAD=Math.PI/180,clp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
const seg=(t,a,b)=>ease(clp((t-a)/(b-a)));
const T3=(x,y)=>[[1,0,x],[0,1,y],[0,0,1]];
const R3=a=>{const c=Math.cos(a),s=Math.sin(a);return[[c,-s,0],[s,c,0],[0,0,1]]};
const S3=a=>[[a,0,0],[0,a,0],[0,0,1]];
const MM=(...ms)=>ms.reduce((A,B)=>A.map((r,i)=>B[0].map((_,j)=>r.reduce((q,v,k)=>q+v*B[k][j],0))));
const A3=(M,p)=>[M[0][0]*p[0]+M[0][1]*p[1]+M[0][2],M[1][0]*p[0]+M[1][1]*p[1]+M[1][2]];
const dg=r=>Math.round(((r/RAD)%360+540)%360-180);
const I3=T3(0,0);
const rc=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const mkv=(c,cx,cy,k)=>({c,cx,cy,k,p:(x,y)=>[cx+x*k,cy-y*k]});
const path=(v,pts,M)=>{const c=v.c;c.beginPath();pts.forEach((q,i)=>{const z=v.p(...A3(M,q));i?c.lineTo(z[0],z[1]):c.moveTo(z[0],z[1])});c.closePath()};
const poly=(v,pts,M,fill,stroke,lw=2,dash)=>{path(v,pts,M);const c=v.c;if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.lineJoin='round';c.setLineDash(dash||[]);c.stroke();c.setLineDash([])}};
const line=(v,a,b,col,lw=1.5,dash)=>{const c=v.c,p=v.p(a[0],a[1]),q=v.p(b[0],b[1]);c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.strokeStyle=col;c.lineWidth=lw;c.setLineDash(dash||[]);c.stroke();c.setLineDash([])};
const dot=(v,p,r,col)=>{const c=v.c,q=v.p(p[0],p[1]);c.beginPath();c.arc(q[0],q[1],r,0,7);c.fillStyle=col;c.fill()};
const gridM=(v,M,n)=>{for(let i=-n;i<=n;i++){const col=i?'rgba(36,48,73,.7)':'#34456a';line(v,A3(M,[i,-n]),A3(M,[i,n]),col,1);line(v,A3(M,[-n,i]),A3(M,[n,i]),col,1)}};
const txt=(v,s,x,y,col,size,al)=>{const c=v.c;c.fillStyle=col;c.font='600 '+size+'px "JetBrains Mono",monospace';c.textAlign=al||'left';c.textBaseline='middle';c.fillText(s,x,y)};
const legend=(v,items)=>items.forEach((it,i)=>{v.c.fillStyle=it[0];v.c.fillRect(10,10+i*17,9,9);txt(v,it[1],25,15+i*17,MUT,11)});

const APPS=[
{P:8,tag:'01 Games',title:'Video games',ml:'Ship model matrix  M = T · R · S',
intro:'Every object in a game has its own model matrix. Each frame, the engine builds it from three things (position, facing direction and size) and multiplies every vertex of the model by it.',
steps:['<b>Scale:</b> the ship grows and shrinks like a power-up.','<b>Rotate:</b> it turns to face the way it is heading.','<b>Translate:</b> it moves along its path. The ghost copies show earlier frames.','<b>Order matters:</b> M = T · R · S, applied right to left.'],
why:'A game redraws hundreds of objects 60 times a second. One small matrix per object keeps that fast.',
draw(v,t){const c=v.c,hw=v.w/(2*v.k),u=2*Math.PI*t/8;
 gridM(v,I3,9);
 const pos=a=>[5*Math.cos(a),2.6*Math.sin(2*a)],hd=a=>Math.atan2(5.2*Math.cos(2*a),-5*Math.sin(a)),sz=a=>1.15+.4*Math.sin(2*a);
 const ship=[[.6,0],[-.45,.4],[-.45,-.4]];
 c.beginPath();for(let i=0;i<=80;i++){const q=v.p(...pos(i/80*2*Math.PI));i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}
 c.strokeStyle='rgba(163,174,194,.28)';c.setLineDash([4,6]);c.lineWidth=1.5;c.stroke();c.setLineDash([]);
 for(let i=0;i<6;i++){const a=(i+.5)*Math.PI/3;if(u<a){const q=v.p(...pos(a));c.beginPath();c.arc(q[0],q[1],.17*v.k,0,7);c.fillStyle=AM;c.fill()}}
 for(let i=10;i>=1;i--){const a=u-i*.09;c.globalAlpha=.22*(1-i/11);poly(v,ship,MM(T3(...pos(a)),R3(hd(a)),S3(sz(a))),CY)}
 c.globalAlpha=1;
 const p=pos(u),h=hd(u),s=sz(u),M=MM(T3(p[0],p[1]),R3(h),S3(s));
 poly(v,[[-.45,.15],[-.75-.2*Math.abs(Math.sin(t*35)),0],[-.45,-.15]],M,AM);
 poly(v,ship,M,CY,'rgba(244,246,252,.9)',1.5);
 return{M,cap:'This frame: position ('+fmt(p[0],1)+', '+fmt(p[1],1)+'), facing '+dg(h)+'°, size '+s.toFixed(2)+'×'}}},

{P:6,tag:'02 Animation',title:'Computer animation',ml:'Hand matrix  M₃ = M₂ · T(L₂) · R(θ₃)',
intro:'Characters are built from joints in a hierarchy. Each bone’s matrix is multiplied by its parent’s, so rotating the shoulder carries the elbow, wrist and hand along with it.',
steps:['<b>Shoulder:</b> M₁ = T(base) · R(θ₁)','<b>Elbow:</b> M₂ = M₁ · T(L₁) · R(θ₂)','<b>Wrist and hand:</b> M₃ = M₂ · T(L₂) · R(θ₃)','The red and green arrows are each joint’s own x and y axes. Watch them turn with the parent.'],
why:'Skeletal animation in films and games works the same way: a handful of joint angles poses thousands of vertices.',
draw(v,t){const c=v.c;gridM(v,I3,9);
 const w=2*Math.PI*t/6,a1=(55+25*Math.sin(w))*RAD,a2=70*Math.sin(w+1)*RAD,a3=50*Math.sin(2*w)*RAD,L1=3.2,L2=2.6;
 const Q0=T3(-3.2,-2.6),Q1=MM(Q0,R3(a1)),Q2=MM(Q1,T3(L1,0),R3(a2)),Q3=MM(Q2,T3(L2,0),R3(a3));
 poly(v,rc(-.9,-.5,.9,.1),Q0,'#2A3550','#3a4a6b',1.5);
 poly(v,rc(-.25,-.3,L1+.25,.3),Q1,'rgba(91,140,255,.55)',BL);
 poly(v,rc(-.25,-.26,L2+.25,.26),Q2,'rgba(155,123,255,.55)',VIO);
 poly(v,[[0,.3],[1.1,.3],[1.1,.15],[.35,.15],[.35,-.15],[1.1,-.15],[1.1,-.3],[0,-.3]],Q3,'rgba(79,209,232,.6)',CY);
 [Q1,Q2,Q3].forEach((Q,i)=>{const o=A3(Q,[0,0]);line(v,o,A3(Q,[.8,0]),RED,2);line(v,o,A3(Q,[0,.8]),GRN,2);dot(v,o,5,AM);const q=v.p(o[0],o[1]);txt(v,'M'+['₁','₂','₃'][i],q[0]+9,q[1]+17,INK,12)});
 legend(v,[[RED,'local x axis'],[GRN,'local y axis']]);
 return{M:Q3,cap:'Shoulder '+dg(a1)+'°, elbow '+dg(a2)+'°, wrist '+dg(a3)+'°. The hand’s matrix chains all three joints.'}}},

{P:12,tag:'03 Design',title:'Graphic design',ml:'Layer matrix  M = T · R · S',
intro:'When you drag, rotate or resize a layer in a design tool, it applies a matrix to every point of the shape. The handles are just a friendly way to edit that matrix.',
steps:['<b>Move tool</b> → translation T(x, y)','<b>Rotate handle</b> → rotation R(θ)','<b>Corner handle</b> → scaling S(s)','<b>Undo</b> → back to the identity matrix'],
why:'Exporting to SVG or PDF stores these same numbers as a transform matrix.',
draw(v,t){const c=v.c;gridM(v,I3,9);
 let e1=seg(t,0,3),e2=seg(t,3,6),e3=seg(t,6,9);if(t>9){e1=e2=e3=1-seg(t,9,12)}
 const x=lerp(-3,2.2,e1),y=lerp(-1.4,1,e1),r=lerp(0,28,e2)*RAD,s=lerp(1,1.45,e3);
 const M=MM(T3(x,y),R3(r),S3(s)),card=rc(-1.7,-.75,1.7,.75),box=rc(-1.85,-.9,1.85,.9);
 poly(v,card,T3(-3,-1.4),null,'rgba(163,174,194,.45)',1.5,[5,5]);
 poly(v,card,M,'rgba(155,123,255,.92)','rgba(255,255,255,.9)',1.5);
 c.save();const o=v.p(x,y);c.translate(o[0],o[1]);c.rotate(-r);c.scale(s,s);c.fillStyle='#fff';c.font='800 '+(v.k*.7)+'px Inter,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('Design',0,0);c.restore();
 poly(v,box,M,null,CY,1.5,[4,4]);
 box.forEach(q=>{const z=v.p(...A3(M,q));c.fillStyle='#fff';c.strokeStyle=CY;c.lineWidth=1.5;c.fillRect(z[0]-4.5,z[1]-4.5,9,9);c.strokeRect(z[0]-4.5,z[1]-4.5,9,9)});
 line(v,A3(M,[0,.9]),A3(M,[0,1.4]),CY,1.5);dot(v,A3(M,[0,1.4]),6,(t>=3&&t<6)?AM:CY);
 const cap=t<3?'Move tool → translation  T(x, y)':t<6?'Rotate handle → rotation  R(θ)':t<9?'Corner handle → scaling  S(s)':'Undo → everything returns to the identity matrix';
 return{M,cap}}},

{P:10,tag:'04 CAD',title:'CAD and engineering',ml:'Bracket matrix  M = T(x, y) · R(θ)',
intro:'In CAD every part has its own coordinate system. Placing a part in an assembly means giving it a transformation matrix, and any sub-part attached to it inherits that matrix.',
steps:['The bracket rotates and moves into its mating position (dashed outline).','It snaps in when its matrix matches the target.','The orange block is attached: child = parent × local offset.','Move the bracket and the block follows automatically.'],
why:'Engineers can reposition a whole assembly by editing one matrix instead of every part.',
draw(v,t){const c=v.c;gridM(v,I3,9);
 const al=Math.min(clp(t/.5),clp((10-t)/.5));
 const br=[[-.75,-.75],[1.25,-.75],[1.25,-.15],[-.15,-.15],[-.15,1.25],[-.75,1.25]];
 poly(v,rc(-7.5,-3.6,7.5,-2.4),I3,'#1C2540','#3a4a6b',1.5);
 const e=seg(t,1,4),dx=3.8*(seg(t,5.5,7.5)-seg(t,7.5,9.2));
 const Mp=MM(T3(lerp(4.2,-2.6,e)+dx,lerp(2.4,-1.65,e)),R3(lerp(140,0,e)*RAD));
 if(t<4)poly(v,br,T3(-2.6,-1.65),null,'rgba(74,222,128,.7)',1.5,[5,5]);
 const sn=t>=4&&t<5.5;
 c.globalAlpha=al;poly(v,br,Mp,'rgba(91,140,255,.65)',sn?GRN:BL,sn?3:2);
 if(t>4.2){c.globalAlpha=al*clp((t-4.2)/.5);poly(v,rc(-.35,-.35,.35,.35),MM(Mp,T3(.6,.2)),'rgba(245,184,75,.8)',AM,2)}
 c.globalAlpha=1;
 if(t>=4&&t<5.4){const q=v.p(-2.6,-3.0);txt(v,'SNAPPED ✓',q[0],q[1],GRN,13,'center')}
 const cap=t<1?'The part waits in the library, away from the assembly.':t<4?'Placing the part: rotate and translate it into position.':t<5.5?'Snapped. The bracket and the block now form an assembly.':t<9.2?'Moving the whole assembly: child matrix = parent × local offset.':'Resetting to replay.';
 return{M:Mp,cap}}},

{P:12,tag:'05 VR',title:'Virtual reality',ml:'View matrix  V = R(90° − θ) · T(−position)',
intro:'A headset tracks your head, then the engine applies the inverse of your head’s transform to the whole world. Turning left rotates the world to the right around you, so the screen matches what you would really see.',
steps:['<b>Left:</b> the world from above. You are the white arrow.','<b>Right:</b> the same objects in your view. You always face up.','Watch the grid: it spins and slides opposite to your head.','Only objects inside the cone (your field of view) are drawn bright.'],
why:'This view matrix is recomputed from head tracking every frame, 90 or more times a second.',
draw(v,t){const c=v.c,w=v.w,h=v.h,pw=w/2,kk=Math.min(pw,h)/10.8;
 const th=(90+75*Math.sin(2*Math.PI*t/12))*RAD,cx=1.3*Math.sin(2*Math.PI*t/6),cy=-1;
 const Vm=MM(R3(Math.PI/2-th),T3(-cx,-cy)),L=mkv(c,pw/2,h/2,kk),Rv=mkv(c,pw+pw/2,h*.8,kk);
 const OB=[[3,3,0,AM],[-3.4,2.6,1,VIO],[.3,3.9,0,CY],[4,-.6,1,GRN],[-4,-1.3,0,'#FF6B8A'],[1.6,-4,1,AM]],SH=[rc(-.45,-.45,.45,.45),[[0,.55],[-.5,-.4],[.5,-.4]]];
 const inF=o=>{const d=Math.hypot(o[0]-cx,o[1]-cy),a=Math.atan2(o[1]-cy,o[0]-cx)-th;return d<4.9&&Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<35*RAD};
 const cone=[[0,0],[6*Math.cos(35*RAD),6*Math.sin(35*RAD)],[6*Math.cos(35*RAD),-6*Math.sin(35*RAD)]],coneV=[[0,0],[6*Math.cos(55*RAD),6*Math.sin(55*RAD)],[6*Math.cos(125*RAD),6*Math.sin(125*RAD)]];
 c.save();c.beginPath();c.rect(0,0,pw,h);c.clip();
 gridM(L,I3,9);
 OB.forEach(o=>poly(L,SH[o[2]],T3(o[0],o[1]),o[3],inF(o)?'#fff':null,2));
 const Mc=MM(T3(cx,cy),R3(th));poly(L,cone,Mc,'rgba(79,209,232,.12)',CY,1,[4,4]);poly(L,[[.55,0],[-.4,.35],[-.4,-.35]],Mc,'#fff');
 c.restore();
 c.save();c.beginPath();c.rect(pw,0,pw,h);c.clip();
 gridM(Rv,Vm,9);
 c.globalAlpha=.25;OB.forEach(o=>poly(Rv,SH[o[2]],MM(Vm,T3(o[0],o[1])),o[3]));c.globalAlpha=1;
 c.save();path(Rv,coneV,I3);c.clip();OB.forEach(o=>poly(Rv,SH[o[2]],MM(Vm,T3(o[0],o[1])),o[3],'#fff',2));c.restore();
 poly(Rv,coneV,I3,'rgba(79,209,232,.1)',CY,1,[4,4]);dot(Rv,[0,0],6,'#fff');
 c.restore();
 c.fillStyle='#1a2832';c.fillRect(pw-.5,0,1,h);
 txt(v,'WORLD · top view',10,16,MUT,11);txt(v,'YOUR VIEW',pw+10,16,MUT,11);
 const d=dg(th-Math.PI/2);
 return{M:Vm,cap:(d===0?'Looking straight ahead':'Head turned '+Math.abs(d)+'° to the '+(d>0?'left':'right'))+'. The whole world rotates the opposite way around you.'}}},

{P:8,tag:'06 Vision',title:'Computer vision',ml:'Alignment matrix  M = T · R · S',
intro:'To compare, stitch or overlay photos, vision software finds matching feature points, solves for a transformation matrix, then warps every pixel with it.',
steps:['<b>Match:</b> the dots mark the same spots in both images.','<b>Solve:</b> find the rotation, scale and shift that line them up.','<b>Warp:</b> apply that matrix to every pixel of the photo.','<b>Result:</b> the blue photo lands exactly on the green reference.'],
why:'Used in panorama stitching, document scanning, video stabilization and medical-image alignment.',
draw(v,t){const c=v.c;gridM(v,I3,9);
 const g=seg(t,1,4)-seg(t,5.5,7);
 const F=[[-1,-1.5],[-.5,-1.5],[-.5,-.15],[.5,-.15],[.5,.3],[-.5,.3],[-.5,.9],[1,.9],[1,1.4],[-1,1.4]].map(p=>[p[0]*1.25,p[1]*1.25]),fr=rc(-1.75,-2.3,1.75,2.3);
 const M=MM(T3(lerp(2.4,0,g),lerp(-1.1,0,g)),R3(lerp(-28,0,g)*RAD),S3(lerp(.72,1,g)));
 poly(v,fr,I3,null,'rgba(74,222,128,.35)',1,[3,5]);poly(v,F,I3,'rgba(74,222,128,.08)',GRN,2,[6,5]);
 poly(v,fr,M,'rgba(91,140,255,.12)',BL,1.5);poly(v,F,M,'rgba(91,140,255,.6)','rgba(255,255,255,.9)',1.5);
 [0,7,3].forEach(i=>{const a=A3(M,F[i]),b=F[i];if(g<.97)line(v,a,b,'rgba(245,184,75,'+(.75*(1-g)).toFixed(2)+')',1.5,[3,4]);dot(v,b,4,GRN);dot(v,a,5,AM)});
 legend(v,[[BL,'tilted photo'],[GRN,'reference']]);
 const cap=g<.02?'Two views of the same scene: one is tilted, shifted and smaller.':g>.98?'Aligned ✓ One matrix warped every pixel onto the reference.':t>5.5?'Resetting to replay the alignment.':'Solving for the matrix, then applying it to every pixel…';
 return{M,cap}}}
];

const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const ap=g('ap'),cv=g('ac'),ctx=cv.getContext('2d'),cards=[...document.querySelectorAll('.app>div')];
let cur=-1,playing=true,tt=0,last=0,raf=0,lastUI=0,cw=0,ch=0;
function size(){const d=Math.min(window.devicePixelRatio||1,2);cw=Math.round(cv.clientWidth);ch=Math.round(cw*.62);cv.width=cw*d;cv.height=ch*d;cv.style.height=ch+'px';ctx.setTransform(d,0,0,d,0,0)}
function render(now){const A=APPS[cur],t=tt%A.P;ctx.clearRect(0,0,cw,ch);ctx.globalAlpha=1;ctx.setLineDash([]);
 const v=mkv(ctx,cw/2,ch/2,ch/9);v.w=cw;v.h=ch;const r=A.draw(v,t);ctx.globalAlpha=1;
 if(now-lastUI>110){lastUI=now;g('acap').textContent=r.cap;g('amx').innerHTML=mx(r.M,2)}}
function frame(now){raf=requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;if(playing)tt+=dt;render(now)}
function open(i){cur=i;const A=APPS[i];
 cards.forEach((el,j)=>el.classList.toggle('on',j===i));
 g('apt1').textContent=A.tag;g('apt2').textContent=A.title;g('api').textContent=A.intro;
 g('aps').innerHTML=A.steps.map(s=>'<li>'+s+'</li>').join('');
 g('aml').textContent=A.ml;g('apw').innerHTML='<b style="color:var(--tx)">Why it matters:</b> '+A.why;
 ap.classList.add('show');size();
 tt=RM?A.P*.4:0;playing=!RM;g('app2').textContent=playing?'Pause':'Play';lastUI=0;
 if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}
 ap.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})}
cards.forEach((el,i)=>{el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label',el.querySelector('h3').textContent+': show animated example');
 el.insertAdjacentHTML('beforeend','<div class="ah">▶ Tap to see it animate</div>');
 el.onclick=()=>open(i);el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(i)}}});
g('apclose').onclick=()=>{ap.classList.remove('show');cancelAnimationFrame(raf);raf=0;cards.forEach(el=>el.classList.remove('on'))};
g('app2').onclick=()=>{playing=!playing;g('app2').textContent=playing?'Pause':'Play'};
g('apnext').onclick=()=>open((cur+1)%APPS.length);
window.addEventListener('resize',()=>{if(ap.classList.contains('show'))size()});
})();
(function(){
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const sp=document.createElement('div');sp.id='sp';document.body.append(sp);
const gl=document.createElement('div');gl.id='glow';document.body.append(gl);
addEventListener('scroll',()=>{sp.style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')'},{passive:true});
addEventListener('pointermove',e=>{gl.style.transform='translate('+(e.clientX-300)+'px,'+(e.clientY-300)+'px)'});
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{threshold:.1});
qa('section h2,section .eb,section .pn,.app>div').forEach(el=>{if(!RM){el.classList.add('rv');rio.observe(el)}});
const bc=document.createElement('canvas');bc.id='bgc';document.body.prepend(bc);const bx=bc.getContext('2d');let W,H;
const rs=()=>{W=bc.width=innerWidth;H=bc.height=innerHeight};rs();addEventListener('resize',rs);
const TK=['0','1','−1','cos θ','sin θ','[ ]','det','x′','y′','T','Rθ','S'];
const P=Array.from({length:Math.min(46,Math.floor(innerWidth/22))},()=>({x:Math.random()*W,y:Math.random()*H,v:.15+Math.random()*.4,t:TK[Math.random()*TK.length|0],s:11+Math.random()*10,a:.05+Math.random()*.12}));
function bg(){bx.clearRect(0,0,W,H);bx.fillStyle='#4FD1E8';P.forEach(p=>{bx.globalAlpha=p.a;bx.font=p.s+'px "JetBrains Mono",monospace';bx.fillText(p.t,p.x,p.y);if(!RM){p.y-=p.v;if(p.y<-20){p.y=H+20;p.x=Math.random()*W}}});bx.globalAlpha=1;requestAnimationFrame(bg)}bg();
const sc=q('#sc'),sx=sc.getContext('2d'),SW=sc.width=640,SH=sc.height=400;let img,fx=1,fy=1;
const df=document.createElement('canvas');df.width=300;df.height=220;{const c=df.getContext('2d'),gr=c.createLinearGradient(0,0,300,220);gr.addColorStop(0,'#388ecd');gr.addColorStop(1,'#9B7BFF');c.fillStyle=gr;c.fillRect(0,0,300,220);c.strokeStyle='rgba(255,255,255,.25)';for(let i=0;i<=300;i+=30){c.beginPath();c.moveTo(i,0);c.lineTo(i,220);c.stroke()}for(let i=0;i<=220;i+=30){c.beginPath();c.moveTo(0,i);c.lineTo(300,i);c.stroke()}c.fillStyle='#fff';c.font='800 170px Inter,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('F',150,118)}
img=df;
function st(){const v=['sr','ss','sk'].map(i=>+q('#'+i).value),a=v[0]*Math.PI/180,c=Math.cos(a),n=Math.sin(a),k=v[2],X=v[1]*fx,Y=v[1]*fy;
 const M=[[c*X,(c*k-n)*Y,SW/2],[n*X,(n*k+c)*Y,SH/2],[0,0,1]];
 q('#v1').textContent=v[0]+'°';q('#v2').textContent=v[1].toFixed(2)+'×';q('#v3').textContent=k.toFixed(2);
 sx.setTransform(1,0,0,1,0,0);sx.clearRect(0,0,SW,SH);sx.strokeStyle='#1a2832';sx.lineWidth=1;sx.setLineDash([6,6]);sx.beginPath();sx.moveTo(SW/2,0);sx.lineTo(SW/2,SH);sx.moveTo(0,SH/2);sx.lineTo(SW,SH/2);sx.stroke();
 const k0=260/img.width,w=img.width*k0,h=img.height*k0;sx.strokeRect(SW/2-w/2,SH/2-h/2,w,h);sx.setLineDash([]);
 sx.setTransform(M[0][0],M[1][0],M[0][1],M[1][1],M[0][2],M[1][2]);sx.drawImage(img,-w/2,-h/2,w,h);sx.setTransform(1,0,0,1,0,0);
 q('#smx').innerHTML=mx(M,2)}
qa('.stc input[type=range]').forEach(i=>i.oninput=st);
q('#fh').onclick=()=>{fx*=-1;st()};q('#fv').onclick=()=>{fy*=-1;st()};
q('#sz').onclick=()=>{fx=fy=1;[['sr',0],['ss',1],['sk',0]].forEach(p=>q('#'+p[0]).value=p[1]);st()};
q('#sf').onchange=e=>{const f=e.target.files[0];if(!f)return;const im=new Image();im.onload=()=>{img=im;st()};im.src=URL.createObjectURL(f)};
st();
const items=[['Home','#home'],['The idea','#concept'],['Interactive Lab','#lab'],['Homogeneous coordinates','#homogeneous'],['Applications','#applications'],['Photo Studio','#studio'],['About','#about']];
['Video games','Computer animation','Graphic design','CAD and engineering','Virtual reality','Computer vision'].forEach((n,i)=>items.push(['Animate: '+n,i]));
const cp=document.createElement('div');cp.id='cp';cp.innerHTML='<div class="cpb"><input id="cpi" placeholder="Jump to… (try vr, lab, photo)" autocomplete="off"><div id="cpl"></div></div>';document.body.append(cp);
let sel=0,fl=items;
const hl=()=>qa('#cpl div').forEach((d,n)=>d.classList.toggle('on',n===sel));
function rl(){const v=q('#cpi').value.toLowerCase();fl=items.filter(i=>i[0].toLowerCase().includes(v));sel=0;q('#cpl').innerHTML=fl.map((i,n)=>'<div data-n="'+n+'">'+i[0]+'</div>').join('');hl()}
function op(){cp.classList.add('show');q('#cpi').value='';rl();q('#cpi').focus()}
function go(it){if(!it)return;cp.classList.remove('show');if(typeof it[1]==='number')qa('.app>div')[it[1]].click();else q(it[1]).scrollIntoView({behavior:RM?'auto':'smooth'})}
q('#kb').onclick=e=>{e.preventDefault();op()};
addEventListener('keydown',e=>{if(e.key.toLowerCase()==='k'&&(e.ctrlKey||e.metaKey)){e.preventDefault();op()}else if(e.key==='Escape')cp.classList.remove('show')});
q('#cpi').oninput=rl;
q('#cpi').onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();sel=Math.min(fl.length-1,sel+1);hl()}else if(e.key==='ArrowUp'){e.preventDefault();sel=Math.max(0,sel-1);hl()}else if(e.key==='Enter')go(fl[sel])};
q('#cpl').onclick=e=>{const d=e.target.closest('[data-n]');if(d)go(fl[+d.dataset.n])};
cp.onclick=e=>{if(e.target===cp)cp.classList.remove('show')};
})();
sync();all();quiz();
