const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const base='ro-survivors-frontend-2026-12-02/build/';
const main=fs.readFileSync(base+'main-B5fPZH1M.js','utf8');
const shared=fs.readFileSync(base+'soul_linker-JI7_ZzFw.js','utf8');
const moduleSource=fs.readFileSync(base+'job-filter-v1.js','utf8').replaceAll('export ','');
const ctx=vm.createContext({});const run=code=>vm.runInContext(code,ctx);
run('const Wn=()=>{};'+shared.slice(shared.indexOf('const tm=[{id:"swordsman"'),shared.indexOf('const _l={}',shared.indexOf('const tm=[{id:"swordsman"'))));
run(shared.slice(shared.indexOf('const OO={활:'),shared.indexOf('const Vr=',shared.indexOf('const OO={활:'))));
run('const TL=PP;'+main.slice(main.indexOf('function Ao('),main.indexOf('function Lo(')));
run(moduleSource);
run(fs.readFileSync(base+'equipment-rank-v1.js','utf8').replaceAll('export ',''));
run('const __parseKeepCount=parseKeepCount,__rankEquipment=rankEquipment,__belowRank=belowRank,__createPager=createPager,__pagerControl=pagerControl,__rankControl=rankControl;');
run(`var archer={id:'hero',job:'archer',look:{gender:'m'}},rogue={...archer,job:'rogue'},assassin={...archer,job:'assassin'};
var bow={slot:'weapon',jobs:['archer'],wtype:'활'},sword={slot:'weapon',jobs:['swordsman'],wtype:'검'},armor={slot:'armor'},rod={slot:'weapon',jobs:['mage','acolyte'],wtype:'롯드'};
var match=(def,filter,char=archer)=>matchesJobFilter(def,filter,char,Ao,TL);`);
assert.equal(run('match(bow,"usable")'),true);
assert.equal(run('match(sword,"unusable")'),true);
assert.equal(run('match(armor,"unusable")'),false);
assert.equal(run('match(bow,"usable",rogue)'),true,'Native rogue bow exception');
assert.equal(run('match(bow,"unusable",assassin)'),true,'Native assassin bow exclusion');
assert.equal(run('match(rod,"job:wizard")'),true,'Advanced job inheritance');
assert.equal(run('match(rod,"job:soul_linker")'),true,'Native Soul Linker rod exception');
assert.equal(run('match(armor,"job:archer")'),true,'Unrestricted armor belongs to every job');
assert.equal(run('match(sword,"job:archer")'),false);
assert.equal(run('match({jobs:["bard"],gender:"f"},"unusable",{...archer,job:"bard"})'),true,'Actual character gender restriction');
assert.equal(run('match({jobs:["bard"],gender:"f"},"job:bard")'),true,'Job-only filter includes both gender variants');
assert.equal(run('match(sword,"unusable",null)'),false);
assert.equal(run('match(undefined,"all")'),false);
assert.match(run('jobFilterControl("test","job:archer",nO,archer)'),/value="job:archer" selected/);
assert.match(run('jobFilterControl("test","all",[{id:"evil",name:"<script>"}],archer)'),/&lt;script&gt;/);

