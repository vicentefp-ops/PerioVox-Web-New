import { ArrowUpRight } from 'lucide-react';
import type { Language } from './translations';
import './institutions.css';

const content = {
  es: {
    label: 'PerioVox para instituciones',
    title: ['Cada visita', 'cuenta.'],
    description: 'En la clínica universitaria, los estudiantes registran por voz la exploración periodontal de sus pacientes. Los periodontogramas de cada visita permiten seguir su evolución y presentar casos en las sesiones clínicas.',
    university: 'La Universidad de Murcia será la primera en incorporar PerioVox.',
    access: 'La Clínica Odontológica de la Facultad de Odontología contará con un acceso directo a PerioVox desde su software de gestión para guardar y consultar periodontogramas.',
    talks: 'Ya estamos en conversaciones con otras universidades.',
    closing: 'Esto es solo el principio.',
    contact: 'Solicitar información',
    details: 'Descubrir PerioVox para instituciones',
  },
  en: {
    label: 'PerioVox for institutions',
    title: ['Every visit', 'counts.'],
    description: 'At the university clinic, students use voice charting during patient examinations. Periodontal charts from successive visits help them follow each patient’s progress and present cases at clinical conferences.',
    university: 'The University of Murcia will be the first university to adopt PerioVox.',
    access: 'The dental clinic at the Faculty of Dentistry will have a direct link to PerioVox in its practice management software to store and review periodontal charts.',
    talks: 'We’re already in talks with other universities.',
    closing: 'This is just the beginning.',
    contact: 'Request information',
    details: 'Discover PerioVox for institutions',
  },
};

export default function Institutions({ lang }: { lang: Language }) {
  const copy = content[lang];
  return (
    <section className="institutions" id="institutions" aria-labelledby="institutions-title">
      <div className="institutions-layout">
        <div>
          <div className="institutions-label">{copy.label}</div>
          <h2 id="institutions-title">{copy.title[0]}<br/><span>{copy.title[1]}</span></h2>
          <p>{copy.description}</p>
          <div className="institutions-actions">
            <a className="button button-discover" href={lang==='es'?'/es/instituciones/':'/institutions/'}>
              <span>{copy.details}</span><ArrowUpRight size={20} aria-hidden="true"/>
            </a>
            <a className="institutions-contact" href={`mailto:info@periovox.ai?subject=${encodeURIComponent(copy.label)}`}>
              {copy.contact}<ArrowUpRight aria-hidden="true"/>
            </a>
          </div>
        </div>
        <div className="institutions-university">
          <img src="/media/universidad-de-murcia.jpg" width="2362" height="618" alt="Universidad de Murcia" loading="lazy"/>
          <strong>{copy.university}</strong>
          <p>{copy.access}</p>
          <p className="institutions-outlook">{copy.talks} <b>{copy.closing}</b></p>
        </div>
      </div>
      <img className="institutions-campus" src="/media/institutions-cloister.svg" width="1440" height="205" alt="" loading="lazy"/>
    </section>
  );
}
