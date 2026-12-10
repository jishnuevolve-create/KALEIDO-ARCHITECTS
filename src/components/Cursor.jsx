import { useEffect, useRef, useState } from 'react';
import { gsap } from '../motion/engine';

/**
 * A soft follower that becomes a "View" badge over project imagery.
 * Mouse / trackpad only; touch devices never see it.
 */
export default function Cursor() {
  const dot = useRef(null);
  const [label, setLabel] = useState('');
  const [enabled] = useState(
    () => window.matchMedia('(pointer: fine)').matches && window.matchMedia('(prefers-reduced-motion: no-preference)').matches,
  );

  useEffect(() => {
    if (!enabled) return;
    const el = dot.current;
    const x = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3' });
    const y = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3' });
    const move = (e) => {
      x(e.clientX);
      y(e.clientY);
      const target = e.target.closest?.('[data-cursor]');
      setLabel(target ? target.dataset.cursor : '');
    };
    const leave = () => setLabel('');
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div
      ref={dot}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] -translate-x-1/2 -translate-y-1/2"
      style={{ willChange: 'transform' }}
    >
      <div
        className={`grid place-items-center rounded-full bg-paper text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ink shadow-xl transition-[width,height,opacity] duration-500 ease-[var(--ease-soft)] ${
          label ? 'size-24 opacity-100' : 'size-0 opacity-0'
        }`}
      >
        {label}
      </div>
    </div>
  );
}
