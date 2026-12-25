import {useEffect,useRef,useState} from 'react';
import {ArrowLeft,ArrowRight,Check,ClipboardCheck,Mic,Pause,Play,Users,ChartNoAxesCombined,GraduationCap,FileSpreadsheet,MessagesSquare,Building2,BookOpen,FlaskConical,Stethoscope,Activity,Repeat2,Database,ChartLine} from 'lucide-react';

const icons=[ClipboardCheck,Mic,Users,ChartNoAxesCombined];
const sectionIds=['audience','workflow','research','implementation'];

export function useInstitutionMotion(){
 const [active,setActive]=useState(-1);const [motionPaused,setMotionPaused]=useState(false);
 useEffect(()=>{
  if(typeof window==='undefined')return;
  const root=document.querySelector<HTMLElement>('.institution-page');
  const nav=root?.querySelector<HTMLElement>('.ip-section-nav');
  if(!root||!nav)return;
  const sections=sectionIds.map(id=>document.getElementById(id));
  let raf=0;
  const update=()=>{raf=0;let current=-1;sections.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<=170)current=i});
   setActive(v=>v===current?v:current);
   const main=root.querySelector('main');
   if(main){const rect=main.getBoundingClientRect();const total=rect.height-window.innerHeight;nav.style.setProperty('--ip-reading-progress',String(total>0?Math.max(0,Math.min(1,-rect.top/total)):0));}
  };
  const scroll=()=>{if(!raf)raf=requestAnimationFrame(update)};
  update();window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('resize',scroll);
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const syncMotion=()=>{setMotionPaused(reduce.matches)};syncMotion();reduce.addEventListener('change',syncMotion);
  const syncTab=()=>root.classList.toggle('ip-tab-hidden',document.hidden);syncTab();document.addEventListener('visibilitychange',syncTab);
  const motionTargets=Array.from(root.querySelectorAll<HTMLElement>('.campus-hero,.ip-role-visual,.ip-experience,.ip-research-grid,.ip-live-path,.ip-implementation-grid,.ip-university,.ip-final'));
  const ambientObserver='IntersectionObserver' in window?new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('ip-motion-visible',entry.isIntersecting)),{threshold:.08}):undefined;
  motionTargets.forEach(el=>{if(ambientObserver)ambientObserver.observe(el);else el.classList.add('ip-motion-visible')});
  const revealItems=Array.from(root.querySelectorAll<HTMLElement>('.ip-section-heading,.ip-role-tabs,.ip-research-grid article,.ip-demo,.ip-implementation-grid article,.ip-security,.ip-university-grid,.ip-faq,.ip-final .section-wrap'));
  let observer:IntersectionObserver|undefined;
  const configure=()=>{observer?.disconnect();revealItems.forEach(el=>el.classList.remove('ip-await','ip-revealed'));
   if(reduce.matches||!('IntersectionObserver' in window))return;
   observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('ip-await');entry.target.classList.add('ip-revealed');observer?.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -24px'});
   revealItems.forEach(el=>{if(!el.hidden&&el.getBoundingClientRect().top>window.innerHeight+30){el.classList.add('ip-await');observer?.observe(el)}});
  };
  configure();reduce.addEventListener('change',configure);
  return()=>{window.removeEventListener('scroll',scroll);window.removeEventListener('resize',scroll);if(raf)cancelAnimationFrame(raf);observer?.disconnect();reduce.removeEventListener('change',configure);reduce.removeEventListener('change',syncMotion);document.removeEventListener('visibilitychange',syncTab);ambientObserver?.disconnect();motionTargets.forEach(el=>el.classList.remove('ip-motion-visible'));revealItems.forEach(el=>el.classList.remove('ip-await','ip-revealed'))};
 },[]);
 return {activeSection:active,motionPaused,setMotionPaused};
}

// In-memory data for the marketing page only. No patient records are read or written.
const sampleExam=[
 {tooth:16,depths:[3,4,3,4,3,5],bleeding:true},
 {tooth:15,depths:[3,3,4,3,4,3],bleeding:false},
 {tooth:14,depths:[4,3,4,5,4,3],bleeding:true},
 {tooth:13,depths:[2,3,3,3,2,3],bleeding:false},
 {tooth:12,depths:[3,2,3,3,3,2],bleeding:false},
 {tooth:11,depths:[4,3,3,3,4,3],bleeding:true}
];
const values=sampleExam[0].depths.slice(0,3);
const wordNumbers={es:['cero','uno','dos','tres','cuatro','cinco','seis'],en:['zero','one','two','three','four','five','six']};
const framesPerTooth=8;
const totalVoiceFrames=sampleExam.length*framesPerTooth;
const totalMeasurements=sampleExam.length*6;

