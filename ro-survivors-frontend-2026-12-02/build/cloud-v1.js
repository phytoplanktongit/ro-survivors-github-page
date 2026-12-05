// Authenticated parent owns the database. No credential is sent to this frame.
const CLOUD_ORIGIN='https://ro-survivors-phytoplankton-cloud.alina903.chatgpt.site';
const KEY=/^ro-survivors\.(characters\.v1|account\.v1|achievements\.v1|pets\.v1|cosmetics\.v1|difficulty\.v1|profile\.v1|personal-gm\.v1|run\.v1\.[\w-]{1,40}|stages-seen\.v1\.[\w-]{1,40})$/;
export function createCloudStorage(initial,native,changed) {
  const data={};for(const [key,value] of Object.entries(initial||{})){if(!KEY.test(key)||typeof value!=='string')throw new Error('Invalid save');JSON.parse(value);data[key]=value;}
  let queued=false;
  const notify=()=>{if(!queued){queued=true;queueMicrotask(()=>{queued=false;changed({...data});});}};
  return {
    getItem(key){return KEY.test(key)?data[key]??null:native.getItem(key);},
    setItem(key,value){value=String(value);if(!KEY.test(key))return native.setItem(key,value);if(data[key]!==value){data[key]=value;notify();}},
    removeItem(key){if(!KEY.test(key))return native.removeItem(key);if(Object.hasOwn(data,key)){delete data[key];notify();}},
    snapshot(){return {...data};}
  };
}
export async function startCloud() {
  if(new URLSearchParams(location.search).get('cloud')!=='1')return;
  if(window.parent===window)throw new Error('請從私人雲端入口開啟遊戲。');
  const nonce=crypto.randomUUID();
  await new Promise((resolve,reject)=>{
    let timer,deadline;
    const ready=()=>window.parent.postMessage({channel:'ro-cloud-v1',type:'ready',nonce},CLOUD_ORIGIN);
    const listener=event=>{
      if(event.source!==window.parent||event.origin!==CLOUD_ORIGIN||event.data?.channel!=='ro-cloud-v1'||event.data.type!=='init'||event.data.nonce!==nonce)return;
      try {
        globalThis.__roCloudStorage=createCloudStorage(event.data.snapshot,localStorage,snapshot=>window.parent.postMessage({channel:'ro-cloud-v1',type:'snapshot',nonce,snapshot},CLOUD_ORIGIN));
        clearInterval(timer);clearTimeout(deadline);window.removeEventListener('message',listener);resolve();
      }catch(error){clearInterval(timer);clearTimeout(deadline);window.removeEventListener('message',listener);reject(error);}
    };
    window.addEventListener('message',listener);timer=setInterval(ready,500);ready();
    deadline=setTimeout(()=>{clearInterval(timer);window.removeEventListener('message',listener);reject(new Error('尚未取得雲端存檔，遊戲沒有啟動。請回到私人雲端入口重試。'));},45000);
  });
}
