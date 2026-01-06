"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { formatDate, cn } from "@/lib/utils";

interface BlogCardProps {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  tags: string[];
  image: string;
  className?: string;
}

export function BlogCard({
  id,
  title,
  excerpt,
  author,
  date,
  readTime,
  tags,
  image,
  className,
}: BlogCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className={cn("group", className)}
    >
      <Link
        href={`/blog/${id}`}
        className="block h-full overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-data-blue/30 hover:shadow-glass"
      >
        {/* Image */}
        <div className="relative aspect-[16/10] overflow-hidden bg-surface-light dark:bg-surface-dark">
          <div className="absolute inset-0 bg-gradient-to-br from-data-blue/10 to-teal/10" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-5xl opacity-20">📝</div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-3">
            {tags.slice(0, 2).map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h3 className="text-lg font-semibold mb-2 group-hover:text-data-blue transition-colors line-clamp-2">
            {title}
          </h3>

          {/* Excerpt */}
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
            {excerpt}
          </p>

          {/* Meta */}
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{author}</span>
            <div className="flex items-center gap-3">
              <span>{formatDate(date)}</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {readTime}
              </span>
            </div>
          </div>

          {/* Read more */}
          <div className="mt-4 flex items-center text-sm font-medium text-data-blue opacity-0 group-hover:opacity-100 transition-opacity">
            <span>Read article</span>
            <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

interface BlogGridProps {
  posts: Array<BlogCardProps>;
  className?: string;
}

export function BlogGrid({ posts, className }: BlogGridProps) {
  return (
    <div className={cn("grid gap-8 md:grid-cols-2 lg:grid-cols-3", className)}>
      {posts.map((post, index) => (
        <motion.div
          key={post.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
        >
          <BlogCard {...post} />
        </motion.div>
      ))}
    </div>
  );
}

