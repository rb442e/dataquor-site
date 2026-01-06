"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TimelineStep {
  step: number;
  title: string;
  description: string;
  activities: string[];
}

interface TimelineProps {
  steps: TimelineStep[];
  className?: string;
}

export function Timeline({ steps, className }: TimelineProps) {
  return (
    <div className={cn("relative", className)}>
      {/* Vertical line for mobile */}
      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-data-blue via-teal to-data-blue lg:hidden" />

      {/* Horizontal line for desktop */}
      <div className="hidden lg:block absolute top-[60px] left-0 right-0 h-0.5 bg-gradient-to-r from-data-blue via-teal to-data-blue" />

      <div className="grid gap-8 lg:grid-cols-4 lg:gap-6">
        {steps.map((step, index) => (
          <motion.div
            key={step.step}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.15, duration: 0.5 }}
            className="relative pl-12 lg:pl-0"
          >
            {/* Step number circle - mobile */}
            <div className="absolute left-0 top-0 lg:relative lg:mx-auto lg:mb-6">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 + 0.2, type: "spring" }}
                className="relative"
              >
                <div className="w-8 h-8 lg:w-12 lg:h-12 rounded-full bg-data-blue text-white flex items-center justify-center font-bold text-sm lg:text-base shadow-glow">
                  {step.step}
                </div>
                {/* Pulse animation */}
                <div className="absolute inset-0 rounded-full bg-data-blue/30 animate-ping motion-reduce:animate-none" />
              </motion.div>
            </div>

            {/* Content */}
            <div className="lg:text-center">
              <h3 className="text-xl font-semibold mb-2 font-display">
                {step.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {step.description}
              </p>

              {/* Activities */}
              <ul className="space-y-2 lg:text-left lg:max-w-[200px] lg:mx-auto">
                {step.activities.map((activity, actIndex) => (
                  <motion.li
                    key={actIndex}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + actIndex * 0.05 + 0.3 }}
                    className="flex items-start gap-2 text-sm"
                  >
                    <span className="text-teal mt-1">✓</span>
                    <span className="text-muted-foreground">{activity}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

