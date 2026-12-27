import {useState,type ReactNode} from 'react';
import {VoiceCaptureDemo,InstitutionWorkflow,RoleVisual,useInstitutionMotion,AnimatedStat,VisitComparison} from './InstitutionExperience';
import {ArrowDown,ArrowUpRight,Check,ChevronDown,Plus,Pause,Play} from 'lucide-react';
import CampusIcon from './CampusIcon';
import type {SiteRoute} from './resources-content';
import {PageHeader} from './SiteNavigation';
import {institutionsContent as content} from './institutions-content';
import {pageSchema} from './seo';
import SiteFooter from './SiteFooter';
import CookieConsent from './CookieConsent';
import './resources.css';
import './institution-page.css';
import './campus-hero.css';
import './campus-icons.css';

const statIcons=['database','users','languages','access'] as const;
const audienceIcons=['student','teaching','campus','science'] as const;
const researchIcons=['chart','calendar','project'] as const;
const rolloutIcons=['plan','settings','clinic','expand'] as const;

function VoiceRibbon(){
 const strands=Array.from({length:13},(_,i)=>{
  const y=40+i*15;
  return <path key={i} d={`M-20 ${y} C165 ${565-y*1.7} 210 ${y-180} 410 ${220+i*6} S670 ${y+95} 800 245 S1170 ${520-y} 1260 ${410-y} S1430 ${y-185} 1620 ${420-y}`} style={{animationDelay:-i*.24+'s'}}/>;
 });
 return <svg className="campus-ribbon" viewBox="0 0 1600 480" preserveAspectRatio="none" fill="none" aria-hidden="true">{strands}</svg>
}

