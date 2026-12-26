import {useEffect,useRef,useState} from 'react';
import {Mail,MessageCircle,Check,Copy,ArrowDown,ArrowUpRight,Menu,X,Plus,Network,Building2,FileSignature,Users,RefreshCw,FileCheck2,ChartSpline,ScanSearch,Activity,ChartNoAxesColumn,Info,CalendarDays,LayoutGrid,ClipboardList,PanelsTopLeft,ShieldCheck,ChartNoAxesCombined} from 'lucide-react';
import {copy,type Language} from './translations';
import {insightsPath,insightsCopy} from './insights-content';
import type {SiteRoute} from './resources-content';
import {pageSchema} from './seo';
import CookieConsent from './CookieConsent';
import {ResourceFooterLinks,NovikNexusCredit} from './ResourceLinks';
import './resources.css';
import './insights.css';

type Local={lang:Language};
function watchMotion(node:Element,start:()=>void,stop:()=>void){
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 let visible=false,running=false;
 const sync=()=>{
  const shouldRun=visible&&!document.hidden&&!reduced.matches;
  if(shouldRun===running)return;
  running=shouldRun;
  if(running)start();else stop();
 };
 const observer=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting;
  sync();
 });
 if(observer)observer.observe(node);
 else{visible=true;sync()}
 reduced.addEventListener('change',sync);
 document.addEventListener('visibilitychange',sync);
 return()=>{
  observer?.disconnect();
  reduced.removeEventListener('change',sync);
  document.removeEventListener('visibilitychange',sync);
  if(running)stop();
 };
}

function Sample({lang}:Local){
 const en=lang==='en';
 const grid=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const node=grid.current;
  if(!node||!node.animate||!window.matchMedia)return;
  const dots=Array.from(node.querySelectorAll('i'));
  const activities=new Map<HTMLElement,Animation>();
  // Each clinic samples a new quiet interval and a new activity duration every time.
  const schedule=(dot:HTMLElement,first=false)=>{
   const duration=1250+Math.random()*1900;
   const delay=first?Math.random()*(12500+duration)-duration:3000+Math.random()*19000;
   const animation=dot.animate([
    {opacity:.33},{opacity:1,offset:.16},{opacity:1,offset:.62},{opacity:.33}
   ],{duration,delay,easing:'linear'});
   activities.set(dot,animation);
   animation.onfinish=()=>schedule(dot);
  };
  return watchMotion(node,()=>dots.forEach(dot=>schedule(dot,true)),()=>{
   activities.forEach(a=>{a.onfinish=null;a.cancel()});
   activities.clear();
  });
 },[]);
 return <aside className="ix-brief">
   <div><span>{en?'Sample network':'Red de ejemplo'}</span><b>200 {en?'clinics':'clínicas'}</b><span>{en?'Simulated activity':'Actividad simulada'}</span></div>
   <div ref={grid} className="ix-points" aria-hidden="true">{Array.from({length:200},(_,i)=><i key={i}/>)}</div>
 </aside>
}

// Stationary links and moving signals share exactly one route per clinic.
const hub=[978,484];
const clinics=[
 {roof:[228,280],curve:'498 47 866 99'},
 {roof:[194,521],curve:'400 472 666 457'},
 {roof:[644,371],curve:'767 291 878 363'},
 {roof:[1365,428],curve:'1221 311 1084 363'}
];
const routes=clinics.map(({roof,curve})=>'M'+roof.join(' ')+' C'+curve+' '+hub.join(' '));
const sites=[...clinics.map(c=>c.roof),hub];

