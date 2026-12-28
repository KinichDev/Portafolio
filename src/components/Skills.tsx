'use client';

import { useEffect, useRef, useState } from 'react';

const CORE = [
  { name: 'HTML', level: 4 },
  { name: 'CSS', level: 4 },
  { name: 'JavaScript', level: 5 },
  { name: 'TypeScript', level: 4 },
  { name: 'React', level: 5 },
  { name: 'Angular', level: 4 },
  { name: 'Git', level: 3 },
  { name: 'Python', level: 3 },
] as const;

const EXTRA = [
  'Laravel', 'Vue.js', 'API REST', 'Microservicios', 'SOLID',
  'Patrones de diseño', 'PostgreSQL', 'MongoDB', 'Go', 'Node.js',
  'PHPUnit', 'Jest',
] as const;

const TOOLS = [
  'Windows', 'Linux', 'PASE', 'GitHub', 'VS Code', 'Office',
  'Mastrack', 'Canva', 'LibreOffice', 'Google Maps', 'Proton Mail',
  'Servifácil', 'Alhua', 'JESTRACK', 'Hostinger', 'MySQL',
  'Illustrator', 'WhatsApp', 'Gmail', 'Google Drive', 'PHP',
] as const;

const CERTS = [
  'Instituto de Educación Avanzada Plantel Prados · Certificación',
  'Mantenimiento a PC y Laptop · CECATI',
  'Introducción al plan de negocios · CECATI',
] as const;

function useInView<T extends Element>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, inView };
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return reduced;
}

