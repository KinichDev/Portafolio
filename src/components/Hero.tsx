export function Hero() {
  const domains = [
    "Monitoreo de flota",
    "Telemetría GPS",
    "Control de combustible",
    "Cadena de frío",
    "Puntualidad / ETA",
    "Bitácoras",
    "Mantenimiento",
    "Asistente IA local",
  ];

  const timeline = [
    { period: "2024—HOY", role: "Optimización de Monitoreo de flota", org: "Transportes Aldoli" },
    { period: "2024", role: "Full stack", org: "SQUALogistics" },
    { period: "2021—2023", role: "Analista de rendimientos", org: "Transportes Aldoli" },
    { period: "2020", role: "Front end", org: "Creathor Corp" },
  ];

  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[calc(100vh-73px)] items-center overflow-hidden bg-[#05080d] text-slate-200"
    >
      {/* ─── Fondo ─────────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20">
        <div className="animate-glow absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_30%,rgba(34,211,238,0.10),transparent_60%)]" />

        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(34,211,238,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.05) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            WebkitMaskImage: "radial-gradient(ellipse 90% 80% at 50% 40%, black, transparent 85%)",
            maskImage: "radial-gradient(ellipse 90% 80% at 50% 40%, black, transparent 85%)",
          }}
        />

        <div
          className="absolute inset-0 opacity-[0.12] mix-blend-overlay"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(255,255,255,0.15) 0px, rgba(255,255,255,0.15) 1px, transparent 1px, transparent 3px)",
          }}
        />

        <span className="absolute left-6 top-6 h-4 w-4 border-l-2 border-t-2 border-cyan-400/40" />
        <span className="absolute right-6 top-6 h-4 w-4 border-r-2 border-t-2 border-cyan-400/40" />
        <span className="absolute bottom-6 left-6 h-4 w-4 border-b-2 border-l-2 border-cyan-400/40" />
        <span className="absolute bottom-6 right-6 h-4 w-4 border-b-2 border-r-2 border-cyan-400/40" />
      </div>

      {/* ─── Ruta animada ──────────────────────────────────── */}
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
        viewBox="0 0 1600 900"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
            <stop offset="45%" stopColor="#22d3ee" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          id="heroRoute"
          d="M -50 720 Q 200 620, 500 660 T 1100 520 T 1650 620"
          fill="none"
          stroke="url(#routeGrad)"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-28"
            dur="2.4s"
            repeatCount="indefinite"
          />
        </path>

        <circle r="4" fill="#22d3ee" opacity="0.9">
          <animateMotion dur="9s" repeatCount="indefinite">
            <mpath href="#heroRoute" />
          </animateMotion>
        </circle>
        <circle r="4" fill="#fbbf24" opacity="0.9">
          <animateMotion dur="9s" begin="4.5s" repeatCount="indefinite">
            <mpath href="#heroRoute" />
          </animateMotion>
        </circle>
      </svg>

      <style>{`
        @keyframes glow {
          0%, 100% { opacity: 0.65; transform: scale(1); }
          50%      { opacity: 1;    transform: scale(1.04); }
        }
        .animate-glow { animation: glow 14s ease-in-out infinite; transform-origin: 50% 30%; }
        @media (prefers-reduced-motion: reduce) {
          .animate-glow { animation: none; }
        }
      `}</style>

      {/* ─── Contenido ─────────────────────────────────────── */}
      <div className="relative mx-auto w-full max-w-7xl px-6 py-14">
        {/* Barra de contacto */}
        <div className="mb-14 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-slate-800 pb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-slate-300">Leonardo Kinich Luna Lugo</span>
            <span className="text-slate-700">/</span>
            <span>Desarrollador de software</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="https://wa.me/528131010497"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-cyan-300"
              aria-label="Abrir WhatsApp con el 81 3101 0497"
            >
              81 3101 0497
            </a>            <a
              href="mailto:kinich.development@gmail.com"
              className="normal-case tracking-normal transition hover:text-cyan-300"
            >
              kinich.development@gmail.com
            </a>
            <a
              href="https://kinichdev.github.io/Portafolio"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-cyan-300"
            >
              Portafolio ↗
            </a>
            <a
              href="https://linkedin.com/in/leonardo-kinich-7a22902a9/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-cyan-300"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        {/* Rejilla principal */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Columna izquierda */}
          <div className="lg:col-span-8">
            <div className="mb-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
              <span className="text-cyan-400">//</span>
              <span>Desarrollo de software</span>
              <span className="text-slate-700">·</span>
              <span>Operación logística</span>
              <span className="text-slate-700">·</span>
              <span>CDMX</span>
            </div>

            <h1 className="max-w-3xl text-4xl font-black leading-[0.98] tracking-tight text-white sm:text-5xl lg:text-6xl">
            <span className="text-cyan-400">Leonardo K. Luna</span>.
            <br />
            Construye la torre de control,
            <br />
            de tu operación.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Once años dentro de operaciones de transporte y logística me dieron el contexto; el desarrollo full
              stack me dio las herramientas. Hoy construyo sistemas de monitoreo, telemetría y
              control operativo para flotas que optimizan el rendimiento del personal administrativo.
            </p>

            <div className="mt-7 max-w-2xl space-y-1.5 font-mono text-sm leading-relaxed text-slate-400">
              <p>
              </p>
              <p>
                <span className="text-slate-700">{">"}</span> Full stack ·{" "}
                <span className="text-cyan-400">React</span> ·{" "}
                <span className="text-cyan-400">Angular</span> ·{" "}
                <span className="text-cyan-400">TypeScript</span> ·{" "}
                <span className="text-cyan-400">PHP</span> ·{" "}
                <span className="text-cyan-400">SQL</span> ·{" "}
                <span className="text-cyan-400">Laravel</span>
              </p>
              <p>
                <span className="text-slate-700">{">"}</span> Sistemas rápidos, observables y listos
                para producción
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#proyectos"
                className="group inline-flex items-center gap-2 border border-cyan-400/70 bg-cyan-400/10 px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-400/20"
              >
                <span>Ver proyectos</span>
                <svg
                  className="h-3.5 w-3.5 transition group-hover:translate-x-1"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden
                >
                  <path d="M2 8h10m0 0L8 4m4 4l-4 4" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </a>
              <a
                href="#contacto"
                className="inline-flex items-center gap-2 border border-slate-800 bg-slate-900/40 px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-300 transition hover:border-slate-600 hover:text-white"
              >
                <span className="text-emerald-400">$</span>
                <span>Hablemos</span>
              </a>
            </div>
          </div>

          {/* Columna derecha: panel de dominio operativo */}
          <div className="lg:col-span-4">
            <div className="relative border border-slate-800 bg-slate-950/70 p-5 backdrop-blur-sm">
              <span className="absolute -left-px -top-px h-3 w-3 border-l border-t border-cyan-400" />
              <span className="absolute -right-px -top-px h-3 w-3 border-r border-t border-cyan-400" />
              <span className="absolute -bottom-px -left-px h-3 w-3 border-b border-l border-cyan-400" />
              <span className="absolute -bottom-px -right-px h-3 w-3 border-b border-r border-cyan-400" />

              <div className="flex items-center justify-between border-b border-slate-800 pb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                <span className="flex items-center gap-2">
                  <span className="text-cyan-400">◢</span>
                  <span>Operación logística</span>
                </span>
                <span className="text-slate-400">11 años</span>
              </div>

              {/* Dominios */}
              <ul className="mt-4 grid grid-cols-2 gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400">
                {domains.map((d) => (
                  <li
                    key={d}
                    className="flex items-center gap-1.5 border border-slate-800/70 bg-slate-900/40 px-2 py-1.5"
                  >
                    <span className="h-1 w-1 shrink-0 bg-cyan-400/70" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              {/* Trayectoria */}
              <div className="mt-5 border-t border-slate-800 pt-4">
                <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                  Trayectoria
                </div>
                <ol className="space-y-2.5 font-mono text-[11px]">
                  {timeline.map((t) => (
                    <li key={`${t.period}-${t.org}`} className="flex gap-3">
                      <span className="w-[72px] shrink-0 tabular-nums text-cyan-400">
                        {t.period}
                      </span>
                      <span className="text-slate-300">
                        {t.role}
                        <span className="text-slate-600"> · </span>
                        <span className="text-slate-500">{t.org}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Formación */}
              <div className="mt-5 border-t border-slate-800 pt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                <span className="text-slate-600">Formación</span>{" "}
                <span className="text-slate-300">Informática Administrativa</span>
              </div>
            </div>
          </div>
        </div>

        {/* Ticker de dominios */}
        <div className="mt-14 border-t border-slate-800/60 pt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-600">
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            {["FLOTA", "GPS", "TELEMETRÍA", "COMBUSTIBLE", "CADENA_DE_FRÍO", "ETA", "BITÁCORAS"].map(
              (t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <span className="text-cyan-400">◢</span> {t}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}