import React from 'react';
import useReveal from './useReveal';
import './Education.css';

const items = [
  {
    year: '2025',
    degree: 'Doctorat en Sociologie (ROSODEV)',
    school: 'Université d\'Antananarivo',
    type: 'doctoral',
  },
  {
    year: '2022',
    degree: 'Master II en Sociologie',
    spec: 'Spécialisé en Travail et Organisation',
    school: 'Université d\'Antananarivo',
    type: 'master',
  },
  {
    year: '2022',
    degree: 'Journalisme',
    school: 'The Online Professional English Network',
    type: 'cert',
  },
  {
    year: '2022',
    degree: 'Business and Entrepreneurship',
    school: 'The Online Professional English Network',
    type: 'cert',
  },
  {
    year: '2019',
    degree: 'Master I en Sociologie',
    spec: 'Spécialisé en Travail et Organisation',
    school: 'Université d\'Antananarivo',
    type: 'master',
  },
  {
    year: '2018',
    degree: 'Licence en Sociologie',
    spec: 'Spécialisée en Travail et Organisation',
    school: 'Université d\'Antananarivo',
    type: 'licence',
  },
  {
    year: '2018',
    degree: 'Certificat A2C en Anglais Américain',
    school: 'English Teaching Program',
    type: 'cert',
  },
  {
    year: '2015',
    degree: 'Certificat A1C en Anglais Américain',
    school: 'English Teaching Program',
    type: 'cert',
  },
];

const typeColors = {
  doctoral: 'var(--gold)',
  master: 'var(--blue-glow)',
  licence: 'var(--blue-light)',
  cert: 'var(--slate)',
};
const typeLabels = {
  doctoral: 'Doctorat',
  master: 'Master',
  licence: 'Licence',
  cert: 'Certificat',
};

export default function Education() {
  const headRef = useReveal();

  return (
    <section className="education section" id="education">
      <div className="container">
        <div className="reveal" ref={headRef}>
          <p className="section-label">Formation académique</p>
          <h2 className="section-title">Parcours <em>universitaire</em></h2>
        </div>

        <div className="edu__timeline">
          {items.map((item, i) => (
            <EduItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function EduItem({ item, index }) {
  const ref = useReveal({ threshold: 0.1 });
  return (
    <div
      className="edu__item reveal"
      ref={ref}
      style={{ transitionDelay: `${(index % 4) * 0.08}s` }}
    >
      <div className="edu__year">{item.year}</div>
      <div className="edu__dot" style={{ borderColor: typeColors[item.type] }} />
      <div className="edu__content">
        <span className="edu__badge" style={{ color: typeColors[item.type], borderColor: typeColors[item.type] }}>
          {typeLabels[item.type]}
        </span>
        <h3 className="edu__degree">{item.degree}</h3>
        {item.spec && <p className="edu__spec">{item.spec}</p>}
        <p className="edu__school">{item.school}</p>
      </div>
    </div>
  );
}
