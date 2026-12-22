import { useState } from "react";
import { Camera } from "lucide-react";

/**
 * Renders a WebP photo from `public/images/` when available.
 * If `image.src` is missing or fails to load (`onError`), falls back to a
 * clearly labelled travel-journal placeholder.
 * All images lazy-load by default unless `priority` is true (e.g. hero image).
 */
export default function CampImage({
  image,
  className = "aspect-[16/10] w-full",
  priority = false,
}) {
  const [failedSrc, setFailedSrc] = useState(null);
  const src = image?.src;
  const shouldShowImage = Boolean(src) && failedSrc !== src;

  if (shouldShowImage) {
    return (
      <div className={`relative overflow-hidden bg-wool-deep ${className}`}>
        <img
          src={src}
          alt={image.alt || "Thamsar Base Camp"}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          onError={() => setFailedSrc(src)}
        />
      </div>
    );
  }

  return (
    <div
      className={`contour-bg relative overflow-hidden bg-wool-deep ${className}`}
      role="img"
      aria-label={image?.alt || image?.placeholderLabel || "Image placeholder"}
    >
      {/* Subtle hand-drawn ridge sketch */}
      <svg
        viewBox="0 0 800 450"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-20"
        aria-hidden="true"
      >
        <path
          d="M0 360 L150 225 L265 295 L425 145 L575 275 L690 190 L800 285"
          fill="none"
          stroke="#1e2226"
          strokeWidth="1.5"
        />
        <path
          d="M0 400 L195 290 L335 345 L515 220 L665 315 L800 250"
          fill="none"
          stroke="#1e2226"
          strokeWidth="1"
          strokeDasharray="6 5"
        />
      </svg>

      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center p-5 text-center">
        <div className="inline-flex items-center gap-2 border border-ink/30 bg-paper px-3 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-ink">
          <Camera className="h-3.5 w-3.5 text-madder" />
          <span className="font-mono">
            {image?.placeholderId || "IMAGE_PLACEHOLDER"}
          </span>
        </div>
        {image?.placeholderLabel && (
          <p className="mt-2.5 max-w-xs text-xs font-medium text-ink-muted sm:text-sm">
            {image.placeholderLabel}
          </p>
        )}
      </div>
    </div>
  );
}
