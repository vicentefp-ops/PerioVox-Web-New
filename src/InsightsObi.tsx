import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight,AudioLines,ChartNoAxesCombined,FileDown,MessagesSquare,Pause,Play} from 'lucide-react';
import type { Language } from './translations';
import SectionCounter from './SectionCounter';
import {rows} from './globe/land';
import './insights-obi.css';

// The authenticated Gemini deployment remains separate from the offline, synthetic demo.
export const obiPreview='https://periovox-aym3vjzh2-vicentefp-ops-projects.vercel.app/';
type Local={lang:Language};

function Star(){
 return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="23" height="23" aria-hidden="true">
  <path d="M12 2c1 7 2 8 9 10-7 1-8 2-9 10-2-8-3-9-10-10C9 10 10 9 12 2ZM20 2v5m-2.5-2.5h5"/>
 </svg>
}

export function Obi({lang}:Local){
 const en=lang==='en', [paused,setPaused]=useState(false);
 const tools=en?[
  ['Ask in your own words','Which five clinics have the most treatment plans waiting to start?'],
  ['Spot opportunities','Where are fewer patients moving into maintenance?'],
  ['Follow up','Was that also the case this time last year?'],
  ['Prepare for a meeting','Create a PDF comparing Levante and Centro for the board.']
 ]:[
  ['Pregunta con naturalidad','¿Qué cinco clínicas tienen más tratamientos pendientes de inicio?'],
  ['Detecta oportunidades','¿Dónde han bajado las entradas en mantenimiento?'],
  ['Profundiza en la respuesta','¿Pasaba lo mismo en esas clínicas hace un año?'],
  ['Prepara tu reunión','Prepara un PDF para dirección comparando Levante y Centro.']
 ];
 return <section id="obi" className="obi" data-reveal="" aria-labelledby="obi-title">
  <div className="ix-wrap">
   <div className="obi-layout">
    <div className="obi-copy">
     <small><Star/> Obi · {en?'Your AI assistant':'Tu asistente de IA'}</small>
     <h2 id="obi-title">{en?'What if you could ask':'¿Y si pudieras preguntar'} <em>{en?'your data directly?':'directamente a tus datos?'}</em></h2>
     <p>{en?'Tell Obi what you want to understand, by voice or in writing. Compare clinics, ask a follow-up question and take the results to your next meeting in PDF or Excel.':'Cuéntale a Obi qué quieres averiguar, por voz o por escrito. Compara clínicas, haz una segunda pregunta sobre la respuesta y llévate los resultados a tu próxima reunión en PDF o Excel.'}</p>
     <a className="obi-open" href={obiPreview} target="_blank" rel="noopener noreferrer">{en?'Try Obi':'Probar Obi'} <ArrowUpRight size={18}/></a>
     <span>{en?'Open questions and voice · Private preview':'Preguntas abiertas y voz · Acceso privado'}</span>
    </div>
    <div className="obi-card" data-paused={paused} role="group" aria-label={en?'Sample conversation with Obi':'Ejemplo de conversación con Obi'}>
     <div className="obi-head"><i><Star/></i><b>Obi</b><span>{en?'Fictional data':'Datos ficticios'} · 2026</span>
      <button type="button" aria-label={paused?(en?'Play animation':'Reproducir animación'):(en?'Pause animation':'Pausar animación')} onClick={()=>setPaused(v=>!v)}>{paused?<Play size={15}/>:<Pause size={15}/>}</button>
     </div>
     <div className="obi-turn">
      <p className="obi-question">{en?'Alameda and Ribera each recommended 650 treatments. How many actually started?':'Alameda y Ribera indicaron 650 tratamientos cada una. ¿Cuántos se iniciaron?'}</p>
      <div className="obi-reply"><Star/><div><p>{en?'Alameda started 261 more treatments than Ribera.':'En Alameda se iniciaron 261 tratamientos más que en Ribera.'}</p>
      <div className="obi-plot">{['Alameda','Ribera'].map((name,i)=><div key={name}><span>{name}</span><i><b style={{width:i?'52.9%':'93.1%'}}/></i><strong>{i?344:605}</strong></div>)}</div></div></div>
     </div>
     <div className="obi-turn">
      <p className="obi-question">{en?'Is the gap as wide between their regions?':'¿Hay tanta diferencia entre sus zonas?'}</p>
      <div className="obi-reply"><Star/><div><p>{en?'Only 2.6 percentage points separate the regions. I’d start by looking at the two clinics.':'Solo las separan 2,6 puntos. Empezaría por revisar qué ocurre en esas dos clínicas.'}</p>
       <div className="obi-plot">{['Levante','Centro'].map((name,i)=><div key={name}><span>{name}</span><i><b style={{width:i?'75.39%':'77.99%'}}/></i><strong>{i?(en?'75.4%':'75,4 %'):(en?'78.0%':'78,0 %')}</strong></div>)}</div>
       <span className="obi-note">{en?'Share of recommended treatments started':'Tratamientos iniciados sobre indicados'}</span>
      </div></div>
     </div>
    </div>
   </div>
   <div className="obi-tools">{tools.map(([title,question],i)=>{
    const Icon=[AudioLines,ChartNoAxesCombined,MessagesSquare,FileDown][i];
    return <article key={title}><Icon aria-hidden="true" size={27} strokeWidth={1.6}/><h3>{title}</h3><p>{en?'“':'«'}{question}{en?'”':'»'}</p></article>
   })}</div>
   <p className="obi-close">{en?'Your next management meeting could start with a single question.':'La próxima reunión de dirección puede empezar con una simple pregunta.'}</p>
  </div>
 </section>
}

