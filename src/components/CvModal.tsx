'use client';

import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import cvPdf from '../assets/pdf/CV Leonardo Kinich - Desarrollo Web.pdf?url';

type Props = {
  open: boolean;
  onClose: () => void;
};

export function CvModal({ open, onClose }: Props) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => closeBtnRef.current?.focus());

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !modalRef.current) return;

      const focusables = modalRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="relative flex h-[90vh] w-full max-w-4xl flex-col border border-slate-800 bg-[#070b12] shadow-2xl shadow-black/80"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5">
          <span
            id="cv-modal-title"
            className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500"
          >
            CV — Leonardo Kinich
          </span>
          <div className="flex items-center gap-2">
            <a
              href={cvPdf}
              download="CV-Leonardo-Kinich.pdf"
              className="border border-slate-700 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400 transition hover:border-cyan-400/60 hover:text-cyan-300"
            >
              Descargar
            </a>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Cerrar CV"
              className="flex h-7 w-7 items-center justify-center border border-slate-700 text-slate-400 transition hover:border-cyan-400/60 hover:text-cyan-300"
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <iframe
          src={`${cvPdf}#view=FitH`}
          title="CV Leonardo Kinich"
          className="h-full w-full flex-1 bg-slate-950"
        />
      </div>
    </div>,
    document.body
  );
}