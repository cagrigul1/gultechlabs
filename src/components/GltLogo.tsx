/**
 * Pure monochrome geometric G · L · T monogram
 * Unites G (outer architectural frame), T (central vertical + crossbar), and L (inner corner anchor)
 */
export function GltLogo({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect
        width="64"
        height="64"
        rx="14"
        className="fill-[#0D0D0D] dark:fill-[#F5F5F3]"
      />
      {/* G outer geometric frame */}
      <path
        d="M48 21V15H16V49H48V34H38"
        className="stroke-[#F5F5F3] dark:stroke-[#0D0D0D]"
        strokeWidth="4.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* T central crossbar + vertical stem */}
      <path
        d="M24 23.5H40M32 23.5V40.5"
        className="stroke-[#F5F5F3] dark:stroke-[#0D0D0D]"
        strokeWidth="4.1"
        strokeLinecap="square"
      />
      {/* L interlocking lower-left anchor */}
      <path
        d="M24 31.5V40.5H29.5"
        className="stroke-neutral-400 dark:stroke-neutral-500"
        strokeWidth="4.1"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
