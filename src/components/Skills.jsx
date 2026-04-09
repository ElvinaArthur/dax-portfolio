import React from 'react';
import useReveal from './useReveal';
import './Skills.css';

const techSkills = [
  { name: 'Adobe Photoshop CC & CS', level: 85 },
  { name: 'Adobe After Effects CC & CS', level: 80 },
  { name: 'Microsoft Office Word', level: 90 },
  { name: 'Microsoft Office Excel', level: 80 },
  { name: 'IBM SPSS Statistics 22', level: 75 },
  { name: 'Sphinx', level: 70 },
];

const langSkills = [
  { name: 'Malagasy', level: 100, label: 'Natif' },
  { name: 'Français', level: 95, label: 'Avancé' },
  { name: 'Anglais', level: 80, label: 'Advanced' },
];

export default function Skills() {
  const headRef = useReveal();
  const techRef = useReveal({ threshold: 0.1 });
  const langRef = useReveal({ threshold: 0.1 });

  return (
    <section className="skills section" id="skills">
      <div className="container">
        <div className="reveal" ref={headRef}>
          <p className="section-label">Aptitudes</p>
          <h2 className="section-title">Compétences <em>& Langues</em></h2>
        </div>

        <div className="skills__grid">
          <div className="skills__block reveal" ref={techRef}>
            <h3 className="skills__block-title">Outils & Logiciels</h3>
            <div className="skills__bars">
              {techSkills.map((s, i) => (
                <SkillBar key={s.name} skill={s} index={i} color="blue" />
              ))}
            </div>
          </div>

          <div className="skills__block reveal" ref={langRef}>
            <h3 className="skills__block-title">Langues</h3>
            <div className="skills__bars">
              {langSkills.map((s, i) => (
                <SkillBar key={s.name} skill={s} index={i} color="gold" />
              ))}
            </div>

            <div className="skills__domains">
              <h3 className="skills__block-title" style={{ marginTop: '48px' }}>Domaines d'expertise</h3>
              <div className="skills__domain-tags">
                {[
                  'Sociologie du Travail',
                  'Sociologie des Organisations',
                  'Études de Genre',
                  'Recherche qualitative',
                  'Recherche quantitative',
                  'Décentralisation',
                  'Communication institutionnelle',
                  'Marketing Digital',
                  'Design Graphique',
                ].map(d => (
                  <span key={d} className="skills__domain-tag">{d}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillBar({ skill, index, color }) {
  const ref = useReveal({ threshold: 0.1 });
  return (
    <div className="skillbar reveal" ref={ref} style={{ transitionDelay: `${index * 0.08}s` }}>
      <div className="skillbar__header">
        <span className="skillbar__name">{skill.name}</span>
        <span className="skillbar__label">{skill.label || `${skill.level}%`}</span>
      </div>
      <div className="skillbar__track">
        <div
          className={`skillbar__fill skillbar__fill--${color}`}
          style={{ '--w': `${skill.level}%` }}
        />
      </div>
    </div>
  );
}
