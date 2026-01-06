import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { constructMetadata } from "@/lib/seo";
import { Navbar, Footer, Section, SectionHeader, StatGrid } from "@/components/ui";
import { caseStudies } from "@/lib/data";

export const metadata: Metadata = constructMetadata({
  title: "Case Studies",
  description:
    "See how DataQuor has helped leading companies transform their operations with AI-powered solutions. Explore our proven track record of enterprise AI delivery.",
  canonical: "https://dataquor.com/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-20">
        {/* Hero */}
        <Section variant="dark" className="relative overflow-hidden">
          <div className="absolute inset-0 grid-background opacity-50" />
          <div className="relative z-10 max-w-4xl">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <SectionHeader
              label="Case Studies"
              title="Proven impact at enterprise scale"
              subtitle="Explore how we've helped leading companies transform their operations with AI-powered solutions that deliver measurable business outcomes."
              align="left"
              className="mb-0"
            />
          </div>
        </Section>

        {/* Case Studies */}
        {caseStudies.map((study, index) => (
          <Section
            key={study.id}
            id={study.id}
            variant={index % 2 === 0 ? "default" : "light"}
          >
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Content */}
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <span className="inline-block mb-4 text-sm font-semibold tracking-wider text-data-blue uppercase">
                  {study.client}
                </span>
                <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4 font-display">
                  {study.title}
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  {study.summary}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {study.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Challenge / Solution */}
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2">The Challenge</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {study.challenge}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Our Solution</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {study.solution}
                    </p>
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="mt-6">
                  <h3 className="font-semibold mb-3">Tech Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {study.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Metrics & Results */}
              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <div className="p-8 lg:p-10 rounded-2xl bg-surface-dark text-white">
                  <h3 className="font-semibold mb-6 text-lg">Key Results</h3>
                  <StatGrid
                    stats={study.metrics}
                    className="mb-8 [&_.stat-value]:text-data-blue-300"
                  />
                  <ul className="space-y-3">
                    {study.results.map((result, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm">
                        <span className="flex-shrink-0 w-5 h-5 mt-0.5 rounded-full bg-teal/20 text-teal flex items-center justify-center text-xs">
                          ✓
                        </span>
                        <span className="text-slate-300">{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Section>
        ))}

        {/* CTA */}
        <Section variant="gradient">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4 font-display">
              Ready to achieve similar results?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's discuss how we can help transform your operations with
              AI-powered solutions.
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

