import {useEffect, useRef, useState} from 'react';
import {ArrowUpRight, Menu, X} from 'lucide-react';
import {copy, type Language} from './translations';
import './site-navigation.css';

type Page = {lang:Language; path:string; alternate:string};
type ExtraLink = {path:string; label:string};

export function MainLinks({lang, current, extra, onSelect}:{
  lang:Language; current?:string; extra?:ExtraLink; onSelect?:()=>void;
}){
  const es=lang==='es';
  const home=es?'/es/':'/';
  const prefix=current?home:'';
  const [,platform,gbt,integrations]=copy[lang].nav;
  const items=[
    {path:prefix+'#platform',label:platform},
    {path:prefix+'#gbt',label:gbt},
    {path:prefix+'#integrations',label:integrations},
    {path:es?'/es/instituciones/':'/institutions/',label:es?'Instituciones':'Institutions'},
    {path:home+'insights/',label:'Insights'},
    ...(extra?[extra]:[]),
    {path:home+'journal/',label:'Journal'},
  ];
  return <>{items.map(({path,label})=>
    <a key={path} href={path} onClick={onSelect} aria-current={path===current?'page':undefined}
       className={label==='Journal'&&!onSelect?'journal-nav-link':undefined}>
      {label}{onSelect&&<ArrowUpRight size={18} aria-hidden="true"/>}
    </a>
  )}</>;
}

export function PageHeader({page, extra, mobileStart=false}:{page:Page; extra?:ExtraLink; mobileStart?:boolean}){
  const {lang,path,alternate}=page;
  const es=lang==='es';
  const t=copy[lang];
  const showMobileStart=mobileStart||!!extra;
  const [open,setOpen]=useState(false);
  const toggle=useRef<HTMLButtonElement>(null);
  useEffect(()=>{
    if(!open)return;
    const escape=(event:KeyboardEvent)=>{
      if(event.key==='Escape'){setOpen(false);toggle.current?.focus()}
    };
    window.addEventListener('keydown',escape);
    return ()=>window.removeEventListener('keydown',escape);
  },[open]);
  return <header className={'site-header light main-header page-header'+(open?' menu-open':'')}>
    <div className="header-inner">
      <a className="brand" href={es?'/es/':'/'} aria-label="PerioVox">
        {path.endsWith('/insights/') ? <img src="/media/insights-compact.svg" width="1130" height="348" alt="PerioVox Insights"/> : <img src="/media/logo-periovox-transparent.svg?v=3" width="598" height="184" alt="PerioVox"/>}
      </a>
      <nav className="desktop-nav" aria-label={es?'Navegación principal':'Main navigation'}>
        <MainLinks lang={lang} current={path} extra={extra}/>
      </nav>
      <div className="header-actions">
        <div className="language-switch">
          <a href={es?path:alternate} lang="es" hrefLang="es" aria-current={es?'page':undefined}>ES</a><i>/</i>
          <a href={es?alternate:path} lang="en" hrefLang="en" aria-current={!es?'page':undefined}>EN</a>
        </div>
        <a className="login" href="https://app.periovox.ai/" data-conversion={extra?'start_free':undefined}>
          {extra?t.start:t.login}<ArrowUpRight size={15}/>
        </a>
        <button ref={toggle} type="button" className="menu-button" onClick={()=>setOpen(!open)}
          aria-label={t.menu} aria-expanded={open} aria-controls="mobile-nav">{open?<X/>:<Menu/>}</button>
      </div>
    </div>
    {open&&<nav id="mobile-nav" className="mobile-nav" aria-label={t.menu}>
      <MainLinks lang={lang} current={path} extra={extra} onSelect={()=>setOpen(false)}/>
      <a className="button" href="https://app.periovox.ai/" data-conversion={showMobileStart?'start_free':undefined}>
        {showMobileStart?t.start:t.login}<ArrowUpRight size={17}/>
      </a>
    </nav>}
  </header>
}
