import Anthropic from "https://esm.sh/@anthropic-ai/sdk@1.20.0";
import { TEMPLATES, LA_DEFAULT } from "./templates.js";
import { pickRules, rulesBlock } from "./knowledge.js";
import { RX, TAGS, LINKS, SRC_LINKS, indicationFor } from "./prescribing.js";
import { DISEASES } from "./diseases.js";
import { REFS } from "./refs.js";
import { MEDS_SG, MEDS_UK } from "./medications.js";

// Dental words the speech model should listen for.
import { WHISPER_CORE, VOCAB, FIXES } from "./vocab.js";
const TERMS = WHISPER_CORE;
const GROQ='https://api.groq.com/openai/v1';

const $ = id => document.getElementById(id);
const raw=$('raw'), out=$('out'), st=$('status'), live=$('live'), mic=$('mic');
const get=(k,d)=>{try{return localStorage.getItem(k)??d}catch{return d}};
const put=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const fields={region:'uk',mailto:'',grkey:'',dgkey:'',ankey:'',words:'',lalines:'',extra:'',grmodel:'openai/gpt-oss-120b'};
// Settings are saved in two places on the phone (localStorage + IndexedDB) so the key survives app restarts.
const idb=(()=>{try{const r=indexedDB.open('ednotes',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');return new Promise(ok=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>ok(null)})}catch{return Promise.resolve(null)}})();
const idbPut=async(k,v)=>{const db=await idb;if(!db)return;try{db.transaction('kv','readwrite').objectStore('kv').put(v,k)}catch{}};
const idbAll=async()=>{const db=await idb;if(!db)return{};return new Promise(ok=>{try{const o={},c=db.transaction('kv').objectStore('kv').openCursor();c.onsuccess=()=>{const x=c.result;if(x){o[x.key]=x.value;x.continue()}else ok(o)};c.onerror=()=>ok({})}catch{ok({})}})};
const save=k=>{put('ed_'+k,$(k).value);idbPut('ed_'+k,$(k).value);keyStatus()};
function keyStatus(){$('keyst').textContent=$('grkey').value.trim()?'Groq key saved on this phone. Never share a screenshot of this screen.':'Keys are kept only on this phone. Never share a screenshot of this screen.'}
for (const [k,d] of Object.entries(fields)) { $(k).value=get('ed_'+k,d); $(k).addEventListener('input',()=>save(k)); $(k).addEventListener('change',()=>save(k)); }
idbAll().then(o=>{for(const k of Object.keys(fields)){const v=o['ed_'+k];if(v&&!get('ed_'+k,'')){$(k).value=v;put('ed_'+k,v)}}for(const k of Object.keys(fields))if($(k).value)idbPut('ed_'+k,$(k).value);keyStatus();if($('grkey').value.trim()&&$('sheet').classList.contains('open'))setb.click()});
try{navigator.storage?.persist?.()}catch{}
const setb=$('setb');
const openSet=()=>{if(!$('sheet').classList.contains('open'))setb.click()};
setb.onclick=()=>{const o=$('sheet').classList.toggle('open');setb.setAttribute('aria-expanded',o);setb.textContent=o?'Done':'Settings'};
// First open shows the normal screen; Settings opens only when the mic is tapped with no key.
const words=()=>[...TERMS,...$('words').value.split(',').map(s=>s.trim()).filter(Boolean)];

const grow=t=>{t.style.height='auto';t.style.height=t.scrollHeight+'px'};
[raw,out].forEach(t=>t.addEventListener('input',()=>grow(t)));
out.addEventListener('input',()=>{$('copy').disabled=!out.value.trim()});
// Next patient: clears everything. If the note hasn't been copied yet, asks for a second tap.
let copied=false, armed=null;
const clr=$('clear');
function resetClear(){clearTimeout(armed);armed=null;clr.classList.remove('warn');clr.textContent='Next patient'}
clr.onclick=()=>{
  if(on){st.textContent='Stop the mic first.';return}
  if(out.value.trim()&&!copied&&!armed){clr.classList.add('warn');clr.textContent='Note not copied yet. Tap again to clear';armed=setTimeout(resetClear,4000);return}
  resetClear();finishCopy('');learnEdits();lastGen='';hideRef();
  raw.value='';out.value='';live.textContent='';copied=false;$('copy').disabled=true;grow(raw);grow(out);$('said').open=false;typing=false;refresh();ui(false);
  st.textContent='Cleared. Ready for the next patient.';window.scrollTo({top:0,behavior:'smooth'});
};
out.addEventListener('input',()=>{copied=false});
// Paste a transcript made by the Watch / Voice Memos shortcut.
$('paste').onclick=async()=>{
  try{const t=(await navigator.clipboard.readText()||'').trim();if(!t){st.textContent='Clipboard is empty.';return}
    addText(t);closeMenu();st.textContent='Pasted. Building note…';go.click()}
  catch{raw.focus();st.textContent='Press and hold in the box, then Paste.'}
};
// Email: opens the phone's Mail app with the note filled in; the dentist presses Send. Nothing goes through a server.
$('email').onclick=()=>{
  const to=$('mailto').value.trim();
  if(!to){st.textContent='Add the email address to send notes to in Settings first.';openSet();$('mailto').focus();return}
  if(!out.value.trim())return;
  learnEdits();
  const d=new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
  location.href='mailto:'+encodeURIComponent(to).replace(/%40/g,'@')+'?subject='+encodeURIComponent('Dental note '+d)+'&body='+encodeURIComponent(out.value);
  copied=true;st.textContent='Opening Mail… press Send, then tap Next patient.';
};
$('copy').onclick=async()=>{
  learnEdits();
  try{await navigator.clipboard.writeText(out.value);copied=true;st.textContent='Copied. Paste into your notes, then tap Next patient.'}
  catch{out.focus();out.select();st.textContent='Text selected: press and hold, then Copy.'}
};

let on=false, wake=null, pending=0;
function ui(state){on=state;setHome();setTimeout(showLive,0);mic.classList.toggle('on',on);mic.setAttribute('aria-label',on?'Stop listening':'Start listening');$('micl').textContent=on?'Listening… tap to stop and build the note':(out.value.trim()?'Tap to add anything you missed':'Tap to start. Your note builds when you stop.')}
function addText(t){t=t.trim();if(!t)return;raw.value+=(raw.value&&!/\s$/.test(raw.value)?' ':'')+t+' ';grow(raw);refresh()}
// Keep the screen on the whole time the app is open (Brandon's request). The phone drops the lock
// when the app goes to the background, so it is asked for again on return and on any tap.
async function keepAwake(){if(wake&&!wake.released)return;try{wake=await navigator.wakeLock?.request('screen');wake?.addEventListener?.('release',()=>{wake=null})}catch{}}
function letSleep(){}
// iPhone stops the mic when the phone locks or the app is left. Stop cleanly, keep what was heard,
// and build the note when the dentist comes back.
let lockStop=false, lockNote=false;
function stopForLock(){if(!on)return;lockStop=true;$('dgkey').value.trim()?dgStop():grStop();if(document.visibilityState==='visible')resumeAfterLock()}
function resumeAfterLock(){if(!lockStop)return;lockStop=false;lockNote=true;st.textContent='Recording stopped when the phone locked. Building the note from what it heard…';afterStop()}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){keepAwake();resumeAfterLock()}else stopForLock()});
window.addEventListener('pagehide',stopForLock);
['pointerdown','touchend','click'].forEach(ev=>document.addEventListener(ev,()=>keepAwake(),{passive:true}));
keepAwake();
mic.onclick=()=>{
  if(on){ armCopy(); $('dgkey').value.trim()?dgStop():grStop(); afterStop(); return }
  if($('dgkey').value.trim()) dgStart();
  else if($('grkey').value.trim()) grStart();
  else {st.textContent='One-time setup: add your free Groq key in Settings to start.';openSet()}
};

// ---------- Listening (default, free): phrase-by-phrase -> Groq Whisper large v3 ----------
// The mic is cut into short phrases at natural pauses, so words appear a second or two after you say them.
let rec=null, recStream=null, vadCtx=null, vadTimer=null, seq=0, nextSeq=0;
const done=new Map();
function whisperPrompt(){
  // Whisper uses this as spelling context (max ~224 tokens): dental words plus the end of what was just said.
  // Custom words first so they are never cut, then the core list, then the last words said.
  const tail=raw.value.slice(-220), mine=$('words').value.split(',').map(s=>s.trim()).filter(Boolean);
  let list='';for(const w of [...mine,...TERMS]){if(list.length+w.length+2>820-tail.length)break;list+=(list?', ':'')+w}
  return 'Dental appointment dictation. '+list+'. '+tail;
}
function flush(){
  // Add finished phrases in the order they were spoken, even if replies come back out of order.
  while(done.has(nextSeq)){addText(done.get(nextSeq));done.delete(nextSeq);nextSeq++}
  showLive();
}
function showLive(){
  if(!on&&!pending){live.textContent='';return}
  const t=raw.value.trim();
  live.textContent=(t?'…'+t.slice(-260):'')+(pending?' ●':'');
}
async function transcribe(blob,n){
  if(blob.size<1500){done.set(n,'');flush();return}
  pending++;showLive();
  let text='';
  try{
    const ext=blob.type.includes('mp4')?'m4a':blob.type.includes('ogg')?'ogg':'webm';
    const fd=new FormData();
    fd.append('file',blob,'chunk.'+ext);
    fd.append('model','whisper-large-v3');
    fd.append('language','en');
    fd.append('temperature','0');
    fd.append('prompt',whisperPrompt());
    const r=await fetch(GROQ+'/audio/transcriptions',{method:'POST',headers:{Authorization:'Bearer '+$('grkey').value.trim()},body:fd});
    if(!r.ok)throw new Error(r.status===401?'Groq key not accepted. Check Settings.':r.status===429?'Free limit reached for now, try again shortly.':'Transcription error '+r.status);
    text=(await r.json()).text||'';
    // Whisper sometimes "hears" these in silence.
    text=text.replace(/\b(thank(s| you) (so much )?for watching|please subscribe|subscribe to (my|the) channel)[.!]?/gi,'').trim();
    if(/^\s*(thank you\.?|you\.?|\.)?\s*$/i.test(text))text='';
  }catch(e){st.textContent=e.message||'Could not reach Groq.'}
  finally{pending--;done.set(n,text);flush()}
}
function newRecorder(){
  const type=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported(t));
  const r=new MediaRecorder(recStream,type?{mimeType:type}:undefined);
  const parts=[], n=seq++;
  r.speech=false; r.t0=Date.now();
  r.ondataavailable=e=>{if(e.data&&e.data.size)parts.push(e.data)};
  r.onstop=()=>{ if(r.speech) transcribe(new Blob(parts,{type:r.mimeType||type||'audio/mp4'}),n); else {done.set(n,'');flush()} };
  r.start();
  return r;
}
function setLevel(n,silent){const el=$('lvl');if(!el)return;
  if(n<0){el.hidden=true;$('lvlw').hidden=true;return}
  el.hidden=false;[...el.children].forEach((d,i)=>d.classList.toggle('on',i<n));
  $('lvlw').hidden=!silent;$('micl').hidden=!!silent;}
