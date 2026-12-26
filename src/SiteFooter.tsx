import { ArrowUpRight, Instagram, Linkedin, Facebook } from 'lucide-react';
import { copy, type Language } from './translations';
import { ResourceFooterLinks, NovikNexusCredit } from './ResourceLinks';

export const WA='https://wa.me/34690957910';
export function Brand({transparent=false}:{transparent?:boolean}){return <a href="#top" className="brand" aria-label="PerioVox"><img src={transparent?"/media/logo-periovox-transparent.svg?v=2":"/media/logo-periovox.png"} width="598" height="184" alt="PerioVox"/></a>}
function SocialLinks(){
 const links=[
  {name:'Instagram',href:'https://www.instagram.com/periovox.ai',Icon:Instagram},
  {name:'LinkedIn',href:'https://www.linkedin.com/company/periovox-ai/',Icon:Linkedin},
  {name:'Facebook',href:'https://facebook.com/periovox',Icon:Facebook}
 ];
 return <div className="footer-socials">{links.map(({name,href,Icon})=><a key={name} href={href} target="_blank" rel="noreferrer"><Icon size={20} strokeWidth={1.7} aria-hidden="true"/><span>{name}</span></a>)}</div>
}

export default function SiteFooter({lang,onCookieSettings}:{lang:Language;onCookieSettings:()=>void}){
 const t=copy[lang];
 return <>
  <footer className="footer section-wrap">
   <div className="footer-top">
    <div><Brand/><p>{t.footerLine}</p></div>
    <div className="footer-contact" id="contact"><h2>{t.contact}</h2><p>{t.contactText}</p><a href="mailto:info@periovox.ai">info@periovox.ai<ArrowUpRight size={18}/></a><a href={WA} target="_blank" rel="noreferrer">WhatsApp<ArrowUpRight size={18}/></a></div>
    <div className="footer-links"><a href={`/terms-of-use.html${lang==='es'?'#es':'#en'}`}>{t.terms}</a><a href={`/privacy-notice.html${lang==='es'?'#es':'#en'}`}>{t.privacy}</a><a href={`/cookie-policy.html${lang==='es'?'#es':'#en'}`}>{t.cookies}</a><button onClick={onCookieSettings}>{t.cookieSettings}</button></div></div>
   <ResourceFooterLinks lang={lang}/>
   <div className="footer-bottom"><span>© {new Date().getFullYear()} PerioVox · <NovikNexusCredit lang={lang}/></span><SocialLinks/></div>
   <p className="disclaimer">{t.disclaimer}</p>
   <p className="disclaimer">{lang==='es'?'Coordenadas del mapa procedentes de mledoze/countries.':'Map coordinates sourced from mledoze/countries.'} <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL 1.0</a></p>
  </footer>
  <a className="whatsapp" href={WA} target="_blank" rel="noreferrer" aria-label={t.whatsapp}><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 .9A14.7 14.7 0 0 0 3.3 23l-2 7.3 7.5-2A14.7 14.7 0 1 0 16 .9m0 26.8c-2.1 0-4.2-.6-6-1.6l-.4-.2-4.5 1.2 1.2-4.4-.3-.5A12.1 12.1 0 1 1 16 27.7m6.6-9c-.4-.2-2.2-1.1-2.6-1.2-.3-.1-.6-.2-.8.2l-1.2 1.5c-.2.3-.4.3-.8.1-1.8-.9-3.3-2.2-4.3-3.9-.3-.4.3-.7.9-1.5.1-.2.1-.5 0-.7l-1.2-2.9c-.3-.7-.7-.6-1-.6h-.8c-.3 0-.7.1-1 .5-2.5 2.7-.4 6 1.9 8.5 2 2.1 4.6 3.7 7.5 4.4 1 .3 2 .2 2.7-.2.8-.4 2.2-1.3 2.5-2.5.2-1.2.2-2.1 0-2.3-.1-.1-.4-.2-.8-.4Z"/></svg></a>
 </>
}
