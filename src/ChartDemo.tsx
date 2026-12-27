import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import type {Language} from './translations';

const teeth=[
 {id:'16',pd:['4','3','3'],bop:[false,false,true]},
 {id:'17',pd:['3','2','2'],bop:[true,false,false]},
 {id:'18',pd:['5','4','6'],bop:[true,true,false]}
];

export default function ChartDemo({lang}:{lang:Language}){
 const es=lang==='es';
 const [tooth,setTooth]=useState(0);
 const current=teeth[tooth];
 return <section className="chart-demo" aria-labelledby="chart-demo-title">
  <p className="eyebrow"><span/>{es?'DEMOSTRACIÓN CON DATOS FICTICIOS':'DEMONSTRATION WITH FICTITIOUS DATA'}</p>
  <h2 id="chart-demo-title">{es?'Prueba un periodontograma de ejemplo':'Try a sample periodontal chart'}</h2>
  <p>{es?'Estos valores son ficticios. Sirven para ver cómo PerioVox organiza profundidades y sangrado por pieza. No corresponden a un paciente real.':'These values are fictitious. They show how PerioVox organises probing depths and bleeding by tooth. They do not belong to a real patient.'}</p>
  <div className="chart-demo-teeth" role="tablist" aria-label={es?'Piezas de ejemplo':'Sample teeth'}>
   {teeth.map((item,i)=><button type="button" role="tab" aria-selected={i===tooth} className={i===tooth?'active':undefined} key={item.id} onClick={()=>setTooth(i)}>{es?'Pieza':'Tooth'} {item.id}</button>)}
  </div>
  <div className="chart-demo-grid" role="tabpanel">
   <div><span>{es?'Vestibular distal':'Distal buccal'}</span><b>{current.pd[0]}</b><small>{current.bop[0]?(es?'Sangrado':'Bleeding'):(es?'Sin sangrado':'No bleeding')}</small></div>
   <div><span>{es?'Vestibular medio':'Mid buccal'}</span><b>{current.pd[1]}</b><small>{current.bop[1]?(es?'Sangrado':'Bleeding'):(es?'Sin sangrado':'No bleeding')}</small></div>
   <div><span>{es?'Vestibular mesial':'Mesial buccal'}</span><b>{current.pd[2]}</b><small>{current.bop[2]?(es?'Sangrado':'Bleeding'):(es?'Sin sangrado':'No bleeding')}</small></div>
  </div>
  <figure className="chart-demo-figure">
   <img src="/periodontogram-final.webp" width="2372" height="1240" alt={es?'Periodontograma de PerioVox usado como demostración visual con datos de ejemplo':'PerioVox periodontal chart used as a visual demonstration with sample data'} loading="lazy" decoding="async"/>
   <figcaption>{es?'Captura de la interfaz de PerioVox. Úsala como referencia visual; los números interactivos de arriba son ficticios.':'Screenshot of the PerioVox interface. Use it as a visual reference; the interactive numbers above are fictitious.'}</figcaption>
  </figure>
  <a className="button" data-conversion="start_free" href="https://app.periovox.ai/">{es?'Empezar gratis':'Start free'}<ArrowUpRight size={19}/></a>
 </section>
}
