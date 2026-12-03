import { useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export function ScrollManager() {
  const location = useLocation();
  const navigate = useNavigate();
  const firstRender = useRef(true);

  useLayoutEffect(() => {
    window.history.scrollRestoration = 'manual';
    const isReload = firstRender.current && window.performance
      ?.getEntriesByType('navigation')?.[0]?.type === 'reload';
    firstRender.current = false;

    if (isReload && (location.pathname !== '/' || location.hash)) {
      navigate('/', { replace: true });
      return undefined;
    }

    if (isReload) window.scrollTo(0, 0);
    const frame = requestAnimationFrame(() => {
      if (isReload) {
        window.scrollTo(0, 0);
      } else if (location.hash) {
        document.querySelector(location.hash)?.scrollIntoView({ block: 'start' });
      } else {
        window.scrollTo(0, 0);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.hash, navigate]);

  return null;
}
