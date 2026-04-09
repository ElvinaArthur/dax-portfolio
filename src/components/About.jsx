import React from 'react';
import useReveal from './useReveal';
import './About.css';

const stats = [
  { num: '2025', label: 'Doctorant en cours' },
  { num: '8+', label: 'Années d\'expérience' },
  { num: '5+', label: 'Projets de consultance' },
  { num: 'A.S.M', label: 'Président actuel' },
];

export default function About() {
  const ref = useReveal();
  const statsRef = useReveal({ threshold: 0.1 });

  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="about__grid">
          <div className="about__left reveal" ref={ref}>
            <p className="section-label">Profil</p>
            <h2 className="section-title">
              Une vision <em>sociologique</em><br />du monde contemporain
            </h2>
            <div className="gold-divider" />
            <p className="about__text">
              Né le 28 mai 1994 à Ampefiloha, Ravoavy Andriamanantena Hery est 
              sociologue spécialisé en Travail et Organisation. Actuellement doctorant 
              à l'Université d'Antananarivo, il conjugue recherche académique et 
              consultance appliquée.
            </p>
            <p className="about__text">
              Président de l'Association des Sociologues Malagasy (A.S.M), il s'engage 
              activement pour la promotion de la sociologie à Madagascar, tout en menant 
              des études sur des thématiques variées : genre, décentralisation, 
              fiabilisation de produits.
            </p>
            <div className="about__interests">
              <span className="about__interest-label">Centres d'intérêt</span>
              <div className="about__tags">
                {['Jeux', 'Musique', 'Photographie'].map(t => (
                  <span key={t} className="about__tag">{t}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="about__stats reveal" ref={statsRef}>
            {stats.map((s, i) => (
              <div key={i} className="about__stat" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="about__stat-num">{s.num}</div>
                <div className="about__stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
