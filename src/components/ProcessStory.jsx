import { useEffect, useRef, useState } from 'react';
import { ButterflyShape } from './GlobalButterflySwarm';

const steps = [
  ['01', 'Notice the potential', 'Start with the smallest useful question and understand the environment around it.'],
  ['02', 'Explore and gather', 'Move through the workflow, absorb constraints, and learn what the product needs to sustain.'],
  ['03', 'Build the transformation', 'Protect the core idea while structure, code, and interaction take their final shape.'],
  ['04', 'Release and learn', 'Put the product into real hands, observe how it behaves, and let evidence guide its next flight.'],
];

const MAX_BUTTERFLIES = 32;

function Butterfly({ index, count, onMultiply }) {
  const angle = index * 2.4;
  const distance = index === 0 ? 0 : Math.min(40, 14 + Math.sqrt(index) * 7);
  const left = 50 + Math.cos(angle) * distance;
  const top = 45 + Math.sin(angle) * distance * 0.72;
  const scale = Math.max(0.22, 1 / Math.pow(count, 0.36));

  return (
    <button
      type="button"
      className="butterfly-flight-unit"
      style={{
        '--butterfly-left': `${left}%`,
        '--butterfly-top': `${top}%`,
        '--butterfly-scale': scale,
        '--flight-delay': `${-(index % 8) * 0.42}s`,
        '--flight-duration': `${4.4 + (index % 5) * 0.35}s`,
      }}
      onClick={onMultiply}
      aria-label={`Multiply ${count} ${count === 1 ? 'butterfly' : 'butterflies'}`}
    >
      <ButterflyShape />
    </button>
  );
}

export function ProcessStory() {
  const [active, setActive] = useState(0);
  const [butterflyCount, setButterflyCount] = useState(1);
  const [butterfliesReleased, setButterfliesReleased] = useState(false);
  const [remainingButterflies, setRemainingButterflies] = useState(MAX_BUTTERFLIES);
  const refs = useRef([]);
  const hasReleased = useRef(false);

  const multiplyButterflies = () => {
    setButterflyCount((count) => Math.min(count * 2, MAX_BUTTERFLIES));
  };

  useEffect(() => {
    if (butterflyCount === MAX_BUTTERFLIES && !hasReleased.current) {
      hasReleased.current = true;
      setButterfliesReleased(true);
      setRemainingButterflies(MAX_BUTTERFLIES);
      window.dispatchEvent(new CustomEvent('butterflies:release'));
    }
  }, [butterflyCount]);

  useEffect(() => {
    const removeDeparted = (event) => {
      const amount = Number(event.detail?.amount) || 1;
      setRemainingButterflies((count) => Math.max(0, count - amount));
    };

    window.addEventListener('butterflies:departed', removeDeparted);
    return () => window.removeEventListener('butterflies:departed', removeDeparted);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(Number(visible.target.dataset.index));
    }, { threshold: [0.35, 0.6, 0.85], rootMargin: '-22% 0px -28%' });
    refs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="approach" className="process-band" data-active={active}>
      <div className="container process-head" data-reveal>
        <p className="section-kicker">How I work</p>
        <h2>Good products grow<br />through transformation.</h2>
      </div>
      <div className="container process-layout">
        <div className="process-steps">
          {steps.map(([number, title, text], index) => (
            <article
              key={number}
              ref={(node) => { refs.current[index] = node; }}
              data-index={index}
              className={active === index ? 'is-active' : ''}
            >
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="process-stage">
          <div className="butterfly-scene">
            <div className="sun-disc" />
            <div className="botanical-stem" />
            <div className="leaf leaf-one" />
            <div className="leaf leaf-two" />
            <div className="egg-cluster"><i /><i /><i /></div>
            <div className="caterpillar">
              {[0, 1, 2, 3, 4, 5].map((segment) => <i key={segment} />)}
              <b />
            </div>
            <div className="chrysalis"><i /><b /></div>
            <div className={`butterfly-swarm${butterfliesReleased ? ' is-released' : ''}`}>
              {Array.from({ length: butterfliesReleased ? remainingButterflies : butterflyCount }, (_, index) => (
                <Butterfly
                  key={index}
                  index={index}
                  count={butterflyCount}
                  onMultiply={multiplyButterflies}
                />
              ))}
            </div>
            {active === 3 && (
              <div className="swarm-count" aria-live="polite">
                {butterfliesReleased ? remainingButterflies : butterflyCount}
              </div>
            )}
            <div className="flight-trail" />
            <div className="lifecycle-labels">
              <span>Potential</span><span>Discovery</span><span>Formation</span><span>Release</span>
            </div>
          </div>
          <div className="process-counter">0{active + 1} / 04</div>
        </div>
      </div>
    </section>
  );
}