export function Skills() {
  const { ref, inView } = useInView<HTMLDivElement>();
  const reducedMotion = useReducedMotion();
  const active = inView || reducedMotion;

  return (
    <section
      id="habilidades"
      className="relative scroll-mt-20 overflow-hidden bg-[#e7ecf2] py-24 text-slate-800"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(15,23,42,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.05) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            WebkitMaskImage: 'radial-gradient(ellipse 85% 65% at 50% 35%, black, transparent 85%)',
            maskImage: 'radial-gradient(ellipse 85% 65% at 50% 35%, black, transparent 85%)',
          }}
        />
        <div className="animate-breathe absolute left-1/2 top-0 h-64 w-[680px] -translate-x-1/2 rounded-full bg-cyan-300/25 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#05080d]/20 via-[#05080d]/5 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-600/50 to-transparent" />
      </div>

      <span aria-hidden className="animate-bracket absolute left-6 top-6 h-4 w-4 border-l-2 border-t-2 border-cyan-700/60" style={{ animationDelay: '0ms' }} />
      <span aria-hidden className="animate-bracket absolute right-6 top-6 h-4 w-4 border-r-2 border-t-2 border-cyan-700/60" style={{ animationDelay: '700ms' }} />
      <span aria-hidden className="animate-bracket absolute bottom-6 left-6 h-4 w-4 border-b-2 border-l-2 border-cyan-700/60" style={{ animationDelay: '1400ms' }} />
      <span aria-hidden className="animate-bracket absolute bottom-6 right-6 h-4 w-4 border-b-2 border-r-2 border-cyan-700/60" style={{ animationDelay: '2100ms' }} />

      <style>{`
        @keyframes breathe {
          0%, 100% { opacity: 0.55; }
          50%      { opacity: 0.95; }
        }
        @keyframes bracket {
          0%, 100% { opacity: 0.35; }
          50%      { opacity: 1; }
        }
        @keyframes scan-x {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 0.35; transform: scale(0.85); }
          50%      { opacity: 1;    transform: scale(1); }
        }
        .animate-breathe   { animation: breathe 10s ease-in-out infinite; }
        .animate-bracket   { animation: bracket 3.4s ease-in-out infinite; }
        .animate-scan-x    { animation: scan-x 6s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
        .animate-pulse-dot { animation: pulse-dot 1.8s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .animate-breathe,
          .animate-bracket,
          .animate-scan-x,
          .animate-pulse-dot { animation: none; }
        }
      `}</style>

      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b border-slate-300 pb-6">
          <div>
            <div className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
              <span className="text-cyan-700">//</span>
              <span>Sección 03</span>
              <span className="text-slate-400">·</span>
              <span>Stack</span>
            </div>
            <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl">
              Tecnologías.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
          <div ref={ref} className="lg:col-span-8">
            <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
              <span className="flex items-center gap-2">
                <span className="text-cyan-700">◢</span>
                <span>Experiencia directa</span>
              </span>
              <span className="flex items-center gap-1.5 text-slate-500">
                <span aria-hidden className="animate-pulse-dot h-1.5 w-1.5 bg-cyan-700" />
                <span>NIVEL_DE_USO</span>
              </span>
            </div>

            <ul className="relative grid grid-cols-1 gap-px overflow-hidden border border-slate-300 bg-slate-300 sm:grid-cols-2">
              <span
                aria-hidden
                className="animate-scan-x pointer-events-none absolute inset-0 z-10"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 40%, rgba(8,145,178,0.14) 50%, transparent 60%)',
                }}
              />
              {CORE.map((item, i) => (
                <li
                  key={item.name}
                  className="group relative flex items-center justify-between gap-4 bg-[#eef2f7] px-4 py-3 transition-colors hover:bg-white"
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[10px] tabular-nums text-slate-400 group-hover:text-cyan-700">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-sm text-slate-800">{item.name}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="sr-only">Nivel {item.level} de 5</span>
                    <span aria-hidden className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, s) => {
                        const filled = active && s < item.level;
                        const delay = reducedMotion ? 0 : i * 60 + s * 40;
                        return (
                          <span
                            key={s}
                            className={`h-1.5 w-2.5 ${
                              filled ? 'bg-cyan-600' : 'bg-slate-300'
                            }`}
                            style={{
                              transition: reducedMotion
                                ? 'none'
                                : 'background-color 320ms ease-out',
                              transitionDelay: `${delay}ms`,
                            }}
                          />
                        );
                      })}
                    </span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mb-3 mt-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
              <span className="flex items-center gap-2">
                <span className="text-cyan-700">◢</span>
                <span>Conocimientos</span>
              </span>
              <span className="text-slate-400">{EXTRA.length} técnicos</span>
            </div>

            <ul className="flex flex-wrap gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em]">
              {EXTRA.map((s) => (
                <li
                  key={s}
                  className="border border-slate-300 bg-white/60 px-2.5 py-1 text-slate-600 transition hover:border-cyan-600/60 hover:text-cyan-700"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <div className="relative border border-slate-300 bg-white/70 p-5 backdrop-blur-sm">
              <span aria-hidden className="absolute -left-px -top-px h-3 w-3 border-l border-t border-cyan-700" />
              <span aria-hidden className="absolute -right-px -top-px h-3 w-3 border-r border-t border-cyan-700" />
              <span aria-hidden className="absolute -bottom-px -left-px h-3 w-3 border-b border-l border-cyan-700" />
              <span aria-hidden className="absolute -bottom-px -right-px h-3 w-3 border-b border-r border-cyan-700" />

              <div className="flex items-center justify-between border-b border-slate-300 pb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                <span className="flex items-center gap-2">
                  <span className="text-cyan-700">◢</span>
                  <span>Herramientas</span>
                </span>
                <span className="text-slate-500">{TOOLS.length}</span>
              </div>

              <ul className="mt-4 grid grid-cols-2 gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-slate-600">
                {TOOLS.map((t) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <span className="h-1 w-1 shrink-0 bg-cyan-700/70" />
                    <span className="truncate">{t}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 border-t border-slate-300 pt-4">
                <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                  Certificaciones
                </div>
                <ul className="space-y-1.5 text-xs leading-snug text-slate-600">
                  {CERTS.map((c) => (
                    <li key={c} className="flex gap-2">
                      <span aria-hidden className="mt-1.5 h-1 w-1 shrink-0 bg-amber-500/80" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-slate-300/60 pt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            {['FRONT', 'BACK', 'DATOS', 'NUBE', 'CALIDAD', 'OPERACIÓN'].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <span className="text-cyan-700">◢</span> {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}