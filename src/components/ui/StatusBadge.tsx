import type { ProjectStatus } from '../../data/types';

const styles: Record<ProjectStatus, { dot: string; text: string }> = {
  Completed: { dot: 'bg-accent', text: 'text-[#0E7C66] bg-[#19A88A14] border-[#19A88A40] dark:text-[#4FD1B3]' },
  'In Progress': { dot: 'bg-brand', text: 'text-brand bg-brand-light border-[#2563EB33] dark:text-[#7AA2F7] dark:bg-[#2563EB1F]' },
  Conceptual: { dot: 'bg-[#8A94A6]', text: 'text-ink-muted bg-page border-line dark:text-dk-muted dark:bg-dk-bg dark:border-dk-line' },
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const s = styles[status];
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[12px] font-semibold ${s.text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} aria-hidden />
      {status}
    </span>
  );
}

export const statusDescriptions: Record<ProjectStatus, string> = {
  Completed: 'Work finished; findings and results are actual outcomes.',
  'In Progress': 'Work under way; sections are updated as analysis is completed.',
  Conceptual: 'Scoped and designed; findings are hypotheses and results are planned success measures.',
};