function cut(){ if(rec&&rec.state==='recording'){rec.stop();rec=newRecorder()} }
async function grStart(){
  try{recStream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,channelCount:1}})}
  catch{st.textContent='Microphone not allowed. Check Settings > Safari > Microphone.';return}
  recStream.getAudioTracks().forEach(t=>t.addEventListener('ended',()=>{if(on)stopForLock()}));
  seq=0;nextSeq=0;done.clear();
  rec=newRecorder();
  // Simple voice detection: cut a phrase after ~0.7 s of quiet, or at 15 s.
  try{
    vadCtx=new (window.AudioContext||window.webkitAudioContext)();
    await vadCtx.resume();
    const an=vadCtx.createAnalyser();an.fftSize=1024;
    vadCtx.createMediaStreamSource(recStream).connect(an);
    const buf=new Float32Array(an.fftSize);
    let floor=0.01, quiet=0, lv=0, lastTalk=Date.now();
    vadTimer=setInterval(()=>{
      if(!rec)return;
      an.getFloatTimeDomainData(buf);
      let s=0;for(let i=0;i<buf.length;i++)s+=buf[i]*buf[i];
      const rms=Math.sqrt(s/buf.length);
      floor=Math.min(Math.max(rms,0.002),floor*1.002+0.00002);
      const talking=rms>Math.max(0.012,floor*3);
      if(talking){rec.speech=true;quiet=0;lastTalk=Date.now()}else quiet+=100;
      // Signal dots: 0-5 lit by loudness (smoothed), and a warning after 15 s of silence.
      const tgt=rms<0.006?0:rms<0.012?1:rms<0.025?2:rms<0.05?3:rms<0.09?4:5;
      lv=tgt>lv?tgt:Math.max(tgt,lv-0.5);setLevel(Math.round(lv),Date.now()-lastTalk>15000);
      const age=Date.now()-rec.t0;
      if((rec.speech&&quiet>=700&&age>=3000)||age>=15000)cut();
    },100);
  }catch{ vadTimer=setInterval(cut,8000); }
  await keepAwake();ui(true);st.textContent='';showLive();
}
function grStop(){
  setLevel(-1);
  clearInterval(vadTimer);vadTimer=null;
  if(rec&&rec.state==='recording')rec.stop();
  rec=null;
  try{vadCtx&&vadCtx.close()}catch{};vadCtx=null;
  setTimeout(()=>{recStream&&recStream.getTracks().forEach(t=>t.stop());recStream=null},300);
  letSleep();ui(false);
}

// ---------- Listening (optional): Deepgram Nova-3 Medical, live, if a Deepgram key is set ----------
let ws=null, ctx=null, stream=null, node=null, keep=null;
const WORKLET=`class P extends AudioWorkletProcessor{process(i){const c=i[0]&&i[0][0];if(c){const b=new Int16Array(c.length);for(let n=0;n<c.length;n++){const s=Math.max(-1,Math.min(1,c[n]));b[n]=s<0?s*32768:s*32767}this.port.postMessage(b.buffer,[b.buffer])}return true}}registerProcessor('pcm',P)`;

async function dgStart(){
  const key=$('dgkey').value.trim();
  try{
    ctx=new (window.AudioContext||window.webkitAudioContext)();
    await ctx.resume();
    stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,channelCount:1}});
  }catch(e){st.textContent='Microphone not allowed. Check Settings > Safari > Microphone.';dgStop();return}
  const p=new URLSearchParams({model:'nova-3-medical',language:'en',smart_format:'true',punctuate:'true',interim_results:'true',endpointing:'400',encoding:'linear16',sample_rate:String(ctx.sampleRate),channels:'1'});
  words().forEach(w=>p.append('keyterm',w));
  ws=new WebSocket(`wss://api.deepgram.com/v1/listen?${p}`,['token',key]);
  ws.binaryType='arraybuffer';
  ws.onopen=async()=>{
    const url=URL.createObjectURL(new Blob([WORKLET],{type:'application/javascript'}));
    await ctx.audioWorklet.addModule(url);
    const src=ctx.createMediaStreamSource(stream);
    node=new AudioWorkletNode(ctx,'pcm');
    node.port.onmessage=e=>{if(ws&&ws.readyState===1)ws.send(e.data)};
    src.connect(node);
    keep=setInterval(()=>{if(ws&&ws.readyState===1)ws.send(JSON.stringify({type:'KeepAlive'}))},8000);
    await keepAwake();
    ui(true);st.textContent='';
  };
  ws.onmessage=e=>{
    let m;try{m=JSON.parse(e.data)}catch{return}
    if(m.type!=='Results')return;
    const t=m.channel?.alternatives?.[0]?.transcript||'';
    if(m.is_final){addText(t);live.textContent=''}else live.textContent=t;
  };
  ws.onerror=()=>{st.textContent='Could not reach Deepgram. Check your key and internet.'};
  ws.onclose=e=>{if(on&&e.code!==1000)st.textContent='Listening stopped ('+(e.reason||'connection closed')+').';stop()};
}
function dgStop(){
  if(ws&&ws.readyState===1){try{ws.send(JSON.stringify({type:'CloseStream'}))}catch{}}
  const w=ws;ws=null;setTimeout(()=>{try{w&&w.close()}catch{}},1500);
  clearInterval(keep);
  try{node&&node.disconnect()}catch{}
  stream&&stream.getTracks().forEach(t=>t.stop());
  try{ctx&&ctx.close()}catch{}
  letSleep();
  node=stream=ctx=null;ui(false);
}

