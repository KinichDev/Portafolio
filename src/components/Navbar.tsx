import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import cvPdf from '../assets/pdf/CV Leonardo Kinich - Desarrollo Web.pdf?url';
import { CvModal } from './CvModal'; 

type NavItem =
  | { kind: 'link'; index: string; label: string; href: string }
  | { kind: 'external'; index: string; label: string; href: string }
  | { kind: 'cv'; index: string; label: string; accent?: boolean };

const NAV_ITEMS: NavItem[] = [
  { kind: 'link', index: '01', label: 'Proyectos', href: '#proyectos' },
  { kind: 'link', index: '02', label: 'Sobre mí', href: '#sobre-mi' },
];

const MORE_ITEMS: NavItem[] = [
  { kind: 'link', index: '03', label: 'Stack tecnológico', href: '#habilidades' },
  { kind: 'external', index: '04', label: 'GitHub', href: 'https://github.com/kinichdev' },
  { kind: 'cv', index: '05', label: 'CV', accent: true },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);

  const dropdownRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!dropdownOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [dropdownOpen]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const openCv = () => {
    setCvOpen(true);
    setDropdownOpen(false);
    setMobileOpen(false);
  };

  const renderDesktopItem = (item: NavItem) => {
    const accent = item.kind === 'cv' && item.accent;
    const baseClass = `group flex items-center justify-between gap-3 px-2.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition hover:bg-slate-900/80 ${
      accent ? 'text-cyan-300' : 'text-slate-400 hover:text-white'
    }`;

    const content = (
      <>
        <span className="flex items-center gap-2.5">
          <span className="text-[9px] tabular-nums text-slate-700 group-hover:text-cyan-400">
            {item.index}
          </span>
          {item.label}
        </span>
        {item.kind === 'external' && (
          <svg className="h-3 w-3 text-slate-600 group-hover:text-cyan-400" viewBox="0 0 12 12" fill="none" aria-hidden>
            <path d="M3 9l6-6M5 3h4v4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        )}
      </>
    );

    if (item.kind === 'cv') {
      return (
        <button
          key={item.index}
          type="button"
          onClick={openCv}
          className={`${baseClass} w-full text-left`}
        >
          {content}
        </button>
      );
    }

    return (
      <a
        key={item.index}
        href={item.href}
        {...(item.kind === 'external' ? { target: '_blank', rel: 'noreferrer' } : {})}
        className={baseClass}
      >
        {content}
      </a>
    );
  };

  const renderMobileItem = (item: NavItem) => {
    const accent = item.kind === 'cv' && item.accent;
    const cls = `flex w-full items-center gap-3 border-b border-slate-800/60 py-2.5 text-left font-mono text-[11px] uppercase tracking-[0.18em] transition ${
      accent ? 'text-cyan-300' : 'text-slate-400 hover:text-white'
    }`;

    const content = (
      <>
        <span className="text-[9px] tabular-nums text-slate-700">{item.index}</span>
        {item.label}
      </>
    );

    if (item.kind === 'cv') {
      return (
        <button
          key={item.index}
          type="button"
          onClick={openCv}
          className={cls}
        >
          {content}
        </button>
      );
    }

    return (
      <a
        key={item.index}
        href={item.href}
        onClick={() => setMobileOpen(false)}
        {...(item.kind === 'external' ? { target: '_blank', rel: 'noreferrer' } : {})}
        className={cls}
      >
        {content}
      </a>
    );
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-[#05080d]/85 backdrop-blur-md">
      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
        <div aria-hidden className="h-px w-full bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />

        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
          <a
            href="#inicio"
            className="group flex items-center gap-2.5"
            aria-label="Inicio — Leonardo Kinich"
          >
            <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.22em] text-white">
              Kinich<span className="text-cyan-400">.dev</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) =>
              item.kind === 'cv' ? null : (
                <li key={item.index}>
                  <a
                    href={item.href}
                    className="group relative flex items-center gap-2 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400 transition hover:text-white"
                  >
                    <span className="text-[9px] tabular-nums text-slate-700 transition group-hover:text-cyan-400">
                      {item.index}
                    </span>
                    <span>{item.label}</span>
                    <span className="absolute bottom-1 left-4 right-4 h-px origin-left scale-x-0 bg-cyan-400/70 transition-transform duration-300 group-hover:scale-x-100" />
                  </a>
                </li>
              )
            )}

            <li className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                className="group flex items-center gap-2 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400 transition hover:text-white"
              >
                <span className="text-[9px] tabular-nums text-slate-700 transition group-hover:text-cyan-400">
                  06
                </span>
                <span>Más</span>
                <svg
                  className={`h-3 w-3 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180 text-cyan-400' : ''
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div
                className={`absolute right-0 mt-2 w-60 origin-top-right border border-slate-800 bg-[#070b12]/95 p-1.5 shadow-2xl shadow-black/60 backdrop-blur-md transition-all duration-150 ${
                  dropdownOpen
                    ? 'visible translate-y-0 opacity-100'
                    : 'invisible -translate-y-1 opacity-0'
                }`}
              >
                <span aria-hidden className="pointer-events-none absolute -left-px -top-px h-2.5 w-2.5 border-l border-t border-cyan-400/70" />
                <span aria-hidden className="pointer-events-none absolute -right-px -top-px h-2.5 w-2.5 border-r border-t border-cyan-400/70" />
                <span aria-hidden className="pointer-events-none absolute -bottom-px -left-px h-2.5 w-2.5 border-b border-l border-cyan-400/70" />
                <span aria-hidden className="pointer-events-none absolute -bottom-px -right-px h-2.5 w-2.5 border-b border-r border-cyan-400/70" />

                <div className="mb-1 border-b border-slate-800 px-2.5 pb-1.5 pt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-slate-600">
                  Recursos
                </div>

                {MORE_ITEMS.map(renderDesktopItem)}
              </div>
            </li>

            <li className="ml-3">
              <a
                href="#contacto"
                className="group inline-flex items-center gap-2 border border-cyan-400/70 bg-cyan-400/10 px-5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-400/20"
              >
                <span className="text-emerald-400">$</span>
                <span>Contactar</span>
              </a>
            </li>
          </ul>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center border border-slate-800 bg-slate-900/40 text-slate-300 transition hover:border-cyan-400/60 hover:text-cyan-300 md:hidden"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden>
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h10" />
              )}
            </svg>
          </button>
        </nav>

        <div
          id="mobile-nav"
          className={`overflow-hidden border-t border-slate-800 bg-[#05080d] transition-[max-height,opacity] duration-300 md:hidden ${
            mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="space-y-1 px-6 py-4">
            {[...NAV_ITEMS, ...MORE_ITEMS].map(renderMobileItem)}

            <a
              href="#contacto"
              onClick={() => setMobileOpen(false)}
              className="mt-4 flex items-center justify-center gap-2 border border-cyan-400/70 bg-cyan-400/10 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300 transition hover:bg-cyan-400/20"
            >
              <span className="text-emerald-400">$</span>
              <span>Contactar</span>
            </a>
          </div>
        </div>
      </header>
    </>
  );
}