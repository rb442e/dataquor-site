// DataQuor Content Data
// All content in one place for easy editing

export const tools = [
  {
    name: "Ops Control",
    tag: "Observability",
    summary: "Unified dashboards for plant & field ops",
    href: "/tools/ops-control",
    description:
      "Real-time operational visibility across all your facilities. Monitor KPIs, track anomalies, and coordinate responses from a single pane of glass.",
    features: [
      "Real-time equipment monitoring",
      "Anomaly detection & alerts",
      "Cross-facility benchmarking",
      "Mobile-first field access",
    ],
    icon: "dashboard",
  },
  {
    name: "Pricing Copilot",
    tag: "GenAI",
    summary: "Scenario pricing with guardrails",
    href: "/tools/pricing-copilot",
    description:
      "AI-assisted pricing decisions with built-in governance. Explore scenarios, understand elasticity, and maintain margin consistency.",
    features: [
      "What-if scenario modeling",
      "Price elasticity analysis",
      "Approval workflow integration",
      "Audit trail & explainability",
    ],
    icon: "calculator",
  },
  {
    name: "Supply Forecaster",
    tag: "Time-Series",
    summary: "Hierarchical forecasting at scale",
    href: "/tools/supply-forecaster",
    description:
      "Enterprise-grade demand forecasting that reconciles across product hierarchies, geographies, and time horizons.",
    features: [
      "Multi-level hierarchy reconciliation",
      "Ensemble model selection",
      "Seasonality & trend decomposition",
      "Collaborative forecast adjustment",
    ],
    icon: "trending",
  },
  {
    name: "Risk Radar",
    tag: "ML/Monitoring",
    summary: "Model risk & performance heatmaps",
    href: "/tools/risk-radar",
    description:
      "Continuous monitoring of model health, drift detection, and performance degradation alerts before they impact business.",
    features: [
      "Data & concept drift detection",
      "Performance threshold alerts",
      "Model comparison dashboards",
      "Regulatory reporting ready",
    ],
    icon: "shield",
  },
] as const;

export const logos = [
  { name: "AcmeEnergy", src: "/images/logos/acme-energy.svg" },
  { name: "NordlandRetail", src: "/images/logos/nordland-retail.svg" },
  { name: "Globex Logistics", src: "/images/logos/globex-logistics.svg" },
  { name: "Infinis Bank", src: "/images/logos/infinis-bank.svg" },
  { name: "Orion Health", src: "/images/logos/orion-health.svg" },
] as const;

