import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const links = [
  { label: 'Accueil', path: '/' },
  { label: 'Formation', path: '/education' },
  { label: 'Expériences', path: '/experience' },
  { label: 'Compétences', path: '/skills' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, path) => {
    if (path === '/') {
      setMenuOpen(false);
    }
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[1000] py-5 md:py-7 transition-all duration-400 border-b border-transparent ${scrolled ? 'py-3 md:py-4 bg-[rgba(8,13,28,0.92)] backdrop-blur-[18px] border-[rgba(201,168,76,0.18)]' : ''}`}>
      <div className="container flex items-center justify-between">
        <Link to="/" className="font-display text-[1.4rem] md:text-[1.6rem] font-semibold text-white no-underline tracking-[0.05em]">
          R<span className="text-gold">.</span>H
        </Link>

        <ul className={`flex gap-6 md:gap-9 list-none ${menuOpen ? 'fixed top-0 right-0 w-[260px] h-screen bg-navy-mid border-l border-[rgba(201,168,76,0.18)] flex-col justify-center items-start px-10 gap-7 transition-all duration-400' : 'hidden md:flex'}`}>
          {links.map(l => (
            <li key={l.label}>
              <Link to={l.path} onClick={(e) => handleNavClick(e, l.path)} className="text-[0.72rem] font-medium tracking-[0.16em] uppercase text-slate-light no-underline relative transition-colors duration-300 hover:text-white">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          className={`md:hidden flex flex-col gap-1.25 bg-none border-none cursor-pointer p-1 ${menuOpen ? 'burger-open' : ''}`}
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Menu"
        >
          <span className="block w-6 h-[1.5px] bg-white transition-transform duration-300" />
          <span className="block w-6 h-[1.5px] bg-white transition-opacity duration-300" />
          <span className="block w-6 h-[1.5px] bg-white transition-transform duration-300" />
        </button>
      </div>
    </nav>
  );
}