// Run the actual merchant function and its actual sale handler against a tiny DOM fixture.
class Element {
  constructor(attrs=''){this.dataset={};this.classList={toggle(){},contains(){return true}};this.disabled=false;this.children=[];this.attrs=attrs;for(const m of attrs.matchAll(/data-([\w-]+)="([^"]*)"/g))this.dataset[m[1]]=m[2];this.classes=(attrs.match(/class="([^"]*)"/)?.[1]||'').split(' ');}
  set innerHTML(value){this.html=String(value);this.children=[...this.html.matchAll(/<([a-z][\w-]*)\b([^>]*)>/g)].map(m=>new Element(m[2]));}
  get innerHTML(){return this.html||'';}
  querySelectorAll(selector){return this.children.filter(el=>selector.split(',').some(raw=>{const s=raw.trim();if(s.startsWith('.'))return el.classes.includes(s.slice(1));const key=s.match(/^\[data-([\w-]+)\]$/)?.[1];return key&&key in el.dataset;}));}
}
const nodes=new Map();const get=id=>{if(!nodes.has(id))nodes.set(id,new Element());return nodes.get(id);};
ctx.document={getElementById:get,querySelectorAll:()=>[]};ctx.window={addEventListener(){},removeEventListener(){}};
run(`const __matchesJobFilter=matchesJobFilter,__jobFilterControl=jobFilterControl,__pruneShopSelection=pruneShopSelection,jL=nO;
const Xt=id=>document.getElementById(id),Fn=String,fs=String,d=(text,params={})=>text.replace(/\\{(\\w+)\\}/g,(_,k)=>params[k]??''),H={ui(){}},Xc=String,tn=()=>{},gt=()=>{},ve=()=>{},ll=()=>{};
const Ae={1:sword,2:bow,3:armor,4:{slot:'weapon',jobs:['bard'],gender:'f'}};
const item=(uid,itemId,tier=1,safe=false)=>({uid,itemId,tier,safe,quality:0,cards:[],price:10});
var account={inventory:[item('sword',1),item('safe-sword',1,1,true),item('worn-sword',1),item('bow',2),item('armor',3),{...item('whip',4,2),quality:4,cards:[99],jewels:['gem']}, {...item('other-owner',1),owner:'another'}],cards:{99:3},kafra:100};
var worn=new Map([['worn-sword','另一個角色']]);
const Pt=()=>account,st=()=>archer,Zm=()=>worn,En=item=>item.tier,Kd=item=>item.price,Vd=()=>1,Ue=Array.from({length:5},(_,i)=>({name:'q'+i})),Zt={99:{tier:1}},iq={},rq={},ia=()=>'',Ee=()=>'',AA='',re={icons:new Map([['card','']])},ea=item=>item.uid,jt=String,gl=()=>'',rd=()=>'',en=()=>false,Yo=value=>{account=value};
const Xo=item=>item.score??item.price;
var confirmation=null;const ga=(title,body,label,accept)=>{confirmation={title,body,label,accept}};
`);
run(main.slice(main.indexOf('const T$=['),main.indexOf('const Rl=',main.indexOf('const T$=['))));
run('KU(()=>{},"hero")');
const changeJob=value=>get('shop-job-filter').onchange({target:{value}});
const click=(container,key,value)=>{const el=get(container).children.find(e=>e.dataset[key]===value);assert(el,`Missing ${container} ${key}=${value}`);assert.equal(typeof el.onclick,'function');el.onclick();};
const picked=()=>get('shop-items').children.filter(e=>e.classes.includes('picked')&&e.dataset.uid).map(e=>e.dataset.uid).sort();
changeJob('unusable');
assert(!get('shop-items').innerHTML.includes('data-card='),'Cards are excluded from job filters');
assert(!get('shop-items').innerHTML.includes('other-owner'),'Character ownership is preserved');
click('shop-quality','q','all');assert.deepEqual(picked(),['sword','whip']);
click('shop-tiers','t','1');assert.deepEqual(picked(),['sword'],'Changing tiers removes hidden selections');
click('shop-filters','f','armor');assert.deepEqual(picked(),[]);assert.equal(get('shop-sell-btn').disabled,true,'No hidden selections may remain');
click('shop-filters','f','all');changeJob('job:archer');click('shop-quality','q','all');assert.deepEqual(picked(),['armor','bow']);
changeJob('unusable');assert.deepEqual(picked(),[],'Changing job resets the selection');
click('shop-tiers','t','1');click('shop-quality','q','all');assert.deepEqual(picked(),['sword','whip']);
get('shop-sell-btn').onclick();
assert.equal(run('account.inventory.length'),7,'Sale requires confirmation');
assert(run('confirmation.body.includes("épica")'),'Rare item warning is retained');
assert(run('confirmation.body.includes("gemas")'),'Gem-loss warning is retained');
run('confirmation.accept()');
assert.deepEqual(JSON.parse(run('JSON.stringify(account.inventory.map(i=>i.uid))')),['safe-sword','worn-sword','bow','armor','other-owner']);
assert.equal(run('account.kafra'),120);assert.equal(run('account.cards[99]'),4,'Socketed cards are returned');
console.log('PASS: native job inheritance/exceptions, gender eligibility, both selectors, filtered select-all, tier/category selection cleanup, equipped/protected/other-owner guards, confirmation, rewards and card recovery. No live account data used.');

