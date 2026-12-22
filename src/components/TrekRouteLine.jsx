import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock, Mountain } from "lucide-react";
import { isTrekInSeason, siteConfig } from "../data/campData";
import CampImage from "./CampImage";

const stampStyles = {
  "Easy to Moderate": "border-ink/60 text-ink bg-mustard-soft -rotate-2",
  "Moderate to Difficult": "border-madder text-madder bg-paper rotate-1",
  Difficult: "border-ink text-wool bg-ink -rotate-1",
};

/**
 * Renders the treks as sequential stops along one winding Gaddi shepherd route line,
 * ordered from easiest to hardest, in an asymmetric travel-journal layout.
 */
export default function TrekRouteLine({ treks }) {
  return (
    <div className="relative">
      {/* Winding centre route line on desktop */}
      <svg
        className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-24 -translate-x-1/2 lg:block"
        viewBox="0 0 96 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M48 0 C82 110, 14 210, 48 330 C82 450, 14 560, 48 680 C82 800, 14 900, 48 1000"
          fill="none"
          stroke="#1e2226"
          strokeOpacity="0.35"
          strokeWidth="2"
          strokeDasharray="7 6"
        />
      </svg>

      {/* Straight dashed trail line on mobile/tablet */}
      <div
        className="pointer-events-none absolute bottom-0 left-4 top-0 w-px border-l-2 border-dashed border-ink/30 lg:hidden"
        aria-hidden="true"
      />

      <div className="space-y-12 lg:space-y-16">
        {treks.map((trek, index) => {
          const inSeason = isTrekInSeason(trek.seasonWindow);
          const isEven = index % 2 === 0;
          const stampClass =
            stampStyles[trek.difficulty] || "border-ink/60 text-ink bg-paper";

          return (
            <article
              key={trek.slug}
              className="group relative pl-10 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:pl-0"
            >
              {/* Stop marker on mobile/tablet */}
              <div className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center border border-ink bg-mustard font-mono text-xs font-bold text-ink lg:hidden">
                0{index + 1}
              </div>

              {/* Stop marker on desktop */}
              <div className="absolute left-1/2 top-1/2 z-10 hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center border-2 border-ink bg-mustard font-mono text-xs font-bold text-ink lg:flex">
                0{index + 1}
              </div>

              {/* Image Column (alternates left/right on desktop) */}
              <div
                className={`lg:col-span-5 ${
                  isEven ? "lg:order-1 lg:pr-6" : "lg:order-2 lg:col-start-8 lg:pl-6"
                }`}
              >
                <Link
                  to={`/treks/${trek.slug}`}
                  className="block border border-ink/25 bg-paper p-2 transition-colors group-hover:border-ink"
                >
                  <CampImage
                    image={trek.image}
                    className={
                      isEven ? "aspect-[16/10] w-full" : "aspect-[4/3] w-full"
                    }
                  />
                  <div className="flex items-center justify-between border-t border-ink/15 px-1 pt-2 text-[11px] font-mono uppercase tracking-wider text-ink-soft">
                    <span>Stop 0{index + 1}</span>
                    <span>{trek.altitude}</span>
                  </div>
                </Link>
              </div>

              {/* Editorial Details Column */}
              <div
                className={`mt-4 border border-ink/20 bg-paper p-5 sm:p-6 lg:mt-0 lg:col-span-5 ${
                  isEven
                    ? "lg:order-2 lg:col-start-8 lg:ml-6"
                    : "lg:order-1 lg:mr-6"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {/* Stamp-style difficulty badge */}
                  <span
                    className={`inline-block border-2 border-dashed px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-widest ${stampClass}`}
                  >
                    {trek.difficulty}
                  </span>

                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-soft">
                    {siteConfig.priceLabel}
                  </span>
                </div>

                {!inSeason && (
                  <div className="mt-3 border border-mustard bg-mustard-soft px-3 py-1.5 text-xs font-semibold text-ink">
                    {siteConfig.seasonClosedLabel}
                  </div>
                )}

                <Link to={`/treks/${trek.slug}`}>
                  <h3 className="mt-3 font-display text-2xl font-bold text-ink transition-colors group-hover:text-madder">
                    {trek.name}
                  </h3>
                </Link>

                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {trek.summary}
                </p>

                <dl className="mt-4 grid gap-2 border-t border-ink/15 pt-3 text-xs text-ink-muted sm:grid-cols-3">
                  <div className="flex items-center gap-1.5">
                    <Mountain className="h-3.5 w-3.5 shrink-0 text-madder" />
                    <dd>{trek.altitude}</dd>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-madder" />
                    <dd>{trek.duration}</dd>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 shrink-0 text-madder" />
                    <dd>{trek.season}</dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-ink/15 pt-4">
                  <Link
                    to={`/treks/${trek.slug}`}
                    className="inline-flex items-center gap-1.5 border border-ink/30 bg-wool px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-wool-deep"
                  >
                    Read Journal Entry
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to={`/contact?trek=${encodeURIComponent(trek.name)}`}
                    className="inline-flex items-center border border-madder-dark bg-madder px-4 py-2 text-xs font-semibold text-wool transition-colors hover:bg-madder-dark"
                  >
                    Enquire
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
