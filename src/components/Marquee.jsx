import { useLayoutEffect, useRef } from 'react';
import Img from './Img';
import { marquee } from '../data/site';
import { gsap, ScrollTrigger, MOTION_OK } from '../motion/engine';

/**
 * Two endless rows of project photos drifting in opposite directions.
 * Scrolling speeds them up, and scrolling back up reverses them.
 */
export default function Marquee() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const rows = [...root.current.querySelectorAll('[data-row]')];
      const loops = rows.map((row, i) =>
        gsap.fromTo(row, { xPercent: i % 2 ? -50 : 0 }, { xPercent: i % 2 ? 0 : -50, duration: 60, ease: 'none', repeat: -1 }),
      );
      let direction = 1;
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate(self) {
          if (self.direction !== direction) direction = self.direction;
          const boost = Math.min(6, 1 + Math.abs(self.getVelocity()) / 400);
          loops.forEach((t) => {
            gsap.to(t, { timeScale: boost * direction, duration: 0.2, overwrite: true });
            gsap.to(t, { timeScale: direction, duration: 1.4, delay: 0.25, overwrite: false });
          });
        },
      });
      return () => st.kill();
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-label="More photographs from our projects" className="overflow-hidden py-6">
      <div className="flex -rotate-2 flex-col gap-4 md:gap-5">
        {marquee.map((row, r) => (
          <div key={r} className="flex">
            {/* Content is duplicated so the loop is seamless. */}
            <ul data-row className="flex shrink-0 gap-4 pr-4 md:gap-5 md:pr-5">
              {[...row, ...row].map((name, i) => (
                <li
                  key={`${name}-${i}`}
                  aria-hidden={i >= row.length ? 'true' : undefined}
                  className={`shrink-0 overflow-hidden rounded-2xl ${r ? 'h-40 w-56 md:h-56 md:w-80' : 'h-48 w-40 md:h-72 md:w-56'}`}
                >
                  <Img name={name} alt={i >= row.length ? '' : 'Kaleido Architects project photograph'} sizes="320px" className="size-full object-cover" />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
