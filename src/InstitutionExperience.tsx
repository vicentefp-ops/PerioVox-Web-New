import {useEffect,useRef,useState} from 'react';
import {ArrowLeft,ArrowRight,Check,ClipboardCheck,Mic,Pause,Play,RotateCcw,Users,ChartNoAxesCombined,GraduationCap,FileSpreadsheet,ShieldCheck,Building2,BookOpen,FlaskConical,Stethoscope} from 'lucide-react';

const icons=[ClipboardCheck,Mic,Users,ChartNoAxesCombined];
const sectionIds=['audience','workflow','research','implementation'];

export function useInstitutionMotion(){
 const [active,setActive]=useState(-1);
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
  const revealItems=Array.from(root.querySelectorAll<HTMLElement>('.ip-section-heading,.ip-role-tabs,.ip-research-grid article,.ip-demo,.ip-implementation-grid article,.ip-security,.ip-university-grid,.ip-faq,.ip-final .section-wrap'));
  let observer:IntersectionObserver|undefined;
  const configure=()=>{observer?.disconnect();revealItems.forEach(el=>el.classList.remove('ip-await','ip-revealed'));
   if(reduce.matches||!('IntersectionObserver' in window))return;
   observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('ip-await');entry.target.classList.add('ip-revealed');observer?.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -24px'});
   revealItems.forEach(el=>{if(!el.hidden&&el.getBoundingClientRect().top>window.innerHeight+30){el.classList.add('ip-await');observer?.observe(el)}});
  };
  configure();reduce.addEventListener('change',configure);
  return()=>{window.removeEventListener('scroll',scroll);window.removeEventListener('resize',scroll);if(raf)cancelAnimationFrame(raf);observer?.disconnect();reduce.removeEventListener('change',configure);revealItems.forEach(el=>el.classList.remove('ip-await','ip-revealed'))};
 },[]);
 return active;
}

const values=[3,4,3];
const words={es:['Tres','cuatro','tres'],en:['Three','four','three']};
export function VoiceCaptureDemo({es}:{es:boolean}){
 const ref=useRef<HTMLDivElement>(null);const [frame,setFrame]=useState(4);const [playing,setPlaying]=useState(false);
 const start=()=>{setFrame(0);setPlaying(true)};
 useEffect(()=>{const el=ref.current;if(!el||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){setFrame(0);setPlaying(true);observer.disconnect()}},{threshold:.45});
  observer.observe(el);return()=>observer.disconnect();
 },[]);
 useEffect(()=>{if(!playing)return;if(frame>=4){setPlaying(false);return}const timer=window.setTimeout(()=>setFrame(f=>f+1),frame===0?380:720);return()=>window.clearTimeout(timer)},[playing,frame]);
 const completed=frame>=4;
 const sentence=words[es?'es':'en'].slice(0,Math.min(frame,3)).join(', ');
 const control=playing?(es?'Pausar demostración':'Pause demo'):completed?(es?'Repetir demostración':'Replay demo'):(es?'Continuar demostración':'Resume demo');
 return <div ref={ref} className={'ip-overlay-card ip-voice-live'+(playing?' is-playing':'')} aria-label={es?'Demostración visual del dictado, sin audio':'Visual dictation demonstration, no audio'}>
  <div className="ip-card-head"><span className="ip-icon-circle"><Mic size={21}/></span><div><strong>{es?'De la voz al registro':'From voice to record'}</strong><small>{es?'Demostración visual':'Visual demonstration'}</small></div><button type="button" className="ip-demo-control" title={control} aria-label={control} onClick={()=>playing?setPlaying(false):completed?start():setPlaying(true)}>{playing?<Pause size={17}/>:completed?<RotateCcw size={17}/>:<Play size={17}/>}</button></div>
  <div className="ip-voice-example"><span className="ip-wave" aria-hidden="true">{Array.from({length:15},(_,i)=><i key={i} style={{height:10+Math.abs(Math.sin(i*1.6))*20,animationDelay:`${i*-.07}s`}}/>)}</span><span className="ip-voice-transcript">{sentence?'“'+sentence+'”':es?'Escuchando…':'Listening…'}</span></div>
  <div className="ip-chart-example"><span>{es?'Profundidad de sondaje':'Probing depth'}</span><div>{values.map((v,i)=><b key={i} className={frame>i?'ip-value-filled':'ip-value-pending'}>{frame>i?v:'–'}</b>)}<small>mm</small></div></div>
  <div className="ip-voice-progress"><div style={{width:Math.min(100,frame*25)+'%'}}/></div><div className="ip-voice-status">{completed?<><Check size={12}/>{es?'Registro ilustrativo completado':'Illustrative record complete'}</>:<><span className="ip-listening-dot"/>{es?'Reconocimiento de valores simulado':'Simulated value recognition'}</>}</div>
 </div>
}

