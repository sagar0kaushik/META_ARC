import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Grid2X2 } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ThemeToggle from './ThemeToggle';
import sources from '../data/heroMaterialSources.json';

gsap.registerPlugin(ScrollTrigger);
const first = sources.findIndex(item => item.title === 'Fins Shingles');
const products = [...sources.slice(first), ...sources.slice(0, first)];
const count = products.length;
const number = (n: number) => String(n).padStart(2, '0');

export default function DesktopHero() {
  const hero = useRef<HTMLElement>(null);
  const catalog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const advance = (by: number) => setIndex(i => (i + by + count) % count);

  useEffect(() => {
    const panel = hero.current!;
    const stage = panel.parentElement!;
    const media = gsap.matchMedia();
    media.add('(min-width: 768px) and (min-height: 520px) and (prefers-reduced-motion: no-preference)', () => {
      // Counter the smooth wrapper's translation until the next section covers us.
      gsap.to(panel, {
        yPercent: 100, autoAlpha: 0, ease: 'none',
        scrollTrigger: { trigger: stage, start: 'top top', end: 'bottom top', scrub: true },
      });
    });
    media.add('(min-width: 768px)', () => {
      const keys = (event: KeyboardEvent) => {
        if (catalog.current?.open || event.altKey || event.ctrlKey || event.metaKey ||
            stage.getBoundingClientRect().bottom < innerHeight * 0.4) return;
        if (event.key === 'ArrowLeft') advance(-1);
        if (event.key === 'ArrowRight') advance(1);
      };
      window.addEventListener('keydown', keys);
      return () => {
        window.removeEventListener('keydown', keys);
        catalog.current?.close();
      };
    });
    return () => media.revert();
  }, []);

  function browse() {
    setLoaded(true);
    catalog.current?.showModal();
    requestAnimationFrame(() => catalog.current?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: 'center' }));
  }

  return <>
    <section ref={hero} className="folio">
      <header className="flex items-center justify-between">
        <Link to="/"><img src="/khomay-clad-white.png" alt="KHOMAY CLAD" width="792" height="132" /></Link>
        <ThemeToggle />
      </header>
      <div className="composition">
        <div>
          <h1>Façades<br />in <em>motion.</em></h1>
          <button className="hero-button is-solid browse" onClick={browse}><Grid2X2 size={16} />All products</button>
          <Link className="project-link" to="/projects">Explore projects <ArrowUpRight size={16} /></Link>
        </div>
        <button className="samples" aria-label="Show next product" onClick={() => advance(1)}>
          {[2, 1, 0].map(offset => {
            const item = products[(index + offset) % count];
            return <picture key={item.id}>
              <source media="(min-width: 768px)" srcSet={item.asset} />
              <img alt={offset ? '' : item.title} />
            </picture>;
          })}
        </button>
      </div>
      <div className="foot">
        <a href="#studio"><span>↓</span> Scroll to explore</a>
        <div id="finish" aria-live="polite">{number(index + 1)} / {count}　—　{products[index].title}</div>
        <div className="arrows">
          <button aria-label="Previous product" onClick={() => advance(-1)}>←</button>
          <button aria-label="Next product" onClick={() => advance(1)}>→</button>
        </div>
      </div>
    </section>
    <dialog id="catalog" ref={catalog} aria-label="All products" onClick={e => {
      if (e.target === e.currentTarget) e.currentTarget.close();
    }}>
      <header><h2>All products</h2><button aria-label="Close" onClick={() => catalog.current?.close()}>×</button></header>
      <div id="tiles">
        {loaded && products.map((item, i) => (
          <button key={item.id} aria-current={index === i} onClick={() => {
            setIndex(i);
            catalog.current?.close();
          }}>
            <img src={item.asset} alt="" />{item.title}
          </button>
        ))}
      </div>
    </dialog>
  </>;
}
