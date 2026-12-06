import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Database, ExternalLink, ImageIcon, Info } from 'lucide-react';
import { getProject, projects } from '../data/projects';
import { BulletList, DetailLayout, DetailSection } from '../components/ui/DetailLayout';
import { StatusBadge } from '../components/ui/StatusBadge';
import { usePageMeta } from '../hooks/usePageMeta';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { slug = '' } = useParams();
  const project = getProject(slug);
  usePageMeta(
    project ? `${project.title} | Kritika Bhachawat Jain` : 'Page not found | Kritika Bhachawat Jain',
    project?.summary ?? 'This page could not be found.',
    project ? `projects/${project.slug}/` : '',
  );
  if (!project) return <NotFound />;

  const p = project;
  const done = p.status === 'Completed';
  const idx = projects.findIndex((x) => x.slug === p.slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  const sections = [
    { id: 'overview', label: 'Project Overview' },
    { id: 'problem', label: 'Business Problem' },
    { id: 'objective', label: 'Objective' },
    { id: 'dataset', label: 'Dataset' },
    { id: 'tools', label: 'Tools' },
    { id: 'methodology', label: 'Methodology' },
    { id: 'analysis', label: done ? 'Analysis' : 'Planned Analysis' },
    { id: 'findings', label: done ? 'Findings' : 'Hypotheses' },
    { id: 'recommendations', label: done ? 'Recommendations' : 'Expected Recommendations' },
    { id: 'screenshots', label: 'Screenshots' },
    { id: 'results', label: done ? 'Results' : 'Success Criteria' },
    { id: 'learnings', label: done ? 'Learnings' : 'Learning Goals' },
  ];
  const n = (id: string) => sections.findIndex((s) => s.id === id) + 1;
  const label = (id: string) => sections.find((s) => s.id === id)!.label;

  return (
    <DetailLayout
      backTo="projects"
      backLabel="All projects"
      toc={sections}
      header={
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display text-[15px] font-extrabold tabular-nums text-ink-muted dark:text-dk-muted">Project {p.number}</span>
            <StatusBadge status={p.status} />
            <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-brand dark:text-[#7AA2F7]">{p.category}</span>
          </div>
          <h1 className="mt-4 max-w-3xl text-[34px] font-extrabold leading-[1.1] text-navy sm:text-[42px] lg:text-[48px] dark:text-white">{p.title}</h1>
          <p className="muted mt-4 max-w-2xl text-[17px]">{p.summary}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {p.tools.map((t) => (
              <span key={t} className="chip bg-card dark:bg-dk-card">
                {t}
              </span>
            ))}
          </div>
          {p.repositoryUrl && (
            <a href={p.repositoryUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary mt-6">
              View source code <ExternalLink size={16} aria-hidden />
            </a>
          )}
        </motion.div>
      }
    >
      {!done && (
        <div className="mb-10 flex gap-3 rounded-card border border-brand/25 bg-brand-light px-4 py-3.5 text-[15px] text-navy-2 dark:border-brand/30 dark:bg-[#2563EB14] dark:text-dk-text">
          <Info size={18} className="mt-0.5 shrink-0 text-brand dark:text-[#7AA2F7]" aria-hidden />
          <p>
            This project is <strong>{p.status.toLowerCase()}</strong>. Sections 08–12 describe hypotheses, planned outputs and how success will be
            measured — they are not reported results.
          </p>
        </div>
      )}

      <DetailSection id="overview" index={n('overview')} title="Project Overview">
        <p>{p.overview}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.focus.map((f) => (
            <span key={f} className="chip text-[12px]">
              {f}
            </span>
          ))}
        </div>
      </DetailSection>

      <DetailSection id="problem" index={n('problem')} title="Business Problem">
        <p>{p.problem}</p>
      </DetailSection>

      <DetailSection id="objective" index={n('objective')} title="Objective">
        <p className="border-l-2 border-accent pl-4 font-medium text-navy dark:text-dk-text">{p.objective}</p>
      </DetailSection>

      <DetailSection id="dataset" index={n('dataset')} title="Dataset">
        <div className="card flex gap-4 p-5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-page text-navy dark:bg-dk-bg dark:text-dk-text">
            <Database size={18} aria-hidden />
          </span>
          <div className="text-[15px] sm:text-base">
            <p className="font-semibold text-navy dark:text-dk-text">{p.dataset.name}</p>
            <p className="muted mt-1">
              <span className="font-medium">Source:</span> {p.dataset.source}
            </p>
            <p className="muted">
              <span className="font-medium">Type:</span> {p.dataset.type}
            </p>
            {p.dataset.note && <p className="muted mt-2 text-[14px]">{p.dataset.note}</p>}
          </div>
        </div>
      </DetailSection>

      <DetailSection id="tools" index={n('tools')} title="Tools">
        <ul className="flex flex-wrap gap-2">
          {p.tools.map((t) => (
            <li key={t} className="rounded-lg border border-line bg-card px-3.5 py-2 text-[15px] font-semibold text-navy dark:border-dk-line dark:bg-dk-card dark:text-dk-text">
              {t}
            </li>
          ))}
        </ul>
      </DetailSection>

      <DetailSection id="methodology" index={n('methodology')} title="Methodology">
        <BulletList items={p.methodology} marker="number" />
      </DetailSection>

      <DetailSection id="analysis" index={n('analysis')} title={label('analysis')}>
        <BulletList items={p.analysis} />
      </DetailSection>

      <DetailSection id="findings" index={n('findings')} title={label('findings')}>
        <BulletList items={p.findings} />
      </DetailSection>

      <DetailSection id="recommendations" index={n('recommendations')} title={label('recommendations')}>
        <BulletList items={p.recommendations} marker="check" />
      </DetailSection>

      <DetailSection id="screenshots" index={n('screenshots')} title="Screenshots">
        {p.screenshots.length > 0 ? (
          <div className="grid gap-4">
            {p.screenshots.map((s) => (
              <figure key={s.src} className="card overflow-hidden">
                <img src={`${import.meta.env.BASE_URL}${s.src}`} alt={s.alt} loading="lazy" className="w-full" />
                <figcaption className="muted px-4 py-3 text-[14px]">{s.alt}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-card border border-dashed border-line bg-card px-6 py-12 text-center dark:border-dk-line dark:bg-dk-card">
            <ImageIcon size={26} className="text-ink-muted dark:text-dk-muted" aria-hidden />
            <p className="muted mt-3 max-w-sm text-[15px]">Screenshots will be added when the project is completed.</p>
          </div>
        )}
      </DetailSection>

      <DetailSection id="results" index={n('results')} title={label('results')}>
        <BulletList items={p.results} marker="check" />
      </DetailSection>

      <DetailSection id="learnings" index={n('learnings')} title={label('learnings')}>
        <BulletList items={p.learnings} />
      </DetailSection>

      <nav aria-label="More projects" className="mt-8 grid gap-3 sm:grid-cols-2">
        <Link to={`/projects/${prev.slug}/`} className="card group p-5 transition-shadow hover:shadow-lift">
          <span className="muted inline-flex items-center gap-1.5 text-[13px] font-medium">
            <ArrowLeft size={14} aria-hidden /> Previous
          </span>
          <p className="mt-1 font-semibold text-navy group-hover:text-brand dark:text-dk-text">{prev.title}</p>
        </Link>
        <Link to={`/projects/${next.slug}/`} className="card group p-5 text-right transition-shadow hover:shadow-lift">
          <span className="muted inline-flex items-center gap-1.5 text-[13px] font-medium">
            Next <ArrowRight size={14} aria-hidden />
          </span>
          <p className="mt-1 font-semibold text-navy group-hover:text-brand dark:text-dk-text">{next.title}</p>
        </Link>
      </nav>
    </DetailLayout>
  );
}
