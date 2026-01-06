import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  variant?: "default" | "dark" | "light" | "gradient";
  containerClassName?: string;
}

export function Section({
  children,
  className,
  id,
  variant = "default",
  containerClassName,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative py-16 lg:py-24",
        {
          "bg-background": variant === "default",
          "bg-surface-dark text-white": variant === "dark",
          "bg-surface-light": variant === "light",
          "bg-gradient-to-b from-background to-surface-light dark:from-background dark:to-surface-dark/50":
            variant === "gradient",
        },
        className
      )}
    >
      <div className={cn("section-container", containerClassName)}>
        {children}
      </div>
    </section>
  );
}

interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  label,
  title,
  subtitle,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12 lg:mb-16",
        {
          "text-center max-w-3xl mx-auto": align === "center",
        },
        className
      )}
    >
      {label && (
        <span className="inline-block mb-4 text-sm font-semibold tracking-wider text-data-blue uppercase">
          {label}
        </span>
      )}
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-balance font-display">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
          {subtitle}
        </p>
      )}
    </div>
  );
}

