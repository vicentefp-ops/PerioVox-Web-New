import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import type {Language} from './translations';
import {PageHeader} from './SiteNavigation';
import SiteFooter from './SiteFooter';
import CookieConsent from './CookieConsent';
import './resources.css';
import './insights-notice.css';

export default function InsightsNotice({lang}:{lang:Language}){
  const [settings,setSettings]=useState(false);
  const es=lang==='es';
  const page={lang,path:es?'/es/insights/':'/insights/',alternate:es?'/insights/':'/es/insights/'};
  return <div id="top" className="resource-page">
    <a className="skip-link" href="#main">{es?'Saltar al contenido':'Skip to content'}</a>
    <PageHeader page={page}/>
    <main id="main" className="insights-notice">
      <div className="section-wrap">
        <p className="eyebrow"><span/>{es?'PRÓXIMAMENTE':'COMING SOON'}</p>
        <h1>PerioVox <span>Insights</span></h1>
        <p>{es?'¿Cómo evoluciona la actividad periodontal de tus clínicas? Con Insights podrás comparar centros y seguir los cambios a lo largo del tiempo.':'How is periodontal care changing across your clinics? Insights will let you compare locations and track changes over time.'}</p>
        <a className="button" href="mailto:info@periovox.ai?subject=PerioVox%20Insights">
          {es?'Solicitar información':'Request information'}<ArrowUpRight size={18} aria-hidden="true"/>
        </a>
        <svg viewBox="0 0 360 260" role="presentation" fill="none" aria-hidden="true">
          <g stroke="#c7e6f4" strokeDasharray="3 7">
            {[55,105,155,205].map(y=><path key={y} d={'M20 '+y+'h320'}/>)}
          </g>
          <g fill="#c6ebff">{[65,94,78,130,115,171].map((h,i)=>
            <rect key={h} x={35+52*i} y={225-h} width="30" height={h} rx="9"/>
          )}</g>
          <g stroke="#0084ce" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M50 131 102 96 154 112 206 57 258 72 310 23"/>
            <circle cx="310" cy="23" r="10" fill="white"/>
          </g>
        </svg>
      </div>
    </main>
    <SiteFooter lang={lang} onCookieSettings={()=>setSettings(true)}/>
    <CookieConsent lang={lang} settingsOpen={settings} closeSettings={()=>setSettings(false)}/>
  </div>
}
