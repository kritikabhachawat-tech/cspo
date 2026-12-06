import { Bar, BarChart, Cell, LabelList, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { experience } from '../data/experience';
import { useTheme } from '../hooks/useTheme';

const barColors = ['#2563EB', '#172B4D', '#19A88A', '#5B8DEF'];

export default function ExperienceChart() {
  const { theme } = useTheme();
  const dark = theme === 'dark';
  const data = experience.map((e) => ({ name: e.func, months: e.months }));
  const total = data.reduce((s, d) => s + d.months, 0);
  return (
    <div className="card p-6">
      <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-muted dark:text-dk-muted">Internship experience</p>
      <p className="mt-2 font-display text-[34px] font-extrabold leading-none text-navy dark:text-white">
        {total} <span className="text-[16px] font-bold text-ink-muted dark:text-dk-muted">months</span>
      </p>
      <p className="muted mt-1 text-[14px]">across four functions</p>
      <div className="mt-5 h-[176px]" role="img" aria-label={`Bar chart of internship months by function: ${data.map((d) => `${d.name} ${d.months}`).join(', ')}.`}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 0, right: 28, bottom: 0, left: 0 }} barCategoryGap={10}>
            <XAxis type="number" hide domain={[0, 'dataMax']} />
            <YAxis
              type="category"
              dataKey="name"
              width={134}
              tickLine={false}
              axisLine={false}
              tick={{ fill: dark ? '#C3CCDA' : '#596579', fontSize: 13 }}
            />
            <Bar dataKey="months" radius={[0, 4, 4, 0]} isAnimationActive={false}>
              {data.map((_, i) => (
                <Cell key={i} fill={dark && i === 1 ? '#8DA4C9' : barColors[i % barColors.length]} />
              ))}
              <LabelList dataKey="months" position="right" style={{ fill: dark ? '#E8EDF5' : '#172033', fontSize: 13, fontWeight: 600 }} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="muted mt-3 text-[12px]">Calculated from internship start and end months.</p>
    </div>
  );
}
