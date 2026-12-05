const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('ro-survivors-frontend-2026-12-02/build/main-B5fPZH1M.js','utf8');
const gm=fs.readFileSync('ro-survivors-frontend-2026-12-02/build/gm-v1.js','utf8').replaceAll('export ','');
const ctx=vm.createContext({});
vm.runInContext(gm+';allowed=()=>true;',ctx);
const run=code=>vm.runInContext(code,ctx);
assert.ok(Math.abs(run('gmChance(.0001)')-.0365)<1e-12);
assert.equal(run('gmChance(.1)'),1);
assert.equal(run('gmChance(0)'),0);
assert.equal(run('gmAutoLoot()'),true);
assert.throws(()=>run('validate({...DEFAULTS,exp:Infinity})'));
assert.throws(()=>run('validate({...DEFAULTS,drop:-1})'));
assert.throws(()=>run('parseCommand("gm runexp 365",DEFAULTS)'));
assert.throws(()=>run('parseCommand("gm exp 2 extra",DEFAULTS)'));
assert.equal(run('parseCommand("gm exp 500",DEFAULTS).exp'),500);
assert.equal(run('parseCommand("gm reset",DEFAULTS).exp'),1);
run('allowed=()=>false');assert.equal(run('gmRate("exp")'),1);assert.equal(run('gmChance(.1)'),.1);assert.equal(run('gmAutoLoot()'),false);run('allowed=()=>true');
// Execute the actual patched permanent experience class, with deterministic level tables.
run('const w=(o,k,v)=>o[k]=v,Wi=()=>50,eb=()=>1,NL=.5,Zr=()=>100,xh=()=>100,kh=99,tR=.1;');
const qu=source.slice(source.indexOf('function Qu('),source.indexOf('class Iw'));
const iw=source.slice(source.indexOf('class Iw'),source.indexOf('const tR=.1'));
run(qu+iw+';var char={level:1,exp:0,jobLevel:1,jobExp:0,job:"swordsman"};var growth=new Iw(char);growth.kill(1,10);');
assert.equal(run('growth.base'),3650);assert.equal(run('growth.job'),1825);assert.equal(run('growth.level'),37);assert.equal(run('growth.jobLevel'),19);
// Independent job and base multipliers must not multiply each other.
run('settings={...DEFAULTS,exp:2,job:3};growth=new Iw(char);growth.kill(1,10)');
assert.equal(run('growth.base'),20);assert.equal(run('growth.job'),15);
run('settings={...DEFAULTS,exp:1,job:1};growth.kill(1,10)');assert.equal(run('growth.base'),30);assert.equal(run('growth.job'),20);
// Normal reward application and level caps remain bounded for large multipliers.
run('settings={...DEFAULTS,exp:10000,job:10000};growth=new Iw(char);growth.kill(1,10000)');assert.equal(run('growth.level'),99);assert.equal(run('growth.jobLevel'),50);
// Execute the patched in-run experience method.
const gain=source.slice(source.indexOf('gainExp(e){'),source.indexOf('leveledUp(e){'));
run('const ay=()=>100;var battle={exp:0,expNext:100,level:1,pendingLevelUps:0,stats:{expMult:1},leveledUp(n){this.notified=n},'+gain+'};settings={...DEFAULTS};battle.gainExp(20)');assert.equal(run('battle.level'),2);assert.equal(run('battle.pendingLevelUps'),1);
const pickup=source.slice(source.indexOf('dropPickup(e,t,s,n,o=0'),source.indexOf('vacuum(e=!0)'));
run('const re={itemTextures:new Map(),iconTextures:new Map()},Ue=[{color:0}],Gn=3,L7=1,H={play(){}},ge=()=>.5;class EP{constructor(kind,x,y,value){Object.assign(this,{kind,x,y,value,view:{},sprite:{scale:{set(){}}}})}};var drops={walk:null,gemTextures:{chest:{}},stats:{zenyMult:1},world3d:{addBeam(){return 1}},entityLayer:{addChild(){}},pickups:[],collected:[],collect(p,unused,silent){this.collected.push({kind:p.kind,id:p.ref,silent})},'+pickup+'};drops.dropPickup("loot",0,0,0,123,0)');
assert.equal(run('drops.collected.length'),1);assert.equal(run('drops.collected[0].id'),123);assert.equal(run('drops.collected[0].silent'),true);assert.equal(run('drops.pickups[0].dead'),true);
run('drops.dropPickup("zeny",0,0,10)');assert.equal(run('drops.pickups[1].value'),1000);assert.equal(run('drops.collected.length'),1);
run('allowed=()=>false;drops.dropPickup("card",0,0,0,456,0)');assert.equal(run('drops.collected.length'),1);assert.equal(run('drops.pickups[2].dead'),undefined);
console.log('PASS: rates, invalid input, commands, guest guard, independent permanent EXP, live changes, level caps, battle EXP, actual automatic loot pickup and Zeny.');
