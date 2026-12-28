import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
export default function SmoothScroll() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const smoother = ScrollSmoother.create({ wrapper: '#smooth-wrapper', content: '#smooth-content', smooth: .8, effects: false, smoothTouch: 0 });
      const syncLock = () => { const locked = document.body.classList.contains('menu-open'); if (smoother.paused() !== locked) smoother.paused(locked); };
      const observer = new MutationObserver(syncLock);observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });syncLock();
      return () => { observer.disconnect(); smoother.kill(); };
    });
    return () => media.revert();
  }, []);
  useLayoutEffect(() => {
    let disposed = false, timer: ReturnType<typeof setTimeout> | undefined;
    const content = document.getElementById('smooth-content');
    let height: number | undefined;
    const refresh = () => {
      clearTimeout(timer);
      timer = setTimeout(() => { if (!disposed) ScrollTrigger.refresh(); }, 120);
    };
    // Refresh for a real layout change, not every lazy image load during a swipe.
    const observer = new ResizeObserver(([entry]) => {
      const next = entry.contentRect.height;
      if (height !== undefined && Math.abs(next - height) > 1) refresh();
      height = next;
    });
    if (content) observer.observe(content);
    document.fonts?.ready.then(() => { if (!disposed) refresh(); });
    ScrollSmoother.get()?.scrollTop(0);window.scrollTo({top:0,behavior:'instant'});
    const frame = requestAnimationFrame(refresh);
    return () => { disposed=true;clearTimeout(timer);cancelAnimationFrame(frame);observer.disconnect(); };
  }, [pathname]);
  return null;
}
