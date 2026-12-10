/**
 * Motion engine: Lenis smooth scrolling driving GSAP ScrollTrigger, plus a set of
 * declarative scroll effects you opt into with data attributes:
 *
 *   data-split          heading lines rise out of a mask when scrolled into view
 *   data-words          paragraph words light up one by one as you scroll through
 *   data-parallax       element drifts vertically inside its (overflow-hidden) parent
 *   data-stagger        direct children cascade in
 *   data-scale-in       block grows from a framed inset to full bleed while scrolling
 *
 * Everything is wrapped in gsap.matchMedia so visitors who prefer reduced motion get
 * a static, fully visible page (and native scrolling).
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

let lenis = null;
export const getLenis = () => lenis;
export const MOTION_OK = '(prefers-reduced-motion: no-preference)';

/** Pause/resume page scrolling (menus, dialogs). */
export function lockScroll(locked) {
  if (lenis) locked ? lenis.stop() : lenis.start();
  document.documentElement.style.overflow = locked ? 'hidden' : '';
}

export function initSmoothScroll() {
  if (!window.matchMedia(MOTION_OK).matches) return () => {};
  lenis = new Lenis({
    lerp: 0.1,
    wheelMultiplier: 1,
    anchors: { offset: -84 },
  });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time) => lenis?.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(tick);
    lenis?.destroy();
    lenis = null;
  };
}

/** Scroll to a section, smoothly when allowed. */
export function scrollToTarget(selector) {
  const el = document.querySelector(selector);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -84 });
  else el.scrollIntoView({ block: 'start' });
}

/** Wire up every data-attribute effect inside `root`. Returns a cleanup fn. */
export function initScrollEffects(root = document) {
  const mm = gsap.matchMedia();

  mm.add(MOTION_OK, () => {
    // Reading-progress bar.
    const bar = document.querySelector('[data-progress]');
    if (bar) {
      gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
    }

    // Masked line reveals for headings.
    root.querySelectorAll('[data-split]').forEach((el) => {
      SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'split-line',
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.lines, {
            yPercent: 110,
            duration: 1.1,
            ease: 'expo.out',
            stagger: 0.09,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          });
        },
      });
    });

    // Word-by-word highlight, scrubbed to scroll.
    root.querySelectorAll('[data-words]').forEach((el) => {
      SplitText.create(el, {
        type: 'words',
        autoSplit: true,
        onSplit(self) {
          return gsap.fromTo(
            self.words,
            { opacity: 0.16 },
            {
              opacity: 1,
              ease: 'none',
              stagger: 0.1,
              scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
            },
          );
        },
      });
    });

    // Parallax drift inside a clipping parent.
    root.querySelectorAll('[data-parallax]').forEach((el) => {
      const amount = parseFloat(el.dataset.parallax) || 10;
      gsap.fromTo(
        el,
        { yPercent: -amount, scale: 1 + amount / 50 },
        {
          yPercent: amount,
          scale: 1 + amount / 50,
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    });

    // Cascading children.
    root.querySelectorAll('[data-stagger]').forEach((el) => {
      gsap.from(el.children, {
        y: 70,
        opacity: 0,
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.12,
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      });
    });

    // Giant footer wordmark letters rise as the page ends.
    root.querySelectorAll('[data-footer-mark]').forEach((el) => {
      SplitText.create(el, {
        type: 'chars',
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.chars, {
            yPercent: 60,
            opacity: 0,
            ease: 'none',
            stagger: 0.06,
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom bottom', scrub: true },
          });
        },
      });
    });

    // Framed block expands to full width.
    root.querySelectorAll('[data-scale-in]').forEach((el) => {
      gsap.fromTo(
        el,
        { clipPath: 'inset(0% 7% 0% 7% round 2rem)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 2rem)',
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 30%', scrub: true },
        },
      );
    });
  });

  // Let ScrollTrigger re-measure once webfonts and images settle.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });

  return () => mm.revert();
}

export { gsap, ScrollTrigger, SplitText };
