'use strict';
const labels={vocals:'Voz',bass:'Bajo',drums:'Batería',percussion:'Percusión',guitar:'Guitarra',piano:'Piano',keys:'Piano',bells:'Campanas', 'original-referencia':'Original',complemento:'Complemento',other:'Otros','lead-vocal':'Voz','back-vocal':'Coros',congas:'Congas',clave:'Clave',wind:'Viento',strings:'Cuerdas'};
const icons={
  "clave":'<rect x="3" y="11.5" width="22" height="5" rx="2.5" transform="rotate(-43 14 14)"/><rect x="3.5" y="11.5" width="21" height="5" rx="2.5" transform="rotate(43 14 14)" fill="#fce4dd"/>',
  "congas":'<ellipse cx="8" cy="6.4" rx="4.8" ry="2.5"/><path d="M3.2 6.4c.2 6.4 1.2 12.1 2.5 17.4 1.1 1 3.5 1 4.6 0 1.2-5.3 2.2-11 2.5-17.4M5.2 9.1l1 9.5m4.5-9.5-1 9.5"/><ellipse cx="20.1" cy="9" rx="4.6" ry="2.4"/><path d="M15.5 9c.2 5.5 1 10.1 2.5 14.8 1.1.9 3.1.9 4.2 0 1.5-4.7 2.3-9.3 2.5-14.8M17.4 11.6l.9 7.4m4.5-7.4-.9 7.4"/>',
  "bass":'<path d="M12.5 14V3.5L16.3 3v4h-1v7.5c1.6-2 4.1-2.9 5.1-1.3 1.2 1.9-.5 3.8 1.4 6.1 1.8 2.2.3 5-2.1 5.7-2.9.8-4.1-.7-5.5-.7s-3.2 1.6-5.9.8C5.7 24.3 4 21.3 6 19c1.9-2.1.1-4.8 1.3-6.1 1.2-1.3 3.5-.8 5.2 1.1Z"/><path d="M12 17.3h4v3.2h-4zM14 7.1v10.1m-2.5 5.2h5"/>',
  "keys":'<rect x="3.3" y="6.7" width="21.4" height="14.6" rx="1.7"/><path d="M7 15v6m4.7-6v6m4.7-6v6m4.5-6v6"/><path d="M7 7.5v6.2m4.7-6.2v6.2m9.2-6.2v6.2" stroke-width="2.9"/>',
  "lead-vocal":'<rect x="9.6" y="3.2" width="8.8" height="14.1" rx="4.4"/><path d="M6.3 12.9v.8a7.7 7.7 0 0 0 15.4 0v-.8M14 21.4v4m-4.1 0h8.2M12.1 8h3.8m-3.8 3.4h3.8"/>',
  "back-vocal":'<rect x="4.5" y="5.1" width="6.9" height="11.3" rx="3.45"/><rect x="16.6" y="5.1" width="6.9" height="11.3" rx="3.45"/><path d="M2.8 13.8v.8a5.15 5.15 0 0 0 10.3 0v-.8M14.9 13.8v.8a5.15 5.15 0 0 0 10.3 0v-.8M8 19.8v4m-2.3 0h4.6M20 19.8v4m-2.3 0h4.6"/>',
  "wind":'<path d="M2.8 11h4m-1.3-1.8v3.6M6.8 11h10c3.7 0 5.4-1.8 8.4-4v12c-3-2.2-4.7-4-8.4-4H6.8V11Z"/><path d="M10.1 11V7.6m-1.1 0h2.2m2.8 3.4V7.6m-1.1 0h2.2m2.8 3.4V7.6m-1.1 0H19M9.3 15v3.5a3.1 3.1 0 0 0 6.2 0V15"/>',
  "strings":'<path d="M10.4 14V4h3.3v10c2.8-1.9 4.9.1 4.2 2.3-.6 2.1 1.4 2.9 1.4 5 0 3-3.4 4.6-7.4 4.6-4 0-7.4-1.6-7.4-4.6 0-2.1 2-2.9 1.4-5-.7-2.2 3.4-4.2 4.5-2.3Z"/><path d="M12 7v15m-2.4-.9h4.8M23 4.5v20m2-18v16"/>',
  "bells":'<path d="M10.2 6.3h7.6l5.6 15.2c-2.1 2.6-16.7 2.6-18.8 0L10.2 6.3ZM11.5 6.3V4.8a2.5 2.5 0 0 1 5 0v1.5M4.6 21.5c2-3.1 16.8-3.1 18.8 0"/><path d="M8.8 9.9h10.4"/>',
  "percussion":'<path d="m5.1 3.5 11.4 9.8M22.9 3.5 11.5 13.3"/><ellipse cx="14" cy="14.4" rx="10" ry="3.8"/><path d="M4 14.4v7.1c0 2.1 4.5 3.8 10 3.8s10-1.7 10-3.8v-7.1M7.5 18.4v4.4m13-4.4v4.4"/>',
  "complemento":'<path d="M3.5 14h3m2.5-4.4v8.8m3.3-12.4v16m3.4-13.6v11.2m3.3-8.1v5m2.5-2.5h3"/>',
};
Object.assign(icons,{vocals:icons['lead-vocal'],drums:icons.percussion,piano:icons.keys,guitar:icons.bass,other:icons.complemento,'original-referencia':icons.complemento});
const speakerOn='<path d="M4 10v8h4l5 4V6l-5 4H4Zm12-1a7 7 0 0 1 0 10m3-13a11 11 0 0 1 0 16"/>';
const speakerOff='<path d="M4 10v8h4l5 4V6l-5 4H4Zm12 1 7 7m0-7-7 7"/>';
let audioContext;try{audioContext=new AudioContext({sampleRate:44100})}catch{audioContext=new AudioContext()}
const ctx=audioContext, estado=document.querySelector('#estado'),play=document.querySelector('#play'),pause=document.querySelector('#pause'),loop=document.querySelector('#loop'),seek=document.querySelector('#posicion'),tiempo=document.querySelector('#tiempo'),show=document.querySelector('#mostrar-todas');
const rewind=document.querySelector('#retroceder'),forward=document.querySelector('#avanzar');
let activityData=null,activityMode=false,activityLoading=null;
let rows=[],playing=false,offset=0,startTime=0,duration=0,currentLoop=false,seeking=false,loading=false;
let presets={'back-vocal':1,'bass':1,'congas':1,'keys':1,'lead-vocal':0.52,'strings':1,'wind':1,'bells':0.7,'complemento':1};
function position(){let t=Math.max(0,offset+Math.max(0,ctx.currentTime-startTime));return currentLoop?t%duration:Math.min(t,duration)}
function format(t){t=Math.floor(Math.max(0,t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}
function stopSources(){for(const r of rows){if(r.source){r.source.onended=null;try{r.source.stop()}catch{}r.source=null}}}
function paintRange(el){const min=Number(el.min)||0,max=Number(el.max)||1;el.style.setProperty('--progress',`${Math.max(0,Math.min(100,(Number(el.value)-min)/(max-min)*100))}%`)}
function audible(r){return r.enabled.checked&&(!rows.some(t=>t.solo)||r.solo)}
function update(){const any=rows.some(r=>r.solo);for(const r of rows){r.gain.gain.value=((r.enabled.checked&&(!any||r.solo))?Number(r.volume.value)*r.preGain:0);r.button.setAttribute('aria-label','Solo '+r.name.value);r.mute.setAttribute('aria-pressed',String(!r.enabled.checked));r.mute.setAttribute('aria-label',(r.enabled.checked?'Silenciar ':'Activar ')+r.name.value);r.mute.querySelector('svg').innerHTML=r.enabled.checked?speakerOn:speakerOff;paintRange(r.volume)}syncActivitySelection();play.hidden=playing;pause.hidden=!playing}
function end(){stopSources();playing=false;offset=duration;play.disabled=false;pause.disabled=true;estado.textContent='Reproducción finalizada.';update()}
function refresh(){const t=playing?position():offset;if(playing&&!currentLoop&&t>=duration)end();const scrubPreview=activityScrub?.dragging?activityScrub.preview:null;if(scrubPreview!==null)seek.value=scrubPreview;else if(!seeking)seek.value=playing?position():offset;let shown=scrubPreview??(seeking?Number(seek.value):(playing?position():offset));tiempo.textContent=format(shown)+' / '+format(duration);document.querySelector('#transcurrido').textContent=format(shown);document.querySelector('#restante').textContent='−'+format(duration-shown);paintRange(seek);if(activityMode)updateActivityWindow(shown);requestAnimationFrame(refresh)}requestAnimationFrame(refresh);
let lastMeter=0;function drawMeters(now){if(now-lastMeter>=75){lastMeter=now;for(const r of rows){let level=0;if(playing&&r.source&&r.gain.gain.value>0&&!r.div.hidden){r.analyser.getFloatTimeDomainData(r.levelData);let sum=0;for(const sample of r.levelData)sum+=sample*sample;const rms=Math.sqrt(sum/r.levelData.length);level=Math.max(0,Math.min(1,(20*Math.log10(Math.max(rms,1e-6))+60)/48))}r.levelBar.style.width=(level*100)+'%'}}requestAnimationFrame(drawMeters)}requestAnimationFrame(drawMeters);
function filter(){let count=0;for(const r of rows){r.div.hidden=r.referencia||(!show.checked&&!r.recomendada);if(!r.div.hidden)count++}document.querySelector('#contador').textContent=`(${count})`}show.onchange=filter;
const audioCacheName='latin-layers-audio-v1';
async function audioBytes(r){
  if(r.bytesPending)return r.bytesPending;
  r.bytesPending=(async()=>{
    let cache=null;try{if('caches' in window)cache=await caches.open(audioCacheName)}catch{}
    let res=null;try{if(cache)res=await cache.match(r.url)}catch{}
    if(!res){res=await fetch(r.url);if(!res.ok)throw Error('No se pudo cargar '+r.name.value);if(cache)cache.put(r.url,res.clone()).catch(()=>{})}
    return res.arrayBuffer();
  })();
  try{return await r.bytesPending}finally{r.bytesPending=null}
}
async function ensure(r){if(r.buffer)return;if(!r.pending)r.pending=(async()=>{r.buffer=await ctx.decodeAudioData(await audioBytes(r))})();try{await r.pending}finally{r.pending=null}}
function attach(r,when,at){if(!r.buffer||r.source)return;const s=ctx.createBufferSource();s.buffer=r.buffer;s.loop=currentLoop;s.loopEnd=duration;s.connect(r.gain);s.start(when,Math.min(at,duration-.001));r.source=s}
async function start(){if(playing||loading)return;const active=rows.filter(r=>r.enabled.checked);if(!active.length){estado.textContent='Activa al menos una pista.';return}loading=true;play.disabled=true;if(active.some(r=>!r.buffer))estado.textContent='Cargando pistas…';try{if(navigator.audioSession)try{navigator.audioSession.type='playback'}catch{}await ctx.resume();if(ctx.state!=='running')throw Error('El navegador no ha activado el audio. Vuelve a pulsar Reproducir.');await Promise.all(active.map(r=>ensure(r)));if(offset>=duration)offset=0;currentLoop=loop.checked;startTime=ctx.currentTime+.06;playing=true;for(const r of rows.filter(r=>r.enabled.checked)){attach(r,startTime,offset);if(!r.source)changed(r)}update();pause.disabled=false;estado.textContent='Reproduciendo.'}catch(e){stopSources();playing=false;play.disabled=false;estado.textContent='Error al cargar pistas: '+e.message;update()}finally{loading=false}}
play.onclick=start;pause.onclick=()=>{cancelActivityScrub();if(!playing)return;offset=position();stopSources();playing=false;play.disabled=false;pause.disabled=true;estado.textContent='En pausa.';update()};loop.onchange=()=>{cancelActivityScrub();if(!playing)return;offset=position();stopSources();playing=false;pause.disabled=true;start()};
function jumpTo(value){cancelActivityScrub();const was=playing;if(was){stopSources();playing=false;pause.disabled=true}offset=Math.max(0,Math.min(duration,value));seeking=false;if(was){if(offset>=duration&&!loop.checked){play.disabled=false;estado.textContent='Reproducción finalizada.';update()}else start()}}
seek.oninput=()=>{cancelActivityScrub();seeking=true;tiempo.textContent=format(Number(seek.value))+' / '+format(duration)};seek.onchange=()=>jumpTo(Number(seek.value));rewind.onclick=()=>jumpTo((playing?position():offset)-10);forward.onclick=()=>jumpTo((playing?position():offset)+10);
async function changed(r){let aviso='';if(!r.enabled.checked){r.solo=false;r.button.textContent='S';r.button.setAttribute('aria-pressed','false');if(r.source){try{r.source.stop()}catch{}r.source=null}}update();if(playing&&r.enabled.checked){try{if(!r.buffer)estado.textContent='Cargando '+r.name.value+'…';await ensure(r);if(playing&&r.enabled.checked){let when=ctx.currentTime+.06,at=position()+.06;if(currentLoop)at%=duration;if(at<duration)attach(r,when,at);update();estado.textContent=aviso||'Reproduciendo.'}}catch(e){r.enabled.checked=false;update();estado.textContent='Error al cargar pista: '+e.message}}}
const activityColors={'congas':'#b96b4a','clave':'#cf6859','bass':'#6d8d85','keys':'#8277a4','lead-vocal':'#b85c77','back-vocal':'#b983a2','wind':'#738ba8','strings':'#be9060','percussion':'#ba765e','complemento':'#8c8581','bells':'#ba765e'};
const activityTracks=document.querySelector('#activity-tracks'),activityRows=document.querySelector('#activity-rows'),activityAll=document.querySelector('#activity-all'),activityStatus=document.querySelector('#activity-status');
const tabs=[document.querySelector('#tab-mix'),document.querySelector('#tab-activity')],mixPanel=document.querySelector('#mix-panel'),activityPanel=document.querySelector('#activity-panel');
let activityManifest=null;
let activityScrub=null;
let activityWindowStart=0,activityZoom=60,activityPaintedWindow=null;
const zoomOut=document.querySelector('#activity-zoom-out'),zoomIn=document.querySelector('#activity-zoom-in'),zoomLevel=document.querySelector('#activity-zoom-level');
const zoomSteps=[30,60,120,0];
const activityStartLabel=document.querySelector('#activity-start'),activityMiddleLabel=document.querySelector('#activity-middle'),activityEndLabel=document.querySelector('#activity-end');
function activityWindowSpan(){return Math.min(duration,activityZoom||duration)}
function clampWindow(value,span){return Math.max(0,Math.min(Math.max(0,duration-span),value))}
function updateActivityWindow(shown,reset=false){
  if(!duration||!activityData)return;
  const span=activityWindowSpan(),maxStart=Math.max(0,duration-span);
  const t=Math.max(0,Math.min(duration,shown));
  if(activityScrub)activityWindowStart=activityScrub.start;
  else if(!activityZoom)activityWindowStart=0;
  else if(reset||t<activityWindowStart||t>activityWindowStart+span)
    activityWindowStart=clampWindow(t-span/2,span);
  else if(playing&&!seeking&&t>=activityWindowStart+span*.75)
    activityWindowStart=clampWindow(t-span*.75,span);
  // A backward seek/loop leaves the old viewport only if it no longer contains the playhead.
  const paintedStart=Math.max(0,Math.min(maxStart,Math.round(activityWindowStart*10)/10));
  const key=paintedStart+':'+span;
  if(activityPaintedWindow!==key){
    for(const wave of activityRows.querySelectorAll('.activity-wave'))wave.setAttribute('viewBox',paintedStart+' 0 '+span+' 40');
    activityStartLabel.textContent=format(paintedStart);
    activityMiddleLabel.textContent=format(paintedStart+span/2);
    activityEndLabel.textContent=format(paintedStart+span);
    activityPaintedWindow=key;
  }
  activityTracks.style.setProperty('--progress',(Math.max(0,Math.min(1,(t-paintedStart)/span))*100)+'%');
}
function setActivityZoom(value){
  cancelActivityScrub();activityZoom=value;activityPaintedWindow=null;
  syncZoomControls();
  updateActivityWindow(seeking?Number(seek.value):(playing?position():offset),true);
}
function availableZoomSteps(){return zoomSteps.filter(v=>v===0||v<duration)}
function syncZoomControls(){
  const steps=availableZoomSteps();const index=steps.indexOf(activityZoom);
  zoomOut.disabled=!duration||index===steps.length-1;zoomIn.disabled=!duration||index<=0;
  zoomLevel.textContent=!activityZoom?'Toda':activityZoom<60?activityZoom+' s':activityZoom/60+' min';
}
function stepZoom(delta){
  const steps=availableZoomSteps(),index=steps.indexOf(activityZoom),next=Math.max(0,Math.min(steps.length-1,index+delta));
  if(index!==next)setActivityZoom(steps[next]);
}
zoomOut.onclick=()=>stepZoom(1);zoomIn.onclick=()=>stepZoom(-1);
zoomOut.disabled=true;zoomIn.disabled=true;

function activityTrackRows(){return rows.filter(r=>!r.referencia)}
function syncActivitySelection(){
  if(!activityAll)return;
  const tracks=activityTrackRows();
  const all=tracks.length>0&&tracks.every(audible);
  activityAll.setAttribute('aria-pressed',String(all));activityAll.disabled=tracks.length===0;
  for(const r of tracks){if(!r.activityRow)continue;const yes=audible(r);r.activityRow.classList.toggle('audible',yes);r.activityButton.setAttribute('aria-pressed',String(yes));r.activityButton.setAttribute('aria-label','Escuchar '+r.name.value);r.activityName.textContent=r.name.value}
}
function selectActivity(selected){
  if(previousSelection){previousSelection=null;allButton.setAttribute('aria-pressed','false');allButton.textContent='Todas'}
  for(const r of activityTrackRows()){r.enabled.checked=selected.has(r);r.solo=false;r.button.textContent='S';r.button.setAttribute('aria-pressed','false')}
  update();
  // Existing decoded sources remain attached at the shared transport clock, silently muted.
  if(playing)for(const r of activityTrackRows())if(r.enabled.checked&&!r.source)changed(r);
}
function toggleActivity(r){
  const tracks=activityTrackRows(),selected=new Set(tracks.filter(audible));
  if(selected.size===tracks.length){selectActivity(new Set([r]));return}
  if(selected.has(r))selected.delete(r);else selected.add(r);
  // Removing the final selected instrument restores all tracks, never an accidental silent mix.
  selectActivity(selected.size?selected:new Set(tracks));
}
activityAll.onclick=()=>selectActivity(new Set(activityTrackRows()));
// One pointer gesture maps to one seek. While dragging, audio keeps playing at
// its real clock and the transport displays the provisional position only.
function scrubTime(gesture,x){
  return Math.max(0,Math.min(duration,gesture.start+gesture.span*Math.max(0,Math.min(1,(x-gesture.left)/gesture.width))));
}
function cancelActivityScrub(){
  const g=activityScrub;if(!g)return;
  activityScrub=null;g.wave.classList.remove('scrubbing');
  try{if(g.wave.hasPointerCapture(g.id))g.wave.releasePointerCapture(g.id)}catch{}
}
function bindActivityScrub(wave){
  wave.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0||activityScrub||!activityMode||!activityData||!duration||seeking)return;
    const rect=wave.getBoundingClientRect(),[start,,span]=wave.getAttribute('viewBox').split(' ').map(Number);
    if(!rect.width||!span)return;
    activityScrub={id:e.pointerId,wave,start,span,left:rect.left,width:rect.width,x:e.clientX,y:e.clientY,dragging:false,preview:null};
    try{wave.setPointerCapture(e.pointerId)}catch{}
  });
  wave.addEventListener('pointermove',e=>{
    const g=activityScrub;if(!g||g.id!==e.pointerId||g.wave!==wave)return;
    if(!g.dragging){
      const dx=Math.abs(e.clientX-g.x),dy=Math.abs(e.clientY-g.y);
      // A vertical movement belongs to page scrolling, not the song.
      if(dy>=8&&dy>dx){cancelActivityScrub();return}
      if(dx<8||dx<=dy)return;
      g.dragging=true;wave.classList.add('scrubbing');
    }
    g.preview=scrubTime(g,e.clientX);
  });
  wave.addEventListener('pointerup',e=>{
    const g=activityScrub;if(!g||g.id!==e.pointerId||g.wave!==wave)return;
    if(!g.dragging&&Math.abs(e.clientY-g.y)>=8&&Math.abs(e.clientY-g.y)>Math.abs(e.clientX-g.x)){cancelActivityScrub();return}
    const target=scrubTime(g,e.clientX);
    cancelActivityScrub();jumpTo(target);
  });
  for(const event of ['pointercancel','lostpointercapture'])wave.addEventListener(event,e=>{
    if(activityScrub?.id===e.pointerId&&activityScrub.wave===wave)cancelActivityScrub();
  });
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelActivityScrub()});
window.addEventListener('pagehide',cancelActivityScrub);
function renderActivity(payload){
  const NS='http://www.w3.org/2000/svg';
  activityRows.replaceChildren();
  document.querySelector('#activity-middle').textContent=format(duration/2);
  document.querySelector('#activity-end').textContent=format(duration);
  for(const r of activityTrackRows()){
    const data=payload.tracks[r.id],row=document.createElement('div'),button=document.createElement('button'),icon=document.createElement('span'),name=document.createElement('span');
    row.className='activity-row';button.className='activity-instrument';button.type='button';button.onclick=()=>toggleActivity(r);
    icon.className='activity-instrument-icon';icon.setAttribute('aria-hidden','true');icon.innerHTML='<svg viewBox="0 0 28 28">'+(icons[r.id]||icons.complemento)+'</svg>';button.append(icon,name);
    const wave=document.createElementNS(NS,'svg');wave.classList.add('activity-wave');wave.setAttribute('viewBox','0 0 '+duration+' 40');wave.setAttribute('preserveAspectRatio','none');wave.setAttribute('aria-hidden','true');
    const path=document.createElementNS(NS,'path');
    path.setAttribute('d',data.energy.map((v,i)=>{const amp=v/payload.levels*15;return 'M'+(Math.min(i+.5,duration))+' '+(20-amp).toFixed(2)+'v'+Math.max(.7,amp*2).toFixed(2)}).join(''));
    path.setAttribute('fill','none');path.setAttribute('stroke',activityColors[r.id]||'#b76b61');path.setAttribute('stroke-width','.82');path.setAttribute('stroke-linecap','round');wave.append(path);
    bindActivityScrub(wave);
    row.append(button,wave);activityRows.append(row);r.activityRow=row;r.activityButton=button;r.activityName=name;
  }
  if(activityZoom>=duration)activityZoom=0;syncZoomControls();activityPaintedWindow=null;updateActivityWindow(seeking?Number(seek.value):(playing?position():offset),true);
  syncActivitySelection();
}
async function loadActivity(){
  if(activityData||activityLoading||!activityManifest)return;
  activityStatus.hidden=false;activityStatus.textContent='Cargando actividad…';
  activityLoading=(async()=>{try{
    const response=await fetch('activity/'+encodeURIComponent(activityManifest.id)+'.json?v=1');
    if(!response.ok)throw Error('Datos no disponibles');
    const p=await response.json();
    if(p.version!==1||p.id!==activityManifest.id||Math.abs(p.duration-duration)>.001||p.binS!==1||p.levels!==15||activityTrackRows().some(r=>{const d=p.tracks?.[r.id];return !d||d.url!==r.url||!Array.isArray(d.energy)||d.energy.length!==Math.ceil(duration)||d.energy.some(v=>!Number.isInteger(v)||v<0||v>p.levels)}))throw Error('Datos no válidos');
    activityData=p;renderActivity(p);activityStatus.hidden=true;
  }catch{activityStatus.textContent='Actividad no disponible.'}finally{activityLoading=null}})();await activityLoading;
}
function changeView(active){
  cancelActivityScrub();activityMode=active;document.querySelector('main').classList.toggle('activity-view',active);mixPanel.hidden=active;activityPanel.hidden=!active;
  tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===Number(active)));tab.tabIndex=i===Number(active)?0:-1});
  if(active){syncActivitySelection();loadActivity();updateActivityWindow(seeking?Number(seek.value):(playing?position():offset));}
}
tabs.forEach((tab,i)=>{tab.onclick=()=>changeView(i===1);tab.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?1:1-i;changeView(next===1);tabs[next].focus()}}});
const allButton=document.querySelector('#todas-pistas');let previousSelection=null;
if(allButton)allButton.onclick=()=>{
 const tracks=rows.filter(r=>!r.referencia);
 if(!previousSelection){
  previousSelection=tracks.map(r=>({r,enabled:r.enabled.checked,solo:r.solo}));
  for(const r of tracks){r.enabled.checked=true;r.solo=false;r.button.setAttribute('aria-pressed','false')}
  allButton.setAttribute('aria-pressed','true');allButton.textContent='Restaurar';
 }else{
  for(const {r,enabled,solo} of previousSelection){r.enabled.checked=enabled;r.solo=solo;r.button.setAttribute('aria-pressed',String(solo))}
  previousSelection=null;allButton.setAttribute('aria-pressed','false');allButton.textContent='Todas';
 }

 update();for(const r of tracks)changed(r);
};

