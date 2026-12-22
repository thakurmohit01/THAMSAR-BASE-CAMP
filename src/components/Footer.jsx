import { Link } from "react-router-dom";
import { Compass, MapPin, Phone } from "lucide-react";
import { siteConfig } from "../data/campData";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-ink bg-ink text-wool/85">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5 text-wool">
            <span className="flex h-9 w-9 items-center justify-center border border-mustard/60 bg-ink text-mustard">
              <Compass className="h-5 w-5" />
            </span>
            <div>
              <span className="block font-display text-lg font-bold">
                {siteConfig.brandName}
              </span>
              <span className="block text-[10px] uppercase tracking-widest text-mustard">
                Shepherd&apos;s Trail
              </span>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-wool/70">
            Campsite and trek organiser in {siteConfig.locationShort}. Alpine
            tent stays, home-cooked meals, and guided Gaddi shepherd trails.
          </p>
        </div>

        <div>
          <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-mustard">
            Journal Index
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/" className="transition-colors hover:text-mustard">
                Home
              </Link>
            </li>
            <li>
              <Link to="/treks" className="transition-colors hover:text-mustard">
                Treks Along the Route
              </Link>
            </li>
            <li>
              <Link to="/stay" className="transition-colors hover:text-mustard">
                Camp Stay &amp; Café
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition-colors hover:text-mustard">
                Enquire / Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-mustard">
            Base Camp Coordinates
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-mustard" />
              <span>
                {siteConfig.address}
                <span className="block font-mono text-xs text-wool/60">
                  {siteConfig.coordinates.lat}, {siteConfig.coordinates.lng}
                </span>
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-mustard" />
              <a
                href={siteConfig.phoneHref}
                className="transition-colors hover:text-mustard"
              >
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 shrink-0 text-mustard"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-mustard"
              >
                {siteConfig.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-wool/15 py-4 text-center text-xs text-wool/55">
        © {CURRENT_YEAR} {siteConfig.brandName} • {siteConfig.address}
      </div>
    </footer>
  );
}
