import { useState } from "react";
import TrekRouteLine from "../components/TrekRouteLine";
import { siteConfig, treksData } from "../data/campData";

const difficultyFilters = [
  "All",
  "Easy to Moderate",
  "Moderate to Difficult",
  "Difficult",
];

export default function TreksPage() {
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");

  const filteredTreks =
    selectedDifficulty === "All"
      ? treksData
      : treksData.filter((t) => t.difficultyGroup === selectedDifficulty);

  return (
    <div className="contour-bg bg-wool text-ink">
      <section className="border-b border-ink/20 bg-paper py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-madder">
            Shepherd&apos;s Trail Index
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            Treks Along the Route
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Ordered from easiest ridge walks to high Himalayan crossings over
            Thamsar Pass. All trek tariffs are{" "}
            <span className="font-semibold text-ink">
              {siteConfig.priceLabel.toLowerCase()}
            </span>
            .
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        {/* Difficulty filter */}
        <div
          className="mb-12 flex flex-wrap items-center gap-2.5 border-b border-ink/20 pb-6"
          role="group"
          aria-label="Filter treks by difficulty"
        >
          {difficultyFilters.map((level) => {
            const active = selectedDifficulty === level;
            return (
              <button
                key={level}
                type="button"
                onClick={() => setSelectedDifficulty(level)}
                className={`border px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
                  active
                    ? "border-ink bg-ink text-wool"
                    : "border-ink/25 bg-paper text-ink-muted hover:border-ink hover:text-ink"
                }`}
              >
                {level}
              </button>
            );
          })}
        </div>

        {/* Winding route stops */}
        <TrekRouteLine treks={filteredTreks} />
      </section>
    </div>
  );
}
