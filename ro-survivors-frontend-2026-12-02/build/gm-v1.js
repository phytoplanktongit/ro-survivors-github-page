// Personal, browser-local controls. This is not a server administrator account.
export const GM_KEY = 'ro-survivors.personal-gm.v1';
export const DEFAULTS = Object.freeze({exp:365,job:365,drop:365,zeny:100,runexp:5,autoLoot:true});
const LIMITS = {exp:10000,job:10000,drop:10000,zeny:10000,runexp:100};
export function validate(input) {
  const next = {};
  for (const [key,max] of Object.entries(LIMITS)) {
    const value = Number(input[key]);
    if (!Number.isFinite(value) || value < 1 || value > max) throw new Error(`${key} 必須介於 1～${max}`);
    next[key] = value;
  }
  if (typeof input.autoLoot !== 'boolean') throw new Error('autoLoot 必須為布林值');
  next.autoLoot = input.autoLoot;
  return next;
}
export function parseCommand(line, current) {
  const words = line.trim().toLowerCase().split(/\s+/);
  if (words.shift() !== 'gm') throw new Error('請以 gm 開頭，例如 gm exp 365');
  const [key,value,...extra] = words;
  if (extra.length) throw new Error('指令參數太多');
  if (key === 'status' && value === undefined) return {...current};
  if (key === 'reset' && value === undefined) return {...current,exp:1,job:1,drop:1,zeny:1,runexp:1,autoLoot:false};
  if (key === 'preset' && value === '365') return {...DEFAULTS};
  if (Object.hasOwn(LIMITS,key) && value !== undefined) return validate({...current,[key]:Number(value)});
  throw new Error('可用指令：gm exp/job/drop/zeny/runexp 數字、gm preset 365、gm reset、gm status');
}
let settings = {...DEFAULTS};
let allowed = () => false;
export function gmRate(key) { return allowed() ? (settings[key] ?? 1) : 1; }
export function gmAutoLoot() { return allowed() && settings.autoLoot; }
export function gmChance(chance) { return Math.min(1,Math.max(0,chance)*gmRate('drop')); }
export function installGM(adapter) {
  const hostOK = ['phytoplanktongit.github.io','localhost','127.0.0.1'].includes(location.hostname);
  allowed = () => hostOK && document.documentElement.dataset.gameMode === 'standalone' && adapter.allowed();
  try { const saved=(globalThis.__roCloudStorage||localStorage).getItem(GM_KEY); if(saved) settings=validate(JSON.parse(saved)); } catch { settings={...DEFAULTS}; }
  const root=document.createElement('div'); root.id='personal-gm';
  const shadow=root.attachShadow({mode:'open'});
  shadow.innerHTML=`<style>
    :host{position:fixed;right:12px;bottom:max(12px,env(safe-area-inset-bottom));z-index:2147483646;font:14px/1.5 system-ui,sans-serif;color:#eaf0ff}
    *{box-sizing:border-box}button,input{font:inherit}button{cursor:pointer;border:1px solid #6387bc;border-radius:8px;background:#233d63;color:#fff;padding:9px 12px}button:hover{background:#345780}button:focus-visible,input:focus-visible{outline:3px solid #ffd57a;outline-offset:2px}
    #toggle{background:#132a49;font-weight:700;box-shadow:0 3px 15px #0008}section{width:min(380px,calc(100vw - 24px));max-height:80vh;overflow:auto;background:#101d31;border:1px solid #6887af;border-radius:14px;padding:18px;margin-bottom:8px;box-shadow:0 12px 50px #0009}section[hidden]{display:none}h2{margin:0;font-size:20px}p{margin:8px 0;color:#bfcde2;font-size:12px}label{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:9px 0}input[type=number]{width:115px}input{background:#071323;color:#fff;border:1px solid #6681a5;border-radius:6px;padding:7px}input[type=checkbox]{width:20px;height:20px}#command{width:100%;margin-top:10px}.row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.primary{background:#1c625e;border-color:#55c3ae}#message{white-space:pre-wrap;color:#ffdf94;min-height:20px}details{font-size:12px;color:#c4d4eb;margin-top:12px}summary{cursor:pointer}code{display:block}#active{color:#8ce4c3}
  </style>
  <section id="panel" role="dialog" aria-label="GM 單機控制台" hidden>
    <h2>GM 單機控制台</h2><p id="active"></p>
    <p>立即套用至之後的獎勵，設定只存在這個瀏覽器。此站的訪客都能調整自己的單機進度。</p>
    <form id="rates">
      <label>角色 Base 經驗 × <input aria-label="角色經驗倍率" name="exp" type="number" min="1" max="10000" step="any" required></label>
      <label>職業 Job 經驗 × <input aria-label="職業經驗倍率" name="job" type="number" min="1" max="10000" step="any" required></label>
      <label>裝備／卡片／寵物蛋 × <input aria-label="掉寶倍率" name="drop" type="number" min="1" max="10000" step="any" required></label>
      <label>單場 Zeny × <input aria-label="金錢倍率" name="zeny" type="number" min="1" max="10000" step="any" required></label>
      <label>單場升級經驗 × <input aria-label="單場經驗倍率" name="runexp" type="number" min="1" max="100" step="any" required></label>
      <label>自動收取裝備、卡片、蛋<input aria-label="自動收取戰利品" name="autoLoot" type="checkbox"></label>
      <div class="row"><button class="primary" type="submit">套用倍率</button><button id="preset" type="button">365 倍快速成長</button><button id="reset" type="button">恢復 1 倍</button></div>
    </form>
    <form id="commands"><input id="command" aria-label="GM 指令" placeholder="gm exp 365" autocomplete="off"><button type="submit">執行指令</button></form>
    <div id="message" role="status" aria-live="polite"></div>
    <details><summary>指令與限制</summary><code>gm exp 365 · gm job 365</code><code>gm drop 365 · gm zeny 100</code><code>gm runexp 5 · gm preset 365</code><code>gm reset · gm status</code><p>F8 開關面板；Esc 關閉。掉落機率最多 100%；品質、關卡掉落表、等級上限及轉職條件保留。永久經驗仍需正常結算。365 倍是獎勵倍率，不保證一天完成一年的所有內容。自動收取不包含寶箱。</p></details>
    <div class="row"><button id="backup" type="button">匯出本機存檔備份</button><button id="close" type="button">關閉</button></div>
  </section><button id="toggle" aria-expanded="false">GM · 365×</button>`;
  document.body.append(root);
  const q=id=>shadow.getElementById(id), form=q('rates');
  const show=()=>{
    for(const key of Object.keys(LIMITS))form.elements.namedItem(key).value=settings[key];
    form.elements.namedItem('autoLoot').checked=settings.autoLoot;
    q('toggle').textContent=`GM · EXP ${settings.exp}×`;
    q('active').textContent=allowed()?'訪客單機模式：倍率啟用':'目前非訪客單機模式：倍率停用';
  };
  const save=next=>{
    if(!allowed())throw new Error('只有此站的訪客單機模式可使用 GM。');
    next=validate(next);
    // Persist first: a quota failure must not silently report success.
    (globalThis.__roCloudStorage||localStorage).setItem(GM_KEY,JSON.stringify(next)); settings=next;show();
    q('message').textContent=`已套用：Base ${next.exp}× / Job ${next.job}× / 掉寶 ${next.drop}×\nZeny ${next.zeny}× / 單場經驗 ${next.runexp}×`;
  };
  const perform=fn=>{try{fn()}catch(error){q('message').textContent=error.message}};
  const toggle=open=>{adapter.pause?.(open);q('panel').hidden=!open;q('toggle').setAttribute('aria-expanded',String(open));show();if(open)form.elements.namedItem('exp').focus();else q('toggle').focus()};
  q('toggle').onclick=()=>toggle(q('panel').hidden);q('close').onclick=()=>toggle(false);
  q('preset').onclick=()=>perform(()=>save({...DEFAULTS}));q('reset').onclick=()=>perform(()=>save(parseCommand('gm reset',settings)));
  form.onsubmit=event=>{event.preventDefault();perform(()=>{const next={};for(const key of Object.keys(LIMITS))next[key]=form.elements.namedItem(key).value;next.autoLoot=form.elements.namedItem('autoLoot').checked;save(next)})};
  q('commands').onsubmit=event=>{event.preventDefault();perform(()=>save(parseCommand(q('command').value,settings)))};
  q('backup').onclick=()=>perform(()=>{
    if(!allowed())throw new Error('只有訪客單機模式可匯出。');
    const data=globalThis.__roCloudStorage?.snapshot()||{};for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(!globalThis.__roCloudStorage&&key?.startsWith('ro-survivors.')&&!/session|token|auth|acceso/i.test(key))data[key]=(globalThis.__roCloudStorage||localStorage).getItem(key)}
    const blob=new Blob([JSON.stringify({format:'ro-survivors-guest-backup-v1',createdAt:new Date().toISOString(),data},null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`ro-guest-backup-${new Date().toISOString().slice(0,10)}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);q('message').textContent='已匯出本機存檔備份（不包含登入憑證）。';
  });
  // Prevent game shortcuts and movement while typing into the panel.
  for(const type of ['keydown','keyup','keypress','pointerdown','pointerup','click'])root.addEventListener(type,event=>event.stopPropagation());
  shadow.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();toggle(false)}});
  window.addEventListener('keydown',event=>{if(event.key==='F8'&&!event.repeat){event.preventDefault();event.stopImmediatePropagation();toggle(q('panel').hidden)}},true);
  show();
}
