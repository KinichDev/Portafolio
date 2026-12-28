'use client';

import { useEffect, useState } from 'react';

const PROJECTS = [
  {
    index: '01',
    tag: 'Monitoreo · Telemetría',
    title: 'Sistema de captura para monitoreo activo de flota',
    description:
      'Formulario interactivo para monitoristas con geolocalización y telemetría integradas. Captura en vivo del estado de cada unidad y consolidación de eventos.',
    stack: ['Vanilla Js', 'PHP', 'API REST', 'SQL'],
    metric: { label: 'Flotilla', value: 'EN_VIVO' },
    accent: 'cyan',
    image:
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=900&q=80&auto=format&fit=crop',
    imageAlt: 'Camiones de carga circulando en carretera',
  },
  {
    index: '02',
    tag: 'Control operativo',
    title: 'Bitácora de recorridos, consumos y mantenimientos',
    description:
      'Registro unificado de rutas, cargas de diésel y servicios preventivos/correctivos. Trazabilidad completa por unidad y por operador.',
    stack: ['PHP', 'SQL', 'HTML/JS/CSS'],
    metric: { label: 'Registros/día', value: '120+' },
    accent: 'amber',
    image:
      'https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=900&q=80&auto=format&fit=crop',
    imageAlt: 'Mapa de rutas y navegación GPS sobre un dispositivo',
  },
  {
    index: '03',
    tag: 'IoT · Sensores',
    title: 'Programación de revisión de equipos GPS y sensores de combustible',
    description:
      'Alertas programadas sobre fallas en dispositivos GPS y sensores de nivel. Reducción de puntos ciegos en la telemetría de la flota.',
    stack: ['Node.js', 'API REST', 'SQL'],
    metric: { label: 'Cobertura', value: '98.4%' },
    accent: 'cyan',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=80&auto=format&fit=crop',
    imageAlt: 'Placa de circuito electrónico con microcontroladores',
  },
  {
    index: '04',
    tag: 'RRHH operativo',
    title: 'Evaluación de desempeño de personal',
    description:
      'Sistema de métricas y evaluación para monitoristas y operadores. Histórico, gráficos, comparativas por turno y reportes exportables.',
    stack: ['React', 'TypeScript', 'PostgreSQL'],
    metric: { label: 'Turnos', value: '3×7' },
    accent: 'emerald',
    image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80&auto=format&fit=crop',
    imageAlt: 'Equipo de trabajo reunido frente a una computadora',
  },
  {
    index: '05',
    tag: 'IA local',
    title: 'Chatbot IA con Ollama y DeepSeek R1',
    description:
      'Asistente local en el sistema de captura para consultas y asesoría rápida del monitorista. Modelos locales, sin dependencia de la nube.',
    stack: ['Ollama', 'DeepSeek R1', 'Node.js'],
    metric: { label: 'Privacidad', value: 'ON_PREM' },
    accent: 'amber',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&q=80&auto=format&fit=crop',
    imageAlt: 'Interfaz abstracta de inteligencia artificial',
  },
  {
    index: '06',
    tag: 'Logística · Cadena de frío',
    title: 'Centro de control y rendimiento de combustible',
    description:
      'Torre de control y monitoreo para SQUALogistics. Rendimiento de combustible en cadena de frío y control de llegada a tiempo (ETA).',
    stack: ['Angular', 'TypeScript', 'API REST'],
    metric: { label: 'SLA', value: '100%' },
    accent: 'cyan',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=900&q=80&auto=format&fit=crop',
    imageAlt: 'Camión de transporte de mercancía refrigerada',
  },
] as const;

const ACCENT: Record<
  'cyan' | 'amber' | 'emerald',
  { dot: string; text: string; border: string }
> = {
  cyan: { dot: 'bg-cyan-400', text: 'text-cyan-300', border: 'hover:border-cyan-400/60' },
  amber: { dot: 'bg-amber-400', text: 'text-amber-300', border: 'hover:border-amber-400/60' },
  emerald: { dot: 'bg-emerald-400', text: 'text-emerald-300', border: 'hover:border-emerald-400/60' },
};