// Large-inventory integration: actual shop rendering, rank selection and sale.
run(`account={inventory:Array.from({length:20000},(_,n)=>({...item('bulk-'+n,n%2?1:2),score:20000-n})),cards:{99:5},kafra:0};worn=new Map([['bulk-90','other hero']]);account.inventory[80].safe=true;`);
const start=performance.now();run('KU(()=>{},"hero")');
assert.equal(get('shop-items').children.filter(e=>e.dataset.uid).length,120,'Only 120 equipment cells rendered');
assert(get('shop-items').innerHTML.includes('GS 20000'));
get('shop-keep-count').value='50';get('shop-rank-select').onclick();
assert(run('account.inventory.length===20000'),'Selecting does not sell');
assert(get('shop-total').innerHTML.includes('19948'),'Selection covers all pages, excluding worn/protected');
get('shop-sell-btn').onclick();assert(run('confirmation.body.includes("前 50 名")'));
// Protection/score changes while confirmation is open must be respected.
run('account.inventory[100].safe=true;account.inventory[101].score=30000;');
run('confirmation.accept()');
assert.equal(run('account.inventory.length'),54,'Keep top 50, worn, protected, changed-protection and newly high-score items');
assert.equal(run('account.cards[99]'),5,'Rank cleanup never sells cards');
assert.equal(run('account.kafra'),199460);
console.log('PASS: 20,000-item rank cleanup, bounded DOM, all-page selection, final-state guards; '+Math.round(performance.now()-start)+' ms.');

// Ties, invalid counts, small inventories, pagination and existing job filters.
run(`account={inventory:[{...item('top',2),score:100},{...item('tie-a',2),score:90},{...item('tie-b',2),score:90},{...item('low',2),score:80},{...item('other-job',1),score:1}],cards:{99:5},kafra:0};worn=new Map();KU(()=>{},'hero');`);
changeJob('usable');get('shop-keep-count').value='2';get('shop-rank-select').onclick();
assert.deepEqual(picked(),['low'],'Preserve ties at cutoff and scope to job filter');
get('shop-keep-count').value='0';get('shop-keep-count').onchange({target:{value:'0'}});
assert.equal(get('shop-sell-btn').disabled,true,'Editing to invalid keep count clears selection');
for(const value of ['',0,-1,1.5,'abc','Infinity','1e2',1000001])assert.equal(run('parseKeepCount('+JSON.stringify(value)+')'),null);
assert.equal(run('parseKeepCount("50")'),50);
get('shop-keep-count').value='99';get('shop-rank-select').onclick();assert.deepEqual(picked(),[],'Do not sell when fewer than N');
run('var pager=createPager(120);var rows=Array.from({length:250},(_,i)=>i);pager.view(rows,"a");pager.page=2;');
assert.equal(run('pager.view(rows,"a").items.length'),10);
assert.equal(run('pager.view(rows,"b").page'),0,'Scope changes reset page');
run('pager.page=20');assert.equal(run('pager.view(rows.slice(0,1),"b").page'),0,'Clamp page after sale');
console.log('PASS: cutoff ties, count validation, filtered rankings and pagination.');
