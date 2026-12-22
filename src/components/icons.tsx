import type { SVGProps } from "react";

export function TriangleLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 76 65" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
    </svg>
  );
}

export function CartIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M2.5 3.5h2.1a1 1 0 0 1 .98.8l2.02 10.1a2 2 0 0 0 1.96 1.6h8.2a2 2 0 0 0 1.95-1.57L21.5 6.5H6.02" />
      <circle cx="9.75" cy="20" r="1.25" fill="currentColor" stroke="none" />
      <circle cx="17.5" cy="20" r="1.25" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SearchIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function Spinner({ className = "" }: { className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      className={`inline-block size-4 animate-spin rounded-full border-2 border-current border-r-transparent ${className}`}
    />
  );
}
