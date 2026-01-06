"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Sparkles, ArrowRight, Loader2 } from "lucide-react";
import { useSession } from "next-auth/react";
import { Navbar, Footer, Section, SectionHeader } from "@/components/ui";
import { pricingPlans, formatPrice, BillingInterval, PlanId } from "@/lib/stripe";
import { cn } from "@/lib/utils";

export default function PricingPage() {
  const { data: session } = useSession();
  const [interval, setInterval] = useState<BillingInterval>("monthly");
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const handleCheckout = async (planId: PlanId) => {
    if (planId === "enterprise") {
      // Redirect to contact for enterprise
      window.location.href = "/contact";
      return;
    }

    setLoadingPlan(planId);

    try {
      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planId, interval }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        console.error("Checkout error:", data.error);
        alert(data.error || "Failed to start checkout");
      }
    } catch (error) {
      console.error("Checkout error:", error);
      alert("Failed to start checkout. Please try again.");
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-20">
        {/* Hero */}
        <Section variant="dark" className="relative overflow-hidden">
          <div className="absolute inset-0 grid-background opacity-30" />
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <SectionHeader
              label="Pricing"
              title="Simple, transparent pricing"
              subtitle="Choose the plan that fits your team. All plans include a 14-day free trial."
            />

            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <span
                className={cn(
                  "text-sm font-medium transition-colors",
                  interval === "monthly" ? "text-white" : "text-muted-foreground"
                )}
              >
                Monthly
              </span>
              <button
                onClick={() =>
                  setInterval(interval === "monthly" ? "yearly" : "monthly")
                }
                className="relative w-14 h-7 rounded-full bg-surface-dark border border-white/20 transition-colors"
                aria-label="Toggle billing interval"
              >
                <motion.div
                  className="absolute top-1 w-5 h-5 rounded-full bg-data-blue"
                  animate={{ left: interval === "monthly" ? "4px" : "32px" }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </button>
              <span
                className={cn(
                  "text-sm font-medium transition-colors",
                  interval === "yearly" ? "text-white" : "text-muted-foreground"
                )}
              >
                Yearly
                <span className="ml-1.5 text-xs text-teal">(Save 17%)</span>
              </span>
            </div>
          </div>
        </Section>

        {/* Pricing Cards */}
        <Section variant="default" className="-mt-20 pt-0">
          <div className="grid gap-8 lg:grid-cols-3 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className={cn(
                  "relative rounded-2xl border p-8",
                  plan.highlighted
                    ? "border-data-blue bg-gradient-to-b from-data-blue/10 to-transparent shadow-glow"
                    : "border-border bg-card"
                )}
              >
                {/* Popular badge */}
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-data-blue text-white text-sm font-medium shadow-lg">
                      <Sparkles className="w-4 h-4" />
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Plan header */}
                <div className="text-center mb-8">
                  <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {plan.description}
                  </p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-bold">
                      {formatPrice(plan.price[interval])}
                    </span>
                    {plan.price[interval] && (
                      <span className="text-muted-foreground">
                        /{interval === "monthly" ? "mo" : "yr"}
                      </span>
                    )}
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => handleCheckout(plan.id)}
                  disabled={loadingPlan === plan.id}
                  className={cn(
                    "w-full mb-8 justify-center",
                    plan.highlighted ? "btn-primary" : "btn-secondary"
                  )}
                >
                  {loadingPlan === plan.id ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Processing...
                    </>
                  ) : plan.id === "enterprise" ? (
                    <>
                      Contact Sales
                      <ArrowRight className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      Start Free Trial
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                {/* Features */}
                <ul className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <Check className="w-5 h-5 text-teal flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* FAQ */}
        <Section variant="light">
          <SectionHeader
            title="Frequently asked questions"
            subtitle="Everything you need to know about our pricing."
          />
          <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            {[
              {
                q: "Can I change plans later?",
                a: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle.",
              },
              {
                q: "What payment methods do you accept?",
                a: "We accept all major credit cards (Visa, Mastercard, American Express) and can arrange invoice billing for Enterprise plans.",
              },
              {
                q: "Is there a free trial?",
                a: "Yes! All plans come with a 14-day free trial. No credit card required to start.",
              },
              {
                q: "What happens when my trial ends?",
                a: "You'll be prompted to add a payment method. If you don't, your account will be paused until you subscribe.",
              },
              {
                q: "Can I cancel anytime?",
                a: "Absolutely. You can cancel your subscription at any time from your dashboard. You'll retain access until the end of your billing period.",
              },
              {
                q: "Do you offer refunds?",
                a: "We offer a 30-day money-back guarantee for annual plans. Monthly plans can be cancelled but are not refunded.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-background border border-border"
              >
                <h3 className="font-semibold mb-2">{faq.q}</h3>
                <p className="text-sm text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* CTA */}
        <Section variant="gradient">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4 font-display">
              Need a custom solution?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our enterprise plan can be customized to fit your organization's specific needs.
              Let's talk about what you're building.
            </p>
            <Link href="/contact" className="btn-primary">
              Contact Sales
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}