export const caseStudies = [
  {
    id: "global-retailer",
    client: "Global Retailer",
    title: "Demand Forecasting Copilot",
    summary:
      "Transformed demand planning with AI-powered forecasting that adapts to local market dynamics while maintaining global consistency.",
    metrics: [
      { value: "+14%", label: "Forecast accuracy" },
      { value: "-38%", label: "Out-of-stocks" },
      { value: "2.3x", label: "Planner productivity" },
    ],
    tags: ["Retail", "Forecasting", "Time-Series ML"],
    image: "/images/case-studies/retail-forecasting.jpg",
    techStack: ["Python", "Prophet", "Spark", "Snowflake", "React"],
    challenge:
      "Legacy forecasting systems couldn't adapt to rapidly changing consumer behavior, leading to chronic stockouts and excess inventory.",
    solution:
      "We deployed a hierarchical forecasting system that learns from local patterns while respecting global constraints, with an intuitive interface for planners to adjust and override.",
    results: [
      "Reduced forecast error by 14% across 50,000+ SKUs",
      "Decreased out-of-stock incidents by 38%",
      "Enabled planners to manage 2.3x more categories",
    ],
  },
  {
    id: "energy-major",
    client: "Energy Major",
    title: "Maintenance Risk Radar",
    summary:
      "Predictive maintenance platform that identifies equipment failure risks weeks in advance, optimizing maintenance schedules and reducing unplanned downtime.",
    metrics: [
      { value: "-27%", label: "Downtime" },
      { value: "2.1x", label: "Model retrain speed" },
      { value: "$12M", label: "Annual savings" },
    ],
    tags: ["Energy", "Predictive Maintenance", "MLOps"],
    image: "/images/case-studies/energy-maintenance.jpg",
    techStack: ["Python", "TensorFlow", "Kubeflow", "Azure", "D3.js"],
    challenge:
      "Critical equipment failures were causing costly unplanned downtime. Existing maintenance schedules were calendar-based, not condition-based.",
    solution:
      "We built a condition-based monitoring platform that ingests sensor data in real-time, predicts failure probability, and optimizes maintenance windows.",
    results: [
      "Reduced unplanned downtime by 27%",
      "Cut model retraining time from days to hours",
      "Generated $12M in annual maintenance savings",
    ],
  },
  {
    id: "logistics-mnc",
    client: "Logistics MNC",
    title: "Pricing Workbench",
    summary:
      "Dynamic pricing platform that helps sales teams quote faster while maintaining margin discipline across complex logistics contracts.",
    metrics: [
      { value: "-33%", label: "Time-to-quote" },
      { value: "+19%", label: "Margin consistency" },
      { value: "4.2x", label: "Quote volume capacity" },
    ],
    tags: ["Logistics", "Pricing", "GenAI"],
    image: "/images/case-studies/logistics-pricing.jpg",
    techStack: ["Python", "GPT-4", "FastAPI", "PostgreSQL", "Next.js"],
    challenge:
      "Complex pricing decisions were bottlenecked by a small team of pricing analysts, causing slow quote turnaround and inconsistent margins.",
    solution:
      "We created an AI-powered pricing workbench that suggests optimal prices based on historical data, competitive positioning, and customer context.",
    results: [
      "Reduced average quote time by 33%",
      "Improved margin consistency by 19% across regions",
      "Enabled 4.2x increase in quote processing capacity",
    ],
  },
] as const;

export const services = [
  {
    title: "Data Platforms",
    description:
      "Modern data infrastructure that scales. We design and build data platforms that unify your enterprise data assets and make them accessible to the teams that need them.",
    icon: "database",
    features: [
      "Data lakehouse architecture",
      "Real-time streaming pipelines",
      "Self-service analytics",
      "Data governance & catalog",
    ],
  },
  {
    title: "AI Product Design",
    description:
      "Human-centered AI experiences. We design AI-powered products that users actually adopt—with explainability, trust, and workflow integration built in.",
    icon: "sparkles",
    features: [
      "User research & personas",
      "Explainable AI interfaces",
      "Prototype & validate",
      "Design systems for AI",
    ],
  },
  {
    title: "MLOps & Reliability",
    description:
      "Production ML that stays reliable. We implement the infrastructure, processes, and monitoring to keep your models performing in the real world.",
    icon: "cog",
    features: [
      "CI/CD for ML",
      "Model monitoring & drift detection",
      "A/B testing frameworks",
      "Compliance & audit trails",
    ],
  },
] as const;

export const processSteps = [
  {
    step: 1,
    title: "Discover",
    description:
      "We immerse ourselves in your domain, data, and decision-making processes to identify high-impact opportunities.",
    activities: [
      "Stakeholder interviews",
      "Data audit",
      "Opportunity sizing",
      "Feasibility assessment",
    ],
  },
  {
    step: 2,
    title: "Design",
    description:
      "We prototype solutions with real data, validating both technical feasibility and user adoption potential.",
    activities: [
      "Solution architecture",
      "UX prototyping",
      "Model experimentation",
      "User testing",
    ],
  },
  {
    step: 3,
    title: "Build",
    description:
      "We engineer production-ready systems with enterprise-grade reliability, security, and performance.",
    activities: [
      "Agile development",
      "MLOps setup",
      "Integration & testing",
      "Security review",
    ],
  },
  {
    step: 4,
    title: "Scale",
    description:
      "We ensure your solution delivers value at scale with continuous improvement and organizational enablement.",
    activities: [
      "Change management",
      "Training & documentation",
      "Performance optimization",
      "Roadmap planning",
    ],
  },
] as const;