export function getVoiceDemoFrame(frame:number){
 const index=((frame%totalVoiceFrames)+totalVoiceFrames)%totalVoiceFrames;
 const toothIndex=Math.floor(index/framesPerTooth),phase=index%framesPerTooth,record=sampleExam[toothIndex];
 const count=Math.min(phase,6),finished=phase===7,atEnd=finished&&toothIndex===sampleExam.length-1;
 return {toothIndex,phase,record,count,finished,atEnd,measurement:toothIndex*6+count,total:totalMeasurements,duration:phase===0?900:phase===7?(atEnd?2300:1500):730,next:(index+1)%totalVoiceFrames};
}

// Coordinates are in the native 1050 × 350 frame of the teaching illustration.
// Each group marks the distal, central and mesial sites on one tooth.
const sites=[[53,123,193],[286,326,366],[451,491,531],[615,655,695],[774,803,832],[919,966,1013]];
const hitEdges=[0,244,408,571,736,873,1050];
const toPercent=(x:number)=>x/1050*100+'%';

export function getProbeTrace(frame:number){
 const {toothIndex,count,phase}=getVoiceDemoFrame(frame);
 const offset=phase>=4?3:0;
 const points=sampleExam.slice(0,toothIndex+1).flatMap(({depths},i)=>{
  const length=i===toothIndex?count-offset:3;
  return depths.slice(offset,offset+length).map((mm,j)=>({x:sites[i][j],y:191-mm*13,mm}));
 });
 return {points,offset};
}

function ProbeAtlas({frame,es,onSeek}:{frame:number;es:boolean;onSeek:(tooth:number)=>void}){
 const {toothIndex,record}=getVoiceDemoFrame(frame);
 const {points,offset}=getProbeTrace(frame);
 const tip=points[points.length-1];
 const previous=points[points.length-2];
 const toPath=({x,y}:{x:number;y:number})=>x+','+y;
 return <div className="probe-atlas" role="group" aria-label={es?'Selecciona un diente de la demostración':'Select a tooth in the demo'}>
  <div className="probe-image">
   <div className="probe-light" style={{left:toPercent(sites[toothIndex][1])}}/>
   <img src="/media/academic-dentition.jpg" width="1050" height="350" alt="" decoding="async" draggable={false}/>
   <svg viewBox="0 0 1050 350" fill="none" aria-hidden="true">
    {points.length>2&&<polyline className="probe-line" points={points.slice(0,-1).map(toPath).join(' ')}/>}
    {previous&&<line className="probe-line probe-segment" key={offset+'-'+points.length} pathLength="1" x1={previous.x} y1={previous.y} x2={tip.x} y2={tip.y}/>}
    {points.map(({x,y})=><circle key={x} cx={x} cy={y} r={5} fill="#eaffff" stroke="#036582" strokeWidth="2"/>)}
    {tip&&<g className="probe-tip" style={{transform:'translate('+tip.x+'px,'+tip.y+'px)'}}>
     <circle r="20" stroke="#00fbff" strokeWidth="3" opacity=".8"/>
     <circle r="10" fill="#053252" stroke="white" strokeWidth="4"/>
    </g>}
   </svg>
  </div>
  {sampleExam.map(({tooth},i)=>{
   const label=(es?'Ir al diente ':'Go to tooth ')+tooth;
   return <button type="button" key={tooth} title={label} aria-label={label}
    aria-pressed={record.tooth===tooth} onClick={()=>onSeek(i)}
    style={{left:toPercent(hitEdges[i]),width:toPercent(hitEdges[i+1]-hitEdges[i])}}>
     <span>{tooth}</span>
   </button>
  })}
 </div>
}

