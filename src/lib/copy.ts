// DataQuor Marketing Copy
// All text content for easy editing and localization

export const copy = {
  hero: {
    headline: "Designing data & AI products that enterprises actually ship.",
    subhead:
      "DataQuor blends research-grade modeling with product design to deliver digital tools trusted by multinational teams.",
    bullets: [
      "Operational copilots that teams adopt, not shelve.",
      "MLOps baked-in: reproducibility, monitoring, rollback.",
      "Design systems for explainable AI & regulated industries.",
    ],
    cta: {
      primary: "Book a Demo",
      secondary: "Explore Tools",
    },
  },

  trustedBy: {
    title: "Trusted by industry leaders",
    subtitle: "Powering digital transformation at scale",
  },

  whatWeDo: {
    sectionLabel: "What We Do",
    title: "End-to-end AI product delivery",
    subtitle:
      "From strategy to production, we help enterprises build data products that drive measurable outcomes.",
  },

  platform: {
    sectionLabel: "Platform",
    title: "Digital tools for operational excellence",
    subtitle:
      "Purpose-built applications that embed AI into daily workflows—designed for adoption, built for scale.",
  },

  caseStudies: {
    sectionLabel: "Case Studies",
    title: "Proven impact at enterprise scale",
    subtitle:
      "See how we've helped leading companies transform their operations with AI-powered solutions.",
    cta: "View all case studies",
  },

  process: {
    sectionLabel: "Our Process",
    title: "From insight to impact",
    subtitle:
      "A proven methodology that de-risks AI investments and accelerates time-to-value.",
  },

  research: {
    sectionLabel: "Research & Insights",
    title: "Thought leadership from the field",
    subtitle:
      "Practical insights on building AI products that work in the real world.",
    cta: "View all articles",
  },

  contact: {
    sectionLabel: "Get Started",
    title: "Let's build something great together",
    subtitle:
      "Tell us about your challenge. We'll respond within one business day.",
    form: {
      name: "Full Name",
      namePlaceholder: "Jane Smith",
      email: "Work Email",
      emailPlaceholder: "jane@company.com",
      company: "Company",
      companyPlaceholder: "Acme Corp",
      useCase: "Tell us about your project",
      useCasePlaceholder:
        "We're looking to improve our demand forecasting accuracy...",
      budget: "Budget Range",
      budgetPlaceholder: "Select a range",
      submit: "Send Message",
      submitting: "Sending...",
      success: {
        title: "Message sent!",
        message: "We'll be in touch within one business day.",
      },
      error: {
        title: "Something went wrong",
        message: "Please try again or email us directly at hello@dataquor.com",
      },
    },
  },

  footer: {
    tagline: "Designing data & AI products that enterprises actually ship.",
    copyright: `© ${new Date().getFullYear()} DataQuor. All rights reserved.`,
    newsletter: {
      title: "Stay updated",
      placeholder: "Enter your email",
      cta: "Subscribe",
    },
  },

  common: {
    learnMore: "Learn more",
    viewDetails: "View details",
    readMore: "Read more",
    backToHome: "Back to home",
    loading: "Loading...",
    error: "Something went wrong",
  },
} as const;

export type Copy = typeof copy;