function Label({children}:{children:ReactNode}){return <p className="eyebrow"><span/>{children}</p>}
function Heading({lines}:{lines:string[]}){return <h2>{lines[0]}<br/><span>{lines[1]}</span></h2>}
export default function InstitutionPage({route}:{route:SiteRoute}){
 const {lang}=route;const t=content[lang];const es=lang==='es';
 const mail='mailto:info@periovox.ai?subject='+encodeURIComponent(es?'PerioVox · Acceso institucional':'PerioVox · Institutional access');
 const [role,setRole]=useState(0);const [cookieSettings,setCookieSettings]=useState(false);
 const sections=['audience','workflow','research','implementation'];const {activeSection,motionPaused,setMotionPaused}=useInstitutionMotion();
 return <div id="top" className={"institution-page resource-page"+(motionPaused?" ip-motion-paused":"")}>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(pageSchema(route)).replace(/</g,'\\u003c')}}/>
  <a className="skip-link" href="#main">{es?'Saltar al contenido':'Skip to content'}</a>
  <PageHeader page={route}/>
  <main id="main">
   <section className="campus-hero" aria-labelledby="institution-title">
    <div className="campus-opening">
     <div className="campus-photo">
      <img src="/media/university-visit.jpg" width="1536" height="1024" alt={t.photoAlt} fetchPriority="high"/>
     </div>
     <div className="section-wrap">
      <div className="campus-copy">
       <Label>{t.label}</Label>
       <h1 id="institution-title">{t.h1}</h1>
       <p className="campus-tagline">{t.hero[0]} {t.hero[1]}</p>
       <p>{t.intro}</p>
       <div className="campus-actions">
        <a className="button" href={mail}>{t.contact}<ArrowUpRight size={18}/></a>
        <a className="campus-link" href="#audience">{t.explore}<ArrowDown size={16}/></a>
       </div>
      </div>
     </div>
    </div>
   </section>
   <div className="section-wrap ip-stats">{t.stats.map(([value,label],i)=><AnimatedStat icon={statIcons[i]} key={label} value={value} label={label} motionPaused={motionPaused}/>)}</div>
   <nav className="ip-section-nav" aria-label={es?'En esta página':'On this page'}><div className="section-wrap"><div className="ip-chapter-links">{t.sections.map((s,i)=><a href={'#'+sections[i]} key={s} aria-current={i===activeSection?'location':undefined}>{s}<ArrowDown size={13}/></a>)}</div><button className="ip-global-motion" type="button" aria-pressed={!motionPaused} title={motionPaused?(es?'Reactivar animaciones':'Resume animations'):(es?'Pausar animaciones':'Pause animations')} aria-label={motionPaused?(es?'Reactivar animaciones':'Resume animations'):(es?'Pausar animaciones':'Pause animations')} onClick={()=>setMotionPaused(v=>!v)}>{motionPaused?<Play size={15}/>:<Pause size={15}/>}<span>{motionPaused?(es?'Animar':'Animate'):(es?'Pausar movimiento':'Pause motion')}</span></button></div></nav>
   <VoiceCaptureDemo es={es} motionPaused={motionPaused} onResumeMotion={()=>setMotionPaused(false)}/>
   <section className="section-wrap ip-section" id="audience"><div className="ip-section-heading"><div><Label>{t.audienceLabel}</Label><Heading lines={t.audienceTitle}/></div><p>{t.audienceIntro}</p></div>
    <div className="ip-role-tabs" role="group" aria-label={es?'Seleccionar perfil':'Select a role'}>
     {t.roles.map((item,i)=><button type="button" aria-pressed={i===role} aria-controls={'ip-role-'+i} key={item.name} onClick={()=>setRole(i)}>
      <CampusIcon name={audienceIcons[i]}/>{item.name}
     </button>)}
    </div>
    {t.roles.map((item,i)=><article className="ip-role-panel" key={item.name} id={'ip-role-'+i} hidden={role!==i}>
     <div className="ip-role-text">
      <h3>{item.title}</h3>
      <p>{item.text}</p>
      <details className="ip-role-more">
       <summary>{item.more}<ChevronDown size={17} aria-hidden="true"/></summary>
       <ul>{item.bullets.map(b=><li key={b}><Check size={17} aria-hidden="true"/><span>{b}</span></li>)}</ul>
      </details>
     </div>
     <div className="ip-role-visual"><RoleVisual role={i} es={es}/></div>
    </article>)}
   </section>
   <section id="workflow" className="ip-workflow"><div className="section-wrap ip-section">
    <div className="ip-section-heading ip-heading-wide"><div><Label>{t.workflowLabel}</Label><Heading lines={t.workflowTitle}/></div></div>
    <InstitutionWorkflow steps={t.steps} es={es} motionPaused={motionPaused} onResumeMotion={()=>setMotionPaused(false)}/>
   </div></section>
   <section className="section-wrap ip-section" id="research">
    <div className="ip-section-heading"><div><Label>{t.labLabel}</Label><Heading lines={t.labTitle}/></div><p>{t.labIntro}</p></div>
    <div className="ip-research-grid">
     {t.research.map(([title,text],i)=><article key={title}>
      <CampusIcon name={researchIcons[i]}/><div><h3>{title}</h3><p>{text}</p></div>
     </article>)}
    </div>
    <VisitComparison es={es}/>
   </section>
   <section className="ip-implementation" id="implementation"><div className="section-wrap ip-section">
    <div className="ip-section-heading ip-heading-wide"><div><Label>{t.integrationLabel}</Label><Heading lines={t.integrationTitle}/></div></div>
    <div className="ip-implementation-grid">
     {t.implementation.map(([no,title,text],i)=><article key={no}>
      <div className="ip-rollout-icon"><CampusIcon name={rolloutIcons[i]}/><span>{no}</span></div>
      <h3>{title}</h3><p>{text}</p>
     </article>)}
    </div>
    <details className="ip-security">
     <summary><CampusIcon name="privacy"/>{t.securityTitle}<ChevronDown size={20} aria-hidden="true"/></summary>
     <p>{t.security}</p>
    </details>
   </div></section>
   <section className="ip-university"><div className="section-wrap ip-university-grid"><div className="ip-university-logo"><img src="/media/universidad-de-murcia.jpg" width="2362" height="618" alt="Universidad de Murcia" loading="lazy"/><p><span className="ip-live-dot"/>{t.universityNote}</p></div><div><Label>{t.universityLabel}</Label><h2>{t.universityTitle}</h2><p>{t.universityText}</p></div></div><img className="ip-campus" src="/media/institutions-cloister.svg" width="1440" height="205" alt="" loading="lazy"/></section>
   <section className="section-wrap ip-section" id="v21"><div className="ip-section-heading ip-heading-wide"><div><Label>{es?'PERIOVOX 2.1':'PERIOVOX 2.1'}</Label><h2>{es?'Dictado unificado y protocolo de visita.':'Unified dictation and visit protocol.'}</h2></div><p>{es?'En la clínica universitaria, el dictado unificado permite registrar el periodontograma sin interrumpir el dictado. El protocolo de visita deja constancia de qué se hizo en cada cita, o de que solo hubo una exploración.':'In the university clinic, unified dictation records the chart without interrupting speech. The visit protocol records what was done at each appointment, or that only an examination took place.'}</p></div><p><a href={es?'/es/dictado-unificado/':'/unified-dictation/'}>{es?'Dictado unificado para periodontogramas':'Unified dictation for periodontal charting'}</a> · <a href={es?'/es/protocolo-visita-periodontal/':'/periodontal-visit-protocol/'}>{es?'Protocolo de visita periodontal':'Periodontal visit protocol'}</a> · <a href={es?'/es/periodontograma/':'/periodontal-chart/'}>{es?'Qué es un periodontograma y cómo se lee':'Free periodontal chart online'}</a> · <a href={es?'/es/insights/':'/insights/'}>{es?'PerioVox Insights para grupos dentales':'PerioVox Insights for dental groups'}</a></p></section>
   <section className="section-wrap ip-section ip-faq"><div><Label>{es?'RESOLVEMOS TUS DUDAS':'YOUR QUESTIONS, ANSWERED'}</Label><h2>{t.faqTitle}</h2></div><div className="faq-items">{t.faq.map(([q,a])=><details key={q}><summary><h3>{q}</h3><Plus size={19} aria-hidden="true"/></summary><p>{a}</p></details>)}</div></section>
   <section className="ip-final"><VoiceRibbon/><div className="section-wrap"><Label>{t.free}</Label><Heading lines={t.finalTitle}/><p>{t.finalText}</p><a className="button button-white" href={mail}>{t.contact}<ArrowUpRight size={19}/></a></div></section>
  </main>
  <SiteFooter lang={lang} onCookieSettings={()=>setCookieSettings(true)}/>
  <CookieConsent lang={lang} settingsOpen={cookieSettings} closeSettings={()=>setCookieSettings(false)}/>
 </div>
}
