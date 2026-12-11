const fs = require('node:fs');
const base = 'ro-survivors-frontend-2026-12-02/';
const path = base + 'build/main-B5fPZH1M.js';
const changes = [
  ['(a.talents[DL(a.job)]??0)>0', '(a.talents[DL(a.job)]??a.talents[a.job+".0.p0"]??0)>0'],
  ['n:e.row*xi,branch:yc[e.job][e.branch].name', 'n:__secondJobPoints(e.job,e.branch,e.row,xi),branch:yc[e.job][e.branch].name'],
  ['0)>=E*xi;return E>0?', '0)>=__secondJobPoints(s,l,E,xi);return E>0?'],
  ['<span>${E*xi}</span>', '<span>${__secondJobPoints(s,l,E,xi)}</span>'],
  ['e.promotion&&!sr(e.job).some(n=>n.id===e.promotion)&&delete e.promotion,_r(e.level,e.stats)<0&&(e.stats=zi()),e}',
   'e.promotion&&e.promotion!==e.job&&!sr(e.job).some(n=>n.id===e.promotion)&&delete e.promotion,_r(e.level,e.stats)<0&&(e.stats=zi()),__upgradeSecondJob(e,jL,yc),e}'],
  ['function Aw(a,e){return e&&!sr(a.job).some(t=>t.id===e)?!1:(e?a.promotion=e:delete a.promotion,io(a),!0)}',
   'function Aw(a,e){if((_e(a.job).rank??1)>=2||e&&(!sr(a.job).some(t=>t.id===e)||yc[e]?.length!==3))return!1;e?a.promotion=e:delete a.promotion;return __upgradeSecondJob(a,jL,yc),io(a),!0}'],
  ['function vg(a){return a.promotion?0:a.jobLevel}', 'function vg(a){return __pendingSecondJob(a)?0:a.jobLevel}'],
  ['function js(){const a=Pt(),e=Tn().map(BI),t=new Set(a.inventory.map(n=>n.uid));let s=VI(e);',
   'function js(){const a=Pt(),raw=Tn(),e=raw.map(BI),t=new Set(a.inventory.map(n=>n.uid));let s=VI(e)||e.some((n,i)=>n.job!==raw[i].job);'],
  ['const i=a.promotion?0:Math.round(e.jobExp);', 'const i=__pendingSecondJob(a)?0:Math.round(e.jobExp);'],
  ['${s.promotion?c(0,1,!1,!0):c(s.jobExp,xh(s.jobLevel),s.jobLevel>=Wi(s.job),!0)}',
   '${__pendingSecondJob(s)?c(0,1,!1,!0):c(s.jobExp,xh(s.jobLevel),s.jobLevel>=Wi(s.job),!0)}'],
  ['const X=!!t.promotion,Z=!X&&t.jobLevel>=Wi(t.job)', 'const X=__pendingSecondJob(t),Z=!X&&t.jobLevel>=Wi(t.job)'],
  ['c=!s.jobLvMin||a.jobLevel>=s.jobLvMin', 'c=!s.jobLvMin||Math.max(...ao(a.job).map(j=>Rk(a.job,a.jobLevel,j)))>=s.jobLvMin'],
  ['const s=Wt.findIndex(o=>o.id===t.job),n=t.promotion?', 'const s=Wt.findIndex(o=>o.id===(_e(t.job).base??t.job)),n=t.promotion?'],
  ['a.filter(s=>s.record.runs>0).map(s=>s.job)', 'a.filter(s=>s.record.runs>0).flatMap(s=>ao(s.job))'],
  ['t.jobs.includes(a.job)||t.jobs.push(a.job),ad(t)', 't.jobs=wu(t.jobs,ao(a.job)),ad(t)'],
  ['${(a.promotion?[["@none",`← ${_e(a.job).name}`]]:sr(a.job).map',
   '${((_e(a.job).rank??1)>=2?[]:a.promotion?[["@none",`← ${_e(a.job).name}`]]:sr(a.job).map']
].filter(([before, after]) => before !== after);

function patch(source) {
  for (const [before, after] of changes) {
    if (source.split(before).length !== 2) throw new Error('Patch match count: ' + before);
    source = source.replace(before, after);
  }
  return 'import {upgradeSecondJob as __upgradeSecondJob,hasPendingSecondJob as __pendingSecondJob,secondJobRequiredPoints as __secondJobPoints} from "./second-job-v1.js";\n' + source;
}
const extraChanges = {
  'soul_linker-JI7_ZzFw.js': [
    ['e5(t.job,t.branch,e)-n5(t,e)>=t.row*JT', 'e5(t.job,t.branch,e)-n5(t,e)>=__secondJobPoints(t.job,t.branch,t.row,JT)'],
    ['e5(t.job,t.branch,a)-n5(o,a)>=o.row*JT', 'e5(t.job,t.branch,a)-n5(o,a)>=__secondJobPoints(o.job,o.branch,o.row,JT)']
  ],
  'talents-C3qgea03.js': [
    ['n:s.row*y,branch:h[s.job][s.branch].name', 'n:__secondJobPoints(s.job,s.branch,s.row,y),branch:h[s.job][s.branch].name'],
    ['f>=(p+1)*y?', 'f>=__secondJobPoints(s,a,p+1,y)?'],
    ['<span>${(p+1)*y}</span>', '<span>${__secondJobPoints(s,a,p+1,y)}</span>']
  ]
};
if (require.main === module) {
  const content = patch(fs.readFileSync(path, 'utf8'));
  fs.writeFileSync(path, content);
  for (const [file, replacements] of Object.entries(extraChanges)) {
    const filePath = base + 'build/' + file;
    let code = fs.readFileSync(filePath, 'utf8');
    for (const [before, after] of replacements) {
      if (code.split(before).length !== 2) throw new Error('Patch match count: ' + before);
      code = code.replace(before, after);
    }
    fs.writeFileSync(filePath, 'import {secondJobRequiredPoints as __secondJobPoints} from "./second-job-v1.js";\n' + code);
  }
  let sw = fs.readFileSync(base + 'sw.js', 'utf8');
  sw = sw.replace('ro-shell-personal-job-filter-v1', 'ro-shell-personal-second-job-v1');
  sw = sw.replace(/\["build\/main-B5fPZH1M.js",\d+\]/, '["build/main-B5fPZH1M.js",' + Buffer.byteLength(content) + ']');
  sw = sw.replace('["build/job-filter-v1.js",2222]', '["build/job-filter-v1.js",2222],["build/second-job-v1.js",' + fs.statSync(base + 'build/second-job-v1.js').size + ']');
  for (const file of Object.keys(extraChanges)) sw = sw.replace(new RegExp('\\["build/' + file.replaceAll('.', '\\.') + '",\\d+\\]'), '["build/' + file + '",' + fs.statSync(base + 'build/' + file).size + ']');
  fs.writeFileSync(base + 'sw.js', sw);
  console.log('Patched second jobs, migration, progression, UI and service worker.');
}
module.exports = {patch, changes, extraChanges};