function Globe(){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const canvas=ref.current!,ctx=canvas.getContext('2d');
  if(!ctx)return;
  const rad=Math.PI/180,points=rows.flatMap((row,i)=>{
   const lat=(90-i*1.5)*rad,c=Math.cos(lat),n=Math.round(240*c);
   return [...row].map(ch=>[(ch.charCodeAt(0)-64)/n*2*Math.PI-Math.PI,c,Math.sin(lat)]);
  });
  const cities=[[-3.7,40.4],[-46.6,-23.5],[2.35,48.86],[12.5,41.9],[13.4,52.5],[-74,40.7],[-99,19.4],[139.7,35.6],[151,-33.9],[77,28.6],[18.4,-33.9]];
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  let visible=false,frame=0,last=0,angle=0;
  function paint(){
   if(!ctx)return;
   ctx.clearRect(0,0,640,640);
   const tilt=.32,ct=Math.cos(tilt),st=Math.sin(tilt);
   function dot(lon:number,c:number,y:number,city=false){
    if(!ctx)return;
    const z=c*Math.cos(lon-angle),depth=ct*z+st*y;
    if(depth<=0)return;
    const x=320+c*Math.sin(lon-angle)*305,v=320-(ct*y-st*z)*305;
    ctx.globalAlpha=.22+.78*depth;
    ctx.fillStyle=city?'#008593':'#1986c3';
    if(city){ctx.beginPath();ctx.arc(x,v,15,0,Math.PI*2);ctx.globalAlpha*=.2;ctx.fill();ctx.globalAlpha=1}
    ctx.beginPath();ctx.arc(x,v,city?6:1.55+depth*.75,0,Math.PI*2);ctx.fill();
   }
   for(const [lon,c,y] of points)dot(lon,c,y);
   for(const [lon,lat] of cities)dot(lon*rad,Math.cos(lat*rad),Math.sin(lat*rad),true);
  }
  function tick(now:number){
   if(now-last>42){angle+=Math.min(now-last,80)*.000083;paint();last=now}
   frame=requestAnimationFrame(tick);
  }
  const sync=()=>{cancelAnimationFrame(frame);if(visible&&!media.matches&&!document.hidden)frame=requestAnimationFrame(tick)};
  paint();
  const observer=typeof IntersectionObserver!=='undefined'?new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}):null;
  observer?.observe(canvas);media.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
  return()=>{observer?.disconnect();cancelAnimationFrame(frame);media.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync)};
 },[]);
 return <div className="obi-globe" aria-hidden="true"><canvas ref={ref} width="640" height="640"/></div>
}

export function Languages({lang}:Local){
 const en=lang==='en';
 return <section className="obi-languages" id="languages" aria-labelledby="ix-languages-title">
  <div className="ix-wrap">
   <div>
    <small>{en?'International groups':'Grupos internacionales'}</small>
    <h2 id="ix-languages-title">{en?'One group. One shared view.':'Un grupo internacional. Una misma visión.'}</h2>
    <div className="obi-stats">
     <div><SectionCounter total={6}/><span>{en?'Insights interface languages':'idiomas de interfaz en Insights'}</span></div>
     <div><SectionCounter total={99}/><span>{en?'clinical dictation languages in PerioVox':'idiomas de dictado clínico en PerioVox'}</span></div>
    </div>
    <p>{en?'Each clinician can dictate in their own language. Managers can compare the same indicators across the group in their preferred interface language.':'Cada profesional puede dictar en su idioma. Los responsables de cada país consultan los mismos indicadores del grupo en el idioma que elijan.'}</p>
    <ul>{['Español','English','Français','Deutsch','Italiano','Português (Brasil)'].map((name,i)=><li key={name} lang={['es','en','fr','de','it','pt-BR'][i]}>{name}</li>)}</ul>
   </div><Globe/>
  </div>
 </section>
}
