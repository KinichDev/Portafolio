'use client';

import { useEffect, useState } from 'react';
import { CvModal } from './CvModal';

type Channel = {
  k: string;
  v: string;
  href: string;
  external?: boolean;
  copy?: string;
  hint?: string;
};

const CHANNELS: Channel[] = [
  {
    k: 'EMAIL',
    v: 'kinich.development@gmail.com',
    href: 'mailto:kinich.development@gmail.com',
    copy: 'kinich.development@gmail.com',
    hint: 'Canal principal',
  },
  {
    k: 'TELÉFONO',
    v: '81 3101 0497',
    href: 'tel:+528131010497',
    copy: '8131010497',
    hint: 'Lun–Vie · 09:00–19:00 CDMX',
  },
  {
    k: 'LINKEDIN',
    v: 'leonardo-kinich',
    href: 'https://linkedin.com/in/leonardo-kinich-7a22902a9/',
    external: true,
  },
  {
    k: 'GITHUB',
    v: 'kinichdev',
    href: 'https://github.com/kinichdev',
    external: true,
  },
  {
    k: 'PORTAFOLIO',
    v: 'kinichdev.github.io/Portafolio',
    href: 'https://kinichdev.github.io/Portafolio',
    external: true,
  },
];

export function Contact() {
  const [copied, setCopied] = useState<string | null>(null);
  const [cvOpen, setCvOpen] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(null), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
    } catch {
      /* sin permisos de portapapeles: silencio */
    }
  };

  return (
    <section
      id="contacto"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#05080d] py-24 text-slate-200"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_70%,rgba(34,211,238,0.10),transparent_60%)]" />

        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(34,211,238,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.05) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            WebkitMaskImage: 'radial-gradient(ellipse 90% 70% at 50% 60%, black, transparent 85%)',
            maskImage: 'radial-gradient(ellipse 90% 70% at 50% 60%, black, transparent 85%)',
          }}
        />

        <div
          className="absolute inset-0 opacity-[0.1] mix-blend-overlay"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(255,255,255,0.15) 0px, rgba(255,255,255,0.15) 1px, transparent 1px, transparent 3px)',
          }}
        />

        <div className="absolute inset-x-0 top-0 h-px overflow-hidden bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent">
          <span
            aria-hidden
            className="animate-signal-sweep absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-cyan-200 to-transparent"
          />
        </div>
      </div>

      <span
        aria-hidden
        className="animate-bracket-pulse absolute left-6 top-6 h-4 w-4 border-l-2 border-t-2 border-cyan-400/60"
        style={{ transformOrigin: 'top left', animationDelay: '0ms' }}
      />
      <span
        aria-hidden
        className="animate-bracket-pulse absolute right-6 top-6 h-4 w-4 border-r-2 border-t-2 border-cyan-400/60"
        style={{ transformOrigin: 'top right', animationDelay: '400ms' }}
      />
      <span
        aria-hidden
        className="animate-bracket-pulse absolute bottom-6 left-6 h-4 w-4 border-b-2 border-l-2 border-cyan-400/60"
        style={{ transformOrigin: 'bottom left', animationDelay: '800ms' }}
      />
      <span
        aria-hidden
        className="animate-bracket-pulse absolute bottom-6 right-6 h-4 w-4 border-b-2 border-r-2 border-cyan-400/60"
        style={{ transformOrigin: 'bottom right', animationDelay: '1200ms' }}
      />

      <style>{`
        @keyframes radar {
          0%   { transform: scale(1);   opacity: 0.7; }
          100% { transform: scale(4);   opacity: 0; }
        }
        @keyframes signal-sweep {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(100vw); }
        }
        @keyframes bracket-pulse {
          0%, 100% { transform: scale(1);    opacity: 0.65; }
          50%      { transform: scale(1.18); opacity: 1; }
        }
        @keyframes blink {
          0%, 49%  { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        @keyframes shimmer {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        .animate-radar           { animation: radar 2.4s ease-out infinite; }
        .animate-signal-sweep    { animation: signal-sweep 4s ease-in-out infinite; }
        .animate-bracket-pulse   { animation: bracket-pulse 3s ease-in-out infinite; }
        .animate-blink           { animation: blink 1.2s step-end infinite; }
        .channel-row:hover .shimmer {
          animation: shimmer 0.9s ease-out;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-radar,
          .animate-signal-sweep,
          .animate-bracket-pulse,
          .animate-blink,
          .channel-row:hover .shimmer { animation: none; }
        }
      `}</style>

      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b border-slate-800 pb-6">
          <div>
            <div className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
              <span className="text-cyan-400">//</span>
              <span>Sección 04</span>
              <span className="text-slate-700">·</span>
              <span>Contacto</span>
            </div>
            <h2 className="max-w-2xl text-3xl font-black leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl">
              Construyamos tu próxima
              <br />
              <span className="text-cyan-400">torre de control</span>.
            </h2>
          </div>
          <p className="max-w-md font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
            <span className="text-slate-700">{'>'}</span> Abierto a oportunidades · CDMX
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl">
              Si tu operación necesita monitoreo, trazabilidad o herramientas que resistan el turno
              nocturno, <span className="font-semibold text-white">hablemos</span>. Respondo
              personalmente y con contexto técnico.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="mailto:kinich.development@gmail.com?subject=Colaboraci%C3%B3n"
                className="group inline-flex items-center gap-2 border border-cyan-400/70 bg-cyan-400/10 px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-400/20"
              >
                <span>Escribir correo</span>
                <svg
                  className="h-3.5 w-3.5 transition group-hover:translate-x-1"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden
                >
                  <path d="M2 8h10m0 0L8 4m4 4l-4 4" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </a>
              <button
                type="button"
                onClick={() => setCvOpen(true)}
                className="inline-flex items-center gap-2 border border-slate-800 bg-slate-900/40 px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-300 transition hover:border-slate-600 hover:text-white"
              >
                <span className="text-emerald-400">$</span>
                <span>Ver CV</span>
              </button>
            </div>

            <div className="mt-10 max-w-xl border-l-2 border-slate-800 pl-4 font-mono text-[11px] leading-relaxed text-slate-500">
              <span className="text-cyan-400">›</span> Canal preferido: email con asunto claro y
              contexto (empresa, rol, problema).
              <br />
              <span className="text-cyan-400">›</span> Zona horaria CDMX · disponibilidad remota,
              híbrida y presencial.
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative border border-slate-800 bg-slate-950/70 p-5 backdrop-blur-sm">
              <span
                aria-hidden
                className="animate-bracket-pulse absolute -left-px -top-px h-3 w-3 border-l border-t border-cyan-400"
                style={{ transformOrigin: 'top left', animationDelay: '0ms' }}
              />
              <span
                aria-hidden
                className="animate-bracket-pulse absolute -right-px -top-px h-3 w-3 border-r border-t border-cyan-400"
                style={{ transformOrigin: 'top right', animationDelay: '300ms' }}
              />
              <span
                aria-hidden
                className="animate-bracket-pulse absolute -bottom-px -left-px h-3 w-3 border-b border-l border-cyan-400"
                style={{ transformOrigin: 'bottom left', animationDelay: '600ms' }}
              />
              <span
                aria-hidden
                className="animate-bracket-pulse absolute -bottom-px -right-px h-3 w-3 border-b border-r border-cyan-400"
                style={{ transformOrigin: 'bottom right', animationDelay: '900ms' }}
              />

              <div className="flex items-center justify-between border-b border-slate-800 pb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                <span className="flex items-center gap-2">
                  <span className="text-cyan-400">◢</span>
                  <span>Canales directos</span>
                </span>
                <span className="text-slate-400">{CHANNELS.length}</span>
              </div>

              <ul className="mt-4 divide-y divide-slate-800/70">
                {CHANNELS.map((c) => {
                  const isCopied = copied === c.k;
                  return (
                    <li
                      key={c.k}
                      className="channel-row group relative flex items-center justify-between gap-3 overflow-hidden py-3"
                    >
                      <span
                        aria-hidden
                        className="shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-full bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent"
                      />

                      <div className="relative min-w-0">
                        <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-slate-600">
                          {c.k}
                        </div>
                        <a
                          href={c.href}
                          {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                          className="block truncate font-mono text-[12px] text-slate-300 transition hover:text-cyan-300"
                        >
                          {c.v}
                        </a>
                        {c.hint && (
                          <div className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-600">
                            {c.hint}
                            {c.k === 'EMAIL' && (
                              <span aria-hidden className="animate-blink ml-0.5 text-cyan-400">
                                ▍
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="relative flex shrink-0 items-center gap-1">
                        {c.copy && (
                          <button
                            type="button"
                            onClick={() => copy(c.copy!, c.k)}
                            className="border border-slate-800 bg-slate-900/40 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400 transition hover:border-cyan-400/60 hover:text-cyan-300"
                            aria-label={`Copiar ${c.k.toLowerCase()}`}
                          >
                            {isCopied ? 'copiado' : 'copiar'}
                          </button>
                        )}
                        <a
                          href={c.href}
                          {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                          className="flex h-6 w-6 items-center justify-center border border-slate-800 bg-slate-900/40 text-slate-400 transition hover:border-cyan-400/60 hover:text-cyan-300"
                          aria-label={`Abrir ${c.k.toLowerCase()}`}
                        >
                          <svg viewBox="0 0 12 12" fill="none" className="h-3 w-3" aria-hidden>
                            <path
                              d="M3 9l6-6M5 3h4v4"
                              stroke="currentColor"
                              strokeWidth="1.4"
                              strokeLinecap="round"
                            />
                          </svg>
                        </a>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 border-t border-slate-800 pt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-600">
                <div className="flex items-center justify-between">
                  <span>CDMX · UTC-6</span>
                  <span className="flex items-center gap-2 text-emerald-400">
                    <span className="relative inline-flex h-1.5 w-1.5 shrink-0 items-center justify-center">
                      <span
                        aria-hidden
                        className="animate-radar absolute inline-flex h-full w-full rounded-full bg-emerald-400"
                        style={{ animationDelay: '0s' }}
                      />
                      <span
                        aria-hidden
                        className="animate-radar absolute inline-flex h-full w-full rounded-full bg-emerald-400"
                        style={{ animationDelay: '1.2s' }}
                      />
                      <span
                        aria-hidden
                        className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]"
                      />
                    </span>
                    <span>Abierto a oportunidades</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/60 pt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-600">
          <span>Leonardo Kinich Luna Lugo · Desarrollador de software</span>
          <span className="flex items-center gap-1.5">
            <span className="text-cyan-400">◢</span> CDMX, México
          </span>
        </div>
      </div>
      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </section>
  );
}