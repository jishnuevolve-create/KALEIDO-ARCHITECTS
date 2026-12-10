import { useEffect, useLayoutEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import Enquiry from './components/Enquiry';
import Testimonials from './components/Testimonials';
import FinalCta from './components/FinalCta';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import Showcase from './components/Showcase';
import Marquee from './components/Marquee';
import Cursor from './components/Cursor';
import { initScrollEffects, initSmoothScroll } from './motion/engine';
import LegalPage, { isLegalPath } from './components/LegalPage';
import { useReveal } from './hooks/useReveal';
import { routePath } from './lib/base';

export default function App() {
  const path = routePath();
  const legal = isLegalPath(path);
  useReveal();

  useLayoutEffect(() => {
    const stopScroll = initSmoothScroll();
    const stopEffects = initScrollEffects();
    return () => {
      stopEffects();
      stopScroll();
    };
  }, []);

  useEffect(() => {
    if (legal) document.title = `${path.includes('privacy') ? 'Privacy Policy' : 'Terms & Conditions'} | Kaleido Architects`;
  }, [legal, path]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <Header home={!legal} />
      {legal ? (
        <LegalPage path={path} />
      ) : (
        <main id="main">
          <Hero />
          <About />
          <Marquee />
          <Services />
          <Portfolio />
          <Showcase />
          <Testimonials />
          <Process />
          <Enquiry />
          <FinalCta />
        </main>
      )}
      <Footer home={!legal} />
      <FloatingActions />
      <Cursor />
    </>
  );
}
