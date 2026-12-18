import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import type { Language } from './translations';
import { initialReach, readReachSnapshot, reachRegions } from './globe/live-reach';
import { initialiseGlobe } from './globe/motion';
import SectionCounter from './SectionCounter';
import './international.css';

export default function International({ lang }: { lang: Language }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [snapshot, setSnapshot] = useState(initialReach);
  const regions = useMemo(() => reachRegions(snapshot), [snapshot.countries]);
  const es = lang === 'es';
  const names = new Intl.DisplayNames(lang, { type: 'region' });

  useEffect(() => {
    let active = true;
    let controller: AbortController | undefined;
    async function refresh() {
      if (document.hidden || controller) return;
      controller = new AbortController();
      const request = controller;
      const timeout = setTimeout(() => request.abort(), 8000);
      try {
        const response = await fetch('/api/public-reach', { credentials: 'omit', signal: request.signal });
        if (!response.ok) return;
        const next = readReachSnapshot(await response.json());
        if (active && next) setSnapshot(previous => ({
          ...next,
          countries: JSON.stringify(previous.countries) === JSON.stringify(next.countries) ? previous.countries : next.countries,
        }));
      } catch { /* Retain the latest complete snapshot when the service is unavailable. */ }
      finally { clearTimeout(timeout); controller = undefined; }
    }
    void refresh();
    const interval = setInterval(refresh, 60_000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      active = false;
      controller?.abort();
      clearInterval(interval);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  useEffect(() => {
    if (sectionRef.current) return initialiseGlobe(sectionRef.current, regions);
  }, [lang, regions]);

  return (
    <section id="international" className="pv-reach" ref={sectionRef} aria-labelledby="reach-title">
      <div className="atlas-stage">
        <div className="section-wrap atlas">
          <div className="reach">
            <p className="eyebrow"><span />{es ? 'Alcance internacional' : 'International reach'}</p>
            <h2 id="reach-title">
              <span>{es ? 'Profesionales registrados en' : 'Registered professionals in'}</span>
              <SectionCounter total={snapshot.countries.length} /> <em>{es ? 'países' : 'countries'}</em>
            </h2>
            <p className="reach-source">
              {es ? 'Países declarados al registrarse' : 'Countries declared at registration'}
              <span aria-hidden="true"> / </span>
              <time dateTime={snapshot.updatedAt}>{new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(snapshot.updatedAt))}</time>
              <a className="reach-attribution" href="https://github.com/mledoze/countries" target="_blank" rel="noreferrer">{es ? 'Datos geográficos' : 'Geographic data'}</a>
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
            <a className="skip-atlas" href="#standards">
              {es ? 'Continuar descubriendo PerioVox' : 'Keep exploring PerioVox'}
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
