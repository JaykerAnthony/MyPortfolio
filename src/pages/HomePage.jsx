import { ArrowDown, ArrowRight, Code2, Network, PanelsTopLeft, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { ProcessStory } from '../components/ProcessStory';
import { ProjectCard } from '../components/ProjectCard';
import { projects, services } from '../data/content';

const serviceIcons = [Code2, Network, PanelsTopLeft, Sparkles];

export function HomePage() {
  const [isAltPortrait, setIsAltPortrait] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isRolling, setIsRolling] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('red-black-mode', isDarkMode);
    return () => document.documentElement.classList.remove('red-black-mode');
  }, [isDarkMode]);

  const handlePortraitDoubleClick = () => {
    if (isRolling) return;
    window.dispatchEvent(new Event('portfolio:play-music'));
    const nextPortrait = !isAltPortrait;
    setIsRolling(true);
    window.setTimeout(() => setIsAltPortrait(nextPortrait), 650);
    window.setTimeout(() => setIsDarkMode(nextPortrait), 900);
    window.setTimeout(() => {
      setIsRolling(false);
    }, 1800);
  };

  return (
    <main id="main">
      <section id="top" className="hero-section">
        <div className="container hero-grid">
          <div className="hero-portrait" data-reveal>
            <figure className={isRolling ? 'is-rolling' : ''} onDoubleClick={handlePortraitDoubleClick}>
              <img src={isAltPortrait ? '/images/joshua-red-portrait.jpeg' : '/images/joshua-portrait.webp'} alt="Joshua Anthony portrait" />
            </figure>
          </div>
          <div className="hero-copy">
            <p className="hero-kicker" data-reveal>Product engineer & creative developer</p>
            <h1>
              <span>Software for</span>
              <span>systems that got</span>
              <span>complicated.</span>
            </h1>
            <p className="hero-intro" data-reveal>
              I turn distributed services, operational workflows, and ambitious interactive ideas into products people can understand and trust.
            </p>
            <div className="hero-actions" data-reveal>
              <a className="button button-primary" href="#contact">Start a conversation</a>
              <a className="text-link" href="#work">See selected work <ArrowDown /></a>
            </div>
          </div>
        </div>
        <div className="container proof-rail" data-reveal>
          <div><strong>Systems</strong><span>Service boundaries made explicit</span></div>
          <div><strong>Products</strong><span>Workflows designed around decisions</span></div>
          <div><strong>Experiences</strong><span>Motion and 3D with a clear purpose</span></div>
        </div>
      </section>

      <section id="work" className="work-section">
        <div className="container section-heading" data-reveal>
          <p className="section-kicker">Selected work</p>
          <h2>Complex underneath.<br />Clear where it matters.</h2>
          <p>Three projects spanning distributed systems, operational tooling, and cinematic interaction.</p>
        </div>
        <div className="container project-grid">
          {projects.map((project, index) => <ProjectCard key={project.slug} project={project} order={index} />)}
        </div>
      </section>

      <section id="services" className="services-band" data-cursor-light>
        <div className="container section-heading light" data-reveal>
          <p className="section-kicker">Ways to work together</p>
          <h2>Bring me the part<br />that refuses to simplify.</h2>
        </div>
        <div className="container service-grid">
          {services.map((service, index) => {
            const Icon = serviceIcons[index];
            return (
              <Link to={`/services/${service.slug}`} className="service-card" key={service.slug} data-reveal style={{ '--delay': `${index * 70}ms` }}>
                <span className="service-number">{service.index}</span>
                <Icon />
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
                <span className="service-link">How this works <ArrowRight /></span>
              </Link>
            );
          })}
        </div>
      </section>

      <ProcessStory />

      <Footer />
    </main>
  );
}
