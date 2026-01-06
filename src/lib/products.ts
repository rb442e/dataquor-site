// DataQuor Products & Services
// These can be one-time purchases or add-ons to subscriptions

export interface Product {
  id: string;
  name: string;
  description: string;
  longDescription?: string;
  price: number;
  originalPrice?: number; // For showing discounts
  image: string;
  category: "service" | "addon" | "training" | "support";
  features?: string[];
  priceId?: string; // Stripe Price ID
  popular?: boolean;
}

export const products: Product[] = [
  // Professional Services
  {
    id: "implementation-package",
    name: "Implementation Package",
    description: "Full setup and configuration of your DataQuor platform",
    longDescription:
      "Get your DataQuor platform up and running with our expert implementation team. Includes data migration, integration setup, and custom configuration.",
    price: 2500,
    image: "/images/products/implementation.jpg",
    category: "service",
    features: [
      "Dedicated implementation manager",
      "Data migration support",
      "Custom integrations",
      "User training sessions",
      "30-day post-launch support",
    ],
    popular: true,
  },
  {
    id: "data-audit",
    name: "Data Audit & Strategy",
    description: "Comprehensive analysis of your data infrastructure",
    longDescription:
      "Our data experts will analyze your current data infrastructure and provide actionable recommendations for improvement.",
    price: 1500,
    image: "/images/products/data-audit.jpg",
    category: "service",
    features: [
      "Infrastructure assessment",
      "Data quality analysis",
      "Security review",
      "Optimization roadmap",
      "Executive presentation",
    ],
  },
  {
    id: "custom-integration",
    name: "Custom Integration",
    description: "Connect DataQuor with your existing tools and systems",
    longDescription:
      "Our engineers will build custom integrations to connect DataQuor with your existing tech stack.",
    price: 3500,
    image: "/images/products/integration.jpg",
    category: "service",
    features: [
      "Requirements analysis",
      "Custom API development",
      "Testing & QA",
      "Documentation",
      "Maintenance guide",
    ],
  },

  // Add-ons
  {
    id: "extra-storage-100gb",
    name: "Extra Storage (100GB)",
    description: "Additional 100GB of data storage for your account",
    price: 49,
    image: "/images/products/storage.jpg",
    category: "addon",
    features: ["100GB additional storage", "No expiration", "Instant activation"],
  },
  {
    id: "extra-users-10",
    name: "Additional Users (10)",
    description: "Add 10 more team members to your account",
    price: 99,
    image: "/images/products/users.jpg",
    category: "addon",
    features: ["10 additional seats", "Full feature access", "Role management"],
  },
  {
    id: "api-calls-boost",
    name: "API Calls Boost",
    description: "50,000 additional API calls per month",
    price: 79,
    image: "/images/products/api.jpg",
    category: "addon",
    features: [
      "50,000 API calls",
      "Monthly renewal",
      "Priority processing",
    ],
  },
  {
    id: "advanced-analytics",
    name: "Advanced Analytics Module",
    description: "Unlock advanced ML models and predictive analytics",
    price: 199,
    originalPrice: 299,
    image: "/images/products/analytics.jpg",
    category: "addon",
    features: [
      "Predictive models",
      "Custom dashboards",
      "Data visualization",
      "Export capabilities",
    ],
    popular: true,
  },

  // Training
  {
    id: "team-training",
    name: "Team Training Session",
    description: "2-hour live training for your team (up to 10 people)",
    price: 500,
    image: "/images/products/training.jpg",
    category: "training",
    features: [
      "Live instructor",
      "Custom curriculum",
      "Q&A session",
      "Recording provided",
      "Follow-up materials",
    ],
  },
  {
    id: "admin-certification",
    name: "Admin Certification",
    description: "Comprehensive certification program for platform admins",
    price: 299,
    image: "/images/products/certification.jpg",
    category: "training",
    features: [
      "Self-paced course",
      "Hands-on labs",
      "Final exam",
      "Official certificate",
      "Badge for LinkedIn",
    ],
  },

  // Support
  {
    id: "priority-support",
    name: "Priority Support (1 Year)",
    description: "Skip the queue with priority support access",
    price: 999,
    image: "/images/products/support.jpg",
    category: "support",
    features: [
      "4-hour response time",
      "Dedicated support rep",
      "Phone support",
      "Screen sharing sessions",
      "Monthly check-ins",
    ],
    popular: true,
  },
  {
    id: "emergency-support",
    name: "Emergency Support Pack",
    description: "10 hours of emergency support credits",
    price: 750,
    image: "/images/products/emergency.jpg",
    category: "support",
    features: [
      "10 support hours",
      "24/7 availability",
      "15-min response",
      "No expiration",
    ],
  },
];

// Get products by category
export function getProductsByCategory(category: Product["category"]): Product[] {
  return products.filter((p) => p.category === category);
}

// Get product by ID
export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

// Get featured/popular products
export function getPopularProducts(): Product[] {
  return products.filter((p) => p.popular);
}

// Categories for filtering
export const categories = [
  { id: "all", name: "All Products" },
  { id: "service", name: "Professional Services" },
  { id: "addon", name: "Add-ons" },
  { id: "training", name: "Training" },
  { id: "support", name: "Support" },
] as const;

