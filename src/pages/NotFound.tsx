import { useEffect } from 'react';
import { SectionLink } from '../components/ui/SectionLink';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page not found | Kritika Bhachawat Jain';
  }, []);
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-[36px] font-extrabold text-navy sm:text-[44px] dark:text-white">This page does not exist.</h1>
      <p className="muted mt-3 max-w-md">The link may be out of date. The projects and case studies are all listed on the home page.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <SectionLink id="home" className="btn-primary">
          Go to home
        </SectionLink>
        <SectionLink id="projects" className="btn-secondary">
          View projects
        </SectionLink>
      </div>
    </section>
  );
}
