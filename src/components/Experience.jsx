import React from 'react';
import useReveal from './useReveal';
import './Experience.css';

const experiences = [
  {
    year: '2025',
    title: 'Président — Association des Sociologues Malagasy',
    org: 'A.S.M',
    type: 'leadership',
    desc: 'Direction et coordination de l\'association nationale des sociologues à Madagascar, promotion de la discipline et représentation institutionnelle.',
  },
  {
    year: '2025',
    title: 'Consultant — Étude sur la fiabilisation de produit',
    org: 'JB',
    type: 'consulting',
    desc: 'Conduite d\'une étude sociologique appliquée à la fiabilisation de produits, analyse qualitative et quantitative, recommandations stratégiques.',
  },
  {
    year: '2024',
    title: 'Consultant — Étude sociologique sur le Genre',
    org: 'Mission indépendante',
    type: 'consulting',
    desc: 'Recherche et analyse sur les dynamiques de genre dans le contexte malgache, production de rapport et recommandations politiques.',
  },
  {
    year: '2024',
    title: 'Consultant — Étude sur la Décentralisation',
    org: 'Mission indépendante',
    type: 'consulting',
    desc: 'Analyse des mécanismes de décentralisation administrative à Madagascar, collecte de données terrain et synthèse analytique.',
  },
  {
    year: '2023',
    title: 'Chargé de communication',
    org: 'Association IEGAP',
    type: 'communication',
    desc: 'Gestion de la communication interne et externe de l\'association, stratégie de contenu et relations institutionnelles.',
  },
  {
    year: '2022',
    title: 'Project Manager — Marketing Digital',
    org: 'Rooteo',
    type: 'marketing',
    desc: 'Pilotage de projets marketing digitaux, coordination d\'équipes, suivi des KPIs et optimisation des campagnes.',
  },
  {
    year: '2021',
    title: 'Traducteur / Superviseur d\'enquête',
    org: 'ACF',
    type: 'field',
    desc: 'Traduction et supervision d\'enquêtes de terrain pour Action Contre la Faim, garantie de la qualité des données collectées.',
  },
  {
    year: '2020–2021',
    title: 'Rédacteur Web',
    org: 'ABL Outsourcing',
    type: 'writing',
    desc: 'Production de contenus éditoriaux pour diverses plateformes, rédaction SEO et gestion de la ligne éditoriale.',
  },
  {
    year: '2019',
    title: 'Stagiaire Ressources Humaines',
    org: 'Stage (03 mois)',
    type: 'hr',
    desc: 'Immersion dans les pratiques RH : recrutement, gestion administrative du personnel, accompagnement à l\'intégration.',
  },
  {
    year: '2017–2020',
    title: 'Graphic Designer Freelance',
    org: 'Indépendant',
    type: 'design',
    desc: 'Création graphique tous supports pour clients variés : identité visuelle, affiches, supports de communication, retouche photo (Photoshop & After Effects).',
  },
];

const typeColor = {
  leadership: 'var(--gold)',
  consulting: 'var(--blue-glow)',
  communication: 'var(--blue-light)',
  marketing: 'var(--blue-royal)',
  field: 'var(--slate-light)',
  writing: 'var(--slate)',
  hr: 'var(--slate)',
  design: 'var(--slate-light)',
};

export default function Experience() {
  const headRef = useReveal();

  return (
    <section className="experience section" id="experience">
      <div className="container">
        <div className="reveal" ref={headRef}>
          <p className="section-label">Parcours professionnel</p>
          <h2 className="section-title"><em>Expériences</em> & Missions</h2>
          <p className="section-desc">
            Une trajectoire pluridisciplinaire alliant recherche, consultance et management.
          </p>
        </div>

        <div className="exp__list">
          {experiences.map((e, i) => (
            <ExpCard key={i} exp={e} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ExpCard({ exp, index }) {
  const ref = useReveal({ threshold: 0.1 });
  return (
    <article
      className="exp__card reveal"
      ref={ref}
      style={{ transitionDelay: `${(index % 3) * 0.1}s` }}
    >
      <div className="exp__year">{exp.year}</div>
      <div className="exp__body">
        <div className="exp__accent" style={{ background: typeColor[exp.type] }} />
        <div className="exp__main">
          <h3 className="exp__title">{exp.title}</h3>
          <p className="exp__org">{exp.org}</p>
          <p className="exp__desc">{exp.desc}</p>
        </div>
      </div>
    </article>
  );
}
