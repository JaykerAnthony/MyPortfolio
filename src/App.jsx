import { Route, Routes } from 'react-router-dom';
import { CustomCursor } from './components/CustomCursor';
import { GlobalButterflySwarm } from './components/GlobalButterflySwarm';
import { MusicControl } from './components/MusicControl';
import { Navigation } from './components/Navigation';
import { PageProgress } from './components/PageProgress';
import { RevealObserver } from './components/RevealObserver';
import { ScrollManager } from './components/ScrollManager';
import { HomePage } from './pages/HomePage';
import { ProjectPage } from './pages/ProjectPage';
import { ServicePage } from './pages/ServicePage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <PageProgress />
      <Navigation />
      <ScrollManager />
      <RevealObserver />
      <CustomCursor />
      <GlobalButterflySwarm />
      <MusicControl />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/work/:slug" element={<ProjectPage />} />
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
