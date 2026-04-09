import useReveal from '../components/useReveal'

const stats = [
  { num: '2025', label: 'Doctorant en cours' },
  { num: '8+', label: "Années d'expérience" },
  { num: '5+', label: 'Projets de consultance' },
  { num: 'A.S.M', label: 'Président actuel' },
];

export default function About() {
  const ref = useReveal()
  const statsRef = useReveal({ threshold: 0.1 })

  return (
    <section className="py-[100px] bg-navy-mid relative" id="about">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(63,110,255,0.2)] to-transparent" />
      
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_340px] gap-20 items-start">
          <div className="reveal" ref={ref}>
            <p className="section-label">Profil</p>
            <h2 className="section-title">
              Une vision <em>sociologique</em><br />du monde contemporain
            </h2>
            <div className="gold-divider" />
            <p className="text-[0.875rem] text-slate-light leading-relaxed mb-5">
              Né le 28 mai 1994 à Ampefiloha, Ravoavy Andriamanantena Hery est 
              sociologue spécialisé en Travail et Organisation. Actuellement doctorant 
              à l'Université d'Antananarivo, il conjugue recherche académique et 
              consultance appliquée.
            </p>
            <p className="text-[0.875rem] text-slate-light leading-relaxed mb-5">
              Président de l'Association des Sociologues Malagasy (A.S.M), il s'engage 
              activement pour la promotion de la sociologie à Madagascar, tout en menant 
              des études sur des thématiques variées : genre, décentralisation, 
              fiabilisation de produits.
            </p>
            <div className="mt-8">
              <span className="text-[0.68rem] font-medium tracking-[0.18em] uppercase text-slate block mb-3.5">Centres d'intérêt</span>
              <div className="flex gap-2.5 flex-wrap">
                {['Jeux', 'Musique', 'Photographie'].map(t => (
                  <span key={t} className="px-4 py-1.5 border border-[rgba(63,110,255,0.2)] text-[0.72rem] font-medium tracking-[0.1em] text-blue-glow bg-[rgba(63,110,255,0.06)] uppercase">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="reveal grid grid-cols-2 gap-0.5" ref={statsRef}>
            {stats.map((s, i) => (
              <div key={i} className="bg-navy-soft p-8 border border-[rgba(201,168,76,0.18)] relative overflow-hidden hover:border-[rgba(63,110,255,0.2)] transition-colors" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-royal to-transparent scale-x-0 hover:scale-x-100 transition-transform origin-left" />
                <div className="font-display text-2xl font-semibold bg-gradient-to-r from-gold-light to-gold bg-clip-text text-transparent leading-none mb-2">{s.num}</div>
                <div className="text-[0.7rem] font-medium tracking-[0.1em] uppercase text-slate">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}