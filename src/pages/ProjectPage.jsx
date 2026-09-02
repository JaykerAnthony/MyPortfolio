import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { TransitionLink } from '../components/TransitionLink';
import { projects } from '../data/content';
import { NotFoundPage } from './NotFoundPage';

export function ProjectPage() {
  const { slug } = useParams();
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0) return <NotFoundPage />;
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <main id="main" className="detail-page">
      <header className="detail-hero">
        <div className="container detail-breadcrumb" data-reveal>
          <Link to="/#work"><ArrowLeft /> Selected work</Link>
          <span>{project.index} / 03</span>
        </div>
        <div className="container detail-title" data-reveal>
          <p>{project.category}</p>
          <h1>{project.title}</h1>
          <div>
            <p>{project.summary}</p>
            <dl>
              <div><dt>Role</dt><dd>{project.role}</dd></div>
              <div><dt>Stack</dt><dd>{project.tags.join(', ')}</dd></div>
            </dl>
          </div>
        </div>
        <div className="container detail-cover">
          <img src={project.cover} alt="" style={{ viewTransitionName: 'case-hero' }} />
        </div>
      </header>

      <nav className="detail-toc" aria-label="Case-study sections">
        <div className="container">
          <a href="#overview">Overview</a>
          <a href="#approach-detail">Approach</a>
          <a href="#outcome">Outcome</a>
        </div>
      </nav>

      <section id="overview" className="case-section">
        <div className="container case-two-col">
          <p className="section-kicker" data-reveal>01 / The challenge</p>
          <div data-reveal>
            <h2>The difficult part was not another screen.</h2>
            <p className="case-lead">{project.challenge}</p>
          </div>
        </div>
      </section>

      <section id="approach-detail" className="case-section case-section-tinted">
        <div className="container case-two-col">
          <p className="section-kicker" data-reveal>02 / The approach</p>
          <div>
            <h2 data-reveal>Make the system explain itself.</h2>
            <ol className="approach-list">
              {project.approach.map((item, itemIndex) => (
                <li key={item} data-reveal style={{ '--delay': `${itemIndex * 80}ms` }}>
                  <span>0{itemIndex + 1}</span><p>{item}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="outcome" className="case-section case-outcome" data-cursor-light>
        <div className="container case-two-col">
          <p className="section-kicker" data-reveal>03 / The outcome</p>
          <div data-reveal>
            <h2>A product that remains legible under pressure.</h2>
            <p className="case-lead">{project.outcome}</p>
            <div className="stat-grid">
              {project.stats.map(([value, label]) => <div key={value}><strong>{value}</strong><span>{label}</span></div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="next-project">
        <div className="container">
          <p>Continue reading</p>
          <TransitionLink to={`/work/${next.slug}`} imageSelector="img">
            <img src={next.cover} alt="" />
            <span><small>{next.category}</small><strong>{next.title}</strong></span>
            <ArrowRight />
          </TransitionLink>
        </div>
      </section>
      <Footer />
    </main>
  );
}
