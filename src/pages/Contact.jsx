import useReveal from '../components/useReveal'

export default function Contact() {
  const ref = useReveal()

  return (
    <section className="py-16 md:py-24 bg-navy-mid relative" id="contact">
      <div className="container">
        <div className="reveal" ref={ref}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <p className="section-label">Contact</p>
              <h2 className="section-title">Travaillons <em>ensemble</em></h2>
              <div className="gold-divider" />
              <p className="text-[0.9rem] text-slate-light mb-10 leading-relaxed max-w-lg">
                Disponible pour des missions de consultance, des collaborations 
                de recherche ou des échanges académiques.
              </p>

              <div className="space-y-6">
                <a href="tel:+261034182050" className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-navy border border-[rgba(201,168,76,0.2)] flex items-center justify-center flex-shrink-0 group-hover:border-gold transition-colors">
                    <svg className="w-5 h-5 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-[0.7rem] tracking-[0.15em] uppercase text-slate block mb-1">Téléphone</span>
                    <span className="text-white">034 18 204 50</span>
                  </div>
                </a>

                <a href="mailto:ravoavyhery@gmail.com" className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-navy border border-[rgba(201,168,76,0.2)] flex items-center justify-center flex-shrink-0 group-hover:border-gold transition-colors">
                    <svg className="w-5 h-5 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-[0.7rem] tracking-[0.15em] uppercase text-slate block mb-1">Email</span>
                    <span className="text-white">ravoavyhery@gmail.com</span>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-navy border border-[rgba(201,168,76,0.2)] flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                      <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-[0.7rem] tracking-[0.15em] uppercase text-slate block mb-1">Localisation</span>
                    <span className="text-white">Ambohimanandray, Antananarivo</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-navy p-6 md:p-8 border border-[rgba(201,168,76,0.18)] rounded-lg">
              <h3 className="text-[0.9rem] font-semibold text-white mb-6">Envoyer un message</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-[0.7rem] tracking-[0.1em] uppercase text-slate block mb-2">Nom complet</label>
                  <input type="text" placeholder="Votre nom" className="w-full bg-navy-soft border border-[rgba(255,255,255,0.1)] px-4 py-3 text-white placeholder-slate text-[0.9rem] focus:outline-none focus:border-gold transition-colors rounded" />
                </div>
                <div>
                  <label className="text-[0.7rem] tracking-[0.1em] uppercase text-slate block mb-2">Email</label>
                  <input type="email" placeholder="votre@email.com" className="w-full bg-navy-soft border border-[rgba(255,255,255,0.1)] px-4 py-3 text-white placeholder-slate text-[0.9rem] focus:outline-none focus:border-gold transition-colors rounded" />
                </div>
                <div>
                  <label className="text-[0.7rem] tracking-[0.1em] uppercase text-slate block mb-2">Message</label>
                  <textarea placeholder="Décrivez votre projet ou demande..." rows="5" className="w-full bg-navy-soft border border-[rgba(255,255,255,0.1)] px-4 py-3 text-white placeholder-slate text-[0.9rem] focus:outline-none focus:border-gold transition-colors resize-none rounded" />
                </div>
                <a href="mailto:ravoavyhery@gmail.com?subject=Contact depuis le portfolio" className="btn btn--primary w-full justify-center">
                  Envoyer via email
                </a>
                <p className="text-[0.7rem] text-slate">* Ce formulaire ouvre votre client mail.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}