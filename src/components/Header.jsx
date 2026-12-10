import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight, Phone } from 'lucide-react';
import Logo from './Logo';
import { nav, site } from '../data/site';
import { lockScroll, scrollToTarget } from '../motion/engine';
import { url } from '../lib/base';

export default function Header({ home = true }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#top');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the nav item for the section in view.
  useEffect(() => {
    if (!home) return;
    const sections = nav.map((n) => document.querySelector(n.href)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [home]);

  useEffect(() => {
    lockScroll(open);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const href = (h) => (home ? h : url(h));

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
        scrolled || open ? 'bg-paper/85 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div data-progress className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-moss" aria-hidden="true" />
      <div className="container-x flex h-[4.75rem] items-center justify-between gap-6">
        <a href={href('#top')} className="shrink-0" aria-label="Kaleido Architects — home">
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={href(item.href)}
                  aria-current={home && active === item.href ? 'true' : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-[0.88rem] font-medium transition-colors hover:text-ink ${
                    home && active === item.href ? 'text-ink' : 'text-stone'
                  }`}
                >
                  {item.label}
                  {home && active === item.href && (
                    <span className="absolute inset-x-3.5 -bottom-0.5 h-px bg-ink" aria-hidden="true" />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={href('#contact')} className="btn btn-dark hidden !min-h-11 !px-5 !text-[0.85rem] sm:inline-flex">
            Get a Free Quote <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line bg-shell lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
    </header>

      {/* Mobile menu: outside <header> so the header's backdrop-filter doesn't become its containing block */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-[4.75rem] z-40 bg-paper transition-[opacity,visibility] duration-400 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <nav aria-label="Mobile" className="container-x flex h-full flex-col pb-8 pt-6">
          <ul className="divide-y divide-line border-y border-line">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={href(item.href)}
                  onClick={(e) => {
                    if (!home) return setOpen(false);
                    e.preventDefault();
                    setOpen(false);
                    lockScroll(false);
                    scrollToTarget(item.href);
                  }}
                  className="flex items-center justify-between py-4 font-display text-[1.7rem]"
                >
                  {item.label}
                  <ArrowUpRight className="size-5 text-stone" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto grid gap-3">
            <a href={href('#contact')} onClick={() => setOpen(false)} className="btn btn-dark w-full">
              Get a Free Quote <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a href={site.phoneHref} className="btn btn-ghost w-full">
              <Phone className="size-4" aria-hidden="true" /> {site.phone}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