export function VoiceCaptureDemo({es,motionPaused,onResumeMotion}:{es:boolean;motionPaused:boolean;onResumeMotion:()=>void}){
 const ref=useRef<HTMLDivElement>(null);
 const [frame,setFrame]=useState(7);
 const [mode,setMode]=useState<'auto'|'play'|'pause'>('auto');
 const [reduced,setReduced]=useState(false);
 const [visible,setVisible]=useState(false);
 const [tabVisible,setTabVisible]=useState(true);
 const started=useRef(false);
 useEffect(()=>{
  const el=ref.current;if(!el)return;
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  const syncPreference=()=>setReduced(preference.matches);
  const syncDocument=()=>setTabVisible(!document.hidden);
  syncPreference();syncDocument();preference.addEventListener('change',syncPreference);document.addEventListener('visibilitychange',syncDocument);
  let observer:IntersectionObserver|undefined;
  const enter=(isVisible:boolean)=>{setVisible(isVisible);if(isVisible&&!started.current){started.current=true;if(!preference.matches)setFrame(0)}};
  if('IntersectionObserver' in window){observer=new IntersectionObserver(([entry])=>enter(entry.isIntersecting),{threshold:.18});observer.observe(el)}else enter(true);
  return()=>{observer?.disconnect();preference.removeEventListener('change',syncPreference);document.removeEventListener('visibilitychange',syncDocument)};
 },[]);
 const requested=!motionPaused&&(mode==='play'||(mode==='auto'&&!reduced));
 const advancing=requested&&visible&&tabVisible;
 const {phase,record,count,finished,atEnd,measurement,duration}=getVoiceDemoFrame(frame);
 useEffect(()=>{
  if(!advancing)return;
  const timer=window.setTimeout(()=>setFrame(current=>getVoiceDemoFrame(current).next),duration);
  return()=>window.clearTimeout(timer);
 },[advancing,frame,duration]);
 const side=phase>=4?'palatal':'facial';
 const sideName=side==='facial'?(es?'Vestibular':'Facial'):(es?'Palatino':'Palatal');
 const words=wordNumbers[es?'es':'en'];
 const sentence=phase===0?(es?'Diente ':'Tooth ')+record.tooth+' · '+(es?'vestibular':'facial'):finished
  ?record.bleeding?(es?'Sangrado en mesial':'Bleeding at mesial site'):(es?'Diente registrado':'Tooth charted')
  :sideName+': '+record.depths.slice(side==='facial'?0:3,count).map(n=>words[n]).join(', ');
 const control=requested?(es?'Pausar demostración':'Pause demo'):(es?'Continuar demostración':'Resume demo');
 const toggle=()=>{if(requested){setMode('pause')}else{if(motionPaused)onResumeMotion();setMode('play')}};
 const seek=(index:number)=>setFrame(index*framesPerTooth+(requested?0:7));
 const labels=es?['Vestibular','Palatino']:['Facial','Palatal'];
 const demoLabel=es?'Demostración de dictado sin audio':'Silent dictation demo';
 return <div ref={ref} className={'probe-demo'+(advancing?' is-playing':'')} role="region" aria-label={demoLabel}>
  <div className="section-wrap probe-layout">
   <div className="probe-voice">
    <div className="probe-head">
     <Mic size={17} aria-hidden="true"/>{es?'Demo de dictado':'Voice demo'}
     <button type="button" className="probe-control" title={control} aria-label={control} onClick={toggle}>
      {requested?<Pause size={14} fill="currentColor"/>:<Play size={14} fill="currentColor"/>}
     </button>
    </div>
    <div className="probe-wave" aria-hidden="true">{Array.from({length:59},(_,i)=>
     <i key={i} style={{height:4+Math.pow(Math.sin(i*.22),2)*(13+Math.abs(Math.sin(i*1.76))*29),animationDuration:550+Math.cos(i*.38)*190+'ms',animationDelay:-i*53+'ms'}}/>)}
    </div>
    <div className="probe-sentence" key={frame}>“{sentence}”</div>
    <div className="probe-progress">
     <Repeat2 size={15} aria-hidden="true"/>
     <progress max={totalMeasurements} value={measurement} aria-label={es?'Mediciones del ejemplo':'Example measurements'}/>
     <span>{measurement} / {totalMeasurements}</span>
    </div>
   </div>
   <ProbeAtlas frame={frame} es={es} onSeek={seek}/>
   <div className="probe-record">
    <div className="probe-head">{es?'Diente':'Tooth'} {record.tooth}
     <span>{es?'Sondaje':'Probing'} · mm</span>
    </div>
    <table>
     <thead><tr><td/><th scope="col">Distal</th><th scope="col">{es?'Central':'Mid'}</th><th scope="col">Mesial</th></tr></thead>
     <tbody>{labels.map((label,row)=><tr key={label} className={sideName===label?'probe-row-active':''}>
      <th scope="row">{label}</th>
      {record.depths.slice(row*3,row*3+3).map((v,i)=>{
       const idx=row*3+i;
       return <td key={idx}>{idx<count?<b className={!finished&&idx===count-1?'probe-now':''} key={record.tooth}>{v}</b>:'–'}</td>
      })}
     </tr>)}</tbody>
    </table>
    <div className="probe-note">{finished?<><Check size={14}/>{atEnd?(es?'Secuencia completa':'Sequence complete'):es?'Diente registrado':'Tooth charted'}</>:<><span/>{es?'Registro por voz':'Voice charting'}</>}</div>
   </div>
  </div>
 </div>
}

