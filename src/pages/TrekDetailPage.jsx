import { Link, useParams } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  Backpack,
  Calendar,
  CheckSquare,
  Clock,
  Mountain,
  ShieldAlert,
} from "lucide-react";
import CampImage from "../components/CampImage";
import { isTrekInSeason, siteConfig, treksData } from "../data/campData";

export default function TrekDetailPage() {
  const { slug } = useParams();
  const trek = treksData.find((item) => item.slug === slug);

  if (!trek) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold text-ink">
          Trek not found
        </h1>
        <p className="mt-3 text-ink-muted">
          The trek entry you are looking for is not in our route journal.
        </p>
        <Link
          to="/treks"
          className="mt-6 inline-flex items-center gap-2 border border-madder-dark bg-madder px-5 py-3 text-sm font-semibold text-wool hover:bg-madder-dark"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Route
        </Link>
      </div>
    );
  }

  const inSeason = isTrekInSeason(trek.seasonWindow);

  return (
    <div className="contour-bg bg-wool pb-16 text-ink">
      {/* Header */}
      <section className="border-b border-ink/20 bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <Link
            to="/treks"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted transition-colors hover:text-madder"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Route
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="inline-block -rotate-1 border-2 border-dashed border-ink/70 bg-mustard-soft px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-ink">
              {trek.difficulty}
            </span>
            {!inSeason && (
              <span className="inline-flex items-center gap-1.5 border border-mustard bg-mustard-soft px-3 py-1 text-xs font-semibold text-ink">
                <AlertTriangle className="h-3.5 w-3.5 text-madder" />
                {siteConfig.seasonClosedLabel}
              </span>
            )}
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            {trek.name}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            {trek.summary}
          </p>

          <div className="mt-8 border border-ink/25 bg-wool p-2.5">
            <CampImage image={trek.image} className="aspect-[16/8] w-full" />
          </div>
        </div>
      </section>

      {/* Main Content + Key Facts */}
      <div className="mx-auto mt-10 grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-3">
        {/* Left 2 columns */}
        <div className="space-y-10 lg:col-span-2">
          {/* Overview */}
          <section className="border border-ink/20 bg-paper p-6">
            <h2 className="font-display text-2xl font-bold text-ink">
              Route Overview
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              {trek.overview}
            </p>
          </section>

          {/* Day-wise plan */}
          <section>
            <h2 className="font-display text-2xl font-bold text-ink">
              Day-wise Plan
            </h2>
            <div className="mt-4 space-y-4">
              {trek.dayWisePlan.map((step) => (
                <div
                  key={step.day}
                  className="border border-ink/20 bg-paper p-5"
                >
                  <span className="inline-block border border-ink/25 bg-mustard-soft px-2.5 py-0.5 font-mono text-xs font-bold uppercase tracking-wider text-ink">
                    {step.day}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Things to carry */}
          <section>
            <div className="flex items-center gap-2">
              <Backpack className="h-5 w-5 text-madder" />
              <h2 className="font-display text-2xl font-bold text-ink">
                Things to Carry
              </h2>
            </div>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {trek.thingsToCarry.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 border border-ink/20 bg-paper p-3.5 text-sm text-ink-muted"
                >
                  <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-madder" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Safety note */}
          <section className="border border-ink/30 bg-mustard-soft p-6">
            <div className="flex items-center gap-2.5 text-ink">
              <ShieldAlert className="h-5 w-5 shrink-0 text-madder" />
              <h2 className="font-display text-xl font-bold">Safety Note</h2>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-ink sm:text-base">
              {trek.safetyNote}
            </p>
          </section>
        </div>

        {/* Key Facts Sidebar */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="border border-ink/25 bg-paper p-6">
            <h2 className="font-display text-xl font-bold text-ink">
              Key Facts
            </h2>

            {!inSeason && (
              <div className="mt-4 border border-mustard bg-mustard-soft p-3 text-xs font-semibold text-ink">
                {siteConfig.seasonClosedLabel}
              </div>
            )}

            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex items-start gap-3 border-b border-ink/15 pb-3">
                <Mountain className="mt-0.5 h-4 w-4 shrink-0 text-madder" />
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                    Difficulty
                  </dt>
                  <dd className="font-semibold text-ink">{trek.difficulty}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3 border-b border-ink/15 pb-3">
                <Mountain className="mt-0.5 h-4 w-4 shrink-0 text-madder" />
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                    Altitude
                  </dt>
                  <dd className="font-semibold text-ink">{trek.altitude}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3 border-b border-ink/15 pb-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-madder" />
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                    Duration
                  </dt>
                  <dd className="font-semibold text-ink">{trek.duration}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3 border-b border-ink/15 pb-3">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-madder" />
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                    Best Season
                  </dt>
                  <dd className="font-semibold text-ink">{trek.season}</dd>
                </div>
              </div>

              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                  Tariff
                </dt>
                <dd className="mt-0.5 font-display text-lg font-bold text-ink">
                  {siteConfig.priceLabel}
                </dd>
              </div>
            </dl>

            <div className="mt-6 space-y-3">
              <Link
                to={`/contact?trek=${encodeURIComponent(trek.name)}`}
                className="flex w-full items-center justify-center border border-madder-dark bg-madder px-5 py-3.5 text-sm font-semibold text-wool transition-colors hover:bg-madder-dark"
              >
                Enquire Now
              </Link>
              <a
                href={siteConfig.phoneHref}
                className="flex w-full items-center justify-center border border-ink/30 bg-wool px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-wool-deep"
              >
                Call {siteConfig.phoneDisplay}
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
