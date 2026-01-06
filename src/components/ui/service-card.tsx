"use client";

import { motion } from "framer-motion";
import { Database, Sparkles, Cog, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  database: Database,
  sparkles: Sparkles,
  cog: Cog,
};

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  features: string[];
  className?: string;
}

export function ServiceCard({
  title,
  description,
  icon,
  features,
  className,
}: ServiceCardProps) {
  const Icon = iconMap[icon] || Database;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className={cn(
        "group p-6 lg:p-8 rounded-2xl border border-border bg-card transition-all duration-300 hover:border-data-blue/30 hover:shadow-glass",
        className
      )}
    >
      {/* Icon */}
      <div className="mb-6 inline-flex p-4 rounded-2xl bg-gradient-to-br from-data-blue to-teal text-white shadow-glow">
        <Icon className="h-8 w-8" />
      </div>

      {/* Title */}
      <h3 className="text-2xl font-semibold mb-3 font-display group-hover:text-data-blue transition-colors">
        {title}
      </h3>

      {/* Description */}
      <p className="text-muted-foreground mb-6 leading-relaxed">{description}</p>

      {/* Features */}
      <ul className="space-y-3">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3 text-sm">
            <span className="flex-shrink-0 w-5 h-5 rounded-full bg-teal/20 text-teal flex items-center justify-center text-xs">
              ✓
            </span>
            <span className="text-muted-foreground">{feature}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

interface ServiceGridProps {
  services: Array<ServiceCardProps>;
  className?: string;
}

export function ServiceGrid({ services, className }: ServiceGridProps) {
  return (
    <div className={cn("grid gap-8 lg:grid-cols-3", className)}>
      {services.map((service, index) => (
        <motion.div
          key={service.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
        >
          <ServiceCard {...service} />
        </motion.div>
      ))}
    </div>
  );
}