// ---------- Note writer ----------
const byId=id=>TEMPLATES.find(t=>t.id===id);
const tname=id=>id==='recall'&&$('region').value==='sg'?'Checkup':byId(id).name.split(' (')[0];
// Only glossary words that look like something in the dictation (keeps the prompt within the free limit).
function glossary(text){
  const t=' '+(text||'').toLowerCase().replace(/[^a-z0-9/&\s-]/g,' ')+' ';
  const hit=w=>{const k=w.toLowerCase();return k.length<5?t.includes(' '+k+' '):t.includes(k.slice(0,4))};
  return VOCAB.filter(hit).slice(0,160).join(', ')||'n/a';
}
function styleRules(text){
  const extra=$('extra').value.trim();
  return `Style rules:
- Be as terse as possible: the fewest words that keep the full clinical meaning. Telegraphic style, no full sentences, no filler ("patient reports", "noted", "there is").
- Terse never means dropping clinical detail. Keep every pain descriptor that was MENTIONED (character e.g. throbbing, aching, sharp, dull; onset, duration, triggers, relieving factors, radiation, night pain, severity, analgesics), briefly, e.g. "throbbing pain 47, 3/7, worse hot & biting, ibuprofen helps". Never add a descriptor that wasn't mentioned.
- Use standard dental shorthand (NAD, MOD, DO, BW, OPG, OHI, ${$('region').value==='sg'?'SAP':'S&P'}, PA, LA, TTP, Hx, c/o, NKDA, Rx, Tx, XLA, POIG, NV).${$('region').value==='sg'?' The dentist\'s own abbreviations: electric toothbrush = ETB, twice daily = BD (e.g. "ETB BD"), bitewing(s) = BW, scale and polish = SAP, topical fluoride / fluoride varnish = TP. A gap between two back teeth is an "open contact" (e.g. "open contact #25-26"); "diastema" only for spacing between front teeth.':''}
${toothRule()}
- If only a region is given and no tooth can be worked out, use URQ, ULQ, LLQ, LRQ (or "upper anteriors", "lower anteriors").
${$('region').value==='sg'?'':'- Fracture is written as "#", e.g. "Horizontal # UR1".'}
- Time periods: months as x/12 (3 months = 3/12, 6 months = 6/12, 7 months = 7/12), weeks as x/52 (2 weeks = 2/52), days as x/7 (5 days = 5/7). "Usual/routine/normal recall" = "Recall 6/12". Never write a recall interval that was not said.
- Spell dental terms, materials and drugs correctly. Glossary: ${glossary(text)}.
- Typical speech-to-text mishearings: ${FIXES}
- The dictation is a speech-to-text transcript and may contain misheard words, filler, repeats and self-corrections ("no wait, the 47"). Interpret it as the dentist meant it. Common mishearings: "sex"/"sick"/"sticks" = six, "for" = four, "ate" = eight, "too" = two (e.g. "lower right sex" = lower right six). The tooth the DENTIST names wins over the patient's vague description of where it hurts.
- Ignore stray phrases the speech-to-text invents in silence, e.g. "Thank you for watching", "Thanks for watching", "Subscribe".
- Remove names, dates of birth, addresses or other patient identifiers.
${$('region').value==='uk'?'- BPE as two rows of three, upper then lower, e.g. "212/222". Keep * for furcation.\n':''}- No markdown: no ** and no "#" headings (${$('region').value==='sg'?'# only before tooth numbers':'only use # to mean fracture'}). Output the note only, nothing before or after.${extra?'\n- Also: '+extra:''}`;
}
function toothRule(){
  if($('region').value==='sg') return `- Teeth: ALWAYS "#" + the FDI two-digit number, NEVER words: "#21", "#46". Ranges/adjacent teeth: "#25-26". Surfaces go straight after the number in lower case: "#26m" (mesial), "#36mo", "#11b". "Lower right six" / "LR6" = #46, "upper right central" = 11, "upper left central" = 21, "lower left six" = 36, "upper right seven" = 17. Primary #51-85. A tooth described by position ("the tooth in front of the lower right wisdom tooth") becomes its number (#47). Template text such as "LL8 / LR8" becomes #38 / #48. Here "#" marks a tooth, so write fractures in words ("fracture", "chip"), never as "#".`;
  return `- Teeth: ALWAYS UK quadrant shorthand, NEVER words and never FDI numbers: UR, UL, LL, LR + tooth 1-8 with no space. "Lower right six" = LR6, "upper right central" = UR1, "upper left central" = UL1, "lower left wisdom tooth" = LL8, "upper right seven" = UR7. Primary teeth use letters: "lower left primary second molar" = LLE. A tooth described by position ("the tooth in front of the lower right wisdom tooth") becomes LR7. If the dentist says an FDI number like "46", write LR6.`;
}
function regionRules(){
  if($('region').value==='sg') return `- The dentist practises in Singapore. Keep each line short, but record everything discussed in short bullet points (findings, diagnosis, options, each risk, cost, pt decision, appointments needed). Skip UK-specific items: no BPE/6PPC, no radiograph justification or grading, no NICE/SDCEP/NHS/111 references in the note itself. Reminders: only safety/consent-critical gaps (MH, consent, LA details if LA was given).`;
  return `- Reminders may also cover UK record items: MH, consent, LA details (only if LA was given), BPE (exams), radiograph justification/grade, oral cancer screen (exams), recall interval.`;
}
function templateRules(){
  return `How to use the template layout(s):
- The layout gives only the headings and their order. Fill a heading ONLY with what the dictation says. If nothing was said for a heading, DELETE the heading. Never write a default or assumed value: no "NAD", "nil", "N", "no changes", "WNL", "POIG", "consent given", drug names or doses unless they were said.
- Things the patient or dentist actually SAID count, including negatives: "no changes to health", "no new allergies", "nothing else" (meds), "no concerns" -> record them (e.g. "MH- atorvastatin only. No allergies. No changes", "C/O- nil"). Correct obvious drug misspellings (atovastatin = atorvastatin).
- Things done and said aloud count too: "screening for oral cancer" -> "Oral cancer screening- done"; "gums look healthy" -> "Gingivae healthy".
- Only record what was actually said or asked. A value never said (e.g. recall interval, risk levels, BPE) is left out and goes in REMINDERS instead. HPC: only the questions the dentist asked and the patient's answers (e.g. if radiation was asked, write the answer; do not add lingers, night pain, severity, swelling etc. if not asked).
- Do NOT write a staff/surgery header (e.g. "BB/___ present", "SURGERY") and leave out "pt happy". ${$('region').value==='sg'?'Do NOT write an appointment title line (no "Recall exam", "CHECKUP"): start straight with the first heading, e.g. "C/O- ...". If the visit had two appointment types, separate the two notes with a blank line only.':'Start with the appointment title line.'}
${$('region').value==='uk'?'- On the line straight after the title, always write: "Capacity and consent confirmed for appt to proceed".':'- Do not write a "capacity and consent confirmed" line.'}
- If the visit covered more than one appointment type (e.g. recall exam then a filling), write each note one after another, separated by a blank line.

Things the dentist says that MUST be in the note when said (never drop them):
- C/O is ONLY the patient's main complaint(s) and its symptoms (e.g. "C/O- incisal edge chip #21, no pain"). Findings the dentist spots (gaps, spots, wear, caries) go under their own headings below, not in C/O.
- Every intra-oral and extra-oral finding (caries with tooth and surface, plaque, calculus, gingivae, bleeding, wear/attrition, soft tissues).
- Radiographs and other special investigations (sensibility tests, TTP, perio probing, photos): what was taken/done, the reason if said (e.g. "2 yrs since last"), AND the findings, e.g. "PA 46: deep distal caries into pulp". Never assume the film type: "one on the left, one on the right" = "Radiographs L+R" (only write BW/PA/OPG if said).
- Diagnosis.
- Every treatment option discussed, including leaving it alone and what may happen then, which one the patient chose, cost, appointment length and number of visits if said. The options list holds only what was offered/discussed (and accepted or declined); treatment actually DONE today goes only under "Tx today", never repeated under options.
- Any reason the dentist gives for a decision or for an option being unsuitable, as its own short bullet (e.g. "- #21 chip very small, composite unsuitable").
- Risks explained to the patient: a line "Risks:" then each risk as its own short "- " bullet (e.g. "- pulp may die -> RCT (up to 15%)"), then "Pt understood" if said.
- Treatment done today, prescriptions (only drugs and doses actually said), advice given.
- The plan in order and patient requests (e.g. "Pt would like S&P").
- Write each finding once, under the best heading. Do not repeat a finding under the diagnosis.

LAST LINE of every note, always: "NV: " + the likely next visit and what for, with length and number of visits if said (e.g. "NV: crown prep 11, 80 min (up to 3 visits)", "NV: denture fit", "NV: extirpation 46, then S&P"). If unclear write "NV: ___". Write "NV", never "Next visit". Only one NV line.
- A standard list (risks, POIG/post-op advice, OHI) may be written out in full only when the dictation says it was given (e.g. "usual risks explained", "POIG given").

Reminders (after the note, NOT part of the note):
After the note write a line "REMINDERS:" followed by up to ${$('region').value==='sg'?3:5} lines starting "- ", each 1-8 words, listing important things the dentist did not ask, check or record (e.g. "- MH not checked", "- Night pain / severity not asked", "- LA batch not recorded"${$('region').value==='uk'?', "- BPE not recorded", "- Radiograph justification/grade"':''}). Most important first. NEVER remind about allergies. Only remind about LA (agent, dose, batch) when treatment under LA was actually done this visit, not when treatment was only discussed or planned. Never put a reminder into the note. If nothing important is missing, write "REMINDERS: none".
${regionRules()}`;
}
// Clinical guidance (knowledge.js): only rules for this appointment type or words in the dictation are sent.
function guidance(ids,text){
  const sg=$('region').value==='sg', n=sg?3:4;
  const rules=rulesBlock(pickRules(ids,text,$('region').value));
  return `Prescriptions in the note: write as "Rx: drug strength, dose frequency x days/7 (quantity)", e.g. "Rx: Amoxicillin 500mg caps, 1 TDS x 5/7 (15)". Only write a drug the dentist actually named, and only the parts that were said ("painkillers or antibiotics" discussed is NOT a prescription). If the dentist says "usual/standard course" or "as per guidelines", use the regimen from the guidance below.

After the REMINDERS lines, write a line that starts "CHECKS:" followed by at most ${n} lines, each starting "- " and under 18 words. These are private reminders for the dentist and are NOT part of the note. Only include clinically important points, most important first:
- a drug, dose, frequency or duration that was said and differs from the guidance (give the guidance regimen)
- a safety issue raised by something said in the medical history (e.g. anticoagulant: INR/physician advice; antiresorptive: MRONJ risk; IE high risk: prophylaxis; drug interaction; allergy)
- a procedure whose guideline indication or required record was not stated (e.g. 8 removed without a stated indication, radiograph without justification)
- a recall interval outside the guidance range, or a red flag needing referral
Never flag missing allergy records, and never flag LA details unless treatment under LA was done this visit. End each line with a short source in brackets, taken only from the sources named in the guidance below${sg?', e.g. (CDSS 2024), (SDC), (NDCS), (SMJ 2018), (MOH CPG), (HealthHub). Singapore mode: NEVER cite or rely on SDCEP, NICE, FDS, BSP, FGDP, BNF or any other UK guidance; if no Singapore source in the guidance supports a point, leave that point out':', e.g. (SDCEP), (NICE TA1)'}. Never put a CHECKS point into the note, and never treat guidance as a finding: the note only contains what was said. If nothing is important, write "CHECKS: none".
${rules?`\nGuidance (paraphrased from ${sg?'Singapore and Singapore-endorsed':'UK'} guidelines and clinical teaching; use it only for the Rx format and CHECKS):\n${rules}\n`:''}`;
}
const INTRO='You are an experienced dental nurse writing a dentist\'s clinical note from their dictation during an appointment. The note will be pasted into Plato dental software as plain text.';
// Templates are sent as headings only. Their default values ("all NAD", "No changes", "POIG", drug doses)
// used to leak into notes, so the model never sees them.
function skeleton(text){
  const lines=text.split('\n'), out=[];
  const hasTx=/^(Treatment today|Tx today)/m.test(text);
  lines.forEach((l,i)=>{
    if(!l.trim()||/^\s/.test(l))return;
    const s=l.trim();
    if(i===0){out.push($('region').value==='sg'?s.replace(/\s*___.*/,'').replace(/^RECALL EXAMINATION$/,'CHECKUP'):s.replace(/\s*___.*/,''));return}
    if(s==='-'||s.startsWith('- ')){if(out[out.length-1]!=='- ')out.push('- ');return}
    if(/^Rx given today\s*=/.test(s)){if(!hasTx)out.push('Tx today:');return}
    const m=s.match(/^(.{1,80}?)(- |: |:$|-$)/);
    if(m&&/^(Next visit|NV|TCA)\b/i.test(m[1].trim()))return;
    if(!m)return; // statement lines ("Pt understood and verbal consent given") are defaults: drop
    let lab=m[1].replace(/\s*\(?tooth ___.*$/,'').replace(/___/g,'').trim();
    lab=lab.replace(/^Medical History checked today$/,'MH').replace(/^Charting updated\. /,'');
    out.push(lab+m[2].trim());
  });
  return out.join('\n');
}
// Singapore mode: strip UK guideline names from template wording.
const sgText=t=>$('region').value!=='sg'?t:t.replace(/\s*\(managed per SDCEP\)/g,'').replace(/\s*\(risk based, NICE CG19\)/g,' (risk based)').replace(/no NICE indication/g,'no indication').replace(/NICE indication/g,'Indication');
function tplBlock(ids){return ids.map(id=>byId(id)).filter(Boolean).map(t=>`=== TEMPLATE LAYOUT: ${t.name} ===\n${sgText(skeleton(t.text))}`).join('\n\n')+laBlock()}
const laLines=()=>$('lalines').value.split('\n').map(x=>x.trim()).filter(Boolean);
function laBlock(){const l=laLines();return l.length?`\n\nThe dentist's usual LA lines (use ONLY if LA was given: copy the line that matches what was said, change only details the dentist stated, leave unstated blanks as ___):\n${l.join('\n')}`:`\n\nLA line format (use ONLY if LA was given, and only the details said): ${LA_DEFAULT}`}
function prompt(text,ids){
  return `${INTRO}

${templateRules()}

${styleRules(text)}${styleBlock()}

${guidance(ids,text)}

${tplBlock(ids)}

Dictation:
"""
${text}
"""`;
}
function mergePrompt(note,text,ids,all){
  return `${INTRO}

You already wrote the note below (the dentist may have edited it by hand). The dentist has now dictated extra things they forgot, from the same appointment. Return the FULL updated note:
- Keep everything already in the note exactly as it is, unless the new dictation clearly corrects or replaces it.
- Put each new item on the right line, in the template's order, adding the line if it isn't there yet.
- Redo the REMINDERS and CHECKS lines for the whole updated note (the current note below has none).

${templateRules()}

${styleRules(all)}${styleBlock()}

${guidance(ids,all)}

${tplBlock(ids)}

Current note:
"""
${note}
"""

Extra dictation:
"""
${text}
"""`;
}

// ---------- Personal phrase learning (always on) ----------
// When the dentist edits a note before copying, remember which lines were reworded (short snippets only,
// kept on this phone) and show the note writer the latest ones so future notes match their wording.
let lastGen='';
const STYLE_KEY='ed_style';
function getStyle(){try{return JSON.parse(localStorage.getItem(STYLE_KEY)||'[]')}catch{return[]}}
function wordsOf(s){return s.toLowerCase().split(/[^a-z0-9/#]+/).filter(Boolean)}
function sim(a,b){const A=new Set(wordsOf(a)),B=new Set(wordsOf(b));if(!A.size||!B.size)return 0;let n=0;for(const w of A)if(B.has(w))n++;return n/Math.max(A.size,B.size)}
function learnEdits(){
  const gen=lastGen, now=out.value;if(!gen||!now||gen.trim()===now.trim())return;
  const g=gen.split('\n').map(s=>s.trim()).filter(Boolean), e=now.split('\n').map(s=>s.trim()).filter(Boolean);
  const gone=g.filter(l=>!e.includes(l)), added=e.filter(l=>!g.includes(l));
  const pairs=[];
  for(const n of added){let best=null,bs=0;for(const o of gone){const s=sim(o,n);if(s>bs){bs=s;best=o}}
    if(best&&bs>=0.3&&best.length<=180&&n.length<=180)pairs.push({from:best,to:n})}
  if(!pairs.length)return;
  let st=getStyle().filter(p=>!pairs.some(q=>q.from===p.from));st=[...st,...pairs].slice(-40);
  localStorage.setItem(STYLE_KEY,JSON.stringify(st));idbPut(STYLE_KEY,JSON.stringify(st));lastGen=now;styleCount();
}
function styleBlock(){const s=getStyle().slice(-15);if(!s.length)return '';
  return '\n\nThe dentist\'s own wording, learned from their past edits. Match this style and phrasing when the same kind of line comes up (do NOT copy any findings from these examples):\n'+s.map(p=>`- instead of "${p.from}" they write "${p.to}"`).join('\n');}
function styleCount(){const el=$('stylen');if(el){const n=getStyle().length;el.textContent=n?`Learning your wording: ${n} edit${n>1?'s':''} remembered.`:'Learning your wording: edit a note before copying and future notes will match.'}}
// Step 1: work out which template(s) fit the dictation. Small prompt, so it fits the free tier.
async function detect(text,write){
  const list=TEMPLATES.map(t=>`${t.id}: ${t.name}`).join('\n');
  const p=`A dentist dictated the transcript below during one appointment. Which note template(s) fit? Usually one. Use more than one only if clearly different procedures were done in the same visit (e.g. a recall exam and then a filling). Default to "recall" (routine check-up). Only choose another template when the dictation clearly describes that appointment type (e.g. "emergency" for a pain or problem visit, a procedure being done).

Templates:
${list}

Transcript:
"""
${text.slice(0,4000)}
"""

Reply with only the template ids, comma separated, nothing else.`;
  const r=await write(p);
  const ids=(r.match(/[a-z_0-9]+/g)||[]).filter(id=>byId(id));
  return [...new Set(ids)].slice(0,3).length?[...new Set(ids)].slice(0,3):['recall'];
}

// Appointment type picker (Auto = detect from what you say).
const typeSel=$('type');
typeSel.innerHTML='<option value="auto">Auto-detect</option>'+TEMPLATES.map(t=>`<option value="${t.id}">${t.name.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</option>`).join('');
// Singapore calls the routine visit a Checkup.
function labelRecall(){const o=typeSel.querySelector('option[value="recall"]');if(o)o.textContent=$('region').value==='sg'?'Checkup (routine)':byId('recall').name;
  const au=typeSel.querySelector('option[value="auto"]');if(au)au.textContent='Auto-detect ('+($('region').value==='sg'?'Checkup':'Recall')+' if unsure)'}
labelRecall();$('region').addEventListener('change',labelRecall);
let lastIds=null;

// Remove headings that were left empty, and lone "-" lines.
function tidy(note){
  const L=note.split('\n').map(l=>l.replace(/\s+$/,''));
  const isItem=l=>/^\s*-\s*\S/.test(l);
  const out=[];
  for(let i=0;i<L.length;i++){
    const l=L[i];
    if(/^\s*-\s*$/.test(l))continue;
    if(i>0&&/^[^-\s][^:]{0,80}?(:|-)$/.test(l.trim())){
      let j=i+1;while(j<L.length&&/^\s*-?\s*$/.test(L[j]))j++;
      if(!(j<L.length&&isItem(L[j])))continue;
    }
    out.push(l);
  }
  let t=out.join('\n').replace(/\n{3,}/g,'\n\n').trim();
  // Singapore: no appointment title line at the top.
  if($('region').value==='sg'){const f=t.split('\n')[0].trim().toLowerCase();if(f&&!/[:-]/.test(f)&&(/^(recall|check-?up|routine)/.test(f)||TEMPLATES.some(x=>x.name.toLowerCase()===f)))t=t.split('\n').slice(1).join('\n').trim()}
  // Exactly one NV line, at the very end.
  t=t.replace(/^\s*(Next visit|TCA)\s*[:-]\s*/gim,'NV: ');
  const nv=[...t.matchAll(/^\s*NV\s*[:-]\s*(.*)$/gim)].map(m=>m[1].trim()).filter(x=>x&&!/^_+$/.test(x));
  t=t.replace(/^\s*NV\s*[:-].*$\n?/gim,'').trim();
  return t?t+'\nNV: '+(nv.length?nv.join('; '):'___'):t;
}
// The note writer returns the note, then "REMINDERS:" and "CHECKS:" lines. Those are shown in a
// separate box under the note and never copied.
function splitChecks(t){
  t=t||'';
  const re=/(^|\n)\s*(REMINDERS|CHECKS|Missing)\s*:/i;
  const m=t.match(re);
  if(!m)return{note:tidy(t),reminders:[],checks:[]};
  const note=tidy(t.slice(0,m.index));
  const reminders=[],checks=[];let cur=reminders;
  for(let line of t.slice(m.index).split('\n')){
    const h=line.match(/^\s*(REMINDERS|CHECKS|Missing)\s*:\s*(.*)$/i);
    if(h){cur=/checks/i.test(h[1])?checks:reminders;line=h[2];
      if(/missing/i.test(h[1])){line.split(',').forEach(x=>{x=x.trim();if(x)cur.push(x+' not recorded')});continue}}
    line=line.replace(/^\s*[-•*]\s*/,'').trim();
    if(line&&!/^none\.?$/i.test(line))cur.push(line);
  }
  return{note,reminders,checks};
}
function fill(ul,list){ul.innerHTML='';for(const c of list){const li=document.createElement('li');li.textContent=c;ul.appendChild(li)}}
function showChecks(reminders,checks=[]){
  fill($('remlist'),reminders);fill($('checklist'),checks);
  $('remwrap').hidden=!reminders.length;$('chkwrap').hidden=!checks.length;
  $('checks').hidden=!reminders.length&&!checks.length;
}

// Text that has already gone into the note, so later dictation can be added on.
let usedText='';
const go=$('go');
const syncGo=()=>{go.textContent=out.value.trim()?'Update note':'Make notes';refresh()};
out.addEventListener('input',syncGo);
$('clear').addEventListener('click',()=>{if(!raw.value){usedText='';lastIds=null;typeSel.value='auto';showChecks([],[])};syncGo()});

// Auto-copy: iPhone only allows copying during a tap, so the copy is started at the tap (stop mic / Make notes)
// and filled in when the note arrives.
let copyJob=null;
function armCopy(){
  if(copyJob||!window.ClipboardItem||!navigator.clipboard?.write)return;
  let ok,no;const p=new Promise((a,b)=>{ok=a;no=b});
  copyJob={ok,no};
  try{navigator.clipboard.write([new ClipboardItem({'text/plain':p.then(t=>new Blob([t],{type:'text/plain'}))})]).then(()=>{copied=true;st.textContent=st.textContent.replace('Check it, then Copy.','Copied. Check it, then paste.')}).catch(()=>{})}catch{}
}
function finishCopy(text){
  const j=copyJob;copyJob=null;
  if(j){if(text)j.ok(text);else j.no(new Error('no note'));return}
  if(text)navigator.clipboard?.writeText?.(text).then(()=>{copied=true;st.textContent=st.textContent.replace('Check it, then Copy.','Copied. Check it, then paste.')}).catch(()=>{});
}
go.onclick=async()=>{
  armCopy();
  const all=raw.value.trim();
  const note=out.value.trim();
  const merge=!!note&&!!usedText&&all.startsWith(usedText.trim());
  const text=merge?all.slice(usedText.trim().length).trim():all;
  if(!text){finishCopy('');st.textContent=note?'Nothing new to add. Tap the mic and dictate what you missed.':'Dictate or type something first.';return}
  const apiKey=$('ankey').value.trim(), grKey=$('grkey').value.trim();
  if(!apiKey&&!grKey){finishCopy('');st.textContent='Add your free Groq key in Settings first.';openSet();return}
  go.disabled=true;
  const write=p=>apiKey?claudeWrite(apiKey,p):groqWrite(grKey,p);
  try{
    let ids;
    if(typeSel.value!=='auto') ids=[typeSel.value];
    else if(merge&&lastIds) ids=lastIds;
    else { st.textContent='Working out the appointment type…'; ids=await detect(all,write); }
    lastIds=ids;
    st.textContent=merge?'Adding to your note…':'Writing notes ('+ids.map(tname).join(' + ')+')…';
    const p=merge?mergePrompt(note,text,ids,all):prompt(text,ids);
    const raw0=await write(p);
    const {note:result,reminders,checks}=splitChecks(raw0);
    if(!result){finishCopy('');st.textContent='No note came back. Try again.';return}
    showChecks(reminders,checks);
    out.value=result;lastGen=result;usedText=all;copied=false;$('copy').disabled=false;syncGo();grow(out);if(lastIds&&lastIds.length===1&&typeSel.value==='auto')typeSel.value=lastIds[0];
    st.textContent=(lockNote?'Recording stopped when the phone locked; note built from what it heard. ':'')+(merge?'Added to your note':'Done')+' ('+lastIds.map(tname).join(' + ')+'). Check it, then Copy.';lockNote=false;
    finishCopy(result);
  }catch(e){
    finishCopy('');
    const s=e?.status;
    st.textContent=s===401?'Key not accepted. Check it in Settings.':s===429?'Busy, wait a minute and try again.':(e?.message||'Something went wrong.');
  }finally{go.disabled=false}
};

// When you stop the mic and a note already exists, add the new bit to it automatically.
async function afterStop(){
  await new Promise(r=>setTimeout(r,1800));
  for(let i=0;i<200&&pending>0;i++)await new Promise(r=>setTimeout(r,300));
  if(!on&&raw.value.trim())go.click();
}

async function claudeWrite(apiKey,p){
  const client=new Anthropic({apiKey,dangerouslyAllowBrowser:true});
  const msg=await client.beta.messages.create({
    model:'claude-opus-5-5',
    max_tokens:16000,
    output_config:{effort:'low'},
    betas:['server-side-fallback-2026-07-01'],
    fallbacks:'default',
    messages:[{role:'user',content:p}],
  });
  if(msg.stop_reason==='refusal')throw new Error('The note writer declined this one. Try rewording.');
  return msg.content.filter(b=>b.type==='text').map(b=>b.text).join('').trim();
}

// Free note writer: an open model on Groq's free tier.
function groqBody(p){
  const model=$('grmodel').value.trim()||'openai/gpt-oss-120b';
  const b={model,temperature:0.2,max_completion_tokens:4000,messages:[{role:'user',content:p}]};
  if(model.includes('gpt-oss'))b.reasoning_effort=/Reply with only the template ids/.test(p)?'low':'medium';
  return b;
}
async function groqWrite(key,p){
  const r=await fetch(GROQ+'/chat/completions',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},
    body:JSON.stringify(groqBody(p))});
  if(!r.ok){const t=await r.text();const e=new Error(r.status===401?'Groq key not accepted. Check Settings.':r.status===429?'Free limit reached for now, try again in a minute.':'Note writer error '+r.status+': '+t.slice(0,160));e.status=r.status;throw e}
  const j=await r.json();
  return (j.choices?.[0]?.message?.content||'').replace(/\*\*/g,'').trim();
}

// ---------- Layout: menu, show/hide, redo ----------
let typing=false;
const menu=$('menu'), menub=$('menub');
function closeMenu(){menu.hidden=true;menub.setAttribute('aria-expanded','false')}
menub.onclick=e=>{e.stopPropagation();const o=menu.hidden;menu.hidden=!o;menub.setAttribute('aria-expanded',String(o))};
document.addEventListener('click',e=>{if(!menu.hidden&&!menu.contains(e.target))closeMenu()});
setb.addEventListener('click',closeMenu);
$('setdone').onclick=()=>{if($('sheet').classList.contains('open'))setb.click()};
// Prescribing tab: table for the current region. Tapping a prescription copies an Rx line.
// The search box shows only rows (or whole sections) containing the words typed, and highlights them.
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const tagsFor=d=>TAGS.filter(([re])=>re.test(d)).map(([,w])=>w).join(' ');
function hl(t,words){let h=linkify(esc(t));for(const w of words){if(w.length<2)continue;h=h.split(/(<[^>]+>)/).map(x=>x.startsWith('<')?x:x.replace(new RegExp('('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi'),'<mark>$1</mark>')).join('')}return h}
// "(CDSS)", "(HealthHub NSAIDs)" etc. become coloured links to the source.
function linkify(h){const a=k=>`<a class="src" href="${LINKS[k]}" target="_blank" rel="noopener">${k.replace(/ (NSAIDs|metronidazole)$/,'')}</a>`;return h.replace(/\(([^()]{2,60})\)/g,(m,k)=>{const ks=k.split(/;\s*/);return ks.every(x=>LINKS[x])?ks.map(a).join(' '):m})}
function showRx(){
  const r=RX[$('region').value==='sg'?'sg':'uk'];
  const q=$('rxq').value.trim().toLowerCase(), words=q.split(/\s+/).filter(Boolean);
  const hit=t=>words.every(w=>t.toLowerCase().includes(w));
  $('rxtitle').textContent=r.title;
  $('rxsrc').innerHTML='Sources: '+esc(r.src)+'<br>'+SRC_LINKS[$('region').value==='sg'?'sg':'uk'].map(([t,u])=>`<a class="src" href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join(' ');
  const reg=$('region').value==='sg'?'sg':'uk', favs=getFavs(reg);
  const favRows=r.groups.flatMap(g=>g.rows.map(([d,x,c])=>[d,x,c,indicationFor(d,reg,g.name)])).filter(([d,x])=>favs.includes(d+'|'+x));
  const groups=favRows.length?[{name:'★ Favourites',rows:favRows},...r.groups]:r.groups;
  let shown=0;
  const html=groups.map(g0=>{const g={...g0,rows:g0.rows.map(([d,x,c,i])=>[d,x,c,i??indicationFor(d,reg,g0.name)])};
    const head=g.name+' '+(g.note||'');
    let rows=g.rows;if(words.length){const ie=/Endocarditis/i.test(g.name);const m=g.rows.filter(([d,x,c,i])=>hit((ie?[d,x,c]:[d,x,c,i,tagsFor(d)]).join(' ')));rows=m.length?m:(hit(head)?g.rows:[])}
    if(!rows.length)return'';
    shown+=rows.length;
    return `<h3 class="rxh">${hl(g.name,words)}</h3>${g.note?`<p class="rxnote">${hl(g.note,words)}</p>`:''}<table class="rxt"><thead><tr><th>Drug and prescription</th><th>Use for / cautions</th></tr></thead><tbody>${rows.map(([d,x,c,i])=>`<tr><td><button class="rxstar${favs.includes(d+'|'+x)?' on':''}" data-d="${esc(d+'|'+x)}" aria-label="${favs.includes(d+'|'+x)?'Remove from':'Add to'} favourites">${favs.includes(d+'|'+x)?'★':'☆'}</button><b>${hl(d,words)}</b><button class="rxcopy" data-rx="${esc('Rx: '+d+', '+x)}">${hl(x,words)}</button></td><td>${i?`<span class="rxi"><span class="rxil">Use for</span> ${hl(i,words)}</span>`:''}${c?`<span class="rxc">${hl(c,words)}</span>`:''}</td></tr>`).join('')}</tbody></table>`;
  }).join('');
  $('rxbody').innerHTML=shown?html:`<p class="rxnote" style="margin-top:14px">Nothing matches "${esc(q)}". Try a drug, brand or condition, e.g. herpes, painkiller, Ponstan.</p>`;
}
function openRx(){$('rxq').value='';showRx();$('rxsheet').hidden=false;$('rxsheet').scrollIntoView({behavior:'smooth'})}
$('rxq').addEventListener('input',showRx);
$('rxb').onclick=()=>{closeMenu();openRx()};
$('rxclose').onclick=()=>{$('rxsheet').hidden=true};
// Favourite prescriptions: starred rows are kept on this phone (per region) and shown first.
function getFavs(reg){try{return JSON.parse(localStorage.getItem('rxfav_'+reg)||'[]')}catch{return[]}}
$('rxbody').addEventListener('click',e=>{const s=e.target.closest('.rxstar');if(!s)return;e.stopPropagation();const reg=$('region').value==='sg'?'sg':'uk';let f=getFavs(reg);const d=s.dataset.d;f=f.includes(d)?f.filter(x=>x!==d):[...f,d];localStorage.setItem('rxfav_'+reg,JSON.stringify(f));showRx()});
$('rxbody').addEventListener('click',async e=>{const b=e.target.closest('.rxcopy');if(!b)return;try{await navigator.clipboard.writeText(b.dataset.rx);st.textContent='Copied: '+b.dataset.rx}catch{st.textContent=b.dataset.rx}});
$('region').addEventListener('change',()=>{if(!$('rxsheet').hidden)showRx()});
// Oral diseases tab: searchable list, treatment shown for the current region.
function showDz(){
  const sg=$('region').value==='sg', reg=sg?'sg':'uk';
  const q=$('dzq').value.trim().toLowerCase(), words=q.split(/\s+/).filter(Boolean);
  const txt=d=>[d.name,d.group,d.tags,d.looks,d.tx.all,d.tx[reg]||'',typeof d.refer==='object'?d.refer[reg]:(d.refer||'')].join(' ');
  const list=DISEASES.filter(d=>words.every(w=>txt(d).toLowerCase().includes(w)));
  $('dzbody').innerHTML=list.length?list.map(d=>{
    const refer=typeof d.refer==='object'?d.refer[reg]:d.refer;
    return `<details class="dz"${words.length&&list.length<=3?' open':''}><summary><b>${hl(d.name,words)}</b><span class="dzg">${esc(d.group)}</span></summary>
<p><span class="dzl">Looks like</span>${hl(d.looks,words)}</p>
<p><span class="dzl">Treatment</span>${hl(d.tx.all,words)}${d.tx[reg]?' '+hl(d.tx[reg],words):''}</p>
${refer?`<p><span class="dzl">Refer if</span>${hl(refer,words)}</p>`:''}
<p>${d.photos.map(([t,u])=>`<a class="src" href="${esc(u)}" target="_blank" rel="noopener">Photos: ${esc(t)}</a>`).join(' ')}</p></details>`}).join('')
  :`<p class="rxnote" style="margin-top:14px">Nothing matches "${esc(q)}".</p>`;
}
$('dzb').onclick=()=>{closeMenu();$('dzq').value='';showDz();$('dzsheet').hidden=false;$('dzsheet').scrollIntoView({behavior:'smooth'})};
$('dzclose').onclick=()=>{$('dzsheet').hidden=true};
$('dzq').addEventListener('input',showDz);
$('region').addEventListener('change',()=>{if(!$('dzsheet').hidden)showDz()});
// MRONJ and Dental trauma tabs: searchable topics, text shown for the current region.
let refKey='mronj';
function showRef(){
  const R=REFS[refKey], reg=$('region').value==='sg'?'sg':'uk';
  const q=$('refq').value.trim().toLowerCase(), words=q.split(/\s+/).filter(Boolean);
  const pick=t=>typeof t==='object'?(t[reg]||''):t;
  const items=R.items.filter(it=>!it.region||it.region===reg).map(it=>({...it,parts:it.parts.map(([l,t])=>[l,pick(t)]).filter(([,t])=>t)}));
  const txt=it=>[it.name,it.group,it.tags,...it.parts.flat()].join(' ').toLowerCase();
  const list=items.filter(it=>words.every(w=>txt(it).includes(w)));
  $('reftitle').textContent=R.title; $('refhint').textContent=R.hint;
  let grp='';
  $('refbody').innerHTML=list.length?list.map(it=>{const h=it.group!==grp?`<h3 class="rxh">${esc(it.group)}</h3>`:'';grp=it.group;
    return h+`<details class="dz"${words.length&&list.length<=3?' open':''}><summary><b>${hl(it.name,words)}</b></summary>${it.parts.map(([l,t])=>`<p><span class="dzl">${esc(l)}</span>${hl(t,words)}</p>`).join('')}</details>`}).join('')
    :`<p class="rxnote" style="margin-top:14px">Nothing matches "${esc(q)}".</p>`;
  $('refsrc').innerHTML='Sources: '+hl(R.src[reg],[]);
}
function openRef(k){closeMenu();refKey=k;$('refq').value='';$('refq').placeholder=k==='mronj'?'Search: denosumab, extraction, holiday…':'Search: avulsion, splint, intrusion…';showRef();$('refsheet').hidden=false;$('refsheet').scrollIntoView({behavior:'smooth'})}
$('mronjb').onclick=()=>openRef('mronj');
$('traumab').onclick=()=>openRef('trauma');
$('refclose').onclick=()=>{$('refsheet').hidden=true};
$('refq').addEventListener('input',showRef);
$('region').addEventListener('change',()=>{if(!$('refsheet').hidden)showRef()});
$('typeit').onclick=()=>{closeMenu();typing=true;refresh();$('said').open=true;raw.focus()};
// Home layout: mic in the middle of the screen until you start. On the first tap it pulses, then glides up.
let homeT=null;
function setHome(){
  const b=document.body, idle=!on&&!out.value.trim()&&!raw.value.trim()&&!typing;
  if(idle){
    if(b.classList.contains('home'))return;
    clearTimeout(homeT);homeT=null;
    // Glide back down to the middle (same smooth GPU slide, in reverse).
    const box=document.querySelector('.mic'), y0=box.getBoundingClientRect().top;
    b.classList.add('home');
    const dy=y0-box.getBoundingClientRect().top;
    if(Math.abs(dy)<2)return;
    box.style.transition='none';box.style.transform=`translate3d(0,${dy}px,0)`;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{box.style.transition='transform .85s cubic-bezier(.22,1,.36,1)';box.style.transform='translate3d(0,0,0)'}));
    setTimeout(()=>{box.style.transition='';box.style.transform=''},950);
    return}
  if(b.classList.contains('home')&&!homeT){
    mic.classList.remove('launch');void mic.offsetWidth;mic.classList.add('launch');
    homeT=setTimeout(()=>{
      // FLIP: jump to the final layout, then slide there with a GPU transform (smooth on iPhone).
      const box=document.querySelector('.mic'), y0=box.getBoundingClientRect().top;
      b.classList.remove('home');
      const dy=y0-box.getBoundingClientRect().top;
      box.style.transition='none';box.style.transform=`translate3d(0,${dy}px,0)`;
      requestAnimationFrame(()=>requestAnimationFrame(()=>{box.style.transition='transform .85s cubic-bezier(.22,1,.36,1)';box.style.transform='translate3d(0,0,0)'}));
      setTimeout(()=>{box.style.transition='';box.style.transform='';homeT=null;mic.classList.remove('launch')},950);
    },420);
  }
}
function refresh(){
  setHome();
  const hasNote=!!out.value.trim(), hasRaw=!!raw.value.trim();
  $('notecard').hidden=!hasNote; $('actions').hidden=!hasNote;
  $('said').hidden=!(hasRaw||typing);
  go.hidden=hasNote&&!(raw.value.trim().length>usedText.trim().length);
  if(!on)$('micl').textContent=hasNote?'Tap to add anything you missed':'Tap to start. Your note builds when you stop.';
}
raw.addEventListener('input',refresh);
$('region').addEventListener('change',refresh);
// Redo: rebuild the whole note from everything said (uses the type in the picker).
$('redo').onclick=()=>{usedText='';out.value='';refresh();go.click()};
typeSel.addEventListener('change',()=>{if(out.value.trim()&&raw.value.trim()){usedText='';out.value='';refresh();go.click()}});
refresh();

// ---------- Updates ----------
// The home-screen app can keep an old copy. On open, check version.json (never cached) and reload once if newer.
const APP_VERSION='52';
if($('ver'))$('ver').textContent='Version '+APP_VERSION;styleCount();$('stylex')&&($('stylex').onclick=()=>{if(confirm('Forget the wording the app has learned from your edits?')){localStorage.removeItem(STYLE_KEY);idbPut(STYLE_KEY,'[]');styleCount()}});
fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(v=>{
  if(v&&v.version&&v.version!==APP_VERSION&&sessionStorage.getItem('reloadedFor')!==v.version){
    sessionStorage.setItem('reloadedFor',v.version);location.replace(location.pathname+'?v='+v.version);
  }
}).catch(()=>{});

// ---------- One-tap LA lines (Settings > LA list) ----------
function drawLA(){
  const box=$('lachips'),l=laLines();box.innerHTML='';
  for(const line of l){const b=document.createElement('button');b.className='pill';b.textContent='+ '+(line.length>34?line.slice(0,32)+'…':line);b.title=line;
    b.onclick=()=>{const t=out.value.replace(/\s+$/,'');const m=t.match(/\n\s*NV\s*[:-][^\n]*$/i);
      out.value=m?t.slice(0,m.index)+'\n'+line+t.slice(m.index):(t?t+'\n':'')+line;out.dispatchEvent(new Event('input'));grow(out)};
    box.appendChild(b)}
  box.hidden=!l.length;
}
$('lalines').addEventListener('input',drawLA);drawLA();setTimeout(drawLA,500);

// ---------- Ask Claude: questions answered from the app's guidance for your region ----------
let askHist=[];
const askBox=$('askmsgs');
function addMsg(cls,text){const d=document.createElement('div');d.className=cls;d.textContent=text;askBox.appendChild(d);d.scrollIntoView({behavior:'smooth',block:'nearest'});return d}
function askContext(q){
  const region=$('region').value, sg=region==='sg', t=q.toLowerCase();
  const parts=[];
  const rules=rulesBlock(pickRules([],q,region,5));if(rules)parts.push('Clinical guidance:\n'+rules);
  if(/antibiot|amox|penicil|metronid|augmentin|clinda|azithro|clarithro|doxy|cephalex|painkill|analges|ibupro|paracet|ponstan|arcoxia|naproxen|celecox|dose|mg|prescri|rx|mouthwash|chlorhex|difflam|antifung|nystatin|miconaz|fluconaz|acicl|antivir|fluoride|duraphat|child|kg/.test(t))
    parts.push('Prescribing table for this region (drug | dose | notes):\n'+RX[region].groups.map(g=>g.name+(g.note?' ('+g.note+')':'')+'\n'+g.rows.map(r=>r.join(' | ')).join('\n')).join('\n\n'));
  {const m=(sg?MEDS_SG:MEDS_UK).flatMap(g=>g.items).filter(r=>r.slice(0,2).join(' ').toLowerCase().split(/[^a-z0-9]+/).some(w=>w.length>4&&t.includes(w))).slice(0,6);
    if(m.length)parts.push('Patient medication notes (drug | brands | for | dental):\n'+m.map(r=>r.join(' | ')).join('\n'));}
  const dz=DISEASES.filter(d=>(d.name+' '+(d.tags||'')).toLowerCase().split(/[^a-z0-9]+/).some(w=>w.length>3&&t.includes(w))).slice(0,2);
  if(dz.length)parts.push('Oral medicine notes:\n'+dz.map(d=>JSON.stringify(d)).join('\n'));
  for(const k of ['mronj','trauma'])if((k==='mronj'?/mronj|bisphos|alendron|denosum|prolia|zoledr|antiresorp|osteonecro/:/trauma|avuls|luxat|intrus|extrus|splint|fractur|knocked|concuss/).test(t))parts.push((k==='mronj'?'MRONJ':'Dental trauma')+' notes:\n'+JSON.stringify(REFS[k]).slice(0,4500));
  return `You are a helpful assistant for a dentist practising in ${sg?'Singapore':'the UK'}, inside their note-taking app. Answer briefly and practically: short bullet points, doses written like "Amoxicillin 500mg caps, 1 TDS x 5/7", teeth as ${sg?'FDI numbers (46)':'UK notation (LR6)'}, periods as x/12, x/52, x/7. ${sg?'Use Singapore and Singapore-endorsed guidance (CDSS/AMS, SDC, MOH, HSA); do not cite UK bodies like NICE or SDCEP.':'Use UK guidance (SDCEP, NICE, FGDP, BSP, BNF).'} Prefer the reference material below when it applies, and name the source in brackets. If unsure, say so and say what to check. Never ask for or repeat patient names, NRIC/NHS numbers or contact details. Plain text, no markdown headings or bold.${parts.length?'\n\nReference material from the app:\n'+parts.join('\n\n'):''}`;
}
async function askModel(system,msgs){
  const ak=$('ankey').value.trim(), gk=$('grkey').value.trim();
  if(ak){
    const client=new Anthropic({apiKey:ak,dangerouslyAllowBrowser:true});
    const m=await client.beta.messages.create({model:'claude-opus-5-5',max_tokens:4000,output_config:{effort:'low'},betas:['server-side-fallback-2026-07-01'],fallbacks:'default',system,messages:msgs});
    if(m.stop_reason==='refusal')return 'Sorry, I can\'t help with that one.';
    return m.content.filter(b=>b.type==='text').map(b=>b.text).join('').trim();
  }
  if(!gk)throw new Error('Add your free Groq key in Settings first.');
  const model=$('grmodel').value.trim()||'openai/gpt-oss-120b';
  const body={model,temperature:0.3,max_completion_tokens:2500,messages:[{role:'system',content:system},...msgs]};
  if(model.includes('gpt-oss'))body.reasoning_effort='low';
  const r=await fetch(GROQ+'/chat/completions',{method:'POST',headers:{Authorization:'Bearer '+gk,'Content-Type':'application/json'},body:JSON.stringify(body)});
  if(!r.ok)throw new Error(r.status===401?'Groq key not accepted. Check Settings.':r.status===429?'Free limit reached for now, try again in a minute.':'Error '+r.status);
  const j=await r.json();return (j.choices?.[0]?.message?.content||'').replace(/\*\*/g,'').replace(/^#+\s*/gm,'').trim();
}
async function ask(){
  const q=$('askq').value.trim();if(!q)return;
  if(!$('ankey').value.trim()&&!$('grkey').value.trim()){addMsg('a','Add your free Groq key in Settings first.');openSet();return}
  $('askq').value='';grow($('askq'));$('asksheet').hidden=false;addMsg('q',q);const a=addMsg('a','Thinking…');$('asksend').disabled=true;
  askHist.push({role:'user',content:q});askHist=askHist.slice(-8);
  try{const ans=await askModel(askContext(askHist.filter(m=>m.role==='user').map(m=>m.content).join(' ')),askHist);a.textContent=ans||'No answer came back. Try again.';askHist.push({role:'assistant',content:ans})}
  catch(e){a.textContent=e.message||'Something went wrong.';askHist.pop()}
  finally{$('asksend').disabled=false}
}
$('askq').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('asksend').click()}});
$('askclear').onclick=()=>{askHist=[];askBox.innerHTML='';$('asksheet').hidden=true};
$('askq').addEventListener('input',()=>grow($('askq')));

// Dictate a question into the Ask box: live, phrase by phrase (cut at short pauses), with the dental word list.
// Tap ↑ while still talking: the mic stops, the last phrase is added, then the question is sent.
const ask$={on:false,stream:null,ctx:null,rec:null,parts:[],t0:0,quiet:0,seq:0,next:0,done:new Map(),pending:0,base:'',timer:null};
function askFlush(){const q=$('askq');while(ask$.done.has(ask$.next)){const t=ask$.done.get(ask$.next);ask$.done.delete(ask$.next);ask$.next++;if(t){ask$.base=(ask$.base?ask$.base+' ':'')+t}}q.value=ask$.base;grow(q)}
async function askTranscribe(blob,n){
  if(blob.size<1500){ask$.done.set(n,'');askFlush();return}
  ask$.pending++;
  let t='';
  try{
    const fd=new FormData(), ext=blob.type.includes('mp4')?'m4a':blob.type.includes('ogg')?'ogg':'webm';
    fd.append('file',blob,'q.'+ext);fd.append('model','whisper-large-v3');fd.append('language','en');fd.append('temperature','0');
    fd.append('prompt',('Dental question. '+TERMS.join(', ')+'. '+ask$.base.slice(-150)).slice(-850));
    const res=await fetch(GROQ+'/audio/transcriptions',{method:'POST',headers:{Authorization:'Bearer '+$('grkey').value.trim()},body:fd});
    if(!res.ok)throw new Error(res.status===429?'Free limit reached, try again in a minute.':'Could not transcribe ('+res.status+').');
    t=((await res.json()).text||'').replace(/\b(thank(s| you) (so much )?for watching|please subscribe)[.!]?/gi,'').trim();
    if(/^\s*(thank you\.?|you\.?|\.)?\s*$/i.test(t))t='';
  }catch(e){$('askq').placeholder=e.message||'Could not transcribe.'}
  finally{ask$.pending--;ask$.done.set(n,t);askFlush()}
}
function askNewRec(){
  const type=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported(t));
  const r=new MediaRecorder(ask$.stream,type?{mimeType:type}:undefined), parts=[], n=ask$.seq++;
  r.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
  r.onstop=()=>askTranscribe(new Blob(parts,{type:r.mimeType||type||'audio/webm'}),n);
  r.start();ask$.rec=r;ask$.t0=Date.now();ask$.quiet=0;
}
async function askMicStart(){
  const q=$('askq'), gk=$('grkey').value.trim();
  if(on){q.placeholder='Stop the note mic first.';return}
  if(!gk){q.placeholder='Add your free Groq key in Settings to dictate.';openSet();return}
  try{ask$.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,channelCount:1}})}catch{q.placeholder='Microphone not allowed.';return}
  ask$.on=true;ask$.base=q.value.trim();ask$.seq=ask$.next=0;ask$.done.clear();
  $('askmic').classList.add('rec');q.placeholder='Listening… tap ↑ to send';
  try{
    ask$.ctx=new (window.AudioContext||window.webkitAudioContext)();
    const an=ask$.ctx.createAnalyser();an.fftSize=1024;ask$.ctx.createMediaStreamSource(ask$.stream).connect(an);
    const buf=new Uint8Array(an.fftSize);
    ask$.timer=setInterval(()=>{
      an.getByteTimeDomainData(buf);let sum=0;for(const v of buf){const x=(v-128)/128;sum+=x*x}
      const rms=Math.sqrt(sum/buf.length), age=Date.now()-ask$.t0;
      ask$.quiet=rms<0.02?ask$.quiet+100:0;
      // Cut a phrase at a pause (after 1.5 s of audio) or every 10 s.
      if((ask$.quiet>=600&&age>1500)||age>10000){ask$.rec.stop();askNewRec()}
    },100);
  }catch{ask$.timer=setInterval(()=>{if(Date.now()-ask$.t0>4000){ask$.rec.stop();askNewRec()}},250)}
  askNewRec();
}
async function askMicStop(){
  if(!ask$.on)return;
  ask$.on=false;clearInterval(ask$.timer);
  try{ask$.rec.stop()}catch{}
  ask$.stream.getTracks().forEach(t=>t.stop());try{ask$.ctx&&ask$.ctx.close()}catch{}
  $('askmic').classList.remove('rec');$('askq').placeholder='Ask Claude…';
  await new Promise(r=>setTimeout(r,300));
  for(let i=0;i<100&&(ask$.pending>0||ask$.done.size||ask$.next<ask$.seq);i++)await new Promise(r=>setTimeout(r,150));
}
$('askmic').onclick=()=>ask$.on?askMicStop():askMicStart();
// Send while the mic is on: stop, wait for the last phrase, then ask.
$('asksend').onclick=async()=>{if(ask$.on){$('asksend').disabled=true;await askMicStop();$('asksend').disabled=false}ask()};
$('askq').addEventListener('input',()=>{if(ask$.on)ask$.base=$('askq').value.trim()});

// ---------- Theme (Settings): Original / Liquid glass / Light glass ----------
function setTheme(t){document.documentElement.dataset.theme=t;localStorage.setItem('ed_theme',t);idbPut('ed_theme',t);
  document.querySelectorAll('#themes button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='lightglass'?'#eef2f5':t==='glass'?'#0b1114':'#0b1f3a'}
document.querySelectorAll('#themes button').forEach(b=>b.onclick=()=>setTheme(b.dataset.t));
setTheme(localStorage.getItem('ed_theme')||'glass');
idbAll().then(o=>{if(o.ed_theme&&!localStorage.getItem('ed_theme'))setTheme(o.ed_theme)});


// ---------- Referral letter (from the current note) ----------
function hideRef(){const c=$('refcard');if(c){c.hidden=true;$('refout').value='';$('refwho').value=''}}
$('refb').onclick=()=>{const c=$('refcard');c.hidden=!c.hidden;if(!c.hidden){c.scrollIntoView({behavior:'smooth',block:'start'});$('refwho').focus()}};
$('refx').onclick=()=>{$('refcard').hidden=true};
$('refgo').onclick=async()=>{
  const note=out.value.trim();if(!note){$('refst').textContent='Make a note first.';return}
  if(!$('ankey').value.trim()&&!$('grkey').value.trim()){$('refst').textContent='Add your free Groq key in Settings first.';openSet();return}
  const sg=$('region').value==='sg', who=$('refwho').value.trim();
  const system=`You write dental referral letters for a dentist practising in ${sg?'Singapore':'the UK'}. Use ONLY facts in the note and the dentist's referral details; never invent findings, history, medications, radiograph results or urgency. Where something a referral normally needs is missing, leave a blank like ___ . Never include real patient identifiers: use the placeholders [Patient name], [${sg?'NRIC':'DOB'}], [Address/contact] and [Dentist name] exactly. Teeth as ${sg?'FDI numbers (46)':'UK notation (LR6)'}. ${sg?'Singapore spelling and conventions; address to the specialist or clinic named, e.g. NDCS, polyclinic or private specialist.':'UK spelling and conventions; address "Dear Colleague" unless a name is given.'} Plain text, no markdown. Layout: To / Re: [Patient name], [${sg?'NRIC':'DOB'}] / Reason for referral (one line, with urgency only if stated) / Presenting complaint and history / Relevant medical history and medications (only what the note says; "Not recorded" if absent) / Clinical findings / Radiographs and special investigations / Treatment so far / What I am asking for / Patient aware and consents to referral (only if the note says so, else ___) / Kind regards, [Dentist name]. Keep it to one page, concise and professional. Then, after a line "CHECK:", list up to 3 things the dentist should add before sending (e.g. radiographs to attach, medical history details).`;
  const user=`Referral details from the dentist: ${who||'(none given: work out the referral from the note)'}\n\nToday's note:\n"""\n${note}\n"""`;
  $('refgo').disabled=true;$('refst').textContent='Writing the letter…';
  try{const t=await askModel(system,[{role:'user',content:user}]);
    const [letter,chk]=t.split(/\n\s*CHECK:\s*/i);
    $('refout').value=(letter||'').trim();grow($('refout'));$('refcopy').disabled=!$('refout').value;
    $('refst').textContent=chk?'Before sending: '+chk.trim().replace(/^-\s*/gm,'').replace(/\n+/g,'; '):'Check it, then Copy.';
  }catch(e){$('refst').textContent=e.message||'Something went wrong.'}
  finally{$('refgo').disabled=false}
};
$('refout').addEventListener('input',()=>grow($('refout')));
$('refcopy').onclick=async()=>{try{await navigator.clipboard.writeText($('refout').value);$('refst').textContent='Letter copied. Add the patient details in your notes software, not here.'}catch{$('refout').focus();$('refout').select()}};

// ---------- Medications (region list) ----------
function showMeds(){
  const sg=$('region').value==='sg';
  const q=$('medq').value.trim().toLowerCase(), words=q.split(/\s+/).filter(Boolean);
  const out=[];
  for(const g of (sg?MEDS_SG:MEDS_UK)){
    const rows=g.items.filter(r=>words.every(w=>(g.group+' '+r.join(' ')).toLowerCase().includes(w)));
    if(!rows.length)continue;
    out.push(`<p class="rxh">${hl(g.group,words)}</p>`+rows.map(([d,b,f,n])=>`<details class="dz"${words.length?' open':''}><summary><b>${hl(d,words)}</b><span class="dzg">${hl(b,words)}</span></summary><p><span class="dzl">For</span>${hl(f,words)}</p><p><span class="dzl">Dental</span>${hl(n,words)}</p></details>`).join(''));
  }
  $('medbody').innerHTML=out.join('')||`<p class="rxnote" style="margin-top:14px">Nothing matches "${esc(q)}".</p>`;
}
function medVis(){const sg=$('region').value==='sg';$('medb').hidden=false;$('medt').textContent='Medications ('+(sg?'Singapore':'UK')+')';$('medsrc').textContent=sg?"Brands are common Singapore examples; check the patient's own labels. General guidance from HSA product information, the Singapore National Drug Formulary and CDSS/AMS. Clinical judgement first; liaise with the patient's doctor when unsure.":"Brands are common UK examples (many patients get generics); check the patient's own list. General guidance from SDCEP, the BNF and standard dental pharmacology. Clinical judgement first; liaise with the patient's GP or specialist when unsure.";if(!$('medsheet').hidden)showMeds()}
$('medb').onclick=()=>{closeMenu();$('medq').value='';showMeds();$('medsheet').hidden=false;$('medsheet').scrollIntoView({behavior:'smooth'})};
$('medclose').onclick=()=>{$('medsheet').hidden=true};
$('medq').addEventListener('input',showMeds);
$('region').addEventListener('change',medVis);medVis();setTimeout(medVis,600);
