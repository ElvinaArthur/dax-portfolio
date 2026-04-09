import { Link } from 'react-router-dom'

export default function Footer() {
  const links = [
    { label: 'Accueil', path: '/' },
    { label: 'À propos', path: '/about' },
    { label: 'Formation', path: '/education' },
    { label: 'Expériences', path: '/experience' },
    { label: 'Compétences', path: '/skills' },
    { label: 'Contact', path: '/contact' },
  ]

  return (
    <footer className="py-12 bg-navy border-t border-[rgba(201,168,76,0.1)]">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="font-display text-[1.6rem] font-semibold text-white tracking-[0.05em] mb-4">
              R<span className="text-gold">.</span>H
            </div>
            <p className="text-[0.8rem] text-slate-light leading-relaxed">
              Sociologue & Chercheur<br />
              Université d'Antananarivo
            </p>
          </div>

          <div>
            <h4 className="text-[0.75rem] font-semibold tracking-[0.15em] uppercase text-gold mb-4">Navigation</h4>
            <ul className="space-y-2">
              {links.map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-[0.8rem] text-slate-light hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[0.75rem] font-semibold tracking-[0.15em] uppercase text-gold mb-4">Contact</h4>
            <ul className="space-y-2 text-[0.8rem] text-slate-light">
              <li>rafoavyhery@gmail.com</li>
              <li>+261 34 18 204 50</li>
              <li>Ambohimanandray, Antananarivo</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-[rgba(201,168,76,0.1)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[0.75rem] text-slate">
            © {new Date().getFullYear()} Ravoavy Andriamanantena Hery
          </p>
          <p className="text-[0.7rem] text-slate-light">
            Portfolio • Antananarivo, Madagascar
          </p>
        </div>
      </div>
    </footer>
  )
}