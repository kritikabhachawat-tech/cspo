import { Hero } from '../sections/Hero';
import { About } from '../sections/About';
import { Experience } from '../sections/Experience';
import { Skills } from '../sections/Skills';
import { Projects } from '../sections/Projects';
import { CaseStudies } from '../sections/CaseStudies';
import { Certifications, Education } from '../sections/Education';
import { usePageMeta } from '../hooks/usePageMeta';
import { site } from '../data/site';

export default function Home() {
  usePageMeta(site.title, site.description, '');
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <CaseStudies />
      <Education />
      <Certifications />
    </>
  );
}
