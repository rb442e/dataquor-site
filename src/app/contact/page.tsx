import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail, Phone, MapPin } from "lucide-react";
import { constructMetadata } from "@/lib/seo";
import { Navbar, Footer, Section, SectionHeader, LeadForm } from "@/components/ui";
import { FlowLines } from "@/components/visuals";
import { offices } from "@/lib/data";

export const metadata: Metadata = constructMetadata({
  title: "Contact",
  description:
    "Get in touch with DataQuor. Let's discuss how we can help transform your operations with AI-powered solutions.",
  canonical: "https://dataquor.com/contact",
});

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-20">
        {/* Hero */}
        <Section variant="dark" className="relative overflow-hidden min-h-[60vh] flex items-center">
          <FlowLines variant="horizontal" className="opacity-30" />
          <div className="relative z-10 w-full">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              {/* Left: Info */}
              <div>
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors mb-8"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Home
                </Link>
                <SectionHeader
                  label="Get Started"
                  title="Let's build something great together"
                  subtitle="Tell us about your challenge. We typically respond within one business day."
                  align="left"
                  className="mb-8"
                />

                {/* Contact Info */}
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-white/10">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium">Email</p>
                      <a
                        href="mailto:hello@dataquor.com"
                        className="text-muted-foreground hover:text-white transition-colors"
                      >
                        hello@dataquor.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-white/10">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium">Phone</p>
                      <a
                        href="tel:+1-415-555-0123"
                        className="text-muted-foreground hover:text-white transition-colors"
                      >
                        +1 (415) 555-0123
                      </a>
                    </div>
                  </div>
                </div>

                {/* Offices */}
                <div className="mt-10">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Global Offices
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-3">
                    {offices.map((office) => (
                      <div
                        key={office.city}
                        className="p-4 rounded-lg bg-white/5"
                      >
                        <p className="font-medium">{office.city}</p>
                        <p className="text-sm text-muted-foreground">
                          {office.address}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {office.country}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Form */}
              <div className="lg:pt-16">
                <div className="p-8 rounded-2xl bg-background dark:bg-surface-dark/50 backdrop-blur-sm">
                  <LeadForm />
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* FAQ or Additional Info */}
        <Section variant="light">
          <SectionHeader
            title="Frequently asked questions"
            subtitle="Quick answers to common questions about working with DataQuor."
          />
          <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            {[
              {
                q: "What industries do you work with?",
                a: "We work across retail, energy, logistics, financial services, and healthcare. Our solutions are designed for enterprise environments with complex data requirements.",
              },
              {
                q: "How long does a typical engagement take?",
                a: "Project timelines vary based on scope. A proof-of-concept typically takes 4-8 weeks, while full platform implementations can span 3-6 months.",
              },
              {
                q: "Do you offer ongoing support?",
                a: "Yes, we provide managed services and support packages to ensure your solutions continue to perform and evolve with your business needs.",
              },
              {
                q: "Can you work with our existing tech stack?",
                a: "Absolutely. We're technology-agnostic and design solutions that integrate with your existing infrastructure, whether cloud or on-premise.",
              },
            ].map((faq, index) => (
              <div key={index} className="p-6 rounded-xl bg-background border border-border">
                <h3 className="font-semibold mb-2">{faq.q}</h3>
                <p className="text-sm text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}

