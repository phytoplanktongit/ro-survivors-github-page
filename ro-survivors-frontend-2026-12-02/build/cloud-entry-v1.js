import {startCloud} from './cloud-v1.js';
try {
  await startCloud();
  await import('./main-B5fPZH1M.js');
} catch(error) {
  const panel=document.createElement('div');panel.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#101a23;color:#eff4eb;display:grid;place-content:center;padding:30px;font:18px/1.8 system-ui';
  panel.textContent='雲端存檔載入失敗：'+(error?.message||'請重試');document.body.append(panel);
}
