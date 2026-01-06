"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import {
  Navbar,
  Footer,
  Section,
  SectionHeader,
  LogoMarquee,
  ToolGrid,
  CaseGrid,
  ServiceGrid,
  Timeline,
  BlogGrid,
  LeadForm,
} from "@/components/ui";
import {
  AnimatedGridBackground,
  FlowLines,
  DataSphere,
  FloatingData,
} from "@/components/visuals";
import { copy } from "@/lib/copy";
import { tools, caseStudies, services, processSteps, blogPosts } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <AnimatedGridBackground variant="hero" />
          <FlowLines variant="diagonal" className="opacity-50" />
          
          <div className="section-container relative z-10 py-32 lg:py-40">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Hero Content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] font-display text-balance">
                  {copy.hero.headline.split("AI").map((part, i) =>
                    i === 0 ? (
                      <span key={i}>
                        {part}
                        <span className="gradient-text">AI</span>
                      </span>
                    ) : (
                      part
                    )
                  )}
                </h1>

                <p className="mt-6 text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-xl">
                  {copy.hero.subhead}
                </p>

                {/* Bullets */}
                <ul className="mt-8 space-y-3">
                  {copy.hero.bullets.map((bullet, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
                      className="flex items-start gap-3"
                    >
                      <span className="flex-shrink-0 w-5 h-5 mt-0.5 rounded-full bg-teal/20 text-teal flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </span>
                      <span className="text-muted-foreground">{bullet}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* CTAs */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.4 }}
                  className="mt-10 flex flex-col sm:flex-row gap-4"
                >
                  <Link href="/contact" className="btn-primary">
                    {copy.hero.cta.primary}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link href="#platform" className="btn-secondary">
                    {copy.hero.cta.secondary}
                  </Link>
                </motion.div>
              </motion.div>

              {/* Hero Visual */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="hidden lg:flex justify-center"
              >
                <DataSphere size="lg" />
              </motion.div>
            </div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2"
            >
              <div className="w-1 h-2 rounded-full bg-muted-foreground/50" />
            </motion.div>
          </motion.div>
        </section>

        {/* Trusted By */}
        <Section variant="light" className="py-12 lg:py-16">
          <div className="text-center mb-8">
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              {copy.trustedBy.title}
            </p>
          </div>
          <LogoMarquee />
        </Section>

        {/* What We Do */}
        <Section id="solutions" variant="default">
          <SectionHeader
            label={copy.whatWeDo.sectionLabel}
            title={copy.whatWeDo.title}
            subtitle={copy.whatWeDo.subtitle}
          />
          <ServiceGrid services={services as unknown as Parameters<typeof ServiceGrid>[0]["services"]} />
        </Section>

        {/* Platform Showcase */}
        <Section id="platform" variant="dark" className="relative overflow-hidden">
          <FloatingData />
          <div className="relative z-10">
            <SectionHeader
              label={copy.platform.sectionLabel}
              title={copy.platform.title}
              subtitle={copy.platform.subtitle}
            />
            <ToolGrid tools={tools as unknown as Parameters<typeof ToolGrid>[0]["tools"]} />
          </div>
        </Section>

        {/* Case Studies */}
        <Section variant="gradient">
          <SectionHeader
            label={copy.caseStudies.sectionLabel}
            title={copy.caseStudies.title}
            subtitle={copy.caseStudies.subtitle}
          />
          <CaseGrid cases={caseStudies as unknown as Parameters<typeof CaseGrid>[0]["cases"]} />
          <div className="mt-12 text-center">
            <Link href="/case-studies" className="btn-secondary">
              {copy.caseStudies.cta}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Section>

        {/* Process */}
        <Section variant="light">
          <SectionHeader
            label={copy.process.sectionLabel}
            title={copy.process.title}
            subtitle={copy.process.subtitle}
          />
          <Timeline steps={processSteps as unknown as Parameters<typeof Timeline>[0]["steps"]} />
        </Section>

        {/* Research & Insights */}
        <Section variant="default">
          <SectionHeader
            label={copy.research.sectionLabel}
            title={copy.research.title}
            subtitle={copy.research.subtitle}
          />
          <BlogGrid posts={blogPosts.slice(0, 3) as unknown as Parameters<typeof BlogGrid>[0]["posts"]} />
          <div className="mt-12 text-center">
            <Link href="/blog" className="btn-secondary">
              {copy.research.cta}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" variant="dark" className="relative overflow-hidden">
          <FlowLines variant="horizontal" className="opacity-30" />
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <SectionHeader
                label={copy.contact.sectionLabel}
                title={copy.contact.title}
                subtitle={copy.contact.subtitle}
                align="left"
                className="mb-0 lg:mb-0"
              />
            </div>
            <LeadForm />
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}