export const blogPosts = [
  {
    id: "hierarchical-forecasting-primer",
    title: "A Primer on Hierarchical Forecasting",
    excerpt:
      "How to build forecasting systems that reconcile predictions across product categories, regions, and time horizons.",
    author: "Dr. Sarah Chen",
    date: "2025-12-15",
    readTime: "8 min read",
    tags: ["Forecasting", "Time-Series", "Tutorial"],
    image: "/images/blog/hierarchical-forecasting.jpg",
  },
  {
    id: "mlops-for-regulated-industries",
    title: "MLOps for Regulated Industries",
    excerpt:
      "Building compliant ML systems in financial services, healthcare, and energy—without sacrificing velocity.",
    author: "Marcus Johnson",
    date: "2025-12-08",
    readTime: "12 min read",
    tags: ["MLOps", "Compliance", "Enterprise"],
    image: "/images/blog/mlops-regulated.jpg",
  },
  {
    id: "designing-explainable-ai",
    title: "Designing Explainable AI Interfaces",
    excerpt:
      "UX patterns that build trust in AI recommendations—from confidence indicators to counterfactual explanations.",
    author: "Emily Park",
    date: "2025-11-28",
    readTime: "10 min read",
    tags: ["Design", "Explainable AI", "UX"],
    image: "/images/blog/explainable-ai.jpg",
  },
  {
    id: "real-time-feature-stores",
    title: "Real-Time Feature Stores in Practice",
    excerpt:
      "Lessons learned building feature stores that serve both batch training and real-time inference workloads.",
    author: "Dr. Sarah Chen",
    date: "2025-11-15",
    readTime: "15 min read",
    tags: ["MLOps", "Architecture", "Tutorial"],
    image: "/images/blog/feature-stores.jpg",
  },
] as const;

export const navigation = {
  main: [
    { name: "Solutions", href: "/#solutions" },
    { name: "Platform", href: "/#platform" },
    { name: "Shop", href: "/shop" },
    { name: "Pricing", href: "/pricing" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Contact", href: "/contact" },
  ],
  footer: {
    solutions: [
      { name: "Data Platforms", href: "/#solutions" },
      { name: "AI Product Design", href: "/#solutions" },
      { name: "MLOps & Reliability", href: "/#solutions" },
    ],
    platform: [
      { name: "Ops Control", href: "/tools/ops-control" },
      { name: "Pricing Copilot", href: "/tools/pricing-copilot" },
      { name: "Supply Forecaster", href: "/tools/supply-forecaster" },
      { name: "Risk Radar", href: "/tools/risk-radar" },
    ],
    company: [
      { name: "About", href: "/about" },
      { name: "Careers", href: "/careers" },
      { name: "Blog", href: "/blog" },
      { name: "Contact", href: "/contact" },
    ],
    legal: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Cookie Policy", href: "/cookies" },
    ],
  },
  social: [
    { name: "LinkedIn", href: "https://linkedin.com/company/dataquor" },
    { name: "Twitter", href: "https://twitter.com/dataquor" },
    { name: "GitHub", href: "https://github.com/dataquor" },
  ],
};

export const offices = [
  {
    city: "San Francisco",
    address: "548 Market St, Suite 72000",
    country: "United States",
  },
  {
    city: "London",
    address: "1 Canada Square, Canary Wharf",
    country: "United Kingdom",
  },
  {
    city: "Singapore",
    address: "1 Raffles Place, Tower One",
    country: "Singapore",
  },
];

export const budgetOptions = [
  { value: "50-100k", label: "$50K - $100K" },
  { value: "100-250k", label: "$100K - $250K" },
  { value: "250-500k", label: "$250K - $500K" },
  { value: "500k+", label: "$500K+" },
  { value: "not-sure", label: "Not sure yet" },
];

