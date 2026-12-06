import type { CaseStudy } from './types';

/*
 * Independent case studies built from public information and reasoning.
 * They contain no confidential employer data. Measurement sections list the
 * metrics that WOULD be tracked — they are not reported results.
 */

export const caseStudies: CaseStudy[] = [
  {
    slug: 'digital-banking-onboarding',
    title: 'Digital Banking Onboarding Improvement',
    label: 'Independent case study',
    summary: 'Why applicants abandon digital account opening, and a prioritised set of changes to fix it.',
    tags: ['Journey Mapping', 'Root-Cause Analysis', 'KYC', 'PRD'],
    problem:
      'Digital account opening promises minutes but often takes days. Applicants drop off when document requirements are unclear, uploads are rejected late, and they cannot see where their application stands.',
    research: [
      'Mapped a typical digital onboarding journey from sign-up to account activation.',
      'Reviewed public app-store feedback for recurring onboarding complaints.',
      'Benchmarked publicly visible onboarding flows of digital banks and fintechs.',
      'Reviewed published KYC requirements to separate regulatory steps from avoidable friction.',
    ],
    analysis: [
      'Grouped friction into four themes: unclear requirements, late document rejection, no status visibility, and slow manual review.',
      'Used 5 Whys to trace late rejection to missing validation at the point of upload.',
      'Built a service blueprint to show where back-office hand-offs create waiting time the customer cannot see.',
    ],
    solution: [
      'Requirement checklist shown before the application starts.',
      'Instant upload checks for image quality and document type, with OCR-assisted pre-fill.',
      'A single status tracker with the next action and expected timeline.',
      'Contextual help and an assisted-chat option at the highest-friction steps.',
    ],
    measurement: [
      'Onboarding completion rate (start → activated account).',
      'Median time to account activation.',
      'Document rejection and re-submission rate.',
      'Support contacts per application.',
    ],
    learning: [
      'Most friction sits at hand-offs between teams, which only a service blueprint makes visible.',
      'Regulatory steps can rarely be removed, but they can be explained and front-loaded.',
    ],
  },
  {
    slug: 'product-funnel-optimisation',
    title: 'Product Funnel Optimisation',
    label: 'Independent case study',
    summary: 'A structured way to find the step that matters most in a sign-up-to-activation funnel and test a fix.',
    tags: ['Funnel Analysis', 'Activation', 'A/B Testing', 'Cohorts'],
    problem:
      'A freemium product acquires sign-ups efficiently, but few users reach the point where they experience its value, so paid conversion stays flat.',
    research: [
      'Defined the activation event as the first action that correlates with long-term retention.',
      'Reviewed onboarding patterns used by comparable freemium products.',
      'Outlined qualitative questions for users who signed up but never activated.',
    ],
    analysis: [
      'Laid out the funnel: visit → sign-up → setup → first key action → repeat use.',
      'Planned cohort comparisons to separate a one-off dip from a structural drop-off.',
      'Sized each opportunity as (users reaching step) × (achievable uplift) to rank where to focus.',
    ],
    solution: [
      'Shorten setup by deferring non-essential fields.',
      'Use a guided first task that leads directly to the activation event.',
      'Validate with an A/B test with a pre-registered primary metric, guardrail metrics and a sample-size calculation.',
    ],
    measurement: [
      'Primary: activation rate within 7 days of sign-up.',
      'Guardrails: sign-up completion, support tickets and 30-day retention.',
      'Secondary: free-to-paid conversion for activated cohorts.',
    ],
    learning: [
      'Optimising the largest absolute drop-off usually beats polishing every step.',
      'An experiment is only as good as the metric and sample size decided before it starts.',
    ],
  },
  {
    slug: 'ai-customer-support',
    title: 'AI Customer Support',
    label: 'Independent case study',
    summary: 'Deciding what an AI support assistant should handle, when it should hand off, and how to judge it.',
    tags: ['Generative AI', 'LLMs', 'Human Handoff', 'Product Metrics'],
    problem:
      'Support volume grows faster than the team. Leadership wants an AI assistant, but a poorly scoped bot risks wrong answers and frustrated customers.',
    research: [
      'Categorised typical support queries by intent, volume and risk.',
      'Reviewed common failure modes of LLM assistants: hallucination, over-confidence and dead-end conversations.',
      'Mapped the existing agent workflow to find where AI can assist rather than replace.',
    ],
    analysis: [
      'Plotted intents on a volume × risk matrix to choose a safe starting scope.',
      'Defined confidence and sensitivity rules that trigger human handoff.',
      'Compared full automation with agent-assist (AI drafts, human sends) for medium-risk intents.',
    ],
    solution: [
      'Launch on high-volume, low-risk intents answered from an approved knowledge base.',
      'Always-visible handoff to a human, with the conversation context passed along.',
      'Agent-assist drafting for medium-risk intents.',
      'Thumbs up / down feedback that feeds a weekly knowledge-base review.',
    ],
    measurement: [
      'Resolution rate, not just containment.',
      'Handoff rate and handoff accuracy.',
      'Customer satisfaction on AI-handled conversations.',
      'Rate of incorrect answers found in weekly review.',
    ],
    learning: [
      'The handoff design matters as much as the model.',
      'Deflection alone is a misleading success metric for support AI.',
    ],
  },
  {
    slug: 'marketing-campaign-performance',
    title: 'Marketing Campaign Performance',
    label: 'Independent case study',
    summary: 'Moving campaign reporting from clicks to unit economics and incrementality.',
    tags: ['CAC', 'ROAS', 'Attribution', 'Budget Allocation'],
    problem:
      'A brand runs campaigns across several channels and reports impressions and clicks, but cannot say which spend actually brings in profitable customers.',
    research: [
      'Listed the decisions the report must support: where to add, cut or test budget.',
      'Reviewed common attribution approaches and their biases.',
      'Agreed metric definitions for CAC, ROAS and contribution margin.',
    ],
    analysis: [
      'Compared channels on CAC and ROAS rather than cost per click.',
      'Segmented customers by acquisition channel and early repeat behaviour.',
      'Identified where last-touch attribution likely over-credits lower-funnel channels.',
    ],
    solution: [
      'A single dashboard with consistent CAC, ROAS and ROI definitions.',
      'Budget decisions based on marginal returns, with a test-and-learn reserve.',
      'Holdout or geo tests to measure incrementality for the largest channels.',
    ],
    measurement: [
      'CAC and ROAS by channel and segment.',
      'Incremental conversions from holdout tests.',
      'Share of budget allocated through tested decisions.',
    ],
    learning: [
      'Cheap clicks and cheap customers are not the same thing.',
      'Attribution models describe; experiments establish cause.',
    ],
  },
  {
    slug: 'product-prioritisation-framework',
    title: 'Product Prioritisation Framework',
    label: 'Independent case study',
    summary: 'Turning a crowded backlog into a defensible roadmap with explicit scoring and trade-offs.',
    tags: ['RICE', 'MoSCoW', 'Kano', 'Roadmapping'],
    problem:
      'A product team has more requests than capacity. Priorities change with whoever asks loudest, and stakeholders do not trust the roadmap.',
    research: [
      'Collected backlog items with their source: customer feedback, sales requests, tech debt and strategy.',
      'Compared prioritisation frameworks: RICE, MoSCoW, Kano and cost of delay.',
      'Agreed scoring scales with stakeholders before any item was scored.',
    ],
    analysis: [
      'Scored items with RICE (reach, impact, confidence, effort) using stated assumptions.',
      'Used Kano categories to protect must-have basics from being out-scored by delighters.',
      'Grouped items into themes tied to product goals.',
    ],
    solution: [
      'A transparent scoring sheet that anyone can challenge by changing an assumption.',
      'A Now / Next / Later roadmap organised by outcome, not feature list.',
      'A monthly review in which new requests are scored against the same model.',
    ],
    measurement: [
      'Share of roadmap items linked to a product goal.',
      'Planned vs delivered items per quarter.',
      'Stakeholder confidence in the roadmap, via a short quarterly survey.',
    ],
    learning: [
      'The framework matters less than agreeing on it before scoring starts.',
      'Low-confidence scores are a signal to research, not to build.',
    ],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
