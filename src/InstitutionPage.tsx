import {useState,type ReactNode} from 'react';
import {VoiceCaptureDemo,InstitutionWorkflow,RoleVisual,useInstitutionMotion,AnimatedStat,ResearchPipeline} from './InstitutionExperience';
import {ArrowDown,ArrowRight,ArrowUpRight,BookOpen,Building2,Check,GraduationCap,Mic,Plus,ShieldCheck,FlaskConical,Users,FileSpreadsheet,ChartLine,Menu,X,Pause,Play} from 'lucide-react';
import type {SiteRoute} from './resources-content';
import {copy} from './translations';
import {institutionsContent as content} from './institutions-content';
import {pageSchema} from './seo';
import {NovikNexusCredit,ResourceFooterLinks} from './ResourceLinks';
import CookieConsent from './CookieConsent';
import './resources.css';
import './institution-page.css';

const audienceIcons=[GraduationCap,BookOpen,Building2,FlaskConical];

const researchIcons=[ChartLine,Users,FileSpreadsheet];
const demoImages=['/media/comparativa-3.webp','/media/comparativa-4.webp'];
const demoDimensions=[[2336,1110],[2328,812]];

function Label({children}:{children:ReactNode}){return <p className="eyebrow"><span/>{children}</p>}
function Heading({lines}:{lines:string[]}){return <h2>{lines[0]}<br/><span>{lines[1]}</span></h2>}
export default function InstitutionPage({route}:{route:SiteRoute}){
 const {lang}=route;const t=content[lang];const c=copy[lang];const es=lang==='es';
 const home=es?'/es/':'/';const mail='mailto:info@periovox.ai?subject='+encodeURIComponent(es?'PerioVox · Acceso institucional':'PerioVox · Institutional access');
 const [role,setRole]=useState(0);const [demo,setDemo]=useState(0);const [cookieSettings,setCookieSettings]=useState(false);const [menu,setMenu]=useState(false);
 const sections=['audience','workflow','research','implementation'];const {activeSection,motionPaused,setMotionPaused}=useInstitutionMotion();
 return <div id="top" className={"institution-page resource-page"+(motionPaused?" ip-motion-paused":"")}>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(pageSchema(route)).replace(/</g,'\\u003c')}}/>
  <a className="skip-link" href="#main">{es?'Saltar al contenido':'Skip to content'}</a>
  <header className="site-header light resource-header institution-header"><div className="header-inner">
   <a className="brand" href={home} aria-label="PerioVox"><img src="/media/logo-periovox-transparent.svg" width="598" height="184" alt="PerioVox"/></a>
   <nav className="resource-header-nav" aria-label={c.menu}><a href={home+'#how'}>{c.nav[0]}</a><a href={home+'#platform'}>{c.nav[1]}</a><a href={route.path} aria-current="page">{t.nav}</a><a href={es?'/es/journal/':'/journal/'}>Journal</a></nav>
   <div className="header-actions"><div className="language-switch"><a href={es?route.path:route.alternate} lang="es" hrefLang="es" aria-current={es?'page':undefined}>ES</a><i>/</i><a href={es?route.alternate:route.path} lang="en" hrefLang="en" aria-current={!es?'page':undefined}>EN</a></div><a className="login" href="https://app.periovox.ai/">{c.login}<ArrowUpRight size={15}/></a><button type="button" className="institution-menu menu-button" onClick={()=>setMenu(!menu)} aria-label={c.menu} aria-expanded={menu} aria-controls="institution-mobile-nav">{menu?<X/>:<Menu/>}</button></div></div>
   {menu&&<nav id="institution-mobile-nav" className="institution-mobile-nav" aria-label={c.menu}><a href={home}>{t.home}<ArrowUpRight size={16}/></a>{t.sections.map((s,i)=><a href={'#'+sections[i]} key={s} onClick={()=>setMenu(false)}>{s}<ArrowRight size={16}/></a>)}<a href={mail}>{t.contact}<ArrowUpRight size={16}/></a></nav>}
  </header>
  <main id="main">
   <section className="ip-hero" aria-labelledby="institution-title"><div className="section-wrap">
    <nav className="breadcrumbs" aria-label={es?'Ruta de navegación':'Breadcrumb'}><ol><li><a href={home}>{t.home}</a></li><li><span aria-current="page">{t.nav}</span></li></ol></nav>
    <div className="ip-hero-grid"><div className="ip-hero-copy"><Label>{t.label}</Label><h1 id="institution-title">{t.hero[0]} <span>{t.hero[1]}</span></h1><p>{t.intro}</p><div className="ip-hero-actions"><a className="button" href={mail}>{t.contact}<ArrowUpRight size={19}/></a><a className="text-link" href="#audience">{t.explore}<ArrowDown size={16}/></a></div></div>
     <div className="ip-hero-media"><img className="ip-hero-photo" src="/media/academic-hero.jpg" width="1536" height="1024" alt={t.photoAlt} fetchPriority="high"/><div className="ip-hero-photo-shade"/><div className="ip-photo-caption"><span><span className="ip-live-dot"/>{es?'Aprendizaje clínico supervisado':'Supervised clinical learning'}</span><Mic size={19}/></div>
     <VoiceCaptureDemo es={es} motionPaused={motionPaused} onResumeMotion={()=>setMotionPaused(false)}/>
     </div></div>
    <div className="ip-stats">{t.stats.map(([value,label])=><AnimatedStat key={label} value={value} label={label} motionPaused={motionPaused}/>)}</div>
   </div></section>
   <nav className="ip-section-nav" aria-label={es?'En esta página':'On this page'}><div className="section-wrap"><div className="ip-chapter-links">{t.sections.map((s,i)=><a href={'#'+sections[i]} key={s} aria-current={i===activeSection?'location':undefined}>{s}<ArrowDown size={13}/></a>)}</div><button className="ip-global-motion" type="button" aria-pressed={!motionPaused} title={motionPaused?(es?'Reactivar animaciones':'Resume animations'):(es?'Pausar animaciones':'Pause animations')} aria-label={motionPaused?(es?'Reactivar animaciones':'Resume animations'):(es?'Pausar animaciones':'Pause animations')} onClick={()=>setMotionPaused(v=>!v)}>{motionPaused?<Play size={15}/>:<Pause size={15}/>}<span>{motionPaused?(es?'Animar':'Animate'):(es?'Pausar movimiento':'Pause motion')}</span></button></div></nav>
   <section className="section-wrap ip-section" id="audience"><div className="ip-section-heading"><div><Label>{t.audienceLabel}</Label><Heading lines={t.audienceTitle}/></div><p>{t.audienceIntro}</p></div>
    <div className="ip-role-tabs" role="group" aria-label={es?'Seleccionar perfil':'Select a role'}>{t.roles.map((item,i)=>{const Icon=audienceIcons[i];return <button type="button" aria-pressed={i===role} aria-controls={'ip-role-'+i} key={item.name} onClick={()=>setRole(i)}><Icon size={22} strokeWidth={1.6}/>{item.name}<ArrowRight size={17} className="ip-role-arrow"/></button>})}</div>
    {t.roles.map((item,i)=>{const Icon=audienceIcons[i];return <article className="ip-role-panel" key={item.name} id={'ip-role-'+i} hidden={role!==i}><div className="ip-role-text"><h3>{item.title}</h3><p>{item.text}</p><ul>{item.bullets.map(b=><li key={b}><Check size={17}/><span>{b}</span></li>)}</ul><p className="ip-benefit">{item.benefit}</p></div><div className="ip-role-visual"><div className="ip-role-visual-head"><Icon size={25} strokeWidth={1.6}/><strong>{item.visual[0]}</strong></div><RoleVisual role={i} es={es}/><div className="ip-role-flow">{item.visual.slice(1).map((s,j)=><div key={s}>{j>0&&<ArrowRight size={16}/>}<span>{s}</span></div>)}</div></div></article>})}
   </section>
   <section id="workflow" className="ip-workflow"><div className="section-wrap ip-section"><div className="ip-section-heading"><div><Label>{t.workflowLabel}</Label><Heading lines={t.workflowTitle}/></div><p>{t.workflowIntro}</p></div><InstitutionWorkflow steps={t.steps} es={es} motionPaused={motionPaused} onResumeMotion={()=>setMotionPaused(false)}/><div className="ip-workflow-bottom"><ShieldCheck size={22}/><p>{es?'Siempre con revisión y supervisión clínica: la tecnología documenta, el profesional decide.':'Always with clinical review and supervision: technology documents, the professional decides.'}</p></div></div></section>
   <section className="section-wrap ip-section" id="research"><div className="ip-section-heading"><div><Label>{t.labLabel}</Label><Heading lines={t.labTitle}/></div><p>{t.labIntro}</p></div><div className="ip-research-grid">{t.research.map(([title,text],i)=>{const Icon=researchIcons[i];return <article key={title}><Icon className="ip-blue" size={27} strokeWidth={1.5}/><h3>{title}</h3><p>{text}</p></article>})}</div>
    <ResearchPipeline es={es}/><div className="ip-demo"><div className="ip-demo-head"><h3>{t.demoTitle}</h3><div role="group" aria-label={t.demoTitle} className="ip-demo-tabs">{t.demoTabs.map((name,i)=><button type="button" key={name} onClick={()=>setDemo(i)} aria-pressed={demo===i}>{name}</button>)}</div></div>{demoImages.map((src,i)=><figure hidden={demo!==i} key={src}><a href={src} target="_blank" rel="noreferrer"><img src={src} width={demoDimensions[i][0]} height={demoDimensions[i][1]} loading="lazy" decoding="async" alt={t.demoTabs[i]}/></a><figcaption><span>{t.demoDescriptions[i]}</span><a href={src} target="_blank" rel="noreferrer">{es?'Ampliar':'Enlarge'}<ArrowUpRight size={14}/></a></figcaption></figure>)}<p className="ip-demo-note">{t.demoNote}</p></div>
   </section>
   <section className="ip-implementation" id="implementation"><div className="section-wrap ip-section"><div className="ip-section-heading"><div><Label>{t.integrationLabel}</Label><Heading lines={t.integrationTitle}/></div><p>{t.integrationIntro}</p></div><div className="ip-implementation-grid">{t.implementation.map(([no,title,text])=><article key={no}><span>{no}</span><h3>{title}</h3><p>{text}</p></article>)}</div><aside className="ip-security"><ShieldCheck size={36} strokeWidth={1.5}/><div><h3>{t.securityTitle}</h3><p>{t.security}</p></div></aside></div></section>
   <section className="ip-university"><div className="section-wrap ip-university-grid"><div className="ip-university-logo"><img src="/media/universidad-de-murcia.jpg" width="2362" height="618" alt="Universidad de Murcia" loading="lazy"/><p><span className="ip-live-dot"/>{t.universityNote}</p></div><div><Label>{t.universityLabel}</Label><h2>{t.universityTitle}</h2><p>{t.universityText}</p></div></div><img className="ip-campus" src="/media/institutions-cloister.svg" width="1440" height="205" alt="" loading="lazy"/></section>
   <section className="section-wrap ip-section ip-faq"><div><Label>{es?'RESOLVEMOS TUS DUDAS':'YOUR QUESTIONS, ANSWERED'}</Label><h2>{t.faqTitle}</h2></div><div className="faq-items">{t.faq.map(([q,a])=><details key={q}><summary><h3>{q}</h3><Plus size={19} aria-hidden="true"/></summary><p>{a}</p></details>)}</div></section>
   <section className="ip-final"><div className="section-wrap"><Label>{t.free}</Label><Heading lines={t.finalTitle}/><p>{t.finalText}</p><a className="button button-white" href={mail}>{t.contact}<ArrowUpRight size={19}/></a><p className="ip-final-sub">{t.finalSub}</p></div></section>
  </main>
  <footer className="footer resource-footer section-wrap"><ResourceFooterLinks lang={lang}/><div className="resource-footer-bottom"><a href={home}>{t.back}</a><a href="mailto:info@periovox.ai">info@periovox.ai</a><a href="/terms-of-use.html">{c.terms}</a><a href="/privacy-notice.html">{c.privacy}</a><a href="/cookie-policy.html">{c.cookies}</a><button type="button" onClick={()=>setCookieSettings(true)}>{c.cookieSettings}</button></div><p className="disclaimer">© 2026 PerioVox · <NovikNexusCredit lang={lang}/> · {c.disclaimer}</p></footer>
  <CookieConsent lang={lang} settingsOpen={cookieSettings} closeSettings={()=>setCookieSettings(false)}/>
 </div>
}