const experienceCopy={
 es:{
  label:'La visita, paso a paso',hint:'Elige una etapa o deja que el recorrido avance solo.',
  preview:'PERIODONTOGRAMA · DEMO WEB',prev:'Anterior',next:'Siguiente',repeat:'Volver al inicio',
  caseName:'Visita inicial',notation:'Nomenclatura dental',tooth:'Diente',mic:'Micrófono preparado',protocol:'Historia del paciente abierta',
  readings:'Sondaje vestibular',sites:['Distal','Central','Mesial'],surfaces:['Vestibular','Palatina'],
  note:'Seis localizaciones en un diente. El paciente puede ver dónde se ha realizado el sondaje.',
  initial:'Visita inicial',follow:'Reevaluación',comparison:'Dos visitas, un mismo diente.',
  illustration:'La demo utiliza cifras de ejemplo y funciona sin conexión a la base de datos de pacientes.',
  descriptions:['Historia del paciente','Registro por voz','Con el paciente','Reevaluación'],
  stage:['Consultar los antecedentes','Explorar y dictar','Compartir el periodontograma','Ver qué ha cambiado'],
  status:['Inicio de la consulta','Sondaje vestibular','Resumen de la visita','Comparación de visitas'],show:'Cambiar nomenclatura'
 },
 en:{
  label:'The visit, step by step',hint:'Choose a stage or let the tour play automatically.',
  preview:'PERIODONTAL CHART · WEB DEMO',prev:'Previous',next:'Next',repeat:'Back to start',
  caseName:'Initial visit',notation:'Tooth notation',tooth:'Tooth',mic:'Microphone ready',protocol:'Patient record open',
  readings:'Facial probing depths',sites:['Distal','Mid','Mesial'],surfaces:['Facial','Palatal'],
  note:'Six sites on one tooth. The patient can see which areas were examined.',
  initial:'Initial visit',follow:'Reassessment',comparison:'Two visits, the same tooth.',
  illustration:'This web demo uses example values and has no connection to the patient database.',
  descriptions:['Patient record','Voice charting','With the patient','Reassessment'],
  stage:['See the patient’s history','Examine and dictate','Share the chart','See what has changed'],
  status:['Start of the visit','Facial probing depths','Visit summary','Visit comparison'],show:'Change notation'
 }
};
export function InstitutionWorkflow({steps,es,motionPaused,onResumeMotion}:{steps:string[][];es:boolean;motionPaused:boolean;onResumeMotion:()=>void}){
 const t=experienceCopy[es?'es':'en'];const [stage,setStage]=useState(0);const [notation,setNotation]=useState<'FDI'|'ADA'>('FDI');const [follow,setFollow]=useState(true);
 const tooth=notation==='FDI'?'16':'3';const Icon=icons[stage];
 const ref=useRef<HTMLDivElement>(null);const [auto,setAuto]=useState(true);const [visible,setVisible]=useState(false);const [tabVisible,setTabVisible]=useState(true);
 useEffect(()=>{const el=ref.current;if(!el)return;const sync=()=>setTabVisible(!document.hidden);sync();document.addEventListener('visibilitychange',sync);if(matchMedia('(prefers-reduced-motion: reduce)').matches)setAuto(false);let observer:IntersectionObserver|undefined;if('IntersectionObserver' in window){observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.25});observer.observe(el)}else setVisible(true);return()=>{observer?.disconnect();document.removeEventListener('visibilitychange',sync)}},[]);
 const running=auto&&!motionPaused&&visible&&tabVisible;
 useEffect(()=>{if(!running)return;const timer=window.setTimeout(()=>setStage(s=>(s+1)%4),11000);return()=>window.clearTimeout(timer)},[running,stage]);
 const choose=(s:number)=>{setAuto(false);setStage(s)};
 return <div ref={ref} className={'ip-experience'+(running?' ip-experience-playing':'')}>
  <div className="ip-experience-top"><div><h3>{t.label}</h3><p>{t.hint}</p></div><div className="ip-experience-actions"><button type="button" className="ip-auto-control" aria-pressed={auto&&!motionPaused} onClick={()=>{if(motionPaused){onResumeMotion();setAuto(true)}else setAuto(!auto)}} aria-label={auto&&!motionPaused?(es?'Pausar recorrido automático':'Pause automatic tour'):(es?'Reproducir recorrido automático':'Play automatic tour')} title={auto&&!motionPaused?(es?'Pausar recorrido automático':'Pause automatic tour'):(es?'Reproducir recorrido automático':'Play automatic tour')}>{auto&&!motionPaused?<Pause size={17}/>:<Play size={17}/>}<span>{auto&&!motionPaused?(es?'En marcha':'Auto tour'):(es?'Automático':'Auto tour')}</span></button><span className="ip-experience-progress" aria-label={(stage+1)+' / 4'}><b>{String(stage+1).padStart(2,'0')}</b><span>/ 04</span></span></div></div>
  <div className="ip-experience-steps" role="group" aria-label={t.label}>
   {steps.map(([title],i)=>{const StepIcon=icons[i];return <button type="button" key={title} aria-pressed={i===stage} aria-controls={'ip-stage-'+i} className={i<=stage?'ip-step-reached':''} onClick={()=>choose(i)}><span className="ip-experience-icon"><StepIcon size={22} strokeWidth={1.7}/></span><span><b>{title}</b><small>{t.descriptions[i]}</small></span><span className="ip-experience-step-no">{String(i+1).padStart(2,'0')}</span></button>})}
  </div>
  <div className="ip-experience-rail"><div style={{width:(stage+1)*25+'%'}}/><span key={stage+String(running)} className={running?'ip-auto-timer running':'ip-auto-timer'} style={{left:stage*25+'%'}}/></div>
  <div className="ip-experience-body">
   <div className="ip-experience-copy">{steps.map(([title,text],i)=><article id={'ip-stage-'+i} hidden={i!==stage} key={title}><span className="ip-experience-kicker">{String(i+1).padStart(2,'0')} — {t.descriptions[i]}</span><h3>{t.stage[i]}</h3><p>{text}</p></article>)}
    <div className="ip-experience-controls"><button type="button" onClick={()=>choose(Math.max(0,stage-1))} disabled={stage===0}><ArrowLeft size={17}/>{t.prev}</button><button type="button" className="ip-next-step" onClick={()=>choose((stage+1)%4)}>{stage===3?t.repeat:t.next}<ArrowRight size={17}/></button></div>
   </div>
   <div className="ip-visit-preview" key={stage}><div className="ip-visit-preview-header"><span><ChartLine size={17}/>{t.preview}</span><span className="ip-sim-dot"/></div><div className="ip-visit-preview-body">
    <div className="ip-sim-title"><Icon size={26} strokeWidth={1.5}/><div><small>{stage===3&&follow?t.follow:t.caseName}</small><strong>{t.tooth} {tooth} · {notation}</strong></div></div>
    {stage===0&&<div className="ip-setup-preview"><span>{t.notation}</span><div className="ip-notation-controls" role="group" aria-label={t.show}>{(['FDI','ADA'] as const).map(n=><button type="button" key={n} onClick={()=>{setAuto(false);setNotation(n)}} aria-pressed={notation===n}>{n}</button>)}</div><div className="ip-sim-check"><Check size={17}/>{t.protocol}</div><div className="ip-sim-check"><Check size={17}/>{t.mic}</div></div>}
    {stage===1&&<>
     <p className="ip-sim-caption">{t.readings} · mm</p>
     <div className="ip-sim-values">{values.map((v,i)=><div key={i}><span>{t.sites[i]}</span><strong style={{animationDelay:i*.12+'s'}}>{v}</strong></div>)}</div>
     <div className="ip-sim-check"><Mic size={17}/>{es?'“Tres, cuatro, tres”':'“Three, four, three”'}</div>
    </>}
    {stage===2&&<>
     <table className="ip-patient-summary">
      <thead><tr><th scope="col">mm</th>{t.sites.map(site=><th key={site} scope="col">{site}</th>)}</tr></thead>
      <tbody>{t.surfaces.map((surface,i)=><tr key={surface}><th scope="row">{surface}</th>
       {sampleExam[0].depths.slice(i*3,i*3+3).map((v,j)=><td key={j} style={{animationDelay:(3*i+j)*.09+'s'}}>{v}</td>)}
      </tr>)}</tbody>
     </table>
     <div className="ip-sim-note"><MessagesSquare size={19}/><span>{t.note}</span></div>
    </>}
    {stage===3&&<><p className="ip-sim-caption">{t.comparison}</p><div className="ip-notation-controls" role="group" aria-label={t.comparison}><button type="button" onClick={()=>{setAuto(false);setFollow(false)}} aria-pressed={!follow}>{t.initial}</button><button type="button" onClick={()=>{setAuto(false);setFollow(true)}} aria-pressed={follow}>{t.follow}</button></div><div className="ip-visit-bars">{(follow?followUp[0].slice(0,3):values).map((v,i)=><div key={i}><strong>{v} <small>mm</small></strong><div><i style={{height:(v/5*100)+'%'}}/></div><span>{t.sites[i]}</span></div>)}</div></>}
   </div><div className="ip-visit-preview-footer"><span><Check size={14}/>{t.status[stage]}</span><FileSpreadsheet size={16}/></div></div>
  </div>
  <p className="ip-visit-preview-disclaimer">{t.illustration}</p>
 </div>
}

