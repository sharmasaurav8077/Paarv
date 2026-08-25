import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  centered?: boolean;
}

export function SectionHeading({ title, subtitle, className, centered = true }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 md:mb-16", centered && "text-center", className)}>
      {subtitle && (
        <span className="block text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4">
          {subtitle}
        </span>
      )}
      <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] font-semibold text-espresso tracking-tight leading-tight">
        {title.split(/\\n|\n/).map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </h2>
    </div>
  );
}
