const PROFILE_DATA = [
  { k: 'EDAD', v: '29 años' },
  { k: 'UBICACIÓN', v: 'CDMX, México' },
  { k: 'FORMACIÓN', v: 'Informática Administrativa' },
  { k: 'EXPERIENCIA', v: '11 años en transporte y logística' },
  { k: 'ROL', v: 'Desarrollador de software' },
];

const PRINCIPLES = [
  {
    n: '01',
    title: 'Contexto operativo',
    text: 'Entiendo el piso antes de escribir código: turnos, rutas, tiempos y excepciones reales.',
  },
  {
    n: '02',
    title: 'Entrega funcional',
    text: 'Sistemas que resuelven el día a día. Producción primero, demo después.',
  },
  {
    n: '03',
    title: 'Aprendizaje continuo',
    text: 'Nuevo stack, nuevas herramientas, nuevas formas de resolver. Siempre en movimiento.',
  },
];

const STACK_SECONDARY = [
  'Laravel', 'Vue.js', 'API REST', 'Microservicios', 'SOLID',
  'PostgreSQL', 'MongoDB', 'Go', 'Node.js', 'PHPUnit', 'Jest',
];

export function About() {
  return (
    <section
      id="sobre-mi"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#e7ecf2] py-24 text-slate-800"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(15,23,42,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.05) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, black, transparent 85%)',
            maskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, black, transparent 85%)',
          }}
        />
        <div className="animate-breathe absolute left-1/2 top-0 h-64 w-[680px] -translate-x-1/2 rounded-full bg-cyan-300/25 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#05080d]/25 via-[#05080d]/5 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-600/50 to-transparent" />
      </div>

      <svg
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-24 w-full"
        viewBox="0 0 1600 96"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="aboutPulse" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0891b2" stopOpacity="0" />
            <stop offset="50%" stopColor="#0891b2" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#0891b2" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          id="aboutRoute"
          d="M 0 72 L 280 72 L 320 32 L 440 32 L 480 72 L 760 72 L 800 24 L 940 24 L 980 72 L 1240 72 L 1280 36 L 1420 36 L 1460 72 L 1600 72"
          fill="none"
          stroke="url(#aboutPulse)"
          strokeWidth="1.5"
          strokeDasharray="8 6"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-28"
            dur="3s"
            repeatCount="indefinite"
          />
        </path>
        <circle r="3" fill="#0891b2" opacity="0.9">
          <animateMotion dur="8s" repeatCount="indefinite">
            <mpath href="#aboutRoute" />
          </animateMotion>
        </circle>
        <circle r="3" fill="#d97706" opacity="0.9">
          <animateMotion dur="8s" begin="4s" repeatCount="indefinite">
            <mpath href="#aboutRoute" />
          </animateMotion>
        </circle>
      </svg>

      <style>{`
        @keyframes breathe {
          0%, 100% { opacity: 0.55; }
          50%      { opacity: 0.95; }
        }
        @keyframes bracket {
          0%, 100% { opacity: 0.35; }
          50%      { opacity: 1; }
        }
        .animate-breathe  { animation: breathe 9s ease-in-out infinite; }
        .animate-bracket  { animation: bracket 3.6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .animate-breathe,
          .animate-bracket { animation: none; }
        }
      `}</style>

      <span aria-hidden className="animate-bracket absolute left-6 top-6 h-4 w-4 border-l-2 border-t-2 border-cyan-700/60" style={{ animationDelay: '0ms' }} />
      <span aria-hidden className="animate-bracket absolute right-6 top-6 h-4 w-4 border-r-2 border-t-2 border-cyan-700/60" style={{ animationDelay: '900ms' }} />
      <span aria-hidden className="animate-bracket absolute bottom-6 left-6 h-4 w-4 border-b-2 border-l-2 border-cyan-700/60" style={{ animationDelay: '1800ms' }} />
      <span aria-hidden className="animate-bracket absolute bottom-6 right-6 h-4 w-4 border-b-2 border-r-2 border-cyan-700/60" style={{ animationDelay: '2700ms' }} />

      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b border-slate-300 pb-6">
          <div>
            <div className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
              <span className="text-cyan-700">//</span>
              <span>Sección 02</span>
              <span className="text-slate-400">·</span>
              <span>Sobre mí</span>
            </div>
            <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl">
              Primero entiendo la operación,
              <br />
              después escribo el código.
            </h2>
          </div>
          <p className="max-w-md font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
            <span className="text-slate-400">{'>'}</span> 11 años en logística · desarrollo full stack
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-lg leading-relaxed text-slate-700 sm:text-xl">
              Desarrollador de software con{' '}
              <span className="font-semibold text-slate-900">
                11 años de experiencia en operaciones relacionadas al transporte y logística
              </span>
              . Construyo aplicaciones web con foco en monitoreo, telemetría y control operativo —
              sistemas que corren donde la operación no puede detenerse.
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600">
              Trabajo con HTML, CSS, JavaScript, TypeScript, PHP y SQL, con control de versiones en
              GitHub y herramientas de monitoreo y control para operaciones. Me muevo cómodo entre
              el front, la API y la base de datos cuando el problema lo exige.
            </p>

            <ul className="mt-10 grid grid-cols-1 gap-px border border-slate-300 bg-slate-300 sm:grid-cols-3">
              {PRINCIPLES.map((p) => (
                <li
                  key={p.n}
                  className="group relative bg-[#eef2f7] p-5 transition-colors hover:bg-white"
                >
                  <span
                    aria-hidden
                    className="absolute left-0 top-0 h-2 w-2 border-l border-t border-transparent transition-colors group-hover:border-cyan-700"
                  />
                  <span
                    aria-hidden
                    className="absolute bottom-0 right-0 h-2 w-2 border-b border-r border-transparent transition-colors group-hover:border-cyan-700"
                  />
                  <span className="mb-3 block font-mono text-[10px] tabular-nums tracking-[0.22em] text-slate-400">
                    P_{p.n}
                  </span>
                  <h3 className="mb-2 text-sm font-semibold text-slate-900">{p.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-600">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="relative border border-slate-300 bg-white/70 p-6 backdrop-blur-sm">
              <span aria-hidden className="animate-bracket absolute -left-px -top-px h-3 w-3 border-l border-t border-cyan-700" style={{ animationDelay: '0ms' }} />
              <span aria-hidden className="animate-bracket absolute -right-px -top-px h-3 w-3 border-r border-t border-cyan-700" style={{ animationDelay: '450ms' }} />
              <span aria-hidden className="animate-bracket absolute -bottom-px -left-px h-3 w-3 border-b border-l border-cyan-700" style={{ animationDelay: '900ms' }} />
              <span aria-hidden className="animate-bracket absolute -bottom-px -right-px h-3 w-3 border-b border-r border-cyan-700" style={{ animationDelay: '1350ms' }} />

              <div className="flex items-center justify-between border-b border-slate-300 pb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                <span className="flex items-center gap-2">
                  <span className="animate-breathe text-cyan-700">◢</span>
                  <span>Ficha</span>
                </span>
                <span className="text-slate-500">ID_01</span>
              </div>

              <dl className="mt-4 space-y-3 font-mono text-[11px]">
                {PROFILE_DATA.map((row) => (
                  <div key={row.k} className="flex items-baseline justify-between gap-3">
                    <dt className="shrink-0 text-slate-500">{row.k}</dt>
                    <dd className="flex items-baseline justify-end gap-2 text-right">
                      <span aria-hidden className="h-px w-6 shrink-0 bg-slate-300" />
                      <span className="text-slate-800">{row.v}</span>
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 border-t border-slate-300 pt-4">
                <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                  Formación
                </div>
                <ul className="space-y-1.5 text-sm leading-snug text-slate-700">
                  <li>Instituto de Educación Avanzada Plantel Prados</li>
                  <li className="text-slate-600">Mantenimiento a PC y Laptop · CECATI</li>
                  <li className="text-slate-600">Introducción al plan de negocios · CECATI</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-slate-300 pt-6">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
            <span className="text-cyan-700">◢</span> Conocimientos adicionales
          </div>
          <ul className="flex flex-wrap gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em]">
            {STACK_SECONDARY.map((s) => (
              <li
                key={s}
                className="border border-slate-300 bg-white/60 px-2.5 py-1 text-slate-600 transition hover:border-cyan-600/60 hover:text-cyan-700"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}