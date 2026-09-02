import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { services } from '../data/content';
import { NotFoundPage } from './NotFoundPage';

export function ServicePage() {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);
  if (!service) return <NotFoundPage />;

  return (
    <main id="main" className="service-page">
      <header className="service-hero" data-cursor-light>
        <div className="container">
          <Link to="/#services" className="back-link"><ArrowLeft /> Services</Link>
          <p>{service.index} / 04</p>
          <h1>{service.title}</h1>
          <p className="service-hero-summary">{service.summary}</p>
        </div>
      </header>

      <section className="service-situation">
        <div className="container case-two-col">
          <p className="section-kicker" data-reveal>The situation</p>
          <div data-reveal>
            <h2>You need enough reality to make the next decision.</h2>
            <p className="case-lead">The work starts by identifying the decision that is currently blocked. That keeps the engagement focused on evidence and working behavior rather than a pile of disconnected deliverables.</p>
          </div>
        </div>
      </section>

      <section className="service-steps">
        <div className="container">
          <div className="section-heading" data-reveal>
            <p className="section-kicker">How it works</p>
            <h2>Four deliberate steps.</h2>
          </div>
          <ol>
            {service.steps.map((step, index) => (
              <li key={step} data-reveal style={{ '--delay': `${index * 80}ms` }}>
                <span>0{index + 1}</span><h3>{step}</h3><p>Each stage produces something testable and makes the next tradeoff visible to the team.</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="service-deliverables">
        <div className="container case-two-col">
          <div data-reveal>
            <p className="section-kicker">What you leave with</p>
            <h2>Useful after the engagement ends.</h2>
          </div>
          <ul>
            {service.deliverables.map((item, index) => (
              <li key={item} data-reveal style={{ '--delay': `${index * 70}ms` }}><Check /><span>{item}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="service-cta" data-cursor-light>
        <div className="container">
          <p>Does this match the problem in front of you?</p>
          <a href="mailto:joshuajayakaranthony@gmail.com">Start a conversation <ArrowRight /></a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
