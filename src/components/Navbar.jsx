import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Compass, Menu, X } from "lucide-react";
import { siteConfig } from "../data/campData";

const navItems = [
  { label: "Journal", to: "/" },
  { label: "The Route", to: "/treks" },
  { label: "Camp Stay", to: "/stay" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `text-sm font-medium tracking-wide transition-colors ${
      isActive
        ? "text-madder underline decoration-mustard decoration-2 underline-offset-8"
        : "text-ink-muted hover:text-ink"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-ink/20 bg-wool/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-3 text-ink"
          onClick={() => setMenuOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center border border-ink/30 bg-mustard-soft text-ink">
            <Compass className="h-5 w-5 text-madder" />
          </span>
          <div className="leading-tight">
            <span className="block font-display text-base font-bold tracking-tight sm:text-lg">
              {siteConfig.brandName}
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-widest text-ink-soft">
              Shepherd&apos;s Trail • Rajgundha
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={linkClass}
              end={item.to === "/"}
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="border border-madder-dark bg-madder px-4 py-2 text-sm font-semibold text-wool transition-colors hover:bg-madder-dark"
          >
            Enquire Now
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center border border-ink/25 p-2 text-ink hover:bg-wool-deep md:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-ink/15 bg-wool px-4 pb-4 pt-3 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={linkClass}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-1 inline-flex items-center justify-center border border-madder-dark bg-madder px-4 py-2.5 text-sm font-semibold text-wool transition-colors hover:bg-madder-dark"
            >
              Enquire Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
