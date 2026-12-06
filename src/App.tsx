import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const CaseStudyDetail = lazy(() => import('./pages/CaseStudyDetail'));

/** Scrolls to the requested section (hash / state) or to the top on route change. */
function ScrollManager() {
  const location = useLocation();
  useEffect(() => {
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo ?? location.hash.replace('#', '');
    if (target && target !== 'home') {
      // Pages are lazy-loaded: wait until the target element exists, then scroll to it
      let tries = 0;
      const id = window.setInterval(() => {
        const el = document.getElementById(target);
        if (el || ++tries > 60) {
          window.clearInterval(id);
          el?.scrollIntoView({ block: 'start' });
        }
      }, 25);
      return () => window.clearInterval(id);
    }
    window.scrollTo({ top: 0 });
  }, [location.key, location.hash, location.state]);
  return null;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollManager />
      <div className="flex min-h-screen flex-col">
        <Header />
        <main id="main" className="flex-1">
          <Suspense fallback={<div className="min-h-[70vh]" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/case-studies/:slug" element={<CaseStudyDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
