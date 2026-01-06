"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface CaseCardProps {
  id: string;
  client: string;
  title: string;
  summary: string;
  metrics: Array<{ value: string; label: string }>;
  tags: string[];
  image: string;
  className?: string;
}

export function CaseCard({
  id,
  client,
  title,
  summary,
  metrics,
  tags,
  image,
  className,
}: CaseCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className={cn("group", className)}
    >
      <Link
        href={`/case-studies#${id}`}
        className="block h-full overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-data-blue/30 hover:shadow-glass"
      >
        {/* Image */}
        <div className="relative aspect-[16/9] overflow-hidden bg-surface-light dark:bg-surface-dark">
          <div className="absolute inset-0 bg-gradient-to-br from-data-blue/20 to-teal/20" />
          {/* Placeholder for case study image */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-6xl opacity-20">📊</div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Client & Title */}
          <p className="text-sm font-medium text-data-blue mb-1">{client}</p>
          <h3 className="text-xl font-semibold mb-2 group-hover:text-data-blue transition-colors line-clamp-2">
            {title}
          </h3>
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
            {summary}
          </p>

          {/* Metrics */}
          <div className="flex gap-4 mb-4 pb-4 border-b border-border">
            {metrics.slice(0, 3).map((metric, index) => (
              <div key={index} className="flex-1 min-w-0">
                <div className="text-lg font-bold text-data-blue truncate">
                  {metric.value}
                </div>
                <div className="text-xs text-muted-foreground truncate">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-1 rounded-full bg-secondary text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* View Details */}
          <div className="mt-4 flex items-center text-sm font-medium text-data-blue opacity-0 group-hover:opacity-100 transition-opacity">
            <span>View case study</span>
            <ArrowUpRight className="ml-1 h-4 w-4" />
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

interface CaseGridProps {
  cases: Array<CaseCardProps>;
  className?: string;
}

export function CaseGrid({ cases, className }: CaseGridProps) {
  return (
    <div
      className={cn("grid gap-8 md:grid-cols-2 lg:grid-cols-3", className)}
    >
      {cases.map((caseStudy, index) => (
        <motion.div
          key={caseStudy.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
        >
          <CaseCard {...caseStudy} />
        </motion.div>
      ))}
    </div>
  );
}