function ClinicSignals(){
 const network=useRef<SVGSVGElement>(null);
 useEffect(()=>{
  const svg=network.current;
  if(!svg||!svg.animate||!window.matchMedia)return;
  const lines=Array.from(svg.querySelectorAll('g'));
  const lights=Array.from(svg.querySelectorAll('circle'));
  let timer:number|undefined,last=-1,queue:number[]=[];
  const inbound=routes.map((_,i)=>i%2===0);
  const transmit=()=>{
   if(!queue.length)queue=routes.map((_,i)=>i);
   const options=queue.filter(i=>i!==last);
   const next=options[Math.floor(Math.random()*options.length)];
   queue.splice(queue.indexOf(next),1);
   last=next;
   const toHub=inbound[next];
   inbound[next]=!toHub;
   const duration=(next<2?1100:710)+Math.random()*260;
   const signal=lines[next];
   const start=toHub?0:-1000,end=toHub?-1000:0;
   signal.querySelectorAll('path').forEach((path,i)=>{
    const trail=i===0&&toHub?48:0;
    path.animate([
     {strokeDashoffset:String(start+trail),opacity:0},
     {opacity:1,offset:.08},{opacity:1,offset:.92},
     {strokeDashoffset:String(end+trail),opacity:0}
    ],{duration,easing:'linear'});
   });
   const receiver=lights[toHub?routes.length:next];
   receiver.animate([
    {transform:'scale(1)'},{transform:'scale(1.6)',offset:.32},{transform:'scale(1)'}
   ],{duration:450,delay:duration-110,easing:'ease-out'});
   timer=window.setTimeout(transmit,650+Math.random()*550);
  };
  const stop=()=>{
   window.clearTimeout(timer);
   timer=undefined;
   svg.getAnimations({subtree:true}).forEach(animation=>animation.cancel());
  };
  return watchMotion(svg,transmit,stop);
 },[]);
 return <svg ref={network} viewBox="0 0 1536 1024" fill="none" aria-hidden="true">
  {routes.map(d=><path key={d} className="ix-direct" d={d} stroke="#ddffff" strokeWidth="4.5"/>)}
  {routes.map(d=><g key={d}>
   <path d={d} pathLength="1000" strokeDasharray="48 2100" stroke="#27e5ff" strokeWidth="8"/>
   <path d={d} pathLength="1000" strokeDasharray="1 2100" stroke="#00b6dd" strokeWidth="27"/>
   <path d={d} pathLength="1000" strokeDasharray="1 2100" stroke="white" strokeWidth="17"/>
  </g>)}
  {sites.map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i===routes.length?17:12}/>)}
 </svg>
}

function Story({lang}:Local){
 const en=lang==='en';
 return <section id="story" className="ix-wrap ix-case ix-section" data-reveal="">
  <div>
   <small>{en?'A case from the demo':'Un caso de la demo'}</small>
   <h2>{en?'What if the key to growth were improving the quality of care for your existing patients?':'¿Y si la clave para crecer estuviera en mejorar la calidad asistencial de tus pacientes actuales?'}</h2>
   <p>{en?'Alameda and Ribera recommend the same number of periodontal treatments. Why do more plans remain on hold at Ribera?':'Alameda y Ribera indican el mismo número de tratamientos periodontales. En Ribera, sin embargo, quedan más planes sin iniciar.'}</p>
   <p>{en?'Before investing in another campaign, the group can bring both teams together to review how they explain the diagnosis and follow up on each treatment plan.':'Antes de invertir en otra campaña, la dirección puede reunir a ambos equipos y revisar cómo explican el diagnóstico y qué seguimiento hacen de cada plan.'}</p>
   <strong>{en?'What could the rest of the group learn from Alameda?':'¿Qué hace Alameda que podría servir al resto del grupo?'}</strong>
  </div>
  <figure>
   <div className="ix-town">
    <img alt="" src="/media/insights-clinic-hub.jpg" width="1536" height="1024"/>
    <ClinicSignals/>
   </div>
   <div className="ix-closure" data-bars="">
    <div><ChartNoAxesCombined size={18}/>{en?'Recommended periodontal treatments':'Tratamientos periodontales indicados'}</div>
    {['Alameda','Ribera'].map((name,i)=><div key={name}><span>{name}</span><i aria-hidden="true"><b style={{width:i?'50%':'80%'}}/></i></div>)}
    <p className="ix-key"><span>{en?'Started':'Iniciados'}</span><span>{en?'Pending':'Pendientes'}</span></p>
   </div>
   <figcaption><span>{en?'Head office can see how many treatments each clinic started. Patient identities stay with the clinic.':'La central ve cuántos tratamientos se han iniciado en cada clínica. La identidad de los pacientes se queda en el centro.'}</span>{en?'Fictional example · Simulated treatment plans':'Ejemplo ficticio · Planes de tratamiento simulados'}</figcaption>
  </figure>
 </section>
}