const experienceCopy={
 es:{
  label:'Explora el recorrido', hint:'Selecciona una fase y sigue el caso simulado.', simulation:'CASO DE PRÁCTICA · SIMULACIÓN', prev:'Anterior',next:'Siguiente',repeat:'Volver al inicio',caseName:'Caso docente',notation:'Nomenclatura dental',tooth:'Diente',mic:'Micrófono comprobado',protocol:'Secuencia de exploración definida',readings:'Mediciones de ejemplo',sites:['Distal','Central','Mesial'],review:'Revisión conjunta',note:'Comprobar el valor central con el tutor.',initial:'Visita inicial',follow:'Reevaluación',comparison:'Dos visitas, un mismo diente.',illustration:'Datos ficticios para explicar el flujo. No son resultados clínicos.',descriptions:['Preparación del caso','Dictado y registro','Supervisión clínica','Comparación de visitas'],stage:['Preparar la práctica','Registrar sin interrumpir','Revisar el registro','Visualizar cambios'],status:['Caso preparado','Registro disponible','Pendiente de validación docente','Comparativa ilustrativa'],show:'Cambiar nomenclatura'},
 en:{
  label:'Explore the workflow',hint:'Select a stage and follow the simulated case.',simulation:'PRACTICE CASE · SIMULATION',prev:'Previous',next:'Next',repeat:'Back to start',caseName:'Teaching case',notation:'Tooth notation',tooth:'Tooth',mic:'Microphone checked',protocol:'Examination sequence defined',readings:'Example measurements',sites:['Distal','Mid','Mesial'],review:'Joint review',note:'Check the mid-site measurement with the tutor.',initial:'Initial visit',follow:'Reassessment',comparison:'Two visits, the same tooth.',illustration:'Fictitious data explaining the workflow. Not clinical results.',descriptions:['Case preparation','Dictation and charting','Clinical supervision','Visit comparison'],stage:['Prepare the practice','Chart without interruption','Review the record','Visualise change'],status:['Case prepared','Record available','Awaiting faculty validation','Illustrative comparison'],show:'Change notation'}
};
export function InstitutionWorkflow({steps,es}:{steps:string[][];es:boolean}){
 const t=experienceCopy[es?'es':'en'];const [stage,setStage]=useState(0);const [notation,setNotation]=useState<'FDI'|'ADA'>('FDI');const [follow,setFollow]=useState(true);
 const tooth=notation==='FDI'?'16':'3';const Icon=icons[stage];
 return <div className="ip-experience">
  <div className="ip-experience-top"><div><h3>{t.label}</h3><p>{t.hint}</p></div><span className="ip-experience-progress" aria-label={(stage+1)+' / 4'}><b>{String(stage+1).padStart(2,'0')}</b><span>/ 04</span></span></div>
  <div className="ip-experience-steps" role="group" aria-label={t.label}>
   {steps.map(([title],i)=>{const StepIcon=icons[i];return <button type="button" key={title} aria-pressed={i===stage} aria-controls={'ip-stage-'+i} className={i<=stage?'ip-step-reached':''} onClick={()=>setStage(i)}><span className="ip-experience-icon"><StepIcon size={22} strokeWidth={1.7}/></span><span><b>{title}</b><small>{t.descriptions[i]}</small></span><span className="ip-experience-step-no">{String(i+1).padStart(2,'0')}</span></button>})}
  </div>
  <div className="ip-experience-body">
   <div className="ip-experience-copy">{steps.map(([title,text],i)=><article id={'ip-stage-'+i} hidden={i!==stage} key={title}><span className="ip-experience-kicker">{String(i+1).padStart(2,'0')} — {t.descriptions[i]}</span><h3>{t.stage[i]}</h3><p>{text}</p></article>)}
    <div className="ip-experience-controls"><button type="button" onClick={()=>setStage(s=>Math.max(0,s-1))} disabled={stage===0}><ArrowLeft size={17}/>{t.prev}</button><button type="button" className="ip-next-step" onClick={()=>setStage(s=>(s+1)%4)}>{stage===3?t.repeat:t.next}<ArrowRight size={17}/></button></div>
   </div>
   <div className="ip-simulation" key={stage}><div className="ip-simulation-header"><span><GraduationCap size={17}/>{t.simulation}</span><span className="ip-sim-dot"/></div><div className="ip-simulation-body">
    <div className="ip-sim-title"><Icon size={26} strokeWidth={1.5}/><div><small>{t.caseName}</small><strong>{t.tooth} {tooth} · {notation}</strong></div></div>
    {stage===0&&<div className="ip-setup-preview"><span>{t.notation}</span><div className="ip-notation-controls" role="group" aria-label={t.show}>{(['FDI','ADA'] as const).map(n=><button type="button" key={n} onClick={()=>setNotation(n)} aria-pressed={notation===n}>{n}</button>)}</div><div className="ip-sim-check"><Check size={17}/>{t.protocol}</div><div className="ip-sim-check"><Check size={17}/>{t.mic}</div></div>}
    {(stage===1||stage===2)&&<><p className="ip-sim-caption">{t.readings} · mm</p><div className="ip-sim-values">{values.map((v,i)=><div className={stage===2&&i===1?'ip-sim-review':''} key={i}><span>{t.sites[i]}</span><strong style={{animationDelay:`${i*.12}s`}}>{v}</strong></div>)}</div>{stage===1?<div className="ip-sim-check"><Mic size={17}/>{es?'“Tres, cuatro, tres”':'“Three, four, three”'}</div>:<div className="ip-sim-note"><ShieldCheck size={19}/><span><b>{t.review}</b>{t.note}</span></div>}</>}
    {stage===3&&<><p className="ip-sim-caption">{t.comparison}</p><div className="ip-notation-controls" role="group" aria-label={t.comparison}><button type="button" onClick={()=>setFollow(false)} aria-pressed={!follow}>{t.initial}</button><button type="button" onClick={()=>setFollow(true)} aria-pressed={follow}>{t.follow}</button></div><div className="ip-visit-bars">{[3,follow?3:4,3].map((v,i)=><div key={i}><strong>{v} <small>mm</small></strong><div><i style={{height:(v/5*100)+'%'}}/></div><span>{t.sites[i]}</span></div>)}</div></>}
   </div><div className="ip-simulation-footer"><span><Check size={14}/>{t.status[stage]}</span><FileSpreadsheet size={16}/></div></div>
  </div>
  <p className="ip-simulation-disclaimer">{t.illustration}</p>
 </div>
}

