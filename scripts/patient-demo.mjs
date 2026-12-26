// Standalone demonstration. Fixed fictional numbers only, with no patient or session lookup.
const paths={es:'/es/demo-paciente/',en:'/patient-demo/'};
// Both example visits cover the same 27 teeth, with six recorded sites per tooth.
const sites=162;
const visits=[
 {date:'2026-01-15',depthSum:535,bleeding:100,plaque:92,pockets:63,attachment:51},
 {date:'2026-09-23',depthSum:437,bleeding:31,plaque:23,pockets:23,attachment:36}
];
const percent=(v,key)=>Math.round(v[key]*100/sites);
// The PerioVox score for this example assumes no mobility or furcation involvement.
const scores=visits.map(v=>Math.round(100-(25*v.bleeding+15*v.plaque+30*v.pockets+20*v.attachment)/sites));
const icon={
 bleeding:'<path d="M12 2C10 6 5 10 5 15a7 7 0 0 0 14 0c0-5-5-9-7-13Z"/><path d="M8.5 15a4 4 0 0 0 3 3.5"/>',
 plaque:'<path d="M11 4C3-1 1 7 4 12c1 2 1 9 4 9 2 0 1-7 4-7s2 7 4 7c3 0 3-7 4-9 3-5 1-13-7-8l-1 .6Z"/><path d="m8 7 2 1m5 1 1-1"/>',
 depth:'<path d="M3 19h4l3-12 4 14 3-10 2 8h2M4 3h16M4 6V3m16 3V3"/>',
 support:'<path d="M4 16 16 4l4 4L8 20zM8 12l2 2m1-5 2 2m1-5 2 2"/>',
 risk:'<path d="m12 2 9 4v5c0 5-4 9-9 11-5-2-9-6-9-11V6Z M12 7v5m0 4h.01"/>',
 trend:'<path d="m2 17 7-7 4 4 9-10m-7 0h7v7"/>',
};
function glyph(name){
 return `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icon[name]}</svg>`;
}
const messages={
 es:{
  tab:'Informe de ejemplo',demo:'Informe de ejemplo · Paciente ficticio',language:'English',
  visit:'Elige una visita',labels:['Primera visita','Reevaluación'],dates:['15 ene 2026','23 sept 2026'],
  score:'Índice de Salud Periodontal',info:'¿Qué significa el índice?',
  detail:'Es una puntuación orientativa de PerioVox basada en los datos registrados. Una medición ausente no equivale a una medición sana. El índice por sí solo no establece un diagnóstico.',
  status:['En la exploración hemos encontrado varias zonas que requieren atención. Tu dentista te explicará cuáles son.','Tu puntuación ha subido. Aún hay zonas que sangran y conviene revisarlas con tu dentista.'],
  first:'Tu punto de partida',reference:'Estos valores servirán de referencia para tus próximas visitas.',
  progress:'Tu evolución',before:'Inicio',current:'Esta visita',metrics:['Profundidad media de sondaje','Sangrado','Placa'],
  trend:['Ha bajado','Se mantiene','Ha aumentado'],sites:'sitios medidos en ambas visitas',
  chart:'Progresión de salud periodontal',details:'Explicación detallada del pronóstico',
  items:[
   ['Inflamación (sangrado)','Las encías sangraron en varias zonas durante la exploración.','El sangrado ha disminuido, aunque persiste en algunas zonas.'],
   ['Higiene (placa)','Hay placa en más de la mitad de las zonas examinadas. Pide a tu higienista que te enseñe a limpiar entre las muelas.','Ahora hay menos placa. Mantén la limpieza diaria entre los dientes y repasa la técnica con tu higienista.'],
   ['Bolsas profundas','En estas zonas, la profundidad entre el diente y la encía es de 4 mm o más.','Quedan menos zonas con una profundidad de 4 mm o más. Tu dentista te indicará cuáles necesitan seguimiento.'],
   ['Integridad del soporte','Este porcentaje corresponde a sitios con una pérdida de inserción clínica de 4 mm o más. El resumen por sí solo no permite valorar el hueso de soporte.'],
   ['Riesgo de pérdida','No se registraron dientes con movilidad ni afectación de la zona entre las raíces. El informe no predice la pérdida de dientes.']
  ],
  risks:'Factores de riesgo sistémicos',smoking:'¿Fuma actualmente?',tobacco:'No fumador',diabetes:'Diabetes',no:'No',
  date:'Análisis realizado el',disclaimer:'Caso ficticio. Consulta siempre con tu profesional dental.',
  back:'PerioVox para universidades',institutions:'/es/instituciones/#qr'
 },
 en:{
  tab:'Sample report',demo:'Sample report · Fictional patient',language:'Español',
  visit:'Select a visit',labels:['First visit','Reassessment'],dates:['15 Jan 2026','23 Sep 2026'],
  score:'Periodontal Health Index',info:'What does the score mean?',
  detail:'This indicative PerioVox score is based on the findings recorded. A missing measurement does not imply a healthy site. The score alone cannot establish a diagnosis.',
  status:['Several areas need attention. Your dentist can show you which ones.','Your score has increased. Some areas still bleed and need to be reviewed with your dentist.'],
  first:'Your starting point',reference:'These measurements will be the reference for your next visits.',
  progress:'Your progress',before:'Start',current:'This visit',metrics:['Average probing depth','Bleeding','Plaque'],
  trend:['Decreased','No change','Increased'],sites:'sites measured at both visits',
  chart:'Periodontal health progression',details:'Your results explained',
  items:[
   ['Inflammation (bleeding)','Your gums bled in several areas during the examination.','Fewer areas bled during this examination, but there is still some bleeding.'],
   ['Hygiene (plaque)','We found plaque at more than half of the sites examined. Ask your hygienist to show you how to clean between your back teeth.','There is less plaque now. Keep cleaning between your teeth daily and review your technique with your hygienist.'],
   ['Deep pockets','At these sites the space between your tooth and gum was at least 4 mm deep.','Fewer sites now measure 4 mm or more. Your dentist will show you which ones need follow-up.'],
   ['Gum support','This percentage shows sites with clinical attachment loss of at least 4 mm. This summary alone cannot assess bone support.'],
   ['Risk of tooth loss','We recorded no loose teeth or involvement of the area between the roots. This report does not predict tooth loss.']
  ],
  risks:'Systemic risk factors',smoking:'Do you currently smoke?',tobacco:'Non-smoker',diabetes:'Diabetes',no:'No',
  date:'Exam date',disclaimer:'Fictional example. Always consult your dental professional.',
  back:'PerioVox for universities',institutions:'/institutions/#qr'
 }
};
export function renderPatientDemo(lang){
 const t=messages[lang], other=lang==='es'?'en':'es';
 const states=['first','review'];
 const both=fn=>states.map((state,i)=>`<span class="${state}">${fn(i)}</span>`).join('');
 const number=new Intl.NumberFormat(lang,{maximumFractionDigits:1});
 const compare=(metric,j)=>{
  const depth=metric==='depthSum';
  const values=visits.map(v=>depth?Math.round(v.depthSum*10/sites)/10:percent(v,metric));
  const formatted=values.map(value=>number.format(value)+(depth?' mm':' %'));
  const direction=1+Math.sign(values[1]-values[0]);
  return `<div class="measure">
    <h3>${t.metrics[j]}</h3>
    <div class="comparison">
     <span><span class="sr">${t.before} </span>${formatted[0]}</span>
     <span class="trend"><span aria-hidden="true">${['↘','→','↗'][direction]}</span> ${t.trend[direction]}</span>
     <strong><span class="sr">${t.current} </span>${formatted[1]}</strong>
    </div>
    <p>${sites} ${t.sites}</p>
   </div>`;
 };
 const finding=(key,j)=>{
  const [name,first,current=first]=t.items[j];
  return `<div class="finding ${key}"><div class="icon">${glyph(['bleeding','plaque','depth','support','risk'][j])}</div>
    <div><h3>${name} ${key==='risk'?'':`<small>${both(i=>percent(visits[i],key)+' %')}</small>`}</h3>
    <p>${both(i=>i?current:first)}</p></div></div>`;
 };
 const graph=`<svg viewBox="0 0 310 144" role="img" aria-label="${t.dates[0]} · ${scores[0]}/100. ${t.dates[1]} · ${scores[1]}/100">
   ${[0,25,50,75,100].map(level=>`<path d="M32 ${120-level}h258" stroke="#d8e5ee" stroke-dasharray="3 4"/><text x="0" y="${124-level}">${level}</text>`).join('')}
   <path class="line" d="M63 ${120-scores[0]} L258 ${120-scores[1]}" stroke="#008b92" stroke-width="4" pathLength="1"/>
   ${scores.map((score,i)=>`<g transform="translate(${i?258:63} 0)" text-anchor="middle">
    <circle cy="${120-score}" r="5" fill="#fff" stroke="#008b92" stroke-width="3"/>
    <text class="point" y="${107-score}">${score}</text><text y="140">${t.dates[i]}</text></g>`).join('')}
  </svg>`;
 const html=`<!doctype html>
<html lang="${lang}">
<head>
 <meta charset="utf-8">
 <meta name="viewport" content="width=device-width, initial-scale=1">
 <meta name="robots" content="noindex,nofollow,noarchive">
 <meta name="referrer" content="no-referrer">
 <meta name="theme-color" content="#062a48">
 <title>${t.tab} · ${t.title} · PerioVox</title>
 <link rel="icon" href="/favicon-32.png">
 <link rel="stylesheet" href="/patient-demo.css">
</head>
<body>
 <header>
  <div class="brand"><img src="/media/logo-periovox-transparent.svg?v=2" width="598" height="184" alt="PerioVox">
   <a lang="${other}" hreflang="${other}" href="${paths[other]}">${t.language}</a>
  </div>
  <h1 class="demo">${t.demo}</h1>
 </header>
 <main>
  <fieldset>
   <legend class="sr">${t.visit}</legend>
   ${states.map((state,i)=>`<input type="radio" class="sr" name="visit" id="${state}"${i?' checked':''}>
    <label for="${state}">${t.labels[i]}<time datetime="${visits[i].date}">${t.dates[i]}</time></label>`).join('')}
   <div class="report">
    <div class="overview">
     <section class="summary panel">
      <h2>${t.score}</h2>
      <div aria-live="polite" aria-atomic="true">
       <div class="number">${both(i=>scores[i])}<small>/100</small></div>
       <p>${both(i=>t.status[i])}</p>
      </div>
      <details><summary>${t.info}</summary><p>${t.detail}</p></details>
     </section>
     <section class="progress panel">
      <div class="dates">
       <h2>${both(i=>i?t.progress:t.first)}</h2>
       <p class="first">${t.reference}</p>
       <div class="review comparison">
        <div><b>${t.before}</b><time datetime="${visits[0].date}">${t.dates[0]}</time></div>
        <span aria-hidden="true">→</span>
        <div><b>${t.current}</b><time datetime="${visits[1].date}">${t.dates[1]}</time></div>
       </div>
      </div>
      <div class="review measures">${['depthSum','bleeding','plaque'].map(compare).join('')}</div>
     </section>
     <section class="review panel chart">
      <h2>${glyph('trend')} ${t.chart}</h2>${graph}
     </section>
    </div>
    <div class="breakdown">
     <section class="panel metrics">
      <h2>${t.details}</h2>
      ${['bleeding','plaque','pockets','attachment','risk'].map(finding).join('')}
     </section>
     <section class="panel risk-box">
      <h2>${glyph('risk')} ${t.risks}</h2>
      <dl><div><dt>${t.smoking}</dt><dd>${t.tobacco}</dd></div><div><dt>${t.diabetes}</dt><dd>${t.no}</dd></div></dl>
     </section>
    </div>
    <footer><p>${t.date} ${both(i=>t.dates[i])}</p><p>${t.disclaimer}</p><a href="${t.institutions}">${t.back} <span aria-hidden="true">↗</span></a></footer>
   </div>
  </fieldset>
 </main>
</body></html>`;
 return {path:paths[lang],html};
}
