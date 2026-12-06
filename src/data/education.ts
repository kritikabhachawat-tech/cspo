export const education = [
  {
    institution: 'FORE School of Management',
    place: 'New Delhi',
    degree: 'PGDM — Big Data Analytics and Marketing',
    period: '2025 – 2027',
    score: 'CGPA 7.92',
    status: 'Ongoing',
  },
  {
    institution: 'M.B.M. University',
    place: 'Jodhpur',
    degree: 'B.E. — Computer Science',
    period: '2020 – 2024',
    score: '88%',
    status: 'Completed',
  },
];

export const certifications = [
  { name: 'Certified Scrum Product Owner (CSPO)', issuer: 'Scrum Alliance', featured: true },
  { name: 'Microsoft AI Product Manager', issuer: 'Microsoft' },
  { name: 'IBM Product Manager', issuer: 'IBM' },
  { name: 'Agile with Atlassian Jira', issuer: 'Atlassian' },
  { name: 'Marketing Analytics', issuer: null },
] as { name: string; issuer: string | null; featured?: boolean }[];