const roleVisualCopy={
 es:{
  note:'Vista ilustrativa de la web',heading:['Consulta periodontal','Sesión clínica','Un entorno institucional','Del registro al análisis'],
  student:['Diente 16 · vestibular','Profundidad de sondaje','Visita inicial'],
  faculty:['Historia y hallazgos iniciales','Tratamiento realizado','Evolución en la reevaluación','¿Cómo planteamos la próxima visita?'],
  org:['Institución','Grado','Posgrado','Clínica universitaria'],
  research:['Datos estructurados','Visita','Distal','Central','Mesial','Inicial','Reevaluación','Exportación CSV']
 },
 en:{
  note:'Illustration for this website',heading:['Periodontal appointment','Case conference','One institutional workspace','From charting to analysis'],
  student:['Tooth 16 · facial','Probing depths','First visit'],
  faculty:['History and initial findings','Treatment provided','Changes at reassessment','How should we plan the next visit?'],
  org:['Institution','Undergraduate','Postgraduate','University clinic'],
  research:['Structured data','Visit','Distal','Mid','Mesial','Initial','Reassessment','CSV export']
 }
};
export function RoleVisual({role,es}:{role:number;es:boolean}){
 const t=roleVisualCopy[es?'es':'en'];
 return <div className={'ip-role-concept ip-role-concept-'+role}>
  <div className="ip-concept-window"><div className="ip-concept-header"><span className="ip-concept-mark"><span/><span/><span/></span><strong>{t.heading[role]}</strong><span>PerioVox</span></div>
  {role===0&&<div className="ip-concept-student"><div className="ip-concept-record"><span className="ip-concept-mic"><Mic size={24}/></span><div><b>{t.student[0]}</b><span>{t.student[1]}</span></div><div className="ip-concept-wave" aria-hidden="true">{Array.from({length:11},(_,i)=><i key={i} style={{height:8+Math.abs(Math.sin(i*1.7))*25,animationDelay:`${i*.06}s`}}/>)}</div></div><div className="ip-concept-nums">{values.map((v,i)=><div key={i} style={{animationDelay:`${i*.15}s`}}><b>{v}</b><span>mm</span></div>)}</div><div className="ip-concept-status"><Check size={16}/>{t.student[2]}</div></div>}
  {role===1&&<div className="ip-concept-faculty">
   {[BookOpen,Stethoscope,ChartLine].map((Icon,i)=><div className="ip-case-event" key={t.faculty[i]} style={{animationDelay:i*1.6+'s'}}>
    <span><Icon size={18}/>{t.faculty[i]}</span>
   </div>)}
   <div className="ip-case-question"><MessagesSquare size={19}/>{t.faculty[3]}</div>
  </div>}
  {role===2&&<div className="ip-concept-org"><div className="ip-org-parent"><Building2 size={26}/><b>{t.org[0]}</b></div><div className="ip-org-lines" aria-hidden="true"><i/><i/><i/></div><div className="ip-org-children">{[GraduationCap,BookOpen,Stethoscope].map((Icon,i)=><div key={i} style={{animationDelay:`${i*.12}s`}}><Icon size={24} strokeWidth={1.6}/><b>{t.org[i+1]}</b></div>)}</div></div>}
  {role===3&&<div className="ip-concept-research"><div className="ip-concept-record"><FileSpreadsheet size={25}/><b>{t.research[0]}</b></div><table><thead><tr>{t.research.slice(1,5).map(x=><th key={x}>{x}</th>)}</tr></thead><tbody><tr><th>{t.research[5]}</th><td>3</td><td>4</td><td>3</td></tr><tr><th>{t.research[6]}</th><td>3</td><td className="ip-data-highlight">3</td><td>3</td></tr></tbody></table><div className="ip-concept-status"><FlaskConical size={17}/>{t.research[7]}</div></div>}
  </div><p>{t.note}</p>
 </div>
}

