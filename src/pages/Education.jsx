import useReveal from '../components/useReveal'

const items = [
  { year: '2025', degree: 'Doctorat en Sociologie (ROSODEV)', school: "Université d'Antananarivo", type: 'doctoral' },
  { year: '2022', degree: 'Master II en Sociologie', spec: 'Spécialisé en Travail et Organisation', school: "Université d'Antananarivo", type: 'master' },
  { year: '2022', degree: 'Journalisme', school: 'The Online Professional English Network', type: 'cert' },
  { year: '2022', degree: 'Business and Entrepreneurship', school: 'The Online Professional English Network', type: 'cert' },
  { year: '2019', degree: 'Master I en Sociologie', spec: 'Spécialisé en Travail et Organisation', school: "Université d'Antananarivo", type: 'master' },
  { year: '2018', degree: 'Licence en Sociologie', spec: 'Spécialisée en Travail et Organisation', school: "Université d'Antananarivo", type: 'licence' },
  { year: '2018', degree: 'Certificat A2C en Anglais Américain', school: 'English Teaching Program', type: 'cert' },
  { year: '2015', degree: 'Certificat A1C en Anglais Américain', school: 'English Teaching Program', type: 'cert' },
]

const typeColors = { doctoral: 'var(--gold)', master: 'var(--blue-glow)', licence: 'var(--blue-light)', cert: 'var(--slate)' }
const typeLabels = { doctoral: 'Doctorat', master: 'Master', licence: 'Licence', cert: 'Certificat' }

export default function Education() {
  const headRef = useReveal()

  return (
    <section className="py-16 md:py-24 bg-navy relative" id="education">
      <div className="container">
        <div className="reveal mb-12" ref={headRef}>
          <p className="section-label">Formation académique</p>
          <h2 className="section-title">Parcours <em>universitaire</em></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
          <div className="absolute top-0 bottom-0 left-1/2 w-px bg-gradient-to-b from-[rgba(201,168,76,0.18)] to-transparent hidden md:block" />
          {items.map((item, i) => (
            <EduItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function EduItem({ item, index }) {
  const ref = useReveal({ threshold: 0.1 })
  return (
    <div className="reveal flex gap-4 items-start mb-8" ref={ref} style={{ transitionDelay: `${(index % 4) * 0.08}s` }}>
      <div className="flex-shrink-0 w-12 md:w-16 font-display text-[1rem] md:text-[1.1rem] font-semibold text-slate text-right pt-0.5">{item.year}</div>
      <div className="flex-shrink-0 w-2.5 h-2.5 border-2 rounded-full bg-navy mt-1.5" style={{ borderColor: typeColors[item.type] }} />
      <div className="flex-1 pb-6 border-b border-[rgba(255,255,255,0.04)]">
        <span className="inline-block text-[0.6rem] font-semibold tracking-[0.15em] uppercase border px-2 py-0.5 mb-2 opacity-80" style={{ color: typeColors[item.type], borderColor: typeColors[item.type] }}>
          {typeLabels[item.type]}
        </span>
        <h3 className="font-display text-[1rem] md:text-[1.15rem] font-normal text-white leading-relaxed mb-1">{item.degree}</h3>
        {item.spec && <p className="text-[0.78rem] text-blue-glow mb-1.5 opacity-80">{item.spec}</p>}
        <p className="text-[0.75rem] text-slate tracking-[0.05em]">{item.school}</p>
      </div>
    </div>
  )
}