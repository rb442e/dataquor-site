"use client";

import { cn } from "@/lib/utils";
import { logos } from "@/lib/data";

interface LogoMarqueeProps {
  className?: string;
}

export function LogoMarquee({ className }: LogoMarqueeProps) {
  // Double the logos for seamless loop
  const allLogos = [...logos, ...logos];

  return (
    <div
      className={cn("relative overflow-hidden py-8", className)}
      aria-label="Trusted by leading companies"
    >
      {/* Gradient masks */}
      <div className="absolute left-0 top-0 bottom-0 w-20 lg:w-40 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 lg:w-40 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      <div className="flex animate-marquee motion-reduce:animate-none motion-reduce:justify-center motion-reduce:flex-wrap motion-reduce:gap-8">
        {allLogos.map((logo, index) => (
          <div
            key={`${logo.name}-${index}`}
            className="flex-shrink-0 px-8 lg:px-12"
          >
            {/* Placeholder logo - replace with actual SVGs */}
            <div className="flex items-center justify-center h-12 px-6 rounded-lg bg-secondary/50 dark:bg-white/5">
              <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
                {logo.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Alternative static logo display for reduced motion
export function LogoGrid({ className }: LogoMarqueeProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-center gap-8 lg:gap-12",
        className
      )}
      aria-label="Trusted by leading companies"
    >
      {logos.map((logo) => (
        <div
          key={logo.name}
          className="flex items-center justify-center h-12 px-6 rounded-lg bg-secondary/50 dark:bg-white/5"
        >
          <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
            {logo.name}
          </span>
        </div>
      ))}
    </div>
  );
}