export function AnimatedStat({value,label,motionPaused}:{value:string;label:string;motionPaused:boolean}){
 const ref=useRef<HTMLDivElement>(null);const [shown,setShown]=useState(value);
 const done=useRef(false);
 useEffect(()=>{
  if(motionPaused||done.current||!/^\d+$/.test(value))return;const el=ref.current;
  if(!el||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  let raf=0;let observer:IntersectionObserver|undefined;
  const start=()=>{if(done.current)return;observer?.disconnect();const end=Number(value);const began=performance.now();setShown('0');
   const tick=(now:number)=>{const p=Math.min(1,(now-began)/1100);setShown(String(Math.round(end*(1-Math.pow(1-p,3)))));if(p<1)raf=requestAnimationFrame(tick);else done.current=true};raf=requestAnimationFrame(tick)};
  if('IntersectionObserver' in window){observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting)start()},{threshold:.35});observer.observe(el)}else start();
  return()=>{observer?.disconnect();if(raf)cancelAnimationFrame(raf)};
 },[value,motionPaused]);
 useEffect(()=>{if(motionPaused){setShown(value);done.current=true}},[motionPaused,value]);
 return <div ref={ref} className="ip-stat-animated"><strong aria-label={value}><span aria-hidden="true">{shown}</span></strong><span>{label}</span></div>
}

