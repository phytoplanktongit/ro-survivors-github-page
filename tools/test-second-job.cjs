const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
const base = 'ro-survivors-frontend-2026-12-02/build/';
const main = fs.readFileSync(base + 'main-B5fPZH1M.js', 'utf8');
const shared = fs.readFileSync(base + 'soul_linker-JI7_ZzFw.js', 'utf8');
// Execute the complete real skill bundle. Only browser plumbing is stubbed.
const sharedContext = vm.createContext({
  console, URL, URLSearchParams, TextEncoder, TextDecoder, Blob, setTimeout, clearTimeout, performance,
  navigator: {userAgent: 'node', language: 'zh-TW'},
  document: {createElement: () => ({relList: {supports: () => true}, style: {}, getContext: () => null}), addEventListener() {}, querySelectorAll: () => []},
  location: {href: 'http://localhost/', search: '', pathname: '/'},
  localStorage: {getItem: () => null, setItem() {}}, sessionStorage: {getItem: () => null, setItem() {}},
  addEventListener() {}, matchMedia: () => ({matches: false, addEventListener() {}})
});
sharedContext.window = sharedContext; sharedContext.self = sharedContext;
vm.runInContext(fs.readFileSync(base + 'second-job-v1.js', 'utf8').replaceAll('export ', '') + ';const __secondJobPoints=secondJobRequiredPoints;', sharedContext);
vm.runInContext(shared.slice(0, shared.lastIndexOf('export{')).replace(/import \{secondJobRequiredPoints[^;]+;/, '').replaceAll('import.meta.url', '"http://localhost/build/shared.js"'), sharedContext);
const exported = shared.slice(shared.lastIndexOf('export{') + 7).split('};')[0].split(',').map(entry => entry.trim().split(' as '));
const exportsObject = vm.runInContext('({' + exported.map(([local, name]) => JSON.stringify(name || local) + ':' + local).join(',') + '})', sharedContext);
const ctx = vm.createContext({console});
for (const entry of main.match(/import\{([^{}]+)\}from"\.\/soul_linker[^\"]+"/)[1].split(',')) {
  const [name, local] = entry.trim().split(' as '); ctx[local || name] = exportsObject[name];
}
const run = code => vm.runInContext(code, ctx);
const block = (start, end) => {
  const a = main.indexOf(start), b = main.indexOf(end, a + start.length);
  assert(a >= 0 && b > a, `Missing source block: ${start}`); return main.slice(a, b);
};
run(fs.readFileSync(base + 'second-job-v1.js', 'utf8').replaceAll('export ', ''));
run('const __upgradeSecondJob=upgradeSecondJob,__pendingSecondJob=hasPendingSecondJob,__secondJobPoints=secondJobRequiredPoints;');
run(block('function RI(', 'function rC('));
run(block('function Aw(', 'const Jm='));
run(block('function Qu(', 'const tR='));
run(block('function Rw(', 'function '));
run(block('function js(', 'function WI('));
run(block('function A1(', 'function FA('));
run(block('function FA(', 'function zA('));
run(block('function yg(', 'function Ao('));
run(`
const w=(o,k,v)=>o[k]=v,tR=.1,Jm=new WeakMap;
var saved=[],raw=[],account={inventory:[],cards:{},kafra:123},writes=0;
const Qr=()=>1,Pt=()=>account,Tn=()=>raw,Yo=a=>{account=a},sd=a=>{saved=JSON.parse(JSON.stringify(a));raw=saved;writes++},io=a=>{saved=[JSON.parse(JSON.stringify(a))]},YI=()=>{},hB=()=>{},SI=()=>{},z_=()=>{},NI=()=>[],WI=()=>false,XI=()=>false;
const gmRate=()=>365,zo=()=>[],Dc=()=>false,Y5=()=>null,Zn=()=>null,bb=()=>false,lI={},cI={},rI=Object.assign;
const S=d,La=(j,g)=>g==='f'&&j.nameF?j.nameF:j.name,DL=j=>j+'.0.riding';
const fixture=job=>({id:'hero-'+job,slot:0,name:'Test',job,level:69,exp:100,jobLevel:50,jobExp:0,levelRules:5,look:{gender:'m',cloth:0},talents:{},stats:zi(),equipped:{},inventory:[],cards:{},starterGiven:true,record:{runs:1,wins:1,totalKills:100,bestTime:10,bestLevel:3,bestKills:10}});
`);
const jobs = run('za.map(j=>j.id)');
assert.equal(jobs.length, 14);
for (const job of jobs) {
  ctx.jobUnderTest = job;
  run(`var target=_e(jobUnderTest),hero=fixture(target.base);
    hero.talents=PE(e5(hero.job).map(t=>[t.id,t.maxRank]),hero.job,50);
    var firstTalents=JSON.stringify(hero.talents),old=JSON.parse(JSON.stringify(hero));
    hero.promotion=target.id; hero=BI(hero);`);
  assert.equal(run('hero.job'), job);
  assert.equal(run('hero.promotion'), job, 'Keep story and achievement completion');
  assert.equal(run('hero.jobLevel'), 1);
  assert.equal(run('hero.jobExp'), 0);
  assert.equal(run('JSON.stringify(hero.talents)'), run('firstTalents'), `${job}: preserve all first-job talents`);
  assert.equal(run('JSON.stringify(hero.secondJobUpgrade.talents)'), run('firstTalents'));
  assert.equal(run('vg(hero)'), 1);
  assert.equal(run('Rk(hero.job,hero.jobLevel,target.base)'), 50, 'Separate first-job point pool');
  assert.equal(run('Rk(hero.job,hero.jobLevel,hero.job)'), 1, 'New second-job point pool');
  assert.equal(run('e5(hero.job).length'), 75);
  assert.equal(run('yc[hero.job].length'), 3);
  assert.equal(run('A1(hero)'), true, 'Player chooses specialization');
  const html = run('FA(hero,0)');
  assert(!html.includes('tree-soon') && !html.includes('???'));
  assert(html.includes('data-spec="0"') && html.includes('data-spec="1"') && html.includes('data-spec="2"'));
  run('hero.spec=0;var firstSkill=e5(hero.job).find(t=>t.branch===0&&t.learn&&t.row===0);');
  assert.equal(run('ob(firstSkill,hero.job,hero.jobLevel,hero.talents,Mv(hero))'), true);
  run('hero.talents[firstSkill.id]=1;var loadout=yg(hero);');
  assert.equal(run('loadout.learned.includes(firstSkill.learn)'), true, 'Second-job skill reaches actual combat loadout');
  assert.equal(run('yg(old).learned.every(skill=>loadout.learned.includes(skill))'), true, 'First-job skills stay available');
  run('var before=JSON.stringify(hero);hero=BI(JSON.parse(before));');
  assert.equal(run('JSON.stringify(hero)'), run('before'), 'Reload migration is idempotent and retains specialization');
  run('var growth=new Iw(hero);growth.kill(hero.level,10000);var reward=Rw(hero,{time:30,level:2,kills:1,win:false,loot:[],cards:[],baseExp:0,jobExp:growth.job});');
  assert(run('reward.jobExp>0 && hero.jobLevel>1'), `${job}: real battle settlement awards Job EXP`);
  assert(run('hero.jobLevel<=Wi(hero.job)'));
  run('var afterBattle=JSON.stringify(hero);hero=BI(JSON.parse(afterBattle));');
  assert.equal(run('JSON.stringify(hero)'), run('afterBattle'), 'Earned levels survive reload');
  for (let branch = 0; branch < 3; branch++) {
    ctx.branch = branch;
    run('hero.jobLevel=50;hero.spec=branch;hero.talents=PE([...Object.entries(old.talents),...e5(hero.job).filter(t=>t.branch===branch).map(t=>[t.id,t.maxRank])],hero.job,50,branch);');
    assert.equal(run('IL(hero.job,50,hero.talents)'), false);
    assert.equal(run('rb(hero.talents,hero.job)'), 50, 'Every specialization can spend its 50 points');
    assert.equal(run('RL(hero.talents)'), true);
    assert.equal(run('Object.entries(old.talents).every(([key,n])=>hero.talents[key]===n)'), true);
    assert(run('yg(hero).learned.filter(skill=>e5(hero.job).some(t=>t.learn===skill)).length>=2'), `${job} branch ${branch}: ${run('JSON.stringify({learned:yg(hero).learned,spent:rb(hero.talents,hero.job),nodes:e5(hero.job).filter(t=>t.branch===hero.spec&&t.learn).map(t=>({id:t.id,row:t.row,learn:t.learn,rank:hero.talents[t.id]}))})')}`);
    run('var combatStats=Ia(Oc(hero));yg(hero).applyStats(combatStats);');
    assert(Number.isFinite(run('combatStats.maxHp')));
    if ((job === 'knight' || job === 'crusader') && branch === 0) assert.equal(run('cC(hero)'), true, 'Riding talent activates mounted appearance');
  }
  run('var fresh=fixture(target.base);');
  assert.equal(run('Aw(fresh,target.id)'), true, 'New story promotion activates same system');
  assert.equal(run('fresh.job'), job);
  assert.equal(run('Aw(fresh,target.id)'), false, 'No repeated promotion resets');
  assert.equal(run('Aw(fresh,null)'), false, 'No accidental debug downgrade');
}
run(`var invalid={...fixture('mage'),promotion:'hunter'};invalid=BI(invalid);`);
assert.equal(run('invalid.job'), 'mage'); assert.equal(run('invalid.promotion'), undefined);
run(`var archer={...fixture('archer'),promotion:'hunter'},other=fixture('mage');other.id='other';other.slot=1;
raw=[archer,other];writes=0;var roster=js();`);
assert.equal(run('writes'), 1, 'Persist lazy migration immediately');
assert.equal(run('saved.length'), 2, 'Preserve other characters');
assert.equal(run('saved[0].job'), 'hunter'); assert.equal(run('saved[1].job'), 'mage');
assert.equal(run('account.kafra'), 123);
run('js()');assert.equal(run('writes'), 1, 'No repeated automatic save/reset after migration');
assert(main.includes('const X=__pendingSecondJob(t)'), 'Job EXP panel must show real second-job progress');
assert(main.includes('${__pendingSecondJob(s)?'), 'Battle results must show real second-job progress');
assert(main.includes('Math.max(...ao(a.job).map(j=>Rk(a.job,a.jobLevel,j)))'), 'Unlocked first-job stages remain accessible');
console.log('PASS: all 14 jobs, all 42 trees, native talent rules/combat loadouts/stats, legacy and new promotion, independent point pools, battle EXP, reload, idempotence, other characters and immediate save.');
