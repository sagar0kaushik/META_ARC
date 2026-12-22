import { useId, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export default function FooterPath() {
  const root = useRef<HTMLDivElement>(null);
  const id = `facade-path-${useId().replace(/:/g, '')}`;
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo('textPath', { attr: { startOffset: '-85%' } }, { attr: { startOffset: '0%' }, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 60%', scrub: .15, once: true, invalidateOnRefresh: true } });
      }, root);
      return () => ctx.revert();
    });
    return () => media.revert();
  }, []);
  return <div className="footer-path" ref={root}>
    <span className="footer-path-label">KHOMAY CLAD / Shaping the exterior</span>
    <svg className="footer-path-desktop" viewBox="0 0 1440 460" role="img" aria-label="Every line has purpose. Every surface, a new possibility. KHOMAY CLAD.">
      <defs><path id={id} d="M 60 335 C 180 330 190 115 360 125 S 650 350 810 255 S 1130 70 1380 155" /></defs>
      <text textLength="1250" lengthAdjust="spacingAndGlyphs"><textPath href={`#${id}`} startOffset="0%">Every line has purpose. Every surface, a new possibility. KHOMAY CLAD.</textPath></text>
    </svg>
    <svg className="footer-path-mobile" viewBox="0 0 400 420" role="img" aria-label="Every line has purpose. Every surface, a new possibility. KHOMAY CLAD.">
      <defs><path id={`${id}-mobile`} d="M 24 80 C 100 0 300 0 376 80 S 300 180 200 160 S 24 150 24 240 S 180 350 260 300 S 376 280 376 360" /></defs>
      <text textLength="900" lengthAdjust="spacingAndGlyphs"><textPath href={`#${id}-mobile`} startOffset="0%">Every line has purpose. Every surface, a new possibility. KHOMAY CLAD.</textPath></text>
    </svg>
    <div className="footer-path-bottom"><span>Designed with intent.</span><span>Built around your vision.</span></div>
  </div>;
}
