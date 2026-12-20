import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/**
 * Single source of truth for page width and horizontal padding.
 * Use this instead of ad-hoc `container mx-auto px-*` across pages.
 */
export default function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8 ${className}`}>
      {children}
    </div>
  );
}