const roleVisualCopy={
 es:{note:'Ejemplo conceptual · sin datos reales',heading:['Práctica de sondaje','Revisión guiada','Un entorno institucional','Del registro al análisis'],student:['Diente 16 · vestibular','Profundidad de sondaje','Registro creado'],faculty:['Registro del alumno','Revisión con el tutor','Verificar el punto central'],org:['Institución','Grado','Posgrado','Clínica docente'],research:['Datos estructurados','Visita','Distal','Central','Mesial','Inicial','Reevaluación','Exportación CSV']},
 en:{note:'Conceptual example · no real data',heading:['Probing practice','Guided review','One institutional workspace','From charting to analysis'],student:['Tooth 16 · facial','Probing depths','Record created'],faculty:['Student record','Tutor review','Verify the mid-site'],org:['Institution','Undergraduate','Postgraduate','Teaching clinic'],research:['Structured data','Visit','Distal','Mid','Mesial','Initial','Reassessment','CSV export']}
};
export function RoleVisual({role,es}:{role:number;es:boolean}){
 const t=roleVisualCopy[es?'es':'en'];
 return <div className={'ip-role-concept ip-role-concept-'+role}>
  <div className="ip-concept-window"><div className="ip-concept-header"><span className="ip-concept-mark"><span/><span/><span/></span><strong>{t.heading[role]}</strong><span>PerioVox</span></div>
  {role===0&&<div className="ip-concept-student"><div className="ip-concept-record"><span className="ip-concept-mic"><Mic size={24}/></span><div><b>{t.student[0]}</b><span>{t.student[1]}</span></div><div className="ip-concept-wave" aria-hidden="true">{Array.from({length:11},(_,i)=><i key={i} style={{height:8+Math.abs(Math.sin(i*1.7))*25,animationDelay:`${i*.06}s`}}/>)}</div></div><div className="ip-concept-nums">{values.map((v,i)=><div key={i} style={{animationDelay:`${i*.15}s`}}><b>{v}</b><span>mm</span></div>)}</div><div className="ip-concept-status"><Check size={16}/>{t.student[2]}</div></div>}
  {role===1&&<div className="ip-concept-faculty"><div><span><GraduationCap size={19}/>{t.faculty[0]}</span><div className="ip-compare-nums">{values.map((v,i)=><b key={i}>{v}</b>)}</div></div><div className="ip-concept-review"><span><Users size={19}/>{t.faculty[1]}</span><div className="ip-compare-nums">{values.map((v,i)=><b className={i===1?'ip-verify-num':''} key={i}>{v}</b>)}</div></div><div className="ip-concept-feedback"><ShieldCheck size={17}/>{t.faculty[2]}</div></div>}
  {role===2&&<div className="ip-concept-org"><div className="ip-org-parent"><Building2 size={26}/><b>{t.org[0]}</b></div><div className="ip-org-lines" aria-hidden="true"><i/><i/><i/></div><div className="ip-org-children">{[GraduationCap,BookOpen,Stethoscope].map((Icon,i)=><div key={i} style={{animationDelay:`${i*.12}s`}}><Icon size={24} strokeWidth={1.6}/><b>{t.org[i+1]}</b></div>)}</div></div>}
  {role===3&&<div className="ip-concept-research"><div className="ip-concept-record"><FileSpreadsheet size={25}/><b>{t.research[0]}</b></div><table><thead><tr>{t.research.slice(1,5).map(x=><th key={x}>{x}</th>)}</tr></thead><tbody><tr><th>{t.research[5]}</th><td>3</td><td>4</td><td>3</td></tr><tr><th>{t.research[6]}</th><td>3</td><td className="ip-data-highlight">3</td><td>3</td></tr></tbody></table><div className="ip-concept-status"><FlaskConical size={17}/>{t.research[7]}</div></div>}
  </div><p>{t.note}</p>
 </div>
}
