import {copy,type Language} from './translations';
import {insightsMeta,insightsCopy} from './insights-content';
import {institutionsContent} from './institutions-content';
import {journalCopy} from './journal-model';
import {guides,resourceCopy,routeUpdated,published,type SiteRoute} from './resources-content';

export const ORIGIN='https://periovox.ai';
export const iconLinks='<link rel="icon" href="/favicon.ico" sizes="any"/><link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32"/><link rel="icon" href="/favicon-48.png" type="image/png" sizes="48x48"/><link rel="apple-touch-icon" href="/apple-touch-icon.png"/>';
const brand=`${ORIGIN}/#brand`,software=`${ORIGIN}/#software`,website=`${ORIGIN}/#website`,novik='https://noviknexus.com/#organization',insightsSoftware=`${ORIGIN}/insights/#software`;
export const homeMeta={
 es:{title:'PerioVox: periodontograma gratis por voz con IA',description:'Haz periodontogramas gratis por voz con PerioVox. Dictado unificado, protocolo de visita y dictado en 99 idiomas. Gratis siempre.'},
 en:{title:'Free Voice Periodontal Charting Software | PerioVox',description:'Free voice periodontal charting with PerioVox. Unified dictation, visit protocol and dictation in 99 languages. Free forever.'}
};
export function metadata(route:SiteRoute){
 const data=route.kind==='home'?homeMeta[route.lang]:route.kind==='resources'?resourceCopy[route.lang]:route.kind==='journal'?journalCopy[route.lang]:route.kind==='insights'?insightsMeta[route.lang]:route.kind==='institutions'?institutionsContent[route.lang]:route.guide!;
 return {title:data.title,description:data.description,url:ORIGIN+route.path,image:ORIGIN+(route.kind==='insights'?'/media/insights-group.jpg':route.kind==='institutions'?'/media/university-visit.jpg':route.guide?.socialImage??route.guide?.image??'/media/og-home.jpg'),imageAlt:route.kind==='insights'?(route.lang==='es'?'Dirección de un grupo de clínicas dentales':'Dental group management'):route.kind==='institutions'?institutionsContent[route.lang].photoAlt:route.guide?.imageAlt??(route.lang==='es'?'Registro periodontal por voz con PerioVox':'Voice periodontal charting with PerioVox')};
}
const escape=(value:string)=>value.replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]!));
export function headMarkup(route:SiteRoute){
 const m=metadata(route);const en=ORIGIN+(route.lang==='en'?route.path:route.alternate);const es=ORIGIN+(route.lang==='es'?route.path:route.alternate);
 return `<meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/>
<title>${escape(m.title)}</title><meta name="description" content="${escape(m.description)}"/>
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"/><meta name="theme-color" content="#03254f"/>
<link rel="canonical" href="${m.url}"/><link rel="alternate" hreflang="en" href="${en}"/><link rel="alternate" hreflang="es" href="${es}"/><link rel="alternate" hreflang="x-default" href="${en}"/>
${iconLinks}<link rel="preload" href="/fonts/montserrat-600.woff2" as="font" type="font/woff2" crossorigin/>
${route.kind==='home'?'<link rel="preload" href="/media/hero-poster.jpg" as="image" fetchpriority="high"/>':route.kind==='insights'?'<link rel="preload" href="/media/insights-group.jpg" as="image" fetchpriority="high"/>':route.kind==='institutions'?'<link rel="preload" href="/media/university-visit.jpg" as="image" fetchpriority="high"/>':''}
<meta property="og:type" content="${route.kind==='guide'?'article':'website'}"/><meta property="og:site_name" content="PerioVox"/><meta property="og:locale" content="${route.lang==='es'?'es_ES':'en_US'}"/><meta property="og:locale:alternate" content="${route.lang==='es'?'en_US':'es_ES'}"/><meta property="og:url" content="${m.url}"/>
${route.kind==='guide'?`<meta property="article:published_time" content="${published}"/>${route.guide?.updated?`<meta property="article:modified_time" content="${route.guide.updated}"/>`:''}`:''}
<meta property="og:title" content="${escape(m.title)}"/><meta property="og:description" content="${escape(m.description)}"/><meta property="og:image" content="${m.image}"/><meta property="og:image:alt" content="${escape(m.imageAlt)}"/>
<meta name="twitter:card" content="summary_large_image"/><meta name="twitter:title" content="${escape(m.title)}"/><meta name="twitter:description" content="${escape(m.description)}"/><meta name="twitter:image" content="${m.image}"/><meta name="twitter:image:alt" content="${escape(m.imageAlt)}"/>`;
}
function entities(lang:Language){return [
 {'@type':'Organization','@id':brand,name:'PerioVox',legalName:'Novik Nexus S.L.',url:ORIGIN+'/',logo:ORIGIN+'/media/logo-periovox.png',email:'info@periovox.ai',parentOrganization:{'@id':novik,'@type':'Organization',name:'Novik Nexus S.L.',legalName:'Novik Nexus S.L.',url:'https://noviknexus.com'},founder:{'@type':'Person','@id':ORIGIN+'/#founder',name:'Vicente Ferrer Pérez',honorificPrefix:'Prof. Dr.',jobTitle:lang==='es'?'Odontólogo':'Dentist',description:lang==='es'?'Clínico y creador de PerioVox':'Clinician and creator of PerioVox',url:'https://clinicaferrer.com/es/equipo-y-clinica/dr-vicente-ferrer',worksFor:{'@type':'Dentist','@id':'https://clinicaferrer.com/#clinic',name:'Clínica Ferrer',url:'https://clinicaferrer.com'}},sameAs:['https://facebook.com/periovox','https://www.instagram.com/periovox.ai','https://www.linkedin.com/company/periovox-ai/']},
 {'@type':'Organization','@id':novik,name:'Novik Nexus SL',legalName:'Novik Nexus S.L.',url:'https://noviknexus.com/'},
 {'@type':['SoftwareApplication','WebApplication'],'@id':software,name:'PerioVox',alternateName:'PerioVox voice periodontal charting software',softwareVersion:'2.1',applicationCategory:'HealthApplication',operatingSystem:'Web browser',url:'https://app.periovox.ai/',inLanguage:['es','en','fr','pt-BR','it','de'],isAccessibleForFree:true,description:lang==='es'?'Software gratuito de periodontogramas por voz con inteligencia artificial para profesionales dentales. PerioVox 2.1 incluye dictado unificado, protocolo de visita, dictado en 99 idiomas, interfaz en seis idiomas, comparativas entre visitas, Lang, IDRA, informes por QR y exportación CSV.':'Free AI voice periodontal charting software for dental professionals. PerioVox 2.1 includes unified dictation, visit protocol, dictation in 99 languages, app interface in six languages, visit comparisons, Lang, IDRA, QR patient reports and CSV export.',offers:{'@type':'Offer',price:0,priceCurrency:'EUR',url:'https://app.periovox.ai/'},publisher:{'@id':novik},featureList:lang==='es'?['Registro periodontal por voz','Dictado unificado','Protocolo de visita','Dictado en 99 idiomas','Interfaz en seis idiomas','Nomenclatura ADA y FDI','Comparativas entre visitas','Diagramas Lang e IDRA','Informes para pacientes con QR','Exportación CSV']:['Voice periodontal charting','Unified dictation','Visit protocol','Dictation in 99 languages','App interface in six languages','ADA and FDI tooth numbering','Visit comparisons','Lang and IDRA diagrams','Patient reports with QR access','CSV export']},
 {'@type':'WebSite','@id':website,name:'PerioVox',url:ORIGIN+'/',inLanguage:['es','en'],publisher:{'@id':brand}}
]}
function insightsEntity(lang:Language){return {'@type':['SoftwareApplication','WebApplication'],'@id':insightsSoftware,name:'PerioVox Insights',applicationCategory:'BusinessApplication',operatingSystem:'Web browser',url:ORIGIN+(lang==='es'?'/es/insights/':'/insights/'),description:lang==='es'?'Solución desarrollada para que los grupos de clínicas dentales comparen indicadores periodontales agregados y anonimizados entre centros, sin acceder a las historias clínicas de los pacientes. Disponible bajo solicitud o presentación.':'Developed solution for dental groups and DSOs to compare aggregated, anonymised periodontal indicators across clinics, without access to individual patient records. Available on request or by presentation.',publisher:{'@id':novik},isRelatedTo:{'@id':software}}}
export function pageSchema(route:SiteRoute){
 const {lang,kind,guide}=route;const m=metadata(route);const rc=resourceCopy[lang];const pageId=m.url+'#webpage';
 const modified=routeUpdated(route);const dates=guide?{datePublished:published,...(modified>=published?{dateModified:modified}:{})}:{dateModified:modified};
 const graph:Record<string,unknown>[]=entities(lang);
 if(kind==='insights')graph.push(insightsEntity(lang));
 const about=kind==='insights'?{'@id':insightsSoftware}:{'@id':software};
 graph.push({'@type':kind==='resources'?'CollectionPage':'WebPage','@id':pageId,url:m.url,name:m.title,description:m.description,inLanguage:lang,isPartOf:{'@id':website},publisher:{'@id':brand},about,...dates,primaryImageOfPage:{'@type':'ImageObject',url:m.image},...(kind==='home'?{mainEntity:{'@id':software}}:kind==='insights'?{mainEntity:{'@id':insightsSoftware},breadcrumb:{'@id':m.url+'#breadcrumbs'}}:{breadcrumb:{'@id':m.url+'#breadcrumbs'}}),...(kind==='institutions'?{audience:{'@type':'Audience',audienceType:lang==='es'?'Facultades de odontología, clínicas universitarias, departamentos de periodoncia, másteres, posgrados y centros de formación en odontología':'Dental schools, university clinics, periodontology departments, master’s and postgraduate programmes, and dental training centres'}}:{})});
 if(kind!=='home'){
  const items=[{name:rc.home,item:ORIGIN+(lang==='es'?'/es/':'/')},...(kind==='insights'?[{name:'PerioVox Insights',item:m.url}]:kind==='institutions'?[{name:institutionsContent[lang].nav,item:m.url}]:[{name:rc.nav,item:ORIGIN+rc.path},...(guide?[{name:guide.h1,item:m.url}]:[])])];
  graph.push({'@type':'BreadcrumbList','@id':m.url+'#breadcrumbs',itemListElement:items.map((item,i)=>({'@type':'ListItem',position:i+1,...item}))});
 }
 if(kind==='resources')graph.push({'@type':'ItemList','@id':m.url+'#guides',itemListElement:guides[lang].map((item,i)=>({'@type':'ListItem',position:i+1,name:item.h1,url:ORIGIN+item.path}))});
 if(guide)graph.push({'@type':'Article','@id':m.url+'#article',headline:guide.h1,description:guide.summary,inLanguage:lang,mainEntityOfPage:{'@id':pageId},author:{'@id':brand},publisher:{'@id':brand},...dates,image:[m.image],isAccessibleForFree:true,...(guide.sources?{citation:guide.sources.map(source=>source.url)}:{})});
 const faq=kind==='home'?copy[lang].faq:kind==='insights'?insightsCopy[lang].faq:kind==='institutions'?institutionsContent[lang].faq:guide?.faq;
 if(faq)graph.push({'@type':'FAQPage','@id':m.url+'#faq',isPartOf:{'@id':pageId},inLanguage:lang,mainEntity:faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))});
 return {'@context':'https://schema.org','@graph':graph};
}
export function homeSchema(lang:Language){return pageSchema({lang,kind:'home',path:lang==='es'?'/es/':'/',alternate:lang==='es'?'/':'/es/'})}