function Areas({lang}:Local){
 const en=lang==='en';
 const topics=en?[
  ['Treatment','Why do fewer patients start treatment here?','Compare the plans each team recommends with the ones patients start. A gap is a good reason to ask what gets in the way.'],
  ['Maintenance','Where do patients return for ongoing care?','Compare recorded maintenance visits at clinics with similar patient volumes. Ask how teams explain the next steps after treatment.'],
  ['Outcomes','Why do similar cases progress differently?','Review the starting point and the follow-up charts with the clinical leads before sharing a protocol.'],
  ['Team development','Who could help another clinic?','Find teams with consistently strong outcomes and invite them to share how they work with colleagues.']
 ]:[
  ['Tratamiento','¿Dónde quedan más planes sin iniciar?','Contrasta los planes indicados con los que se inician. Si la diferencia persiste, pregunta a los equipos qué dificultades encuentran los pacientes para empezar.'],
  ['Mantenimiento','¿Por qué una clínica realiza menos mantenimientos?','Compara los mantenimientos registrados en centros con un volumen similar de pacientes. Revisa cómo explica cada equipo la continuidad del cuidado tras el tratamiento.'],
  ['Resultados','¿Por qué un tratamiento funciona mejor en otra clínica?','Revisa con la dirección médica dónde se mantienen las mejoras tras el tratamiento y qué prácticas merece la pena compartir.'],
  ['Formación','¿Qué equipo puede ayudar a los demás?','Identifica las clínicas que mantienen buenos resultados y reúne a sus profesionales con los equipos que necesitan apoyo.']
 ];
 const icons=[FileCheck2,RefreshCw,ChartSpline,Users];
 return <section id="indicators" className="ix-areas" data-reveal="">
  <div className="ix-wrap">
   <small>{en?'Group management':'Dirección de grupo'}</small>
   <h2>{en?'Where would you focus your resources?':'¿Dónde invertirías los recursos del grupo?'}</h2>
   <div className="ix-steps">{topics.map(([title,q,body],i)=>{
    const Icon=icons[i];
    return <article key={title} style={{animationDelay:i*.13+'s'}}>
     <span className="ix-icon"><Icon size={28} strokeWidth={1.6} aria-hidden="true"/></span>
     <b>{title}</b><h3>{q}</h3><p>{body}</p>
    </article>
   })}</div>
  </div>
 </section>
}

function Dashboard({lang}:Local){
 const en=lang==='en';
 const rows=['Alameda','Ribera'];
 const labels=en?['Overview','Health','Outcomes','Follow-up','Care needs','Compare clinics']:['Vista general','Salud','Evolución','Seguimiento','Necesidades','Comparar clínicas'];
 return <div className="ix-preview" aria-hidden="true">
  <div className="ix-titlebar"><i/><i/><i/><b>PerioVox Insights</b><span>{en?'Demo group':'Grupo demo'}</span></div>
  <div className="ix-dashboard">
   <div>{[LayoutGrid,Activity,ChartSpline,ScanSearch,ClipboardList,ChartNoAxesColumn].map((Icon,i)=><span key={i}><Icon size={15}/>{labels[i]}</span>)}</div>
   <div><strong>{labels[5]}</strong>
    <div className="ix-period"><CalendarDays size={14}/>{en?'Group overview · Last six months':'Vista de grupo · Último semestre'}</div>
    <div className="ix-dashchart" data-bars=""><b>{en?'Treatments started':'Tratamientos iniciados'}</b>
     {[80,50].map((n,i)=><div key={i}><span>{rows[i]}</span><i><b style={{width:n+'%'}}/></i></div>)}
    </div>
    <div className="ix-dashchart" data-bars=""><b>{en?'Maintenance visits recorded':'Mantenimientos registrados'}</b>
     {[84,56].map((n,i)=><div key={i}><span>{rows[i]}</span><i><b style={{width:n+'%'}}/></i></div>)}
    </div>
    <div className="ix-status"><Info size={15}/>{en?'Illustration · Fictional data':'Ejemplo ilustrativo · Datos ficticios'}</div>
   </div>
  </div>
 </div>
}

