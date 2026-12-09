// Site-wide configuration. Edit these values to update the portfolio.
// PRIVACY: never add email, phone, address, location or social profile links here.

export const site = {
  url: 'https://kritikabhachawat-tech.github.io/cspo/',
  name: 'Kritika Bhachawat Jain',
  initials: 'KBJ',
  title: 'Kritika Bhachawat Jain | Product Management & Business Analytics Portfolio',
  description:
    'Explore the professional portfolio of Kritika Bhachawat Jain, a Computer Science Engineer and PGDM candidate specialising in Product Management, Business Analytics, AI and Data-driven Strategy.',
  identity: ['Product Management', 'Product Analytics', 'Business Analytics', 'AI & Strategy'],
  headline: 'Turning Data Into Decisions. Ideas Into Products.',
  supporting:
    'Combining technology, business analytics and product thinking to solve real-world problems and build user-centric digital products.',
  intro:
    'Computer Science Engineer and PGDM candidate specialising in Big Data Analytics and Marketing. Interested in product management, business intelligence, AI-powered products and data-driven decision making.',
  footerTagline: 'Product Thinking. Data Intelligence. Technology.',

  /**
   * Portrait: set to a file inside /public (e.g. 'portrait.jpg') once an approved
   * photo is available. While null, an initials monogram is shown instead.
   */
  portrait: 'images/kritika-photo.jpg' as string | null,

  /**
   * Resume: set to a file inside /public (e.g. 'Kritika_Bhachawat_Jain_Resume.pdf')
   * ONLY after a public version with contact details removed is approved.
   * While null, no download button is shown.
   */
  resume: 'Kritika_Bhachawat_Jain_Resume_Public.pdf' as string | null,

  targetRoles: [
    'Associate Product Manager',
    'Product Analyst',
    'Business Analyst',
    'Product Management Associate',
    'Product Operations Analyst',
    'Business Intelligence Analyst',
    'AI Product Analyst',
    'Marketing Analytics Analyst',
  ],
};

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'case-studies', label: 'Case Studies' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
] as const;

export const footerNav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'case-studies', label: 'Case Studies' },
  { id: 'experience', label: 'Experience' },
] as const;
