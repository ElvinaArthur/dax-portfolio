import React from 'react';
import useReveal from './useReveal';
import './Contact.css';

export default function Contact() {
  const ref = useReveal();

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="contact__inner reveal" ref={ref}>
          <div className="contact__left">
            <p className="section-label">Contact</p>
            <h2 className="section-title">Travaillons <em>ensemble</em></h2>
            <div className="gold-divider" />
            <p className="contact__text">
              Disponible pour des missions de consultance, des collaborations 
              de recherche ou des échanges académiques.
            </p>

            <div className="contact__items">
              <a href="tel:+261034182050" className="contact__item">
                <div className="contact__item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                </div>
                <div>
                  <span className="contact__item-label">Téléphone</span>
                  <span className="contact__item-value">034 18 204 50</span>
                </div>
              </a>

              <a href="mailto:ravoavyhery@gmail.com" className="contact__item">
                <div className="contact__item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                </div>
                <div>
                  <span className="contact__item-label">Email</span>
                  <span className="contact__item-value">ravoavyhery@gmail.com</span>
                </div>
              </a>

              <div className="contact__item">
                <div className="contact__item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <div>
                  <span className="contact__item-label">Localisation</span>
                  <span className="contact__item-value">Ambohimanandray, Antananarivo</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact__right">
            <div className="contact__card">
              <div className="contact__card-header">
                <span>Envoyer un message</span>
              </div>
              <div className="contact__field">
                <label>Nom complet</label>
                <input type="text" placeholder="Votre nom" readOnly
                  onFocus={e => { e.target.removeAttribute('readonly'); }}
                />
              </div>
              <div className="contact__field">
                <label>Email</label>
                <input type="email" placeholder="votre@email.com" readOnly
                  onFocus={e => { e.target.removeAttribute('readonly'); }}
                />
              </div>
              <div className="contact__field">
                <label>Message</label>
                <textarea placeholder="Décrivez votre projet ou demande..." rows="5" readOnly
                  onFocus={e => { e.target.removeAttribute('readonly'); }}
                />
              </div>
              <a
                href="mailto:ravoavyhery@gmail.com"
                className="btn btn--primary contact__btn"
              >
                Envoyer via email
              </a>
              <p className="contact__note">
                * Ce formulaire ouvre votre client mail. Aucun backend requis.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
