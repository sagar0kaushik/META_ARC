import ThemeToggle from './ThemeToggle';
import CurvedFacadeCarousel from './CurvedFacadeCarousel';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { heroCards } from '../data/heroMaterials';

const mobileHeroCards = heroCards.map((card, index) => ({ ...card, slug: `material-${index}` }));

// This hero is only shown below the md breakpoint. Render the swipeable material
// gallery in the HTML instead of inserting it (and shifting the page) on mount.
export default function CardFileHero() {
  return <section className="file-hero" aria-labelledby="file-hero-title">
    <div className="file-hero-masthead">
      <Link to="/" aria-label="KHOMAY CLAD home"><img src="/khomay-clad-white.png" alt="KHOMAY CLAD" width="792" height="132" /></Link>
      <span>Architectural elevation studio</span>
      <div className="flex items-center gap-3 justify-self-end">
        <Link to="/contact" className="file-hero-contact">Start a project <ArrowUpRight size={14} /></Link>
        <ThemeToggle />
      </div>
    </div>
    <div className="file-hero-intro">
      <h1 id="file-hero-title" className="file-hero-heading">Facades for<br /><span>every vision.</span></h1>
      <div className="file-hero-summary"><p>One studio for expressive metal facades,<br className="hidden sm:block" /> WPC systems and bespoke exterior surfaces.</p><span>Explore the material file below.</span></div>
    </div>
    <CurvedFacadeCarousel className="hero-material-orbit" items={mobileHeroCards} materialMode showNavigationHint={false} />
  </section>;
}
