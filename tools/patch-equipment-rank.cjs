const fs=require('node:fs');
const base='ro-survivors-frontend-2026-12-02/';
const changes=[
 ['let zd="gs",pi=0,Da="weapon";', 'const __invPager=__createPager(),__eqPager=__createPager(60);let zd="gs",pi=0,Da="weapon";'],
 ['Se("cp-eq-list-title").textContent=`${d("Para esta ranura")} (${X.length})`;const Z=Se("cp-eq-list");Z.innerHTML=X.length?X.map(',
  'const __eqView=__eqPager.view(X,t.id+"|"+Da);Se("cp-eq-list-title").innerHTML=`${d("Para esta ranura")} (${X.length})`+__pagerControl("cp-eq-pages",__eqView);Se("cp-eq-list-title").querySelectorAll("[data-page]").forEach(el=>el.onclick=()=>{__eqPager.page=Number(el.dataset.page);R()});const Z=Se("cp-eq-list");Z.innerHTML=X.length?__eqView.items.map('],
 ['const Ce=nu(t),wt=Pt().materials', 'const __invView=__invPager.view($t,[t.id,S0,zd,pi,__inventoryJob,ae].join("|"));const Ce=nu(t),wt=Pt().materials'],
 ['const Pn=Se("cp-inv-tier"),vl=', 'if(!jn){mt.innerHTML+=__pagerControl("cp-inv-pages",__invView);mt.querySelectorAll("[data-page]").forEach(el=>el.onclick=()=>{__invPager.page=Number(el.dataset.page);J()})}const Pn=Se("cp-inv-tier"),vl='],
 ['I.innerHTML=$t.map(xe=>', 'I.innerHTML=__invView.items.map(xe=>'],
 ['function KU(a,e){let t="all",__shopJob="all";const s=new Set;',
  'function KU(a,e){let t="all",__shopJob="all",__keep=50,__rankKeep=null;const __shopPager=__createPager(),__shopCharacter=e?st(e):null;const s=new Set;const __rankScope=A=>{const def=Ae[A.itemId],slots=T$.find(f=>f.id===t)?.slots;return !!def&&t!=="cards"&&(!e||!A.owner||A.owner===e)&&__matchesJobFilter(def,__shopJob,__shopCharacter,Ao,TL)&&(!s.size||s.has(En(A)))&&(!slots||slots.includes(def.slot))},__gearScore=A=>Xo(A,__shopCharacter?.job??"swordsman");'],
 ['const v=Pt(),x=Zm(),__shopCharacter=e?st(e):null;', 'const v=Pt(),x=Zm();'],
 ['__pruneShopSelection(o,i,k,(t==="all"||t==="cards")?T:[],x,A=>L(t,A));',
  '__pruneShopSelection(o,i,k,(t==="all"||t==="cards")?T:[],x,A=>L(t,A));const __ranked=__rankEquipment(t==="cards"?[]:k.filter(A=>L(t,A)),__gearScore),__rankMap=new Map(__ranked.map(row=>[row.item.uid,row])),__entries=[...__ranked,...(t==="all"||t==="cards"?T.map(card=>({card})):[])],__shopView=__shopPager.view(__entries,[t,__shopJob,[...s].sort().join(",")].join("|"));'],
 ['+__jobFilterControl("shop-job-filter",__shopJob,jL,__shopCharacter),Xt("shop-filters")',
  '+__jobFilterControl("shop-job-filter",__shopJob,jL,__shopCharacter)+__rankControl(__keep,t==="cards"||!__shopCharacter)+__pagerControl("shop-pages",__shopView),Xt("shop-filters")'],
 ['t=A.dataset.f,c()', 't=A.dataset.f,__rankKeep=null,n="",c()'],
 ['__shopJob=event.target.value;o.clear();i.clear();n="";c()};const q=new Map;',
  '__shopJob=event.target.value;o.clear();i.clear();__rankKeep=null;n="";c()};Xt("shop-filters").querySelectorAll("[data-page]").forEach(el=>el.onclick=()=>{__shopPager.page=Number(el.dataset.page);c()});Xt("shop-keep-count").onchange=event=>{const value=__parseKeepCount(event.target.value);o.clear();i.clear();__rankKeep=null;if(value===null)n="請輸入 1 至 1,000,000 的整數。";else{__keep=value;n="保留數量已變更，請重新選取。"}c()};Xt("shop-rank-select").onclick=()=>{const value=__parseKeepCount(Xt("shop-keep-count").value);if(value===null){n="請輸入 1 至 1,000,000 的整數。";c();return}__keep=value;__rankKeep=value;o.clear();i.clear();for(const uid of __belowRank(__ranked,value,x))o.add(uid);n=`目前篩選保留前 ${value} 名（含同分），已選取 ${o.size.toLocaleString()} 件低分裝備。已裝備、保護物品和卡片不會選取。`;c()};const q=new Map;'],
 ['s.has(_)?s.delete(_):s.add(_),c()', 's.has(_)?s.delete(_):s.add(_),__rankKeep=null,n="",c()'],
 ['A.onclick=()=>{if(A.dataset.q==="none")', 'A.onclick=()=>{__rankKeep=null;if(A.dataset.q==="none")'],
 ['const U=t==="cards"?[]:k.filter(A=>L(t,A)).map(A=>', 'const U=__shopView.items.filter(row=>row.item).map(row=>row.item).map(A=>'],
 ['data-uid="${A.uid}"><img src="${Ee(A.itemId)}">${A.safe?AA:""}<span class="price">',
  'data-uid="${A.uid}" title="第 ${__rankMap.get(A.uid).rank} 名 · GS ${__rankMap.get(A.uid).score}"><img loading="lazy" src="${Ee(A.itemId)}">${A.safe?AA:""}<span style="position:absolute;top:1px;left:1px;font-size:10px;line-height:12px;padding:1px 3px;background:#fff;color:#24344c;border-radius:3px;pointer-events:none">#${__rankMap.get(A.uid).rank}<br>GS ${Number.isFinite(__rankMap.get(A.uid).score)?__rankMap.get(A.uid).score:"?"}</span><span class="price">'],
 ['z=t==="all"||t==="cards"?T.map(([A,_])=>', 'z=t==="all"||t==="cards"?__shopView.items.filter(row=>row.card).map(row=>row.card).map(([A,_])=>'],
 ['A.onclick=()=>{const _=A.dataset.uid,F=v.inventory.find', 'A.onclick=()=>{__rankKeep=null;const _=A.dataset.uid,F=v.inventory.find'],
 ['A.onclick=()=>{const _=Number(A.dataset.card),F=v.cards', 'A.onclick=()=>{__rankKeep=null;const _=Number(A.dataset.card),F=v.cards'],
 ['})+M+E,d("Vender"),()=>m(v))', '})+(__rankKeep!==null?`<br>依目前篩選的 GS 排名保留前 ${__rankKeep} 名（含同分）；販賣已選取的低分裝備。`:"")+M+E,d("Vender"),()=>m(v))'],
 ['m=v=>{if(en()){',
  'm=v=>{const __fresh=Pt(),__worn=Zm(),__freshItems=new Map(__fresh.inventory.map(A=>[A.uid,A]));let __allowed=null;if(__rankKeep!==null)__allowed=new Set(__belowRank(__rankEquipment(__fresh.inventory.filter(__rankScope),__gearScore),__rankKeep,__worn));for(const uid of [...o]){const item=__freshItems.get(uid);if(!item||item.safe||__worn.has(uid)||!__rankScope(item)||__allowed&&!__allowed.has(uid))o.delete(uid)}if(!o.size&&!i.size){n="目前沒有可販賣的選取物品。";c();return}if(en()){'],
 ['const x=Pt(),k=Zm();let M=0;x.inventory=x.inventory.filter', 'const x=__fresh,k=__worn;let M=0,__sold=0;x.inventory=x.inventory.filter'],
 ['M+=Kd(E);for(const $ of E.cards)', '__sold++;M+=Kd(E);for(const $ of E.cards)'],
 ['M+=Vd(E)*C,x.cards[E]-=C', '__sold+=C,M+=Vd(E)*C,x.cards[E]-=C'],
 ['x.kafra+=M,Yo(x),h(v,M)', 'x.kafra+=M,Yo(x),h(__sold,M)']
];
function patch(source){for(const [before,after] of changes){if(source.split(before).length!==2)throw Error('Patch match count: '+before);source=source.replace(before,after)}return 'import {parseKeepCount as __parseKeepCount,rankEquipment as __rankEquipment,belowRank as __belowRank,createPager as __createPager,pagerControl as __pagerControl,rankControl as __rankControl} from "./equipment-rank-v1.js";\n'+source}
if(require.main===module){const file=base+'build/main-B5fPZH1M.js',content=patch(fs.readFileSync(file,'utf8'));fs.writeFileSync(file,content);let sw=fs.readFileSync(base+'sw.js','utf8').replace('ro-shell-personal-second-job-v1','ro-shell-personal-equipment-rank-v1');sw=sw.replace(/\["build\/main-B5fPZH1M.js",\d+\]/,'["build/main-B5fPZH1M.js",'+Buffer.byteLength(content)+']').replace('["build/second-job-v1.js",1248]','["build/second-job-v1.js",1248],["build/equipment-rank-v1.js",'+fs.statSync(base+'build/equipment-rank-v1.js').size+']');fs.writeFileSync(base+'sw.js',sw);console.log('Patched equipment ranking, safe bulk selection and paginated inventory/merchant.');}
module.exports={patch,changes};
