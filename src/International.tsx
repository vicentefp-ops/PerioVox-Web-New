import { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import type { Language } from './translations';
import { regions, totalCountries } from './globe/countries';
import { initialiseGlobe } from './globe/motion';
import './international.css';

export default function International({ lang }: { lang: Language }) {
  const sectionRef = useRef<HTMLElement>(null);
  const es = lang === 'es';
  const names = new Intl.DisplayNames(lang, { type: 'region' });

  useEffect(() => {
    if (sectionRef.current) return initialiseGlobe(sectionRef.current);
  }, [lang]);

  return (
    <section id="international" className="pv-reach" ref={sectionRef} aria-labelledby="reach-title">
      <div className="atlas-stage">
        <div className="section-wrap atlas">
          <div className="reach">
            <p className="eyebrow"><span />{es ? 'Alcance internacional' : 'International reach'}</p>
            <h2 id="reach-title">
              <span>{es ? 'Profesionales registrados en' : 'Registered professionals in'}</span>
              <strong>{totalCountries}</strong> <em>{es ? 'países' : 'countries'}</em>
            </h2>
            <p className="reach-source">
              {es ? 'Países declarados al registrarse' : 'Countries declared at registration'}
              <span aria-hidden="true"> / </span>
              <time dateTime="2026-12-18">{es ? 'Diciembre de 2026' : 'December 2026'}</time>
            </p>
          </div>
          <div className="orbit" aria-hidden="true">
            <canvas width="840" height="840" />
          </div>
          <div className="itinerary">
            <div className="continent-controls" role="group" aria-label={es ? 'Explorar por continente' : 'Explore by continent'}>
              {regions.map((region, index) => (
                <button key={region.en} type="button" data-region={index} aria-pressed={index === 0} aria-controls={`reach-group-${index}`}>
                  {region[lang]}
                </button>
              ))}
            </div>
            <div className="continents">
              {regions.map((region, index) => (
                <div key={region.en} id={`reach-group-${index}`} data-panel={index}>
                  <h3>{region[lang]}</h3>
                  <ul>
                    {region.countries.map(([code]) => ({ code, name: names.of(code) || code }))
                      .sort((a, b) => a.name.localeCompare(b.name, lang))
                      .map(({ code, name }) => <li key={code} data-iso={code}>{name}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <a className="skip-atlas" href="#export">
              {es ? 'Continuar descubriendo PerioVox' : 'Keep exploring PerioVox'}
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
