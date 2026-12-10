import { Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo';
import SocialIcons from './SocialIcons';
import { nav, services, site } from '../data/site';
import { url } from '../lib/base';

export default function Footer({ home = true }) {
  const href = (h) => (home ? h : url(h));
  return (
    <footer className="bg-ink pt-20 text-paper">
      <div className="container-x">
        <div className="grid gap-12 border-b border-white/10 pb-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href={href('#top')} aria-label="Kaleido Architects — back to top">
              <Logo light />
            </a>
            <p className="mt-6 max-w-sm text-[0.92rem] leading-relaxed text-paper/60">
              An architecture and interior design studio in Malappuram, Kerala — specialising in modern residential and
              creative commercial design.
            </p>
            <SocialIcons className="mt-7" />
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-paper/45">Explore</h2>
            <ul className="mt-5 space-y-3 text-[0.92rem]">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={href(n.href)} className="text-paper/75 transition hover:text-paper">{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-paper/45">Services</h2>
            <ul className="mt-5 space-y-3 text-[0.92rem]">
              {services.map((s) => (
                <li key={s.no}>
                  <a href={href('#services')} className="text-paper/75 transition hover:text-paper">{s.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <address className="not-italic lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-paper/45">Contact</h2>
            <ul className="mt-5 space-y-4 text-[0.92rem]">
              <li>
                <a href={site.phoneHref} className="flex gap-3 text-paper/75 hover:text-paper">
                  <Phone className="mt-0.5 size-4 shrink-0 text-sand" aria-hidden="true" /> {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex gap-3 break-all text-paper/75 hover:text-paper">
                  <Mail className="mt-0.5 size-4 shrink-0 text-sand" aria-hidden="true" /> {site.email}
                </a>
              </li>
              <li>
                <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 text-paper/75 hover:text-paper">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-sand" aria-hidden="true" /> {site.address}
                </a>
              </li>
            </ul>
          </address>
        </div>

        <p
          aria-hidden="true"
          data-footer-mark
          className="select-none overflow-hidden whitespace-nowrap pt-10 text-center font-sans text-[clamp(3.5rem,17vw,15rem)] font-medium leading-[0.85] tracking-[0.18em] text-paper/[0.07]"
        >
          K<span className="text-moss-soft/40">Λ</span>LEIDO
        </p>
        <div className="flex flex-col gap-4 pb-24 pt-8 text-xs text-paper/45 sm:flex-row sm:pb-8 sm:pr-20 sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Kaleido Architects. All rights reserved.</p>
          <ul className="flex gap-6">
            <li><a href={url('privacy-policy')} className="hover:text-paper">Privacy Policy</a></li>
            <li><a href={url('terms')} className="hover:text-paper">Terms &amp; Conditions</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
