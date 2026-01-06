"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Calculator,
  TrendingUp,
  Shield,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  dashboard: LayoutDashboard,
  calculator: Calculator,
  trending: TrendingUp,
  shield: Shield,
};

interface ToolCardProps {
  name: string;
  tag: string;
  summary: string;
  href: string;
  icon?: string;
  className?: string;
}

export function ToolCard({
  name,
  tag,
  summary,
  href,
  icon = "dashboard",
  className,
}: ToolCardProps) {
  const Icon = iconMap[icon] || LayoutDashboard;

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className={cn("group", className)}
    >
      <Link
        href={href}
        className="block h-full p-6 lg:p-8 glass-card dark:glass-card-dark transition-all duration-300 hover:shadow-glow group-hover:border-data-blue/30"
      >
        {/* Icon */}
        <div className="mb-4 inline-flex p-3 rounded-xl bg-data-blue/10 dark:bg-data-blue/20 text-data-blue">
          <Icon className="h-6 w-6" />
        </div>

        {/* Tag */}
        <span className="tag mb-3">{tag}</span>

        {/* Title */}
        <h3 className="text-xl font-semibold mb-2 group-hover:text-data-blue transition-colors">
          {name}
        </h3>

        {/* Summary */}
        <p className="text-muted-foreground text-sm leading-relaxed">
          {summary}
        </p>

        {/* Hover indicator */}
        <div className="mt-4 flex items-center text-sm font-medium text-data-blue opacity-0 group-hover:opacity-100 transition-opacity">
          <span>Learn more</span>
          <svg
            className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
      </Link>
    </motion.div>
  );
}

interface ToolGridProps {
  tools: Array<{
    name: string;
    tag: string;
    summary: string;
    href: string;
    icon?: string;
  }>;
  className?: string;
}

export function ToolGrid({ tools, className }: ToolGridProps) {
  return (
    <div
      className={cn(
        "grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
        className
      )}
    >
      {tools.map((tool, index) => (
        <motion.div
          key={tool.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
        >
          <ToolCard {...tool} />
        </motion.div>
      ))}
    </div>
  );
}

