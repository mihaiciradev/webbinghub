"use client";

import { trackContactClick } from "@/lib/gtag";

interface TrackedCTAProps {
  href: string;
  className?: string;
  children: React.ReactNode;
  external?: boolean;
  "aria-label"?: string;
}

/**
 * Anchor that sends a GA4 contact_click event on click (after cookie consent).
 * Lets server components keep tracked contact buttons without going client-wide.
 */
export default function TrackedCTA({
  href,
  className,
  children,
  external,
  "aria-label": ariaLabel,
}: TrackedCTAProps) {
  return (
    <a
      href={href}
      onClick={trackContactClick}
      className={className}
      aria-label={ariaLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