function Experience({lang,launch}:Local & {launch:()=>void}){
 const en=lang==='en';
 return <section id="demo" className="ix-experience" data-reveal=""><div className="ix-wrap ix-section">
  <div>
   <small>{en?'Explore the demo':'Acceso a la demo'}</small>
   <h2>{en?'Take the lead at a dental group.':'Ponte al frente del grupo.'}</h2>
   <p>{en?'Start with Alameda and Ribera. Does the difference in treatment starts carry through to maintenance? Explore their results before deciding which team to speak with.':'Empieza por Alameda y Ribera. ¿Se repite en los mantenimientos la diferencia que ves al iniciar los tratamientos? Explora sus resultados y decide qué preguntarías a cada equipo.'}</p>
   <button className="ix-launch" onClick={launch} aria-haspopup="dialog"><PanelsTopLeft size={18}/>{en?'Open the demo':'Entrar en la demo'}<ArrowUpRight size={18}/></button>
   <span><ShieldCheck size={16}/>{en?'Fictional data · No sign-up':'Datos ficticios · Sin registro'}</span>
  </div>
  <Dashboard lang={lang}/>
 </div></section>
}

function Organisation({lang}:Local){
 const en=lang==='en';
 const roles=en?[
  ['Group management','Compare aggregated, anonymised statistics across the network. All group managers can add or deactivate clinics.'],
  ['Clinic management','Each clinic manager sees only their own centre’s data and grants access to the clinical team.'],
  ['Individual authorship','Each chart identifies the clinician who recorded it. Only authorised clinical staff at the clinic can access individual records.']
 ]:[
  ['Dirección del grupo','Compara estadísticas agregadas y anonimizadas de toda la red. Todos los responsables del grupo pueden dar de alta o de baja clínicas.'],
  ['Dirección de clínica','Cada responsable consulta solo los datos de su centro y gestiona el acceso de su equipo.'],
  ['Autoría del registro','Cada periodontograma identifica al profesional que lo registró. Solo el equipo clínico autorizado del centro puede consultar los registros individuales.']
 ];
 return <section className="ix-wrap ix-section ix-org" id="organisation" data-reveal="">
  <small>{en?'Roles and access':'Organización y permisos'}</small>
  <h2>{en?'Patient records stay with each clinic.':'Las historias clínicas se quedan en cada centro.'}</h2>
  <div>{roles.map(([title,body],i)=>{const Icon=[Network,Building2,FileSignature][i];return <article key={title}><Icon size={28} strokeWidth={1.55} aria-hidden="true"/><h3>{title}</h3><p>{body}</p></article>})}</div>
  <aside className="ix-benchmark" aria-labelledby="ix-benchmark-title">
   <div>
    <small>{en?'Coming soon':'Próximamente'}</small>
    <h3 id="ix-benchmark-title">{en?'How does my clinic compare with the group?':'¿Cómo se sitúa mi clínica dentro del grupo?'}</h3>
    <p>{en?'Each clinic will be able to compare its figures and rates with the group average and the best result for each indicator over the same period. Other clinics will remain anonymous.':'Cada centro podrá comparar sus cifras y tasas con la media del grupo y con el mejor resultado de la red para cada indicador. La comparación abarcará el mismo periodo y mantendrá el anonimato de las demás clínicas.'}</p>
    <div className="ix-private"><ShieldCheck size={20} aria-hidden="true"/>{en?'Only the clinic’s directors and managers will have access to this view.':'Vista exclusiva para los directores y gerentes de cada clínica.'}</div>
   </div>
   <figure data-bars="">
    <figcaption>{en?'Share of recommended treatments started':'Proporción de tratamientos indicados que se inician'}</figcaption>
    {(en?['My clinic','Group average','Best result in the group']:['Mi clínica','Media del grupo','Mejor resultado del grupo']).map((label,i)=>
     <div key={i}><span>{label}</span><i role="img" aria-label={(en?['50%','72.8%','80%']:['50 %','72,8 %','80 %'])[i]}><b style={{width:[50,72.8,80][i]+'%'}}/></i></div>)}
    <p>{en?'Fictional example · July–December 2026':'Ejemplo ficticio · Julio a diciembre de 2026'}</p>
   </figure>
  </aside>
 </section>
}

