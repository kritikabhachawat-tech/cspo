import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Info } from 'lucide-react';
import { caseStudies, getCaseStudy } from '../data/caseStudies';
import { BulletList, DetailLayout, DetailSection } from '../components/ui/DetailLayout';
import { caseStages } from '../sections/CaseStudies';
import { usePageMeta } from '../hooks/usePageMeta';
import NotFound from './NotFound';

export default function CaseStudyDetail() {
  const { slug = '' } = useParams();
  const cs = getCaseStudy(slug);
  usePageMeta(
    cs ? `${cs.title} — Case Study | Kritika Bhachawat Jain` : 'Page not found | Kritika Bhachawat Jain',
    cs?.summary ?? 'This page could not be found.',
    cs ? `case-studies/${cs.slug}/` : '',
  );
  if (!cs) return <NotFound />;

  const idx = caseStudies.findIndex((c) => c.slug === cs.slug);
  const next = caseStudies[(idx + 1) % caseStudies.length];
  const toc = caseStages.map((s) => ({ id: s.toLowerCase(), label: s }));

  return (
    <DetailLayout
      backTo="case-studies"
      backLabel="All case studies"
      toc={toc}
      header={
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <p className="eyebrow">
            <span className="h-px w-6 bg-current" aria-hidden />
            Case study {String(idx + 1).padStart(2, '0')} · {cs.label}
          </p>
          <h1 className="mt-4 max-w-3xl text-[34px] font-extrabold leading-[1.1] text-navy sm:text-[42px] lg:text-[48px] dark:text-white">{cs.title}</h1>
          <p className="muted mt-4 max-w-2xl text-[17px]">{cs.summary}</p>
          <ol className="mt-7 flex flex-wrap items-center gap-2 text-[13px] font-medium" aria-label="Structure">
            {caseStages.map((s, i) => (
              <li key={s} className="flex items-center gap-2">
                <a
                  href={`#${s.toLowerCase()}`}
                  className="rounded-md border border-line bg-card px-2.5 py-1.5 text-navy transition-colors hover:border-brand/40 dark:border-dk-line dark:bg-dk-card dark:text-dk-text"
                >
                  {s}
                </a>
                {i < caseStages.length - 1 && <ArrowRight size={14} className="text-ink-muted dark:text-dk-muted" aria-hidden />}
              </li>
            ))}
          </ol>
        </motion.div>
      }
    >
      <div className="mb-10 flex gap-3 rounded-card border border-line bg-card px-4 py-3.5 text-[15px] text-ink-muted dark:border-dk-line dark:bg-dk-card dark:text-dk-muted">
        <Info size={18} className="mt-0.5 shrink-0" aria-hidden />
        <p>Built from public information and structured reasoning. It contains no confidential employer data, and the measurement section lists metrics to track rather than reported results.</p>
      </div>

      <DetailSection id="problem" index={1} title="Problem">
        <p className="text-[17px] font-medium text-navy sm:text-[18px] dark:text-dk-text">{cs.problem}</p>
      </DetailSection>
      <DetailSection id="research" index={2} title="Research">
        <BulletList items={cs.research} />
      </DetailSection>
      <DetailSection id="analysis" index={3} title="Analysis">
        <BulletList items={cs.analysis} />
      </DetailSection>
      <DetailSection id="solution" index={4} title="Solution">
        <BulletList items={cs.solution} marker="number" />
      </DetailSection>
      <DetailSection id="measurement" index={5} title="Measurement">
        <BulletList items={cs.measurement} marker="check" />
      </DetailSection>
      <DetailSection id="learning" index={6} title="Learning">
        <BulletList items={cs.learning} />
      </DetailSection>

      <Link to={`/case-studies/${next.slug}/`} className="card group mt-8 flex items-center justify-between gap-4 p-5 transition-shadow hover:shadow-lift">
        <div>
          <span className="muted text-[13px] font-medium">Next case study</span>
          <p className="mt-1 font-semibold text-navy group-hover:text-brand dark:text-dk-text">{next.title}</p>
        </div>
        <ArrowRight size={18} className="shrink-0 text-brand transition-transform group-hover:translate-x-1" aria-hidden />
      </Link>
    </DetailLayout>
  );
}
