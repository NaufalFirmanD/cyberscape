import type { ReactNode } from "react";

interface PageHeaderProps {
  title: ReactNode;
  eyebrow?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

/**
 * Consistent page title block used by Shop, Cart, Collections, etc.
 */
export default function PageHeader({
  title,
  eyebrow,
  description,
  align = "left",
  className = "",
}: PageHeaderProps) {
  const alignment = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-3 ${alignment} ${className}`}>
      {eyebrow && (
        <span className="text-xs font-medium uppercase tracking-[0.3em] text-primary">
          {eyebrow}
        </span>
      )}
      <h1 className="break-words text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-6xl">
        {title}
      </h1>
      {description && (
        <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
