import { Link } from 'react-router-dom'
import useReveal from '../components/useReveal'

const stats = [
  { num: '2025', label: 'Doctorant en cours' },
  { num: '8+', label: "Années d'expérience" },
  { num: '5+', label: 'Projets de consultance' },
  { num: 'A.S.M', label: 'Président actuel' },
]

export default function Home() {
  const titleRef = useReveal()
  const aboutRef = useReveal()
  const statsRef = useReveal({ threshold: 0.1 })

  return (
    <div>
      <section className="min-h-screen flex items-center relative overflow-hidden bg-[radial-gradient(ellipse_80%_80%_at_20%_50%,rgba(26,42,94,0.45),transparent_60%),var(--navy)] py-20 md:py-32">
        <div className="absolute rounded-full blur-[90px] pointer-events-none" style={{ width: '500px', height: '500px', background: 'radial-gradient(circle,rgba(30,60,160,0.35),transparent_70%)', top: '-100px', left: '-150px', animation: 'orbFloat 12s ease-in-out infinite' }} />
        <div className="absolute rounded-full blur-[90px] pointer-events-none" style={{ width: '350px', height: '350px', background: 'radial-gradient(circle,rgba(201,168,76,0.12),transparent_70%)', bottom: '0', right: '10%', animation: 'orbFloat 16s ease-in-out infinite reverse' }} />
        <div className="absolute rounded-full blur-[90px] pointer-events-none" style={{ width: '250px', height: '250px', background: 'radial-gradient(circle,rgba(63,110,255,0.15),transparent_70%)', top: '30%', right: '30%', animation: 'orbFloat 20s ease-in-out infinite 3s' }} />

        <div className="container grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-16 lg:gap-20 items-center relative z-10">
          <div className="hero__content order-2 lg:order-1">
            <p className="text-[0.68rem] font-medium tracking-[0.28em] uppercase text-gold mb-6 animate-[fadeUp_0.8s_ease_0.3s_forwards] opacity-0">Sociologue · Chercheur · Consultant</p>

            <h1 className="flex flex-col gap-2 mb-8" ref={titleRef}>
              <span className="font-display text-[2.5rem] md:text-[3.5rem] lg:text-[4.5rem] font-light leading-[1.1] text-white">Ravoavy</span>
              <span className="font-display text-[2rem] md:text-[3rem] lg:text-[3.5rem] font-light italic text-slate-light">Andriamanantena</span>
              <span className="font-display text-[2.5rem] md:text-[3.5rem] lg:text-[4rem] font-semibold text-gold">Hery</span>
            </h1>

            <div className="w-20 h-px bg-gradient-to-r from-gold to-transparent mb-8" />

            <p className="text-[0.9rem] md:text-[1rem] text-slate-light leading-relaxed max-w-[460px] mb-10">
              Doctorant en Sociologie à l'Université d'Antananarivo.<br />
              Président de l'Association des Sociologues Malagasy.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/experience" className="btn btn--primary">Voir mon parcours</Link>
              <Link to="/contact" className="btn btn--ghost">Me contacter</Link>
            </div>
          </div>

          <div className="relative w-[280px] h-[380px] md:w-[320px] md:h-[420px] mx-auto order-1 lg:order-2">
            <div className="absolute inset-[-12px] border border-[rgba(201,168,76,0.18)] z-0 rounded-sm" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(63,110,255,0.2),transparent_70%)] z-1" />
            <img
              src="/photo.png"
              alt="Ravoavy Andriamanantena Hery"
              className="w-full h-full object-cover object-top relative z-2 grayscale-[15%] contrast-[1.05]"
            />
            <div className="absolute -bottom-5 -right-5 z-10 bg-navy-mid border border-[rgba(201,168,76,0.18)] px-5 py-2.5 text-[0.68rem] font-medium tracking-[0.14em] uppercase text-gold-light flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-gold rounded-full animate-pulse" />
              ASM — Président
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5">
          <span className="text-[0.6rem] tracking-[0.2em] uppercase text-slate">Scroll</span>
          <div className="w-px h-[50px] bg-gradient-to-b from-slate to-transparent" style={{ animation: 'scrollDrop 2s ease infinite' }} />
        </div>
      </section>

      <section className="py-16 md:py-24 bg-navy-mid relative" id="about">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(63,110,255,0.2)] to-transparent" />
        
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-12 lg:gap-20 items-start">
            <div className="reveal" ref={aboutRef}>
              <p className="section-label">Profil</p>
              <h2 className="section-title">
                Une vision <em>sociologique</em> du monde contemporain
              </h2>
              <div className="gold-divider" />
              <p className="text-[0.9rem] text-slate-light leading-relaxed mb-6">
                Né le 28 mai 1994 à Ampefiloha, Ravoavy Andriamanantena Hery est 
                sociologue spécialisé en Travail et Organisation. Actuellement doctorant 
                à l'Université d'Antananarivo, il conjugue recherche académique et 
                consultance appliquée.
              </p>
              <p className="text-[0.9rem] text-slate-light leading-relaxed mb-8">
                Président de l'Association des Sociologues Malagasy (A.S.M), il s'engage 
                activement pour la promotion de la sociologie à Madagascar, tout en menant 
                des études sur des thématiques variées : genre, décentralisation, 
                fiabilisation de produits.
              </p>
              <div>
                <span className="text-[0.68rem] font-medium tracking-[0.18em] uppercase text-slate block mb-4">Centres d'intérêt</span>
                <div className="flex flex-wrap gap-3">
                  {['Jeux', 'Musique', 'Photographie'].map(t => (
                    <span key={t} className="px-4 py-2 border border-[rgba(63,110,255,0.2)] text-[0.72rem] font-medium tracking-[0.1em] text-blue-glow bg-[rgba(63,110,255,0.06)] uppercase">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="reveal grid grid-cols-2 gap-3" ref={statsRef}>
              {stats.map((s, i) => (
                <div key={i} className="bg-navy-soft p-6 border border-[rgba(201,168,76,0.18)] relative overflow-hidden hover:border-[rgba(63,110,255,0.2)] transition-colors rounded">
                  <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-royal to-transparent scale-x-0 hover:scale-x-100 transition-transform origin-left" />
                  <div className="font-display text-2xl font-semibold bg-gradient-to-r from-gold-light to-gold bg-clip-text text-transparent mb-2">{s.num}</div>
                  <div className="text-[0.7rem] font-medium tracking-[0.1em] uppercase text-slate">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}