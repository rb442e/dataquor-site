import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { constructMetadata } from "@/lib/seo";
import { Navbar, Footer, Section, SectionHeader, StatGrid } from "@/components/ui";
import { AnimatedGridBackground } from "@/components/visuals";
import { tools } from "@/lib/data";

interface ToolPageProps {
  params: { slug: string };
}

// Generate static params for all tools
export function generateStaticParams() {
  return tools.map((tool) => ({
    slug: tool.href.split("/").pop(),
  }));
}

// Generate metadata for each tool
export function generateMetadata({ params }: ToolPageProps): Metadata {
  const tool = tools.find((t) => t.href.split("/").pop() === params.slug);

  if (!tool) {
    return constructMetadata({ title: "Tool Not Found" });
  }

  return constructMetadata({
    title: tool.name,
    description: tool.description,
    canonical: `https://dataquor.com/tools/${params.slug}`,
  });
}

export default function ToolPage({ params }: ToolPageProps) {
  const tool = tools.find((t) => t.href.split("/").pop() === params.slug);

  if (!tool) {
    notFound();
  }

  // Mock stats for the tool
  const stats = [
    { value: "50+", label: "Enterprise deployments" },
    { value: "99.9%", label: "Uptime SLA" },
    { value: "<2s", label: "Query latency" },
  ];

  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-20">
        {/* Hero */}
        <Section variant="dark" className="relative overflow-hidden">
          <AnimatedGridBackground variant="section" />
          <div className="relative z-10">
            <Link
              href="/#platform"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Platform
            </Link>

            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <span className="tag mb-4">{tool.tag}</span>
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4 font-display">
                  {tool.name}
                </h1>
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  {tool.description}
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/contact" className="btn-primary">
                    Request Demo
                  </Link>
                  <button className="btn-secondary">Watch Video</button>
                </div>
              </div>

              {/* Tool Preview/Screenshot placeholder */}
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-surface-dark/50 border border-white/10">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4 opacity-30">📊</div>
                    <p className="text-sm text-muted-foreground">
                      Interactive demo coming soon
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Stats */}
        <Section variant="light" className="py-12">
          <StatGrid stats={stats} className="max-w-3xl mx-auto" />
        </Section>

        {/* Features */}
        <Section variant="default">
          <SectionHeader
            title="Key capabilities"
            subtitle={`Everything you need to ${tool.summary.toLowerCase()}.`}
          />

          <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            {tool.features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-6 rounded-xl bg-surface-light dark:bg-surface-dark/30"
              >
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-teal/20 text-teal flex items-center justify-center">
                  <Check className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="font-semibold mb-1">{feature}</h3>
                  <p className="text-sm text-muted-foreground">
                    Enterprise-ready implementation with full audit trails and
                    compliance support.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Integration */}
        <Section variant="gradient">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader
                label="Integration"
                title="Works with your stack"
                subtitle="Seamlessly integrate with your existing data infrastructure and workflows."
                align="left"
                className="mb-8"
              />
              <div className="grid grid-cols-3 gap-4">
                {[
                  "Snowflake",
                  "Databricks",
                  "BigQuery",
                  "AWS",
                  "Azure",
                  "GCP",
                ].map((tech) => (
                  <div
                    key={tech}
                    className="p-4 rounded-lg bg-background border border-border text-center text-sm font-medium"
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-data-blue/20 to-teal/20 flex items-center justify-center">
                <div className="text-6xl opacity-30">🔗</div>
              </div>
            </div>
          </div>
        </Section>

        {/* CTA */}
        <Section variant="dark">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4 font-display">
              Ready to get started?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              See how {tool.name} can transform your operations with a
              personalized demo.
            </p>
            <Link href="/contact" className="btn-primary">
              Book a Demo
            </Link>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}

