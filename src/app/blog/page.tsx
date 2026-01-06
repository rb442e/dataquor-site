"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { motion } from "framer-motion";
import { Navbar, Footer, Section, SectionHeader, BlogGrid } from "@/components/ui";
import { blogPosts } from "@/lib/data";
import { cn } from "@/lib/utils";

// Extract unique tags from blog posts
const allTags = Array.from(
  new Set(blogPosts.flatMap((post) => post.tags))
).sort();

export default function BlogPage() {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = blogPosts.filter((post) => {
    const matchesTag = !selectedTag || post.tags.includes(selectedTag);
    const matchesSearch =
      !searchQuery ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTag && matchesSearch;
  });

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
              label="Research & Insights"
              title="Thought leadership from the field"
              subtitle="Practical insights on building AI products that work in the real world. From architecture patterns to user experience design."
              align="left"
              className="mb-0"
            />
          </div>
        </Section>

        {/* Filters */}
        <Section variant="light" className="py-8">
          <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
            {/* Search */}
            <div className="relative max-w-md flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="form-input pl-10"
              />
            </div>

            {/* Tag filters */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedTag(null)}
                className={cn(
                  "px-3 py-1.5 text-sm font-medium rounded-full transition-colors",
                  !selectedTag
                    ? "bg-data-blue text-white"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                )}
              >
                All
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={cn(
                    "px-3 py-1.5 text-sm font-medium rounded-full transition-colors",
                    selectedTag === tag
                      ? "bg-data-blue text-white"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </Section>

        {/* Blog Grid */}
        <Section variant="default">
          {filteredPosts.length > 0 ? (
            <BlogGrid posts={filteredPosts as unknown as Parameters<typeof BlogGrid>[0]["posts"]} />
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-lg text-muted-foreground">
                No articles found matching your criteria.
              </p>
              <button
                onClick={() => {
                  setSelectedTag(null);
                  setSearchQuery("");
                }}
                className="mt-4 btn-secondary"
              >
                Clear filters
              </button>
            </motion.div>
          )}
        </Section>

        {/* Newsletter CTA */}
        <Section variant="gradient">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4 font-display">
              Stay ahead of the curve
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Get our latest research and insights delivered to your inbox.
              No spam, just practical AI content.
            </p>
            <form
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="form-input flex-1"
              />
              <button type="submit" className="btn-primary">
                Subscribe
              </button>
            </form>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}

