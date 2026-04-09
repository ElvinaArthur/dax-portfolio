import React, { useEffect, useRef } from 'react';

export default function Hero() {
  const titleRef = useRef(null);

  useEffect(() => {
    const el = titleRef.current;
    if (!el) return;
    setTimeout(() => el.classList.add('opacity-100', 'translate-y-0'), 200);
  }, []);

  return (
    <section className="min-h-screen flex items-center relative overflow-hidden bg-[radial-gradient(ellipse_80%_80%_at_20%_50%,rgba(26,42,94,0.45),transparent_60%),var(--navy)] py-[120px]" id="hero">
      <div className="absolute rounded-full blur-[90px] pointer-events-none" style={{ width: '500px', height: '500px', background: 'radial-gradient(circle,rgba(30,60,160,0.35),transparent_70%)', top: '-100px', left: '-150px', animation: 'orbFloat 12s ease-in-out infinite' }} />
      <div className="absolute rounded-full blur-[90px] pointer-events-none" style={{ width: '350px', height: '350px', background: 'radial-gradient(circle,rgba(201,168,76,0.12),transparent_70%)', bottom: '0', right: '10%', animation: 'orbFloat 16s ease-in-out infinite reverse' }} />
      <div className="absolute rounded-full blur-[90px] pointer-events-none" style={{ width: '250px', height: '250px', background: 'radial-gradient(circle,rgba(63,110,255,0.15),transparent_70%)', top: '30%', right: '30%', animation: 'orbFloat 20s ease-in-out infinite 3s' }} />

      <div className="container grid grid-cols-[1fr_380px] gap-20 items-center relative z-10">
        <div className="hero__content">
          <p className="text-[0.68rem] font-medium tracking-[0.28em] uppercase text-gold mb-7 animate-[fadeUp_0.8s_ease_0.3s_forwards] opacity-0">Sociologue · Chercheur · Consultant</p>

          <h1 className="flex flex-col gap-1" ref={titleRef}>
            <span className="font-display text-[clamp(3rem,6vw,5.2rem)] font-light leading-none text-white opacity-0 translate-y-10 transition-all duration-700 block">Ravoavy</span>
            <span className="font-display italic text-[rgba(240,244,255,0.65)] text-[clamp(2.4rem,4.8vw,4.2rem)] opacity-0 translate-y-10 transition-all duration-700 block" style={{ transitionDelay: '0.25s' }}>Andriamanantena</span>
            <span className="font-semibold bg-gradient-to-r from-gold-light to-gold bg-clip-text text-transparent opacity-0 translate-y-10 transition-all duration-700 block" style={{ transitionDelay: '0.4s' }}>Hery</span>
          </h1>

          <div className="w-20 h-px bg-gradient-to-r from-gold to-transparent my-8 animate-[fadeUp_0.8s_ease_0.8s_forwards] opacity-0" />

          <p className="text-[0.9rem] text-slate-light leading-relaxed max-w-[460px] animate-[fadeUp_0.8s_ease_0.9s_forwards] opacity-0">
            Doctorant en Sociologie à l'Université d'Antananarivo.<br />
            Président de l'Association des Sociologues Malagasy.
          </p>

          <div className="flex gap-4 mt-11 flex-wrap animate-[fadeUp_0.8s_ease_1.1s_forwards] opacity-0">
            <a href="#experience" className="btn btn--primary">Voir mon parcours</a>
            <a href="#contact" className="btn btn--ghost">Me contacter</a>
          </div>
        </div>

        <div className="relative w-[320px] h-[420px] mx-auto animate-[fadeIn_1s_ease_0.6s_forwards] opacity-0">
          <div className="absolute inset-[-12px_-12px_12px_12px] border border-[rgba(201,168,76,0.18)] z-0" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(63,110,255,0.2),transparent_70%)] z-1" />
          <img
            src="/photo.jpg"
            alt="Ravoavy Andriamanantena Hery"
            className="w-full h-full object-cover object-top relative z-2 grayscale-[15%] contrast-[1.05]"
            onError={e => { e.target.style.display='none'; }}
          />
          <div className="absolute inset-0 z-2 bg-gradient-to-t from-blue-deep to-navy-soft flex items-center justify-center">
            <span className="font-display text-6xl font-light text-[rgba(201,168,76,0.18)]">R</span>
          </div>
          <div className="absolute -bottom-5 -right-5 z-10 bg-navy-mid border border-[rgba(201,168,76,0.18)] px-5 py-2.5 text-[0.68rem] font-medium tracking-[0.14em] uppercase text-gold-light flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-gold rounded-full animate-pulse" />
            ASM — Président
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5 animate-[fadeIn_1s_ease_1.5s_forwards] opacity-0">
        <span className="text-[0.6rem] tracking-[0.2em] uppercase text-slate">Scroll</span>
        <div className="w-px h-[50px] bg-gradient-to-b from-slate to-transparent" style={{ animation: 'scrollDrop 2s ease infinite' }} />
      </div>
    </section>
  );
}