const contactEmail='info@periovox.ai';
const contactWhatsApp='https://wa.me/34690957910';

function PresentationRequest({lang}:Local){
 const en=lang==='en';
 const [copyState,setCopyState]=useState<'idle'|'copied'|'manual'>('idle');
 const address=useRef<HTMLSpanElement>(null);
 const subject=en?'Private PerioVox Insights presentation':'Presentación privada de PerioVox Insights';
 const message=en?'Hello, I’d like to arrange a PerioVox Insights presentation for our dental group. Could you suggest a few dates? Thank you.':'Hola, me gustaría concertar una presentación de PerioVox Insights para nuestro grupo de clínicas. ¿Podríais proponerme algunas fechas? Gracias.';
 const mail='mailto:'+contactEmail+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(message);
 const whatsapp=contactWhatsApp+'?text='+encodeURIComponent(message);
 const copyAddress=async()=>{
  try{
   await navigator.clipboard.writeText(contactEmail);
   setCopyState('copied');
  }catch{
   const selection=window.getSelection();
   if(selection&&address.current){
    const range=document.createRange();
    range.selectNodeContents(address.current);
    selection.removeAllRanges();
    selection.addRange(range);
   }
   setCopyState('manual');
  }
 };
 return <details className="ix-request" onToggle={event=>{
  const panel=event.currentTarget;
  if(panel.open)panel.scrollIntoView?.({block:'nearest'});
  else setCopyState('idle');
 }}>
  <summary>{en?'Request a presentation':'Solicitar presentación'}<Plus size={19} aria-hidden="true"/></summary>
  <div className="ix-channels">
   <h3>{en?'How would you like to contact us?':'¿Cómo prefieres contactar?'}</h3>
   <p>{en?'Review and send the draft in your chosen app.':'Podrás revisar y enviar el mensaje desde la aplicación que elijas.'}</p>
   <a href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={20} aria-hidden="true"/>WhatsApp<ArrowUpRight size={17} aria-hidden="true"/></a>
   <a href={mail}><Mail size={20} aria-hidden="true"/>{en?'Email':'Correo electrónico'}<ArrowUpRight size={17} aria-hidden="true"/></a>
   <div className="ix-address">
    <span ref={address}>{contactEmail}</span>
    <button type="button" onClick={copyAddress} aria-label={en?'Copy email address':'Copiar dirección de correo'}>
     {copyState==='copied'?<Check size={16} aria-hidden="true"/>:<Copy size={16} aria-hidden="true"/>}
     {en?'Copy':'Copiar'}
    </button>
   </div>
   <div className="ix-copy-status" role="status">{copyState==='copied'?(en?'Email address copied.':'Dirección copiada.'):copyState==='manual'?(en?'Copy the selected email address manually.':'Copia manualmente la dirección seleccionada.'):''}</div>
  </div>
 </details>
}

