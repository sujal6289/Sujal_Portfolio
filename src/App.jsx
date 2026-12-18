import { useCallback, useEffect, useRef, useState } from 'react';
import Sidebar, { NAV } from './components/Sidebar';
import CommandPalette from './components/CommandPalette';
import { About, Experience, Projects, Skills, Achievements, Education, Contact, Footer } from './components/Sections';

function useTheme() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch { /* storage blocked */ }
  }, [isDark]);
  return [isDark, useCallback(() => setIsDark((d) => !d), [])];
}

/* Highlights the nav item for whichever section is in the upper part of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState(NAV[0].id);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-30% 0px -60% 0px' },
    );
    NAV.forEach(({ id }) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  return active;
}

export default function App() {
  const [isDark, toggleTheme] = useTheme();
  const active = useActiveSection();
  const [palette, setPalette] = useState(false);
  const spot = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette((p) => !p); }
    };
    const onMove = (e) => {
      spot.current?.style.setProperty('--x', `${e.clientX}px`);
      spot.current?.style.setProperty('--y', `${e.clientY}px`);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('pointermove', onMove); };
  }, []);

  return (
    <>
      <div ref={spot} className="spotlight pointer-events-none fixed inset-0 z-0 hidden lg:block" aria-hidden />
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-surface focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <div className="relative z-10 mx-auto min-h-screen max-w-screen-xl px-6 md:px-12 lg:px-24">
        <div className="lg:flex lg:justify-between lg:gap-12">
          <div className="lg:w-[44%]">
            <Sidebar active={active} isDark={isDark} toggleTheme={toggleTheme} openPalette={() => setPalette(true)} />
          </div>
          <main id="content" className="pt-20 lg:w-[54%] lg:py-20">
            <About />
            <Projects />
            <Experience />
            <Skills />
            <Achievements />
            <Education />
            <Contact />
            <Footer />
          </main>
        </div>
      </div>
      {palette && <CommandPalette onClose={() => setPalette(false)} toggleTheme={toggleTheme} />}
    </>
  );
}
