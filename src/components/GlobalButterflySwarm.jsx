import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

const SWARM_SIZE = 32;
const DEPARTURE_GROUP_SIZE = 2;
const DEPARTURE_INTERVAL = 50;

function buildHomes(origin) {
  const documentHeight = Math.max(document.documentElement.scrollHeight, window.innerHeight);
  const releaseLeft = origin?.left ?? window.scrollX + window.innerWidth / 2;
  const releaseTop = origin?.top ?? window.scrollY + window.innerHeight / 2;
  const textTargets = Array.from(document.querySelectorAll(
    'main h1 span, main h2, main h3, main p, main a, footer p',
  )).filter((element) => {
    const rect = element.getBoundingClientRect();
    return rect.width > 30 && rect.height > 10;
  });
  const linkedInTarget = document.querySelector('.nav-actions > a.icon-link');

  return Array.from({ length: SWARM_SIZE }, (_, index) => {
    const navTarget = index === 0 ? linkedInTarget : null;
    if (navTarget) {
      const rect = navTarget.getBoundingClientRect();
      return { fixed: true, left: rect.left + rect.width / 2, top: Math.max(14, rect.top - 3) };
    }

    if (index % 4 === 0 || textTargets.length === 0) {
      return {
        fixed: false,
        left: index % 8 === 0 ? 12 : window.innerWidth - 12,
        top: documentHeight * (0.08 + ((index * 0.173) % 0.84)),
      };
    }

    const target = textTargets[(index * 7) % textTargets.length];
    const rect = target.getBoundingClientRect();
    const horizontalPoint = 0.12 + ((index * 0.217) % 0.76);
    return {
      fixed: false,
      left: rect.left + window.scrollX + rect.width * horizontalPoint,
      top: rect.top + window.scrollY + Math.min(rect.height * 0.42, 28),
    };
  }).map((home) => ({
    ...home,
    releaseLeft: home.fixed ? releaseLeft - window.scrollX : releaseLeft,
    releaseTop: home.fixed ? releaseTop - window.scrollY : releaseTop,
  }));
}

export function ButterflyShape() {
  return (
    <span className="butterfly">
      <i className="wing wing-left-top" />
      <i className="wing wing-right-top" />
      <i className="wing wing-left-bottom" />
      <i className="wing wing-right-bottom" />
      <b className="butterfly-body" />
      <span className="antenna antenna-left" />
      <span className="antenna antenna-right" />
    </span>
  );
}

