import {pipeline,env} from 'https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2';
env.allowLocalModels=false;env.useBrowserCache=true;
let asr=null,chain=Promise.resolve();
const init=async()=>{asr=await pipeline('automatic-speech-recognition','Xenova/whisper-base',{quantized:true,
 progress_callback:p=>{if(p&&p.status==='progress')self.postMessage({type:'progress',pct:Math.round(p.progress||0),file:p.file||''})}});
 self.postMessage({type:'ready'})};
self.onmessage=e=>{const d=e.data||{};
 if(d.type==='init'){chain=chain.then(init).catch(err=>self.postMessage({type:'error',message:String(err&&err.message||err)}));return}
 if(d.type==='run'){chain=chain.then(async()=>{try{
   const t0=Date.now();
   const dur=(d.audio&&d.audio.length||0)/16000;
   const opt=dur>26?{language:'ar',task:'transcribe',chunk_length_s:30,stride_length_s:5}:{language:'ar',task:'transcribe'};
   const r=await asr(d.audio,opt);
   self.postMessage({type:'done',text:r.text||'',sec:(Date.now()-t0)/1000});
 }catch(err){self.postMessage({type:'error',message:String(err&&err.message||err)})}});return}};