function Demo({lang,close}:Local & {close:()=>void}){
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{
  const dialog=ref.current!,previous=document.body.style.overflow;
  dialog.showModal();document.body.style.overflow='hidden';
  return()=>{document.body.style.overflow=previous;dialog.close()};
 },[]);
 return <dialog ref={ref} className="ix-demo" aria-label="PerioVox Insights · Demo" onCancel={close}>
  <header><span>PerioVox Insights · Demo</span><button onClick={close}>{lang==='es'?'Volver a la página':'Back to page'}<X size={18}/></button></header>
  <iframe title="PerioVox Insights · Demo" sandbox="allow-scripts" src={`/insights-demo.html?lang=${lang}`}/>
 </dialog>
}

export default function Insights({route,preview=false,onLang,backToBlock=false}:{route:SiteRoute;preview?:boolean;backToBlock?:boolean;onLang?:()=>void}){
 const {lang}=route,en=lang==='en',t=insightsCopy[lang],c=copy[lang],home=(preview?'https://periovox.ai':'')+(en?'/':'/es/');
 const [demo,showDemo]=useState(false),[settings,open]=useState(false),[menu,toggle]=useState(false);
 const nav=[['indicators',en?'Indicators':'Indicadores'],['demo','Demo'],['organisation',en?'Organisation':'Organización'],['faq',en?'Questions':'Preguntas'],['contact',en?'Contact':'Contacto']];
 const links=nav.map(([id,text])=><a href={'#'+id} key={id} onClick={()=>toggle(false)}>{text}</a>);
 useEffect(()=>{
  const observer=typeof IntersectionObserver!=='undefined'?new IntersectionObserver(entries=>{
   for(const e of entries)if(e.isIntersecting){e.target.classList.add('ix-seen');observer?.unobserve(e.target)}
  },{threshold:.12}):null;
  document.querySelectorAll('.ix [data-reveal]').forEach(node=>observer?.observe(node));
  // Start when the chart itself is visible. Reset only after it has fully left the viewport.
  const charts=typeof IntersectionObserver!=='undefined'?new IntersectionObserver(entries=>{
   for(const {target,isIntersecting,intersectionRatio} of entries){
    if(!isIntersecting)target.setAttribute('data-bars','waiting');
    else if(intersectionRatio>=.35)target.setAttribute('data-bars','visible');
   }
  },{threshold:[0,.35]}):null;
  if(charts)document.querySelectorAll('.ix [data-bars]').forEach(chart=>{
   chart.setAttribute('data-bars','waiting');
   charts.observe(chart);
  });
  const key=(e:KeyboardEvent)=>{if(e.key==='Escape')toggle(false)};
  window.addEventListener('keydown',key);return()=>{window.removeEventListener('keydown',key);observer?.disconnect();charts?.disconnect()}
 },[]);
 return <div className="ix" id="top">
 {!preview&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(pageSchema(route)).replace(/</g,'\\u003c')}}/>}
 <a className="skip-link" href="#main">{en?'Skip to content':'Saltar al contenido'}</a>
 <header className="ix-nav"><div className="ix-wrap"><a className="ix-logo" href={backToBlock?'Vista previa del bloque.html#'+lang:home}><img src="/media/insights-mark.svg" width="598" height="184" alt="PerioVox"/> <b><svg width="35" height="14" viewBox="0 0 35 14" aria-hidden="true"><path fill="#008fe5" d="M0 10h11V6h12V2h12v12H0Z"/></svg>Insights</b></a>
 <nav>{links}</nav><div className="ix-lang">{(['es','en'] as const).map(l=><a key={l} href={preview?'#top':insightsPath(l)} hrefLang={l} lang={l} aria-current={l===lang?'page':undefined} onClick={()=>{toggle(false);if(preview&&l!==lang)onLang?.()}}>{l.toUpperCase()}</a>)}</div>
 <button className="ix-burger" aria-expanded={menu} aria-label={c.menu} onClick={()=>toggle(!menu)}>{menu?<X/>:<Menu/>}</button></div>
 {menu&&<div className="ix-mobile">{links}</div>}</header>
 <main id="main">
 <section className="ix-hero">
 <img src="/media/insights-group.jpg" className="ix-photo" width="1860" height="846" alt="" fetchPriority="high"/>
 <div className="ix-wrap ix-body">
 <div className="ix-intro"><small>{t.product}</small>
 <h1>{en?'Periodontal health':'La salud periodontal'}<br/><em>{en?'across your network.':'de toda tu red.'}</em></h1>
 <p>{en?'Compare periodontal care across your clinics, identify gaps in follow-up and discover what each team does well.':'Compara la actividad periodontal de tus clínicas y decide dónde reforzar el seguimiento de los pacientes o la formación de los equipos.'}</p>
 <div className="ix-actions"><button className="ix-launch" aria-haspopup="dialog" onClick={()=>showDemo(true)}><PanelsTopLeft size={18}/>{en?'Explore the demo':'Explorar la demo'}<ArrowUpRight size={17}/></button><a href="#story" className="ix-more">{en?'View an example':'Ver un ejemplo'}<ArrowDown size={17}/></a></div>
 <div className="ix-confidential">
  <ShieldCheck size={24} strokeWidth={1.7} aria-hidden="true"/>
  <span><strong>{en?'Head office receives only aggregated, anonymised data.':'La central solo recibe datos agregados y anonimizados.'}</strong>
  {en?'It cannot identify patients or access their records.':'No puede identificar a los pacientes ni consultar sus historias clínicas.'}</span>
 </div>
 </div>
 <Sample lang={lang}/>
 </div></section>
 <Story lang={lang}/>
 <Areas lang={lang}/>
 <Experience lang={lang} launch={()=>showDemo(true)}/>
 <Organisation lang={lang}/>
 <section data-reveal="" id="faq" className="ix-faq ix-wrap ix-section"><div><small>{en?'Questions':'Preguntas frecuentes'}</small><h2>{en?'Insights in practice':'Insights en la práctica'}</h2></div>
 <div>{t.faq.map(([q,a])=><details key={q}><summary>{q}<Plus size={18}/></summary><p>{a}</p></details>)}</div></section>
 <section className="ix-close" id="contact"><div className="ix-wrap"><div><small>PerioVox Insights</small><h2>{en?'A private presentation for your group':'Una presentación privada para tu grupo'}</h2><p>{en?'We can review your group structure, the indicators you use and the data available in each clinic.':'Podemos revisar contigo cómo se organiza tu red, qué indicadores utilizáis y qué datos tiene disponibles cada centro.'}</p></div>
 <PresentationRequest lang={lang} key={lang}/></div></section>
 </main>
 {demo&&<Demo lang={lang} close={()=>showDemo(false)}/>}
 <footer className="footer resource-footer ix-wrap">{!preview&&<ResourceFooterLinks lang={lang}/>}<div className="resource-footer-bottom"><a href={home}>PerioVox</a><a href="mailto:info@periovox.ai">info@periovox.ai</a><a href={(preview?'https://periovox.ai':'')+'/privacy-notice.html#'+lang}>{c.privacy}</a>{!preview&&<button onClick={()=>open(true)}>{c.cookieSettings}</button>}</div>{!preview&&<NovikNexusCredit lang={lang}/>}<p className="disclaimer">© 2026 PerioVox · Novik Nexus · {en?'Product in development. Metrics and integrations are subject to validation.':'Producto en desarrollo. Indicadores e integraciones pendientes de validación.'}</p></footer>
 {!preview&&<CookieConsent lang={lang} settingsOpen={settings} closeSettings={()=>open(false)}/>}</div>
}
