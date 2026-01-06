import Stripe from "stripe";

// Server-side Stripe instance
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2023-10-16",
  typescript: true,
});

// Pricing plans configuration
export const pricingPlans = [
  {
    id: "starter",
    name: "Starter",
    description: "Perfect for small teams getting started with data analytics",
    price: {
      monthly: 99,
      yearly: 990,
    },
    priceId: {
      monthly: process.env.STRIPE_STARTER_MONTHLY_PRICE_ID,
      yearly: process.env.STRIPE_STARTER_YEARLY_PRICE_ID,
    },
    features: [
      "Up to 5 team members",
      "10GB data storage",
      "Basic analytics dashboard",
      "Email support",
      "API access",
      "Weekly reports",
    ],
    highlighted: false,
  },
  {
    id: "professional",
    name: "Professional",
    description: "For growing teams that need advanced features",
    price: {
      monthly: 299,
      yearly: 2990,
    },
    priceId: {
      monthly: process.env.STRIPE_PRO_MONTHLY_PRICE_ID,
      yearly: process.env.STRIPE_PRO_YEARLY_PRICE_ID,
    },
    features: [
      "Up to 20 team members",
      "100GB data storage",
      "Advanced analytics & ML models",
      "Priority support",
      "Full API access",
      "Real-time dashboards",
      "Custom integrations",
      "SSO authentication",
    ],
    highlighted: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "For large organizations with custom requirements",
    price: {
      monthly: null, // Custom pricing
      yearly: null,
    },
    priceId: {
      monthly: null,
      yearly: null,
    },
    features: [
      "Unlimited team members",
      "Unlimited data storage",
      "Custom ML model deployment",
      "24/7 dedicated support",
      "On-premise deployment option",
      "Custom SLA",
      "Advanced security & compliance",
      "Dedicated account manager",
    ],
    highlighted: false,
  },
] as const;

export type PricingPlan = (typeof pricingPlans)[number];
export type PlanId = PricingPlan["id"];
export type BillingInterval = "monthly" | "yearly";

// Helper to format price
export function formatPrice(amount: number | null): string {
  if (amount === null) return "Custom";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(amount);
}

// Get plan by ID
export function getPlanById(id: PlanId): PricingPlan | undefined {
  return pricingPlans.find((plan) => plan.id === id);
}