export function GlobalButterflySwarm() {
  const [released, setReleased] = useState(false);
  const [settled, setSettled] = useState(false);
  const [homes, setHomes] = useState([]);
  const [returning, setReturning] = useState(() => new Set());
  const [returned, setReturned] = useState(() => new Set());
  const [origin, setOrigin] = useState(null);
  const returnAnimations = useRef(new Map());
  const pointerPosition = useRef({ x: 0, y: 0 });
  const location = useLocation();

  useEffect(() => {
    const release = () => {
      const scene = document.querySelector('.butterfly-scene')?.getBoundingClientRect();
      setOrigin(scene ? {
        left: scene.left + window.scrollX + scene.width * 0.5,
        top: scene.top + window.scrollY + scene.height * 0.45,
      } : null);
      setReleased(true);
    };

    window.addEventListener('butterflies:release', release);
    return () => window.removeEventListener('butterflies:release', release);
  }, []);

  useEffect(() => {
    const trackPointer = (event) => {
      pointerPosition.current = { x: event.clientX, y: event.clientY };
    };

    window.addEventListener('pointermove', trackPointer, { passive: true });
    return () => window.removeEventListener('pointermove', trackPointer);
  }, []);

  useEffect(() => {
    if (!released) return undefined;

    const groupCount = Math.ceil(SWARM_SIZE / DEPARTURE_GROUP_SIZE);
    const timers = Array.from({ length: groupCount }, (_, groupIndex) => (
      window.setTimeout(() => {
        window.dispatchEvent(new CustomEvent('butterflies:departed', {
          detail: { amount: DEPARTURE_GROUP_SIZE },
        }));
      }, (groupIndex + 2) * DEPARTURE_INTERVAL)
    ));

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [released]);

  useEffect(() => {
    if (!released) return undefined;

    setSettled(false);
    const layoutFrame = requestAnimationFrame(() => {
      setHomes(buildHomes(origin));
      requestAnimationFrame(() => setSettled(true));
    });
    let resizeTimer = 0;
    const updateHomes = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => setHomes(buildHomes(origin)), 120);
    };

    window.addEventListener('resize', updateHomes, { passive: true });
    return () => {
      cancelAnimationFrame(layoutFrame);
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', updateHomes);
    };
  }, [released, location.pathname, origin]);

  useEffect(() => () => {
    returnAnimations.current.forEach((animation) => animation.cancel());
  }, []);

  const returnHome = (index, element) => {
    if (!origin || returning.has(index)) return;

    const rect = element.getBoundingClientRect();
    const startX = rect.left + rect.width / 2;
    const startY = rect.top + rect.height / 2;
    const pointerX = pointerPosition.current.x || window.innerWidth / 2;
    const pointerY = pointerPosition.current.y || window.innerHeight / 2;
    const cursorX = pointerX - startX;
    const cursorY = pointerY - startY;
    const deltaX = origin.left - window.scrollX - startX;
    const deltaY = origin.top - window.scrollY - startY;
    const orbitRadius = 32;
    const orbitDiagonal = orbitRadius * 0.707;
    const returnCurve = Math.max(-80, Math.min(80, (deltaX - cursorX) * 0.14));
    setReturning((current) => new Set(current).add(index));

    const animation = element.animate([
      { translate: '0 0', rotate: '0deg', opacity: 0.82, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      {
        offset: 0.24,
        translate: `${cursorX - orbitRadius}px ${cursorY}px`,
        rotate: '0deg',
        opacity: 0.96,
        easing: 'linear',
      },
      {
        offset: 0.29,
        translate: `${cursorX - orbitDiagonal}px ${cursorY - orbitDiagonal}px`,
        rotate: '22.5deg',
        opacity: 0.98,
        easing: 'linear',
      },
      {
        offset: 0.34,
        translate: `${cursorX}px ${cursorY - orbitRadius}px`,
        rotate: '45deg',
        opacity: 1,
        easing: 'linear',
      },
      {
        offset: 0.39,
        translate: `${cursorX + orbitDiagonal}px ${cursorY - orbitDiagonal}px`,
        rotate: '67.5deg',
        opacity: 1,
        easing: 'linear',
      },
      {
        offset: 0.44,
        translate: `${cursorX + orbitRadius}px ${cursorY}px`,
        rotate: '90deg',
        opacity: 1,
        easing: 'linear',
      },
      {
        offset: 0.49,
        translate: `${cursorX + orbitDiagonal}px ${cursorY + orbitDiagonal}px`,
        rotate: '112.5deg',
        opacity: 1,
        easing: 'linear',
      },
      {
        offset: 0.54,
        translate: `${cursorX}px ${cursorY + orbitRadius}px`,
        rotate: '135deg',
        opacity: 1,
        easing: 'linear',
      },
      {
        offset: 0.59,
        translate: `${cursorX - orbitDiagonal}px ${cursorY + orbitDiagonal}px`,
        rotate: '157.5deg',
        opacity: 0.99,
        easing: 'linear',
      },
      {
        offset: 0.64,
        translate: `${cursorX - orbitRadius}px ${cursorY}px`,
        rotate: '180deg',
        opacity: 0.98,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      {
        offset: 0.82,
        translate: `${cursorX + (deltaX - cursorX) * 0.58 + returnCurve}px ${cursorY + (deltaY - cursorY) * 0.58 - 30}px`,
        rotate: '95deg',
        opacity: 0.92,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      { translate: `${deltaX}px ${deltaY}px`, rotate: '0deg', opacity: 0 },
    ], {
      duration: 3100,
      easing: 'linear',
      fill: 'forwards',
    });

    returnAnimations.current.set(index, animation);
    animation.onfinish = () => {
      returnAnimations.current.delete(index);
      setReturned((current) => new Set(current).add(index));
    };
  };

  if (!released) return null;

  return (
    <div
      className={`global-butterfly-swarm${settled ? ' is-settled' : ''}`}
    >
      {homes.map((home, index) => {
        if (returned.has(index)) return null;
        return (
          <button
            type="button"
            className={`global-butterfly${home.fixed ? ' is-fixed' : ''}${returning.has(index) ? ' is-returning' : ''}`}
            key={index}
            onClick={(event) => returnHome(index, event.currentTarget)}
            aria-label="Return butterfly to the lifecycle scene"
            style={{
              '--home-left': `${home.left}px`,
              '--home-top': `${home.top}px`,
              '--release-left': `${home.releaseLeft}px`,
              '--release-top': `${home.releaseTop}px`,
              '--global-scale': 0.14 + (index % 4) * 0.018,
              '--release-delay': `${(Math.floor(index / DEPARTURE_GROUP_SIZE) + 1) * DEPARTURE_INTERVAL}ms`,
              '--flight-delay': `${-(index % 9) * 0.38}s`,
            }}
          >
            <ButterflyShape />
          </button>
        );
      })}
    </div>
  );
}
