import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import Img from './Img';
import { lockScroll } from '../motion/engine';

/** Full-screen gallery for one project. Arrow keys / swipe to browse, Esc to close. */
export default function Lightbox({ project, onClose }) {
  const dialog = useRef(null);
  const [i, setI] = useState(0);
  const touch = useRef(null);
  const count = project.images.length;

  useEffect(() => {
    const d = dialog.current;
    d?.showModal();
    lockScroll(true);
    return () => lockScroll(false);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') setI((v) => (v + 1) % count);
      if (e.key === 'ArrowLeft') setI((v) => (v - 1 + count) % count);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [count]);

  const go = (d) => setI((v) => (v + d + count) % count);

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
      aria-labelledby="lightbox-title"
      data-lenis-prevent
      className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-ink/95 p-0 text-paper backdrop:bg-ink/80"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-paper/60">
              {project.category}
              {project.location ? ` · ${project.location}` : ''}
              {project.year ? ` · ${project.year}` : ''}
            </p>
            <h2 id="lightbox-title" className="mt-1 text-xl sm:text-2xl">
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => dialog.current.close()}
            className="grid size-11 shrink-0 place-items-center rounded-full border border-white/20 hover:bg-white/10"
            aria-label="Close gallery"
            autoFocus
          >
            <X className="size-5" />
          </button>
        </div>

        <div
          className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20"
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touch.current == null) return;
            const dx = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
            touch.current = null;
          }}
        >
          <Img
            key={project.images[i]}
            name={project.images[i]}
            alt={`${project.title} — photograph ${i + 1} of ${count}`}
            sizes="90vw"
            className="animate-rise max-h-full max-w-full rounded-2xl object-contain"
          />
          {count > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous photograph"
                className="absolute left-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-paper/10 backdrop-blur hover:bg-paper/20 sm:left-6"
              >
                <ArrowLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next photograph"
                className="absolute right-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-paper/10 backdrop-blur hover:bg-paper/20 sm:right-6"
              >
                <ArrowRight className="size-5" />
              </button>
            </>
          )}
        </div>

        <div className="flex items-center justify-center gap-2 overflow-x-auto px-5 py-4" role="group" aria-label="Choose photograph">
          {project.images.map((name, n) => (
            <button
              key={name}
              type="button"
              onClick={() => setI(n)}
              aria-label={`Show photograph ${n + 1}`}
              aria-current={n === i ? 'true' : undefined}
              className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg transition ${n === i ? 'ring-2 ring-paper' : 'opacity-50 hover:opacity-90'}`}
            >
              <Img name={name} alt="" sizes="80px" className="size-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}
