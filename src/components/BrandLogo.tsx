type BrandLogoProps = {
  className?: string
}

/**
 * Minimalist Enso brush circle + Camellia sinensis leaf mark.
 * Uses `currentColor` so it adapts automatically to dark hero overlays and light inner headers.
 */
export function BrandLogo({ className = "brand-enso-icon" }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left-to-top Enso brush arc (7:30 clockwise to 1:15) */}
      <path
        d="M16.2 48.6C9.1 40.9 7.3 29.2 12.1 19.5C16.9 9.7 28.1 5.0 38.8 7.8C41.8 8.6 44.5 10.1 46.6 12.1C47.2 12.7 46.7 13.7 45.9 13.4C43.2 12.3 40.4 11.4 37.5 10.9C28.4 9.4 19.3 14.0 15.4 22.3C11.7 30.3 12.9 39.8 17.7 46.6C18.2 47.3 17.1 49.5 16.2 48.6Z"
        fill="currentColor"
      />
      {/* Fine dry-brush inner/outer hair streaks on upper-left arc */}
      <path
        d="M13.6 38.8C11.9 30.8 14.2 21.8 20.2 16.0C25.5 10.8 33.2 8.9 40.4 10.4"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="0.75"
      />

      {/* Right-to-bottom Enso brush arc (2-nib brush entry at 1:50 sweeping to 6:50) */}
      <path
        d="M48.5 17.4C48.1 16.8 48.6 16.1 49.3 16.5L50.4 17.2L49.8 15.5C49.5 14.8 50.3 14.3 50.9 14.9C58.1 22.8 59.5 34.9 54.3 44.5C48.9 54.5 37.3 59.4 26.2 56.1C24.5 55.6 23.1 54.6 22.3 53.5C21.9 52.9 22.4 52.1 23.1 52.3C25.1 52.9 27.2 53.2 29.3 53.3C38.4 53.7 47.0 48.6 50.9 40.2C54.6 32.1 53.4 23.1 48.5 17.4Z"
        fill="currentColor"
      />
      {/* Fine dry-brush hair streak along lower-right arc */}
      <path
        d="M52.8 25.4C54.5 33.6 51.8 42.6 45.5 48.2C40.3 52.8 33.4 54.8 26.8 54.0"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="0.75"
      />

      {/* Tea Leaf Outer Blade Contour */}
      <path
        d="M19.8 41.2C19.3 33.4 21.6 26.1 27.1 22.5C32.1 19.2 38.4 19.6 44.2 18.0C41.5 23.9 40.2 31.0 36.0 36.2C32.0 41.1 26.1 42.1 20.5 44.1"
        stroke="currentColor"
        strokeWidth="1.95"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Tapered Curved Stem & Central Midrib Vein */}
      <path
        d="M20.1 53.9C18.4 51.7 17.9 48.7 18.8 45.6C19.8 42.1 22.3 38.6 25.4 34.9C30.3 29.1 36.1 24.3 42.3 19.6C36.6 25.0 31.1 30.4 26.6 36.1C23.8 39.7 21.4 43.2 20.5 46.4C19.8 49.0 20.1 51.4 21.1 53.3C21.4 53.8 20.5 54.3 20.1 53.9Z"
        fill="currentColor"
      />

      {/* Delicate Botanical Side Veins */}
      <path
        d="M24.4 37.4C24.2 34.3 24.7 31.5 25.8 29.0"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M29.6 31.5C29.9 28.8 30.7 26.3 32.0 24.2"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      <path
        d="M24.0 38.2C27.0 37.3 29.9 36.9 32.8 36.8"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M28.8 32.4C31.7 31.6 34.5 31.2 37.1 31.0"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      <path
        d="M33.9 27.3C36.0 26.7 37.9 26.3 39.7 26.1"
        stroke="currentColor"
        strokeWidth="0.95"
        strokeLinecap="round"
      />
    </svg>
  )
}
