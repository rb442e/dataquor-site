import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Calendar, User } from "lucide-react";
import { constructMetadata } from "@/lib/seo";
import { Navbar, Footer, Section, SectionHeader, BlogGrid } from "@/components/ui";
import { blogPosts } from "@/lib/data";
import { formatDate } from "@/lib/utils";

interface BlogPostPageProps {
  params: { id: string };
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    id: post.id,
  }));
}

export function generateMetadata({ params }: BlogPostPageProps): Metadata {
  const post = blogPosts.find((p) => p.id === params.id);

  if (!post) {
    return constructMetadata({ title: "Post Not Found" });
  }

  return constructMetadata({
    title: post.title,
    description: post.excerpt,
    canonical: `https://dataquor.com/blog/${params.id}`,
  });
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = blogPosts.find((p) => p.id === params.id);

  if (!post) {
    notFound();
  }

  // Get related posts (same tags, excluding current)
  const relatedPosts = blogPosts
    .filter(
      (p) => p.id !== post.id && p.tags.some((tag) => post.tags.includes(tag))
    )
    .slice(0, 3);

  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-20">
        {/* Hero */}
        <Section variant="dark" className="relative overflow-hidden">
          <div className="absolute inset-0 grid-background opacity-50" />
          <div className="relative z-10 max-w-4xl mx-auto">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 font-display text-balance">
              {post.title}
            </h1>

            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              {post.excerpt}
            </p>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(post.date)}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>
        </Section>

        {/* Content */}
        <Section variant="default">
          <article className="max-w-3xl mx-auto prose prose-slate dark:prose-invert prose-headings:font-display prose-headings:tracking-tight prose-a:text-data-blue prose-a:no-underline hover:prose-a:underline">
            {/* Placeholder content - in production, this would come from a CMS */}
            <p className="lead">
              This is a placeholder for the full blog post content. In a
              production environment, this content would typically be fetched
              from a CMS like Sanity, Contentful, or stored as MDX files.
            </p>

            <h2>Introduction</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
              ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
              aliquip ex ea commodo consequat.
            </p>

            <h2>Key Concepts</h2>
            <p>
              Duis aute irure dolor in reprehenderit in voluptate velit esse
              cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
              cupidatat non proident, sunt in culpa qui officia deserunt mollit
              anim id est laborum.
            </p>

            <ul>
              <li>First key point with detailed explanation</li>
              <li>Second key point building on the first</li>
              <li>Third key point with practical applications</li>
              <li>Fourth key point with industry examples</li>
            </ul>

            <h2>Implementation Details</h2>
            <p>
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem
              accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
              quae ab illo inventore veritatis et quasi architecto beatae vitae
              dicta sunt explicabo.
            </p>

            <pre>
              <code>{`// Example code snippet
function processData(input) {
  return input
    .filter(item => item.isValid)
    .map(item => transform(item));
}`}</code>
            </pre>

            <h2>Best Practices</h2>
            <p>
              Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit
              aut fugit, sed quia consequuntur magni dolores eos qui ratione
              voluptatem sequi nesciunt.
            </p>

            <blockquote>
              "The best AI systems are those that augment human decision-making
              rather than replace it entirely." — DataQuor Research Team
            </blockquote>

            <h2>Conclusion</h2>
            <p>
              Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet,
              consectetur, adipisci velit, sed quia non numquam eius modi tempora
              incidunt ut labore et dolore magnam aliquam quaerat voluptatem.
            </p>
          </article>
        </Section>

        {/* Share & CTA */}
        <Section variant="light" className="py-12">
          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-sm font-medium mb-2">Share this article</p>
              <div className="flex gap-2">
                {["LinkedIn", "Twitter", "Email"].map((platform) => (
                  <button
                    key={platform}
                    className="px-4 py-2 text-sm font-medium rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                  >
                    {platform}
                  </button>
                ))}
              </div>
            </div>
            <Link href="/contact" className="btn-primary">
              Discuss Your Project
            </Link>
          </div>
        </Section>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <Section variant="default">
            <SectionHeader
              title="Related articles"
              subtitle="Continue exploring topics you might find interesting."
            />
            <BlogGrid posts={relatedPosts as unknown as Parameters<typeof BlogGrid>[0]["posts"]} />
          </Section>
        )}
      </main>
      <Footer />
    </>
  );
}