type Project = (typeof PROJECTS)[number];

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

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [selected]);

  const paused = isPaused || selected !== null;

  return (
    <section
      id="proyectos"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#05080d] py-24 text-slate-200"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(34,211,238,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.04) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 30%, black, transparent 85%)',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 30%, black, transparent 85%)',
          }}
        />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .marquee-track {
          animation: marquee 50s linear infinite;
          will-change: transform;
        }
        .marquee-track[data-paused="true"] {
          animation-play-state: paused;
        }
        @keyframes modal-in {
          from { opacity: 0; transform: translateY(8px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        .modal-in { animation: modal-in 220ms ease-out; }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none; }
          .modal-in { animation: none; }
        }
      `}</style>

      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b border-slate-800 pb-6">
          <div>
            <div className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
              <span className="text-cyan-400">//</span>
              <span>Sección 01</span>
              <span className="text-slate-700">·</span>
              <span>Proyectos</span>
            </div>
            <h2 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">
              Sistemas en producción.
            </h2>
          </div>
          <p className="max-w-md font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
            <span className="text-slate-700">{'>'}</span> Operación real · flota · combustible ·
            cadena de frío
          </p>
        </div>

        {reducedMotion ? (
          <div className="grid grid-cols-1 gap-px border border-slate-800 bg-slate-800 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((p) => (
              <ProjectCard key={p.index} project={p} onOpen={() => setSelected(p)} />
            ))}
          </div>
        ) : (
          <div className="relative -mx-6">
            <div className="overflow-hidden">
              <div
                className="marquee-track flex gap-px bg-slate-800"
                data-paused={paused}
                style={{ width: 'max-content' }}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onFocusCapture={() => setIsPaused(true)}
                onBlurCapture={() => setIsPaused(false)}
              >
                {[...PROJECTS, ...PROJECTS].map((p, i) => (
                  <div key={`${p.index}-${i}`} className="w-[340px] shrink-0">
                    <ProjectCard
                      project={p}
                      onOpen={() => setSelected(p)}
                      duplicated={i >= PROJECTS.length}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#05080d] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#05080d] to-transparent" />
            <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-slate-600">
              Pasa el cursor para pausar · click en una tarjeta para ver detalle
            </p>
          </div>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-600">
          <span>
            <span className="text-cyan-400">◢</span> {PROJECTS.length} sistemas desplegados
          </span>
          <a
            href="https://github.com/kinichdev"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 border border-slate-800 bg-slate-900/40 px-4 py-2 text-slate-300 transition hover:border-cyan-400/60 hover:text-cyan-300"
          >
            <span>Repositorios</span>
            <svg
              className="h-3 w-3 transition group-hover:translate-x-0.5"
              viewBox="0 0 12 12"
              fill="none"
              aria-hidden
            >
              <path
                d="M3 9l6-6M5 3h4v4"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </a>
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}

function ProjectCard({
  project: p,
  onOpen,
  duplicated,
}: {
  project: Project;
  onOpen: () => void;
  duplicated?: boolean;
}) {
  const a = ACCENT[p.accent];
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-hidden={duplicated || undefined}
      tabIndex={duplicated ? -1 : undefined}
      className={`group relative flex h-full w-full flex-col border border-transparent bg-[#070b12] p-6 text-left transition-colors ${a.border} focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400`}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 h-2.5 w-2.5 border-l border-t border-transparent transition-colors group-hover:border-cyan-400"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-2.5 w-2.5 border-r border-t border-transparent transition-colors group-hover:border-cyan-400"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-transparent transition-colors group-hover:border-cyan-400"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r border-transparent transition-colors group-hover:border-cyan-400"
      />

      <div className="relative mb-5 aspect-video overflow-hidden border border-slate-800 bg-slate-900">
        <img
          src={p.image}
          alt={p.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070b12] via-[#070b12]/20 to-transparent" />
        <span
          className={`absolute bottom-2 left-2 flex items-center gap-1.5 border border-slate-700 bg-[#070b12]/90 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.18em] ${a.text}`}
        >
          <span className={`h-1.5 w-1.5 ${a.dot}`} />
          {p.tag}
        </span>
        <span className="absolute right-2 top-2 border border-slate-700 bg-[#070b12]/90 px-2 py-1 font-mono text-[10px] tabular-nums tracking-[0.22em] text-slate-500">
          PROJ_{p.index}
        </span>
      </div>

      <h3 className="mb-3 text-base font-semibold leading-snug text-white">{p.title}</h3>

      <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-slate-400">{p.description}</p>

      <ul className="mb-5 flex flex-wrap gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em]">
        {p.stack.map((s) => (
          <li key={s} className="border border-slate-800 bg-slate-900/40 px-2 py-1 text-slate-400">
            {s}
          </li>
        ))}
      </ul>

      <footer className="mt-auto flex items-center justify-between border-t border-slate-800 pt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-600">
        <span>{p.metric.label}</span>
        <span className={`tabular-nums ${a.text}`}>{p.metric.value}</span>
      </footer>
    </button>
  );
}

function ProjectModal({
  project: p,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const a = ACCENT[p.accent];
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={`project-modal-title-${p.index}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div className="absolute inset-0 bg-black/85 backdrop-blur-sm" onClick={onClose} aria-hidden />

      <div className="modal-in relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-slate-700 bg-[#070b12] shadow-2xl">
        <div className="relative aspect-video overflow-hidden">
          <img src={p.image} alt={p.imageAlt} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070b12] via-[#070b12]/30 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-slate-700 bg-[#070b12]/90 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden>
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="mb-3 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
            <span className="text-slate-600">PROJ_{p.index}</span>
            <span className="h-px flex-1 bg-slate-800" />
            <span className={`flex items-center gap-1.5 ${a.text}`}>
              <span className={`h-1.5 w-1.5 ${a.dot}`} />
              {p.tag}
            </span>
          </div>

          <h3
            id={`project-modal-title-${p.index}`}
            className="mb-4 text-2xl font-black leading-tight text-white sm:text-3xl"
          >
            {p.title}
          </h3>

          <p className="mb-6 text-sm leading-relaxed text-slate-300 sm:text-base">
            {p.description}
          </p>

          <div className="mb-6">
            <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
              Stack
            </div>
            <ul className="flex flex-wrap gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em]">
              {p.stack.map((s) => (
                <li
                  key={s}
                  className="border border-slate-800 bg-slate-900/40 px-2 py-1 text-slate-300"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between border-t border-slate-800 pt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
            <span>{p.metric.label}</span>
            <span className={`tabular-nums ${a.text}`}>{p.metric.value}</span>
          </div>
        </div>
      </div>
    </div>
  );
}