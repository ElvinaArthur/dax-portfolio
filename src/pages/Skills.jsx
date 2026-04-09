import useReveal from '../components/useReveal'

const techSkills = [
  { name: 'Adobe Photoshop CC & CS', level: 85 },
  { name: 'Adobe After Effects CC & CS', level: 80 },
  { name: 'Microsoft Office Word', level: 90 },
  { name: 'Microsoft Office Excel', level: 80 },
  { name: 'IBM SPSS Statistics 22', level: 75 },
  { name: 'Sphinx', level: 70 },
]

const langSkills = [
  { name: 'Malagasy', level: 100, label: 'Natif' },
  { name: 'Français', level: 95, label: 'Avancé' },
  { name: 'Anglais', level: 80, label: 'Advanced' },
]

const domains = [
  'Sociologie du Travail',
  'Sociologie des Organisations',
  'Études de Genre',
  'Recherche qualitative',
  'Recherche quantitative',
  'Décentralisation',
  'Communication institutionnelle',
  'Marketing Digital',
  'Design Graphique',
]

export default function Skills() {
  const headRef = useReveal()
  const techRef = useReveal({ threshold: 0.1 })
  const langRef = useReveal({ threshold: 0.1 })

  return (
    <section className="py-16 md:py-24 bg-navy-mid relative" id="skills">
      <div className="container">
        <div className="reveal" ref={headRef}>
          <p className="section-label">Aptitudes</p>
          <h2 className="section-title">Compétences <em>& Langues</em></h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
          <div className="reveal" ref={techRef}>
            <h3 className="text-[0.8rem] font-semibold tracking-[0.15em] uppercase text-gold mb-6">Outils & Logiciels</h3>
            <div className="space-y-6">
              {techSkills.map((s, i) => (
                <SkillBar key={s.name} skill={s} index={i} color="blue" />
              ))}
            </div>
          </div>

          <div className="reveal" ref={langRef}>
            <h3 className="text-[0.8rem] font-semibold tracking-[0.15em] uppercase text-gold mb-6">Langues</h3>
            <div className="space-y-6 mb-10">
              {langSkills.map((s, i) => (
                <SkillBar key={s.name} skill={s} index={i} color="gold" />
              ))}
            </div>

            <h3 className="text-[0.8rem] font-semibold tracking-[0.15em] uppercase text-gold mb-5">Domaines d'expertise</h3>
            <div className="flex flex-wrap gap-3">
              {domains.map(d => (
                <span key={d} className="px-4 py-2 bg-navy border border-[rgba(201,168,76,0.2)] text-[0.75rem] text-slate-light">
                  {d}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function SkillBar({ skill, index, color }) {
  const ref = useReveal({ threshold: 0.1 })
  return (
    <div className="reveal" ref={ref} style={{ transitionDelay: `${index * 0.08}s` }}>
      <div className="flex justify-between items-center mb-2">
        <span className="text-[0.85rem] text-white">{skill.name}</span>
        <span className="text-[0.75rem] text-slate">{skill.label || `${skill.level}%`}</span>
      </div>
      <div className="h-1.5 bg-navy-soft rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color === 'gold' ? 'bg-gradient-to-r from-gold-light to-gold' : 'bg-gradient-to-r from-blue-royal to-blue-glow'}`} style={{ width: `${skill.level}%` }} />
      </div>
    </div>
  )
}