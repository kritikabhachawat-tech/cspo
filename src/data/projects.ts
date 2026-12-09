import type { Project } from './types';

/*
 * HOW TO UPDATE A PROJECT
 * ------------------------------------------------------------------
 * - status: 'Completed' | 'In Progress' | 'Conceptual'. Every project starts as
 *   'Conceptual'. Change it only when the work actually exists.
 * - While a project is not 'Completed', `findings` are shown as hypotheses and
 *   `results` as planned success measures. Replace them with real outcomes when done.
 * - screenshots: put image files in /public/projects/ and reference them as
 *   'projects/<file>.png'. Leave the array empty until real screenshots exist.
 * - repositoryUrl: add ONLY when a real public repository exists.
 */

export const projects: Project[] = [
  {
    slug: 'product-analytics-dashboard',
    number: '01',
    title: 'Product Analytics Dashboard',
    category: 'Product Analytics',
    status: 'Completed',
    summary:
      'An executive view of acquisition, conversion, retention and churn built on public e-commerce event data.',
    tools: ['SQL', 'Python', 'Power BI'],
    focus: ['User acquisition', 'Conversion funnel', 'Retention', 'Cohort analysis', 'Churn', 'Monthly active users', 'Executive dashboard'],
    overview:
      'A product analytics dashboard that answers the questions a product team asks every week: where users come from, where they drop off, whether they come back and how the active user base is trending.',
    problem:
      'Product teams often track dozens of metrics in separate tools, which makes it hard to see how acquisition, activation and retention connect — and therefore where to focus.',
    objective:
      'Build a single dashboard with a defined metric tree (MAU → acquisition, activation, retention, churn) so that each weekly review starts from the same source of truth.',
    dataset: {
      name: 'Google Analytics 4 sample e-commerce dataset (Google Merchandise Store)',
      source: 'Google BigQuery public datasets',
      type: 'Public',
      note: 'Obfuscated event-level data; suitable for funnel and cohort analysis.',
    },
    methodology: [
      'Define a metric tree and precise metric definitions (active user, activation event, churn window).',
      'Model event data in SQL into session, user and daily-activity tables.',
      'Use Python (Pandas) for cohort tables and data-quality checks.',
      'Build Power BI pages: executive summary, acquisition, funnel, retention and cohorts.',
    ],
    analysis: [
      'Acquisition mix by channel and its share of new users over time.',
      'Step-by-step conversion funnel from session start to purchase.',
      'Weekly cohort retention curves and monthly churn.',
      'MAU trend broken down into new, retained and resurrected users.',
    ],
    findings: [
      'Conversion drop-off is likely concentrated at one or two funnel steps rather than spread evenly.',
      'Retention is expected to differ materially by acquisition channel.',
      'A small share of returning users may account for a large share of purchases.',
    ],
    recommendations: [
      'Prioritise experiments at the funnel step with the largest absolute drop-off.',
      'Shift acquisition focus towards channels with stronger cohort retention, not just volume.',
      'Track MAU composition (new vs retained) alongside the headline MAU number.',
    ],
   screenshots: [
  {
    src: 'projects/product-overview.png',
    alt: 'Product Analytics Dashboard - Overview',
  },
  {
    src: 'projects/retention-cohort.png',
    alt: 'Product Analytics Dashboard - Retention and Cohort Analysis',
  },
  {
    src: 'projects/acquisition-funnel.png',
    alt: 'Product Analytics Dashboard - Acquisition and Conversion Funnel',
  },
  {
    src: 'projects/analytics-insights.png',
    alt: 'Product Analytics Dashboard - Revenue and Key Insights',
  },
],
    results: [
      'All five dashboard pages built on documented metric definitions.',
      'Every chart reconciles with a re-runnable SQL query.',
      'An executive can answer “what changed this month and why?” from the summary page alone.',
    ],
    learnings: [
      'Agreeing on metric definitions before building charts.',
      'Designing a metric tree that links team actions to top-line outcomes.',
      'Writing SQL that is reusable across dashboard pages.',
    ],
  },
  {
    slug: 'fintech-onboarding-case-study',
    number: '02',
    title: 'Fintech Customer Onboarding Case Study',
    category: 'Product Management',
    status: 'Conceptual',
    summary:
      'An independent, end-to-end product case study on reducing friction in digital account opening — from journey mapping to roadmap.',
    tools: ['Figma', 'Miro', 'SQL', 'Product Documentation'],
    focus: ['Customer journey', 'Service blueprint', 'Root-cause analysis', 'Competitor benchmarking', 'PRD', 'User stories', 'Feature prioritisation', 'Product roadmap'],
    overview:
      'An independent case study, built only on public information and synthetic data, that applies the full product process to digital customer onboarding at a fintech company. It is deliberately kept separate from any confidential internship material.',
    problem:
      'Digital onboarding journeys often lose applicants to unclear document requirements, repeated re-submissions and no visibility into application status.',
    objective:
      'Identify the root causes of onboarding drop-off and define a prioritised, measurable set of product changes documented in a PRD and roadmap.',
    dataset: {
      name: 'Synthetic onboarding event log + public secondary research',
      source: 'Generated for this case study; public app-store reviews and publicly visible onboarding flows',
      type: 'Synthetic',
      note: 'No proprietary or internship data is used.',
    },
    methodology: [
      'Map the current customer journey and a service blueprint in Miro.',
      'Analyse the synthetic event log in SQL to locate drop-off and rework loops.',
      'Run root-cause analysis (5 Whys and fishbone) on the largest friction points.',
      'Benchmark publicly visible onboarding flows of comparable products.',
      'Write a PRD with user stories and acceptance criteria; prioritise with RICE; build a roadmap.',
      'Prototype key screens in Figma.',
    ],
    analysis: [
      'Funnel conversion by onboarding step and time spent per step.',
      'Document rejection reasons and re-submission frequency.',
      'Support-contact triggers mapped to journey stages.',
      'Feature comparison matrix against benchmarked flows.',
    ],
    findings: [
      'Document upload and verification are likely the largest sources of drop-off and delay.',
      'Lack of status visibility is expected to drive avoidable support contacts.',
      'Benchmarked flows are expected to front-load requirements and validate documents earlier.',
    ],
    recommendations: [
      'Show a document checklist before the application starts.',
      'Pre-validate uploads (image quality, document type) at the point of upload.',
      'Provide a single application-status view with clear next steps.',
      'Offer contextual help at the highest-friction steps.',
    ],
    screenshots: [],
    results: [
      'Success measures defined: onboarding completion rate, median time-to-account-activation, document rejection rate and support contacts per application.',
      'Planned deliverables: PRD, user stories, prioritised backlog and a three-horizon roadmap.',
    ],
    learnings: [
      'Separating symptoms from root causes before proposing features.',
      'Writing acceptance criteria that engineering and QA can test.',
      'Using prioritisation scores to make trade-offs explicit.',
    ],
  },
  {
    slug: 'marketing-analytics-dashboard',
    number: '03',
    title: 'Marketing Analytics Dashboard',
    category: 'Marketing Analytics',
    status: 'Conceptual',
    summary: 'Channel-level view of campaign performance, CAC, ROAS and marketing ROI by customer segment.',
    tools: ['Excel', 'SQL', 'Python', 'Power BI'],
    focus: ['Campaign performance', 'CAC', 'ROAS', 'Conversion', 'Customer segmentation', 'Marketing ROI'],
    overview:
      'A marketing performance dashboard that connects spend to outcomes at channel, campaign and segment level so budget decisions rest on unit economics rather than clicks.',
    problem:
      'Marketing teams frequently report reach and clicks, but budget decisions need cost per acquired customer and return on spend by channel and segment.',
    objective:
      'Build a dashboard that reports CAC, ROAS, conversion and ROI consistently across channels and highlights where budget should move.',
    dataset: {
      name: 'Synthetic multi-channel campaign dataset',
      source: 'Generated in Python for this project (spend, impressions, clicks, conversions, revenue, segment)',
      type: 'Synthetic',
      note: 'Synthetic data is used so the dashboard logic can be shown without exposing any company data.',
    },
    methodology: [
      'Define metric formulas (CAC, ROAS, conversion rate, ROI) in a shared glossary.',
      'Generate and clean campaign data in Python; validate totals in Excel.',
      'Model fact and dimension tables in SQL.',
      'Build Power BI views by channel, campaign, segment and month.',
    ],
    analysis: [
      'CAC and ROAS by channel and month.',
      'Conversion rate across the impression → click → conversion path.',
      'Customer segments by acquisition cost and revenue.',
      'Budget share vs revenue share by channel.',
    ],
    findings: [
      'Channels with the lowest cost per click may not have the lowest CAC.',
      'ROAS is expected to vary more across segments than across channels.',
    ],
    recommendations: [
      'Reallocate budget using marginal ROAS rather than average ROAS.',
      'Report CAC by segment to avoid over-investing in low-value customers.',
    ],
    screenshots: [],
    results: [
      'CAC, ROAS, conversion and ROI reported with one consistent set of definitions.',
      'A budget-reallocation view that highlights over- and under-funded channels.',
    ],
    learnings: [
      'Unit economics as the language between marketing and finance.',
      'Limits of last-touch attribution and why incrementality testing matters.',
    ],
  },
  {
    slug: 'ai-customer-support-product',
    number: '04',
    title: 'AI Customer Support Product',
    category: 'AI Product',
    status: 'Conceptual',
    summary: 'An LLM-powered support assistant with FAQ retrieval, query classification and human handoff — designed around product metrics.',
    tools: ['Python', 'Streamlit', 'LLM API'],
    focus: ['AI chatbot', 'FAQ knowledge base', 'Query classification', 'Human handoff', 'Customer feedback', 'Product metrics'],
    overview:
      'A prototype customer-support assistant that answers common questions from a knowledge base, classifies each query by intent, and hands off to a human agent when confidence is low or the customer asks for one.',
    problem:
      'Support teams spend significant time on repetitive questions, while poorly designed chatbots frustrate customers by failing to escalate.',
    objective:
      'Design and prototype an assistant that resolves routine queries, escalates the rest gracefully, and is evaluated on resolution quality — not just deflection.',
    dataset: {
      name: 'Bitext Customer Support LLM Chatbot Training Dataset',
      source: 'Bitext, published on Hugging Face',
      type: 'Public',
      note: 'Labelled customer-support utterances across intents and categories.',
    },
    methodology: [
      'Build an FAQ knowledge base from the dataset’s intents and responses.',
      'Classify queries by intent; route low-confidence and sensitive intents to a human.',
      'Prototype the chat experience and feedback capture in Streamlit.',
      'Define product metrics and an evaluation set before tuning prompts.',
    ],
    analysis: [
      'Intent-classification accuracy on a held-out set.',
      'Share of queries answerable from the knowledge base.',
      'Handoff triggers and their frequency.',
    ],
    findings: [
      'A minority of intents is expected to account for most query volume.',
      'Explicit handoff rules are expected to matter more to satisfaction than answer fluency.',
    ],
    recommendations: [
      'Launch on high-volume, low-risk intents first.',
      'Always offer a visible route to a human agent.',
      'Review low-rated conversations weekly to update the knowledge base.',
    ],
    screenshots: [],
    results: [
      'Metrics defined: containment rate, resolution rate, handoff rate, customer satisfaction (thumbs up / down) and escalation accuracy.',
      'The deployed site runs without API keys; the prototype needs a user-supplied key to run locally.',
    ],
    learnings: [
      'Designing AI features with explicit failure paths.',
      'Choosing metrics that reward resolution, not deflection.',
    ],
  },
  {
    slug: 'saas-product-strategy-roadmap',
    number: '05',
    title: 'SaaS Product Strategy & Roadmap',
    category: 'Product Strategy',
    status: 'Conceptual',
    summary: 'Market sizing, personas, positioning and a prioritised roadmap for a hypothetical SME expense-management SaaS.',
    tools: ['Jira', 'Notion', 'Figma', 'Miro'],
    focus: ['Market sizing', 'User personas', 'Competitor analysis', 'Product positioning', 'Prioritisation', 'Roadmap'],
    overview:
      'A product strategy exercise for a hypothetical expense-management product for small and medium-sized businesses, taking it from market opportunity to a sequenced roadmap.',
    problem:
      'Early-stage SaaS teams often build features before agreeing who the product is for and why it should win against existing tools.',
    objective:
      'Produce a coherent strategy: target segment, positioning, differentiated value and a roadmap that follows from those choices.',
    dataset: {
      name: 'Public secondary research',
      source: 'Company websites, public pricing pages, public product reviews and published industry reports',
      type: 'Secondary research',
    },
    methodology: [
      'Size the market top-down and bottom-up (TAM, SAM, SOM) with stated assumptions.',
      'Build personas for finance owners, employees and approvers.',
      'Compare competitors on features, pricing model and target segment.',
      'Write a positioning statement; prioritise features with RICE; build a Now / Next / Later roadmap in Jira and Notion.',
    ],
    analysis: [
      'Assumption sensitivity in the market-sizing model.',
      'Competitor feature and pricing matrix.',
      'Persona jobs-to-be-done and pain points.',
    ],
    findings: [
      'Smaller businesses may be underserved by tools priced and designed for mid-market finance teams.',
      'Approval workflow simplicity may be a stronger differentiator than feature breadth.',
    ],
    recommendations: [
      'Position on speed of setup and approval for small teams.',
      'Sequence the roadmap around the core expense-to-approval flow before integrations.',
    ],
    screenshots: [],
    results: [
      'Planned deliverables: market-sizing model, persona set, competitor matrix, positioning statement and roadmap.',
    ],
    learnings: [
      'Making strategy choices explicit before roadmap planning.',
      'Stating and stress-testing market-sizing assumptions.',
    ],
  },
  {
    slug: 'customer-churn-prediction',
    number: '06',
    title: 'Customer Churn Prediction',
    category: 'Machine Learning',
    status: 'Conceptual',
    summary: 'A churn model on public telecom data, translated into customer segments and retention actions.',
    tools: ['Python', 'Pandas', 'Scikit-learn'],
    focus: ['Data cleaning', 'EDA', 'Predictive model', 'Evaluation', 'Customer segmentation', 'Retention strategy'],
    overview:
      'An end-to-end churn prediction project that goes beyond model accuracy to answer the business question: which customers should we try to retain, and how?',
    problem:
      'Retention budgets are limited; spreading offers across all customers wastes money on those who would have stayed anyway.',
    objective:
      'Predict churn risk, explain its drivers and translate scores into segments with specific retention actions.',
    dataset: {
      name: 'Telco Customer Churn',
      source: 'IBM sample dataset, available on Kaggle',
      type: 'Public',
    },
    methodology: [
      'Clean data, handle missing values and encode categorical features with Pandas.',
      'Exploratory analysis of churn by contract, tenure, services and charges.',
      'Train baseline (logistic regression) and tree-based models with Scikit-learn.',
      'Evaluate with precision, recall, ROC-AUC and a cost-based threshold.',
      'Segment customers by risk and value.',
    ],
    analysis: [
      'Churn rate by contract type, tenure band and payment method.',
      'Feature importance and model comparison.',
      'Confusion matrix at the chosen business threshold.',
    ],
    findings: [
      'Contract type and tenure are expected to be among the strongest churn drivers.',
      'A precision-recall trade-off chosen on retention cost should beat a default 0.5 threshold.',
    ],
    recommendations: [
      'Target retention offers at high-risk, high-value customers.',
      'Encourage longer contracts for new customers in their first months.',
    ],
    screenshots: [],
    results: [
      'Planned evaluation: ROC-AUC, recall on churners and expected retention cost at the chosen threshold.',
    ],
    learnings: [
      'Choosing evaluation metrics from business costs.',
      'Explaining model outputs to non-technical stakeholders.',
    ],
  },
  {
    slug: 'ecommerce-business-intelligence',
    number: '07',
    title: 'E-commerce Business Intelligence',
    category: 'Business Intelligence',
    status: 'Conceptual',
    summary: 'Revenue, product, regional and customer-lifetime-value analysis on a public marketplace dataset.',
    tools: ['SQL', 'Excel', 'Power BI'],
    focus: ['Revenue analysis', 'Sales trends', 'Product performance', 'Regional analysis', 'Customer lifetime value'],
    overview:
      'A business intelligence project that turns raw marketplace orders into a decision-ready view of revenue, products, regions and customer value.',
    problem:
      'Marketplace leadership needs to know which categories, regions and customers drive revenue, and whether growth is coming from new or repeat buyers.',
    objective: 'Deliver a BI report covering revenue trends, product and regional performance, and customer lifetime value.',
    dataset: {
      name: 'Brazilian E-Commerce Public Dataset by Olist',
      source: 'Olist, available on Kaggle',
      type: 'Public',
      note: 'Multi-table order, customer, product, seller and review data.',
    },
    methodology: [
      'Join order, item, product, customer and payment tables in SQL.',
      'Validate aggregates in Excel.',
      'Compute RFM features and a simple customer lifetime value estimate.',
      'Build Power BI pages for revenue, products, regions and customers.',
    ],
    analysis: [
      'Monthly revenue and order trend with seasonality.',
      'Category and product Pareto analysis.',
      'Revenue and delivery time by state.',
      'Repeat-purchase rate and CLV distribution.',
    ],
    findings: [
      'A small number of categories is expected to account for a large share of revenue.',
      'Repeat-purchase rates are expected to be low, making first-order experience critical.',
    ],
    recommendations: [
      'Focus assortment and promotion on top categories by margin contribution.',
      'Investigate delivery time as a driver of reviews and repeat purchase by region.',
    ],
    screenshots: [],
    results: ['Planned output: a four-page Power BI report with documented SQL queries.'],
    learnings: ['Modelling multi-table data for BI.', 'Using Pareto and RFM analysis to focus decisions.'],
  },
  {
    slug: 'ai-product-recommendation-system',
    number: '08',
    title: 'AI Product Recommendation System',
    category: 'AI Product',
    status: 'Conceptual',
    summary: 'Item-based recommendations from retail transactions, evaluated offline and framed as a product experience.',
    tools: ['Python', 'Scikit-learn', 'Streamlit'],
    focus: ['Recommendation logic', 'User preferences', 'Model evaluation', 'Product experience', 'Business impact'],
    overview:
      'A recommendation prototype that suggests related products from purchase history, with attention to where recommendations appear in the product and how their impact would be measured.',
    problem:
      'Generic “popular products” lists ignore individual preferences and miss cross-sell opportunities.',
    objective:
      'Build and evaluate a recommendation approach and define how it would be tested with real users.',
    dataset: {
      name: 'Online Retail II',
      source: 'UCI Machine Learning Repository',
      type: 'Public',
      note: 'Transaction-level data from a UK-based online retailer.',
    },
    methodology: [
      'Clean transactions and build a customer–product interaction matrix.',
      'Implement a popularity baseline and item-based collaborative filtering (cosine similarity).',
      'Evaluate offline with precision@k and recall@k on held-out purchases.',
      'Prototype a “customers also bought” experience in Streamlit.',
    ],
    analysis: ['Baseline vs collaborative-filtering performance.', 'Catalogue coverage of recommendations.', 'Cold-start behaviour for new users and products.'],
    findings: [
      'Collaborative filtering is expected to beat the popularity baseline for repeat customers.',
      'Cold-start users will likely need a popularity or category-based fallback.',
    ],
    recommendations: [
      'Place recommendations on product and basket pages first.',
      'Validate business impact through an online A/B test before scaling.',
    ],
    screenshots: [],
    results: [
      'Planned measures: offline precision@k and recall@k; online click-through, add-to-basket rate and average order value in an A/B test.',
    ],
    learnings: ['Why offline accuracy does not guarantee business impact.', 'Designing fallbacks for cold-start cases.'],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