function preset(){const values={...presets};const was=playing;if(was){offset=position();stopSources();playing=false;pause.disabled=true}for(const r of rows){r.enabled.checked=Object.hasOwn(values,r.id);r.solo=false;r.button.textContent='S';r.button.setAttribute('aria-pressed','false');if(r.enabled.checked)r.volume.value=values[r.id];else if(r.id==='complemento')r.volume.value=presets.complemento}update();estado.textContent='Mezcla completa activada.';if(was)start()}
async function load(){const picker=document.querySelector('#cancion'),requestedSong=new URLSearchParams(location.search).get('cancion'),song=requestedSong==='conteo'?'conteo':'toda';if(requestedSong==='toda-clave'){const canonical=new URL(location.href);canonical.searchParams.set('cancion','toda');history.replaceState(null,'',canonical.href)}picker.value=song;picker.onchange=()=>{const u=new URL(location.href);u.searchParams.set('cancion',picker.value);location.href=u.href};let response=await fetch(song==='toda'?'manifest-toda-una-vida-clave.json':'manifest.json',{cache:'no-store'});if(!response.ok)throw Error('La separación aún no está lista.');let manifest=await response.json();activityManifest=manifest;duration=manifest.duracion_s;document.querySelector('#titulo').textContent=manifest.titulo;if(song!=='conteo')presets=Object.fromEntries(manifest.pistas.filter(t=>!t.referencia).map(t=>[t.id,t.initial_gain??1]));let key='nombres-pistas-'+manifest.id,names={};try{names=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{};if(song==='toda'){try{const alternate=JSON.parse(localStorage.getItem('nombres-pistas-toda-una-vida-clave-v3')||'{}')||{};names={...alternate,...names};localStorage.setItem(key,JSON.stringify(names))}catch{}};const order={'congas':0,'clave':0.5,'bass':1,'keys':2,'lead-vocal':3,'back-vocal':4,'wind':5,'strings':6,'complemento':7};const tracks=manifest.pistas.slice().sort((a,b)=>(order[a.id]??100)-(order[b.id]??100));for(const track of tracks){const div=document.createElement('div');div.className='pista';div.innerHTML='<span class="track-icon" aria-hidden="true"><svg viewBox="0 0 28 28"></svg></span><div class="track-info"><input class="nombre" type="text" aria-label="Nombre de pista"><div class="nivel" aria-hidden="true"><span></span></div></div><input class="activo" type="checkbox" hidden><button class="solo" type="button" aria-pressed="false" aria-label="Solo">S</button><input class="volumen" type="range" min="0" max="1" step="0.01" value="0.7" aria-label="Volumen"><button class="mute" type="button" aria-pressed="false"><svg viewBox="0 0 28 28"></svg></button>';div.querySelector('.track-icon svg').innerHTML=icons[track.id]||icons.complemento;let name=div.querySelector('.nombre'),enabled=div.querySelector('.activo'),volume=div.querySelector('.volumen'),button=div.querySelector('.solo'),mute=div.querySelector('.mute');name.value=names[track.id]||labels[track.id]||track.id;name.oninput=()=>{names[track.id]=name.value;try{localStorage.setItem(key,JSON.stringify(names))}catch{}update()};let gain=ctx.createGain(),analyser=ctx.createAnalyser();analyser.fftSize=256;gain.connect(analyser);analyser.connect(ctx.destination);let r={id:track.id,div,name,enabled,volume,button,mute,gain,analyser,levelData:new Float32Array(analyser.fftSize),levelBar:div.querySelector('.nivel span'),solo:false,buffer:null,source:null,url:track.url,preGain:track.pre_gain||1,referencia:!!track.referencia,recomendada:track.recomendada!==false};enabled.onchange=()=>changed(r);mute.onclick=()=>{enabled.checked=!enabled.checked;changed(r)};volume.oninput=update;button.onclick=()=>{r.solo=!r.solo;if(r.solo)enabled.checked=true;button.setAttribute('aria-pressed',String(r.solo));changed(r)};document.querySelector('#pistas').append(div);rows.push(r)}seek.max=duration;seek.disabled=false;play.disabled=false;rewind.disabled=false;forward.disabled=false;filter();preset();if(activityMode)loadActivity();estado.textContent='Preparando pistas…';const initial=rows.filter(r=>!r.referencia&&r.enabled.checked);Promise.all(initial.map(r=>ensure(r))).then(()=>{if(!playing&&!loading)estado.textContent='Lista para reproducir.'}).catch(()=>{if(!playing&&!loading)estado.textContent='Pulsa reproducir para volver a intentar cargar las pistas.'})}
load().catch(e=>{estado.textContent='Error: '+e.message});

const stickyBar=document.querySelector('.sticky-player'),stickySentinel=document.querySelector('#sticky-sentinel');function refreshSticky(){stickyBar.classList.toggle('is-stuck',stickySentinel.getBoundingClientRect().top<=0)}window.addEventListener('scroll',refreshSticky,{passive:true});window.addEventListener('resize',refreshSticky);refreshSticky();
