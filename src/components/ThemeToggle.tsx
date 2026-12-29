import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

type Theme = 'light' | 'dark';
type ThemeTransition = { ready: Promise<void>; finished: Promise<void>; skipTransition: () => void };
let activeTransition: ThemeTransition | undefined;
let pendingTheme: Theme | undefined;
let revision = 0;

export default function ThemeToggle() {
  const [light, setLight] = useState(false);
  useEffect(() => {
    // The hero and the navbar each have a button, so both follow the attribute.
    const root = document.documentElement;
    const sync = () => setLight(root.dataset.theme === 'light');
    sync();
    const watch = new MutationObserver(sync);
    watch.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    return () => watch.disconnect();
  }, []);
  const toggle = (e: React.MouseEvent) => {
    const root = document.documentElement;
    const next: Theme = (pendingTheme ?? root.dataset.theme) === 'light' ? 'dark' : 'light';
    const id = ++revision;
    pendingTheme = next;
    activeTransition?.skipTransition();
    activeTransition = undefined;
    const apply = () => {
      if (id !== revision) return;
      root.dataset.theme = next;
      pendingTheme = undefined;
      try { localStorage.setItem('theme', next); } catch { /* storage can be blocked */ }
    };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => ThemeTransition };
    if (!doc.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply();
      return;
    }
    // Expand the new theme from the actual button to the farthest viewport corner.
    const box = e.currentTarget.getBoundingClientRect();
    const x = box.x + box.width / 2, y = box.y + box.height / 2;
    const radius = Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))) + 2;
    const transition = doc.startViewTransition(apply) as ThemeTransition;
    activeTransition = transition;
    transition.ready.then(() => {
      if (id !== revision) return;
      root.animate({
        clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
      }, {
        duration: 650, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'backwards',
        pseudoElement: '::view-transition-new(root)',
      });
    }).catch(() => { /* interrupted or unsupported animation: the theme still applies */ });
    transition.finished.catch(() => {}).finally(() => {
      if (activeTransition === transition) activeTransition = undefined;
    });
  };
  return (
    <button type="button" onClick={toggle} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}
      className="theme-toggle shrink-0 grid place-items-center w-10 h-10 rounded-full border border-white/20 text-[#F5F5F3] transition-transform hover:bg-white/10 active:scale-90">
      {light ? <Moon size={16} /> : <Sun size={16} />}
    </button>
  );
}
