import { Link } from "react-router-dom";
import {
  ArrowRight,
  Coffee,
  Droplets,
  ExternalLink,
  MapPin,
  Mountain,
  Tent,
} from "lucide-react";
import CampImage from "../components/CampImage";
import { homeContent, siteConfig } from "../data/campData";

const iconMap = {
  tent: Tent,
  coffee: Coffee,
  mountain: Mountain,
  droplets: Droplets,
};

export default function HomePage() {
  const { hero, intro, highlights, gallery } = homeContent;
  const mapsUrl = `https://www.google.com/maps?q=${siteConfig.coordinates.lat},${siteConfig.coordinates.lng}`;

  return (
    <div className="bg-wool text-ink">
      {/* Asymmetric Magazine Hero: Large headline beside a tall framed photo */}
      <section className="contour-bg border-b border-ink/20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 border border-ink/30 bg-mustard-soft px-3 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-ink">
              <span className="h-2 w-2 bg-madder" />
              {hero.eyebrow}
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              {hero.title}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                to={hero.primaryCta.to}
                className="inline-flex items-center gap-2 border border-madder-dark bg-madder px-6 py-3.5 text-sm font-semibold text-wool transition-colors hover:bg-madder-dark sm:text-base"
              >
                {hero.primaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={hero.secondaryCta.to}
                className="inline-flex items-center border border-ink/35 bg-paper px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-wool-deep sm:text-base"
              >
                {hero.secondaryCta.label}
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-ink/20 pt-5 font-mono text-xs uppercase tracking-wider text-ink-soft">
              <span>{siteConfig.address}</span>
              <span>
                {siteConfig.coordinates.lat}° N, {siteConfig.coordinates.lng}° E
              </span>
            </div>
          </div>

          {/* Tall Framed Photo */}
          <div className="lg:col-span-5">
            <div className="group border border-ink/30 bg-paper p-3">
              <CampImage
                image={hero.image}
                className="aspect-[3/4] w-full"
                priority
              />
              <div className="flex items-center justify-between border-t border-ink/15 px-1 pt-2.5 font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                <span>Field Plate 01</span>
                <span>Dhauladhar Foothills</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Short Intro — Asymmetric Editorial Spread */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="group border border-ink/25 bg-paper p-2.5">
              <CampImage image={intro.image} className="aspect-[4/3] w-full" />
              <p className="border-t border-ink/15 px-1 pt-2 font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                Rajgundha Valley • Along the Uhl River
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-madder">
              Shepherd&apos;s Trail Notes
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {intro.heading}
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted">
              {intro.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 border-t border-ink/15 pt-5">
              <Link
                to="/stay"
                className="inline-flex items-center gap-2 text-sm font-semibold text-madder transition-colors hover:text-madder-dark"
              >
                Read about Camp Stay &amp; Café
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Camp Highlights */}
      <section className="border-y border-ink/20 bg-paper py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 border-b border-ink/15 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-madder">
                Base Camp Provisions
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink">
                Built for slow mountain nights
              </h2>
            </div>
            <span className="inline-block border border-ink/25 bg-mustard-soft px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-ink">
              Kitchen: 7 AM – 8 PM
            </span>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => {
              const Icon = iconMap[item.icon] || Mountain;
              return (
                <div
                  key={item.title}
                  className="border border-ink/20 bg-wool p-5 transition-colors hover:border-ink"
                >
                  <div className="flex h-10 w-10 items-center justify-center border border-ink/25 bg-mustard text-ink">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Asymmetric Journal Gallery */}
      <section className="border-t border-ink/20 bg-wool py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-madder">
              Field Sketchbook &amp; Plates
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink">
              Life around Rajgundha Valley
            </h2>
            <p className="mt-2 text-sm text-ink-muted sm:text-base">
              Replace these labelled slots in{" "}
              <code className="border border-ink/20 bg-wool px-1.5 py-0.5 font-mono text-xs text-ink">
                src/data/campData.js
              </code>{" "}
              with your camp and trail photographs.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {gallery.map((photo, index) => {
              const spanClass =
                index === 0 || index === 3
                  ? "lg:col-span-6"
                  : index === 1 || index === 2
                    ? "lg:col-span-3"
                    : "lg:col-span-6";
              return (
                <div
                  key={photo.placeholderId}
                  className={`group border border-ink/25 bg-wool p-2 transition-colors hover:border-ink ${spanClass}`}
                >
                  <CampImage
                    image={photo}
                    className="aspect-[16/10] w-full"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="border-t border-ink/20 bg-paper py-16 text-ink lg:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-madder">
              Coordinates &amp; Trailhead
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Find us in Rajgundha Valley
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Set in {siteConfig.address}, along the traditional pastoral paths
              beneath the Dhauladhar range and the Uhl River corridor.
            </p>
            <div className="mt-6 space-y-2 border-l-2 border-mustard pl-4 text-sm text-ink">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-madder" />
                <span>{siteConfig.address}</span>
              </p>
              <p className="font-mono text-xs text-ink-soft">
                {siteConfig.coordinates.lat}, {siteConfig.coordinates.lng}
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center border border-madder-dark bg-madder px-5 py-3 text-sm font-semibold text-wool transition-colors hover:bg-madder-dark"
              >
                Enquire on WhatsApp
              </Link>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-ink/30 bg-wool px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-wool-deep"
              >
                Open in Google Maps
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="border border-ink/25 bg-wool p-2 lg:col-span-6">
            <iframe
              title="Thamsar Base Camp Location Map"
              src={`https://www.openstreetmap.org/export/embed.html?bbox=76.7227%2C32.0659%2C76.8027%2C32.1259&layer=mapnik&marker=${siteConfig.coordinates.lat}%2C${siteConfig.coordinates.lng}`}
              className="h-72 w-full border-0 sm:h-80"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
