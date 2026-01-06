"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FlowLinesProps {
  className?: string;
  variant?: "horizontal" | "vertical" | "diagonal";
}

export function FlowLines({ className, variant = "horizontal" }: FlowLinesProps) {
  const prefersReducedMotion = useReducedMotion();

  const lines = Array.from({ length: 5 }, (_, i) => i);

  const getPath = (index: number) => {
    const offset = index * 20;
    
    if (variant === "horizontal") {
      return `M 0 ${50 + offset} Q 25 ${40 + offset} 50 ${50 + offset} T 100 ${50 + offset}`;
    } else if (variant === "vertical") {
      return `M ${50 + offset} 0 Q ${40 + offset} 25 ${50 + offset} 50 T ${50 + offset} 100`;
    } else {
      return `M 0 ${100 - offset} Q 50 ${50 - offset} 100 ${offset}`;
    }
  };

  return (
    <div
      className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}
      aria-hidden="true"
    >
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0F62FE" stopOpacity="0" />
            <stop offset="50%" stopColor="#0F62FE" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#00B3A4" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="flowGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00B3A4" stopOpacity="0" />
            <stop offset="50%" stopColor="#00B3A4" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#0F62FE" stopOpacity="0" />
          </linearGradient>
        </defs>

        {lines.map((i) => (
          <motion.path
            key={i}
            d={getPath(i)}
            fill="none"
            stroke={i % 2 === 0 ? "url(#flowGradient)" : "url(#flowGradient2)"}
            strokeWidth="0.2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={
              prefersReducedMotion
                ? { pathLength: 1, opacity: 0.3 }
                : {
                    pathLength: [0, 1, 1, 0],
                    opacity: [0, 0.5, 0.5, 0],
                  }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    duration: 4 + i * 0.5,
                    repeat: Infinity,
                    delay: i * 0.8,
                    ease: "easeInOut",
                  }
            }
          />
        ))}
      </svg>
    </div>
  );
}

// Animated accent lines that follow the scroll
export function AccentLines({ className }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}
      aria-hidden="true"
    >
      {/* Top accent line */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-data-blue to-transparent"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: prefersReducedMotion ? 0 : 1, ease: "easeOut" }}
      />

      {/* Bottom accent line */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal to-transparent"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 1,
          delay: 0.3,
          ease: "easeOut",
        }}
      />

      {/* Vertical accent */}
      <motion.div
        className="absolute top-0 bottom-0 right-0 w-px bg-gradient-to-b from-data-blue via-teal to-transparent"
        initial={{ scaleY: 0, originY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 1.5,
          delay: 0.5,
          ease: "easeOut",
        }}
      />
    </div>
  );
}