export function ResearchPipeline({es}:{es:boolean}){
 const items=es?[['Registro clínico','Mediciones por localización'],['Datos estructurados','Variables y visitas'],['Análisis','Preguntas de investigación']]:[['Clinical records','Site-level measurements'],['Structured data','Variables and visits'],['Analysis','Research questions']];
 const icons=[Activity,Database,ChartLine];
 return <div className="ip-live-path" aria-label={es?'Del registro a la investigación':'From charting to research'}>
  {items.map(([title,desc],i)=>{const Icon=icons[i];return <div className="ip-path-group" key={title}><div className="ip-path-node" style={{animationDelay:`${i*1.1}s`}}><span className="ip-path-icon"><Icon size={25} strokeWidth={1.6}/></span><div><h3>{title}</h3><p>{desc}</p></div></div>{i<items.length-1&&<div className="ip-path-connector" aria-hidden="true"><i/><span className="ip-data-traveller" style={{animationDelay:`${i*1.15}s`}}/><ArrowRight size={17}/></div>}</div>})}
 </div>
}

// Follow-up measurements for the same six fictional teeth as the dictation.
const followUp=[
 [3,3,3,3,3,3], [3,2,4,3,3,3], [3,3,3,4,3,3],
 [2,3,2,3,2,3], [3,3,3,3,2,2], [3,3,2,3,3,3]
];

export function getVisitSeries(palatal:boolean){
 const offset=palatal?3:0;
 return sampleExam.flatMap(({tooth,depths},i)=>depths.slice(offset,offset+3).map((initial,site)=>({
  tooth,site,initial,follow:followUp[i][offset+site]
 })));
}
const chartY=(depth:number)=>240-40*depth;
const chartX=(pos:number)=>25+pos*50;

