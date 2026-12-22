import { Link } from "react-router-dom";
import { Clock, Coffee, Droplets, Tent, Utensils } from "lucide-react";
import CampImage from "../components/CampImage";
import { siteConfig, stayContent } from "../data/campData";

export default function StayPage() {
  return (
    <div className="contour-bg bg-wool text-ink">
      {/* Header */}
      <section className="border-b border-ink/20 bg-paper py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-madder">
            Base Camp Stay
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            {stayContent.heading}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            {stayContent.subheading}
          </p>

          <div className="mt-8 border border-ink/25 bg-wool p-2.5">
            <CampImage
              image={stayContent.heroImage}
              className="aspect-[16/8] w-full"
            />
          </div>
        </div>
      </section>

      {/* Quick summary bar */}
      <section className="border-b border-ink/20 bg-mustard-soft">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-5 sm:grid-cols-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Tent className="h-5 w-5 shrink-0 text-madder" />
            <span className="text-sm font-semibold text-ink">Alpine Tents</span>
          </div>
          <div className="flex items-center gap-3">
            <Coffee className="h-5 w-5 shrink-0 text-madder" />
            <span className="text-sm font-semibold text-ink">Camp Café</span>
          </div>
          <div className="flex items-center gap-3">
            <Utensils className="h-5 w-5 shrink-0 text-madder" />
            <span className="text-sm font-semibold text-ink">
              Home-Cooked Meals
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Droplets className="h-5 w-5 shrink-0 text-madder" />
            <span className="text-sm font-semibold text-ink">
              Washrooms &amp; Running Water
            </span>
          </div>
        </div>
      </section>

      {/* Amenity Cards */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid gap-8 md:grid-cols-3">
          {stayContent.amenities.map((amenity) => (
            <article
              key={amenity.title}
              className="group border border-ink/25 bg-paper transition-colors hover:border-ink"
            >
              <CampImage
                image={amenity.image}
                className="aspect-[4/3] w-full border-b border-ink/15"
              />
              <div className="p-6">
                <h2 className="font-display text-xl font-bold text-ink">
                  {amenity.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {amenity.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Kitchen Hours & Enquiry Box */}
        <div className="mt-12 grid gap-6 border border-ink/25 bg-paper p-6 sm:p-8 lg:grid-cols-3 lg:items-center">
          <div className="lg:col-span-2">
            <div className="inline-flex items-center gap-2 border border-ink/30 bg-mustard-soft px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-ink">
              <Clock className="h-3.5 w-3.5 text-madder" />
              Kitchen Hours: {stayContent.kitchenHours}
            </div>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-muted">
              {stayContent.notes.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3 border border-ink/20 bg-wool p-5">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-soft">
              Stay Tariff
            </span>
            <p className="font-display text-xl font-bold text-ink">
              {siteConfig.priceLabel}
            </p>
            <Link
              to="/contact?trek=Camp%20Stay%20Only"
              className="inline-flex items-center justify-center border border-madder-dark bg-madder px-5 py-3 text-sm font-semibold text-wool transition-colors hover:bg-madder-dark"
            >
              Enquire for Stay
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
