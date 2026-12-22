import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig, treksData } from "../data/campData";

const enquiryOptions = [
  ...treksData.map((t) => t.name),
  "Camp Stay Only",
  "Custom / General Enquiry",
];

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialTrek = searchParams.get("trek");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    trek:
      initialTrek && enquiryOptions.includes(initialTrek)
        ? initialTrek
        : enquiryOptions[0],
    date: "",
    groupSize: "2",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const lines = [
      `Hello ${siteConfig.brandName},`,
      `I would like to enquire about: ${formData.trek}`,
      `Name: ${formData.name}`,
      `Phone: ${formData.phone}`,
      `Preferred Date: ${formData.date || "Flexible"}`,
      `Group Size: ${formData.groupSize || "Not specified"}`,
    ];
    const message = encodeURIComponent(lines.join("\n"));
    const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${message}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  const mapsUrl = `https://www.google.com/maps?q=${siteConfig.coordinates.lat},${siteConfig.coordinates.lng}`;

  return (
    <div className="contour-bg bg-wool text-ink">
      <section className="border-b border-ink/20 bg-paper py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-madder">
            Dispatch &amp; Booking
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            Enquire &amp; Plan Your Trip
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Send your trek or stay details directly to our WhatsApp, or call us
            at {siteConfig.phoneDisplay}. All tariffs are shared on request.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-5">
          {/* WhatsApp Enquiry Form */}
          <div className="border border-ink/25 bg-paper p-6 sm:p-8 lg:col-span-3">
            <h2 className="font-display text-2xl font-bold text-ink">
              Send a WhatsApp Enquiry
            </h2>
            <p className="mt-1.5 text-sm text-ink-muted">
              Fill in your details below and click &ldquo;Open WhatsApp&rdquo;
              with a pre-filled message.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-mono text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Aarav Sharma"
                    className="mt-1.5 w-full border border-ink/30 bg-wool px-4 py-2.5 text-sm text-ink focus:border-madder focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block font-mono text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-1.5 w-full border border-ink/30 bg-wool px-4 py-2.5 text-sm text-ink focus:border-madder focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="trek"
                  className="block font-mono text-xs font-semibold uppercase tracking-wider text-ink"
                >
                  Trek or Stay
                </label>
                <select
                  id="trek"
                  name="trek"
                  value={formData.trek}
                  onChange={handleChange}
                  className="mt-1.5 w-full border border-ink/30 bg-wool px-4 py-2.5 text-sm text-ink focus:border-madder focus:outline-none"
                >
                  {enquiryOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="date"
                    className="block font-mono text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Preferred Start Date
                  </label>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="mt-1.5 w-full border border-ink/30 bg-wool px-4 py-2.5 text-sm text-ink focus:border-madder focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="groupSize"
                    className="block font-mono text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Group Size
                  </label>
                  <input
                    id="groupSize"
                    name="groupSize"
                    type="number"
                    min="1"
                    max="50"
                    value={formData.groupSize}
                    onChange={handleChange}
                    className="mt-1.5 w-full border border-ink/30 bg-wool px-4 py-2.5 text-sm text-ink focus:border-madder focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 border border-madder-dark bg-madder px-6 py-3.5 text-sm font-semibold text-wool transition-colors hover:bg-madder-dark sm:text-base"
              >
                <MessageCircle className="h-5 w-5" />
                Open WhatsApp with Pre-filled Enquiry
              </button>
            </form>
          </div>

          {/* Direct Contact + Map */}
          <div className="space-y-6 lg:col-span-2">
            <div className="border border-ink/25 bg-paper p-6">
              <h2 className="font-display text-xl font-bold text-ink">
                Direct Contact
              </h2>

              <div className="mt-5 space-y-3">
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center justify-between border border-ink bg-ink px-4 py-3.5 text-wool transition-colors hover:bg-ink-muted"
                >
                  <span className="flex items-center gap-3 text-sm font-semibold">
                    <Phone className="h-4 w-4 text-mustard" />
                    Call {siteConfig.phoneDisplay}
                  </span>
                  <ExternalLink className="h-4 w-4 opacity-70" />
                </a>

                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between border border-ink/30 bg-wool px-4 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-wool-deep"
                >
                  <span className="flex items-center gap-3">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4 text-madder"
                      aria-hidden="true"
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                    {siteConfig.instagramHandle}
                  </span>
                  <ExternalLink className="h-4 w-4 text-ink-soft" />
                </a>
              </div>

              <div className="mt-6 border-t border-ink/15 pt-5 text-sm text-ink-muted">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-madder" />
                  <div>
                    <p className="font-semibold text-ink">
                      {siteConfig.address}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-ink-soft">
                      {siteConfig.coordinates.lat}, {siteConfig.coordinates.lng}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-ink/25 bg-paper p-2">
              <iframe
                title="Thamsar Base Camp Map"
                src={`https://www.openstreetmap.org/export/embed.html?bbox=76.7227%2C32.0659%2C76.8027%2C32.1259&layer=mapnik&marker=${siteConfig.coordinates.lat}%2C${siteConfig.coordinates.lng}`}
                className="h-64 w-full border-0"
                loading="lazy"
              />
              <div className="flex items-center justify-between border-t border-ink/15 px-2 py-2.5 text-xs">
                <span className="font-mono uppercase tracking-wider text-ink-soft">
                  Rajgundha Valley
                </span>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-madder hover:underline"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