export function VisitComparison({es}:{es:boolean}){
 const [palatal,setPalatal]=useState(false);
 const [position,setPosition]=useState(1);
 const sides=es?['Vestibular','Palatino']:['Facial','Palatal'];
 const series=getVisitSeries(palatal);
 const {tooth,site,initial,follow}=series[position];
 const location=(es?'Diente ':'Tooth ')+tooth+' · '+experienceCopy[es?'es':'en'].sites[site];
 const change=follow-initial;
 const selectSite=(element:HTMLElement,clientX:number)=>{
  const rect=element.getBoundingClientRect();
  setPosition(Math.min(series.length-1,Math.max(0,Math.floor((clientX-rect.left)*series.length/rect.width))));
 };
 return <div className="ip-demo case-lab">
  <div className="ip-demo-head">
   <h3>{es?'¿Qué ha cambiado entre visitas?':'What changed between visits?'}</h3>
   <div role="group" aria-label={es?'Cara del diente':'Tooth surface'} className="ip-demo-tabs">
    {sides.map((label,i)=><button type="button" key={label} onClick={()=>setPalatal(i===1)} aria-pressed={i===Number(palatal)}>{label}</button>)}
   </div>
  </div>
  <div className="case-summary">
   <div><small>{es?'Punto de sondaje':'Probing site'}</small><strong>{location}</strong></div>
   <div><small><i/>{es?'Visita inicial':'Initial visit'}</small><strong>{initial} mm</strong></div>
   <div><small><i/>{es?'Reevaluación':'Reassessment'}</small><strong>{follow} mm</strong></div>
   <div><small>{es?'Diferencia':'Change'}</small><strong key={change}>{change>0?'+':''}{change} mm</strong></div>
  </div>
  <div className="case-plot">
   <div className="case-scale" aria-hidden="true">{[6,5,4,3,2,1,0].map(n=><span key={n}>{n}</span>)}</div>
   <div className="case-lines" aria-hidden="true"
    onPointerMove={e=>{if(e.pointerType==='mouse'||e.buttons)selectSite(e.currentTarget,e.clientX)}}
    onPointerDown={e=>selectSite(e.currentTarget,e.clientX)}>
    <svg viewBox="0 0 900 240" preserveAspectRatio="none" fill="none">
     <defs><linearGradient id="case-fill" x2="0" y2="1"><stop stopColor="#0ca2ef" stopOpacity=".23"/><stop offset="1" stopColor="#0ca2ef" stopOpacity="0"/></linearGradient></defs>
     {Array.from({length:7},(_,i)=><path key={i} d={'M0 '+i*40+'h900'} stroke="#d7e6f0" vectorEffect="non-scaling-stroke"/>)}
     {sampleExam.map(({tooth},i)=><path key={tooth} d={'M'+150*i+' 0v240'} stroke="#d7e6f0" strokeDasharray="3 5" vectorEffect="non-scaling-stroke"/>)}
     <polygon fill="url(#case-fill)" points={'25,240 '+series.map(({follow},i)=>chartX(i)+','+chartY(follow)).join(' ')+' 875,240'}/>
     {(['initial','follow'] as const).map(key=><polyline key={key+palatal} className={'case-'+key}
      vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round"
      points={series.map((item,i)=>chartX(i)+','+chartY(item[key])).join(' ')}/>)}
    </svg>
    <div className="case-cursor" style={{left:(position+.5)/18*100+'%'}}>
     <i style={{top:chartY(initial)/2.4+'%'}}/><i style={{top:chartY(follow)/2.4+'%'}}/>
    </div>
   </div>
   <div className="case-teeth">{sampleExam.map((item,i)=><button type="button" key={item.tooth} aria-pressed={item.tooth===tooth}
     aria-label={(es?'Diente ':'Tooth ')+item.tooth}
     onClick={()=>setPosition(i*3+site)}>{item.tooth}</button>)}</div>
   <input type="range" min="0" max="17" step="1" value={position} onChange={event=>setPosition(event.currentTarget.valueAsNumber)}
    aria-label={es?'Explorar los puntos de sondaje':'Explore probing sites'}
    aria-valuetext={location+', '+sides[Number(palatal)]+', '+initial+' mm → '+follow+' mm'}/>
  </div>
  <p>{es?'Desliza el marcador para comparar los 36 puntos de sondaje de la demostración. Cambia de cara para ver los otros tres puntos de cada diente.':'Drag the marker to compare the 36 probing sites in the demo. Switch surfaces to see the other three sites on each tooth.'}</p>
  <p className="ip-demo-note">{es?'Gráfica ilustrativa de la web con datos de ejemplo.':'Website illustration using example values.'}</p>
 </div>
}
