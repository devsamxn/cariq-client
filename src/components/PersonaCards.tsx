import type { ReactNode } from "react";

interface PersonaCardsProps {
  onPersonaClick: (query: string) => void;
}

const personas: {
  id: string;
  title: string;
  description: string;
  query: string;
  icon: ReactNode;
  tags: string[];
}[] = [
  {
    id: "safety-first-parent",
    title: "Safety-First Parent",
    description:
      "Family-focused SUVs with strong safety ratings, multiple airbags, and NCAP you can trust.",
    query: "Safest SUVs with 6 airbags for family",
    icon: (
      <svg
        className="w-7 h-7 sm:w-8 sm:h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
    tags: ["5★ NCAP", "SUV", "6 Airbags"],
  },
  {
    id: "city-commuter",
    title: "City Commuter",
    description:
      "High mileage, automatic options, and easy to drive in traffic and tight parking every day.",
    query: "Best automatic cars for city traffic with high mileage",
    icon: (
      <svg
        className="w-7 h-7 sm:w-8 sm:h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
        />
      </svg>
    ),
    tags: ["High Mileage", "Automatic", "Hatchback"],
  },
  {
    id: "weekend-explorer",
    title: "Weekend Explorer",
    description:
      "Ground clearance and a spacious boot for hills, getaways, and unplanned long drives.",
    query: "SUVs with high ground clearance and large boot space for road trips",
    icon: (
      <svg
        className="w-7 h-7 sm:w-8 sm:h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9"
        />
      </svg>
    ),
    tags: ["High Clearance", "SUV", "Big Boot"],
  },
];

export function PersonaCards({ onPersonaClick }: PersonaCardsProps) {
  return (
    <section
      id="lifestyles-section"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12"
    >
      <div className="flex flex-wrap items-end justify-between gap-3 mb-6 sm:mb-8">
        <div>
          <p className="text-[10px] sm:text-xs font-semibold tracking-widest text-primary/70 uppercase">
            Lifestyles
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-primary mt-1">
            Start from a way of life
          </h2>
          <p className="text-sm text-gray-600 mt-1 max-w-xl">
            One tap fills the search bar and runs a tailored query.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            document
              .getElementById("lifestyles-section")
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }
          className="text-sm font-semibold text-primary hover:underline"
        >
          View all
        </button>
      </div>
      <div className="grid-persona">
        {personas.map((persona) => (
          <button
            key={persona.id}
            type="button"
            onClick={() => onPersonaClick(persona.query)}
            className="bg-white text-left p-4 sm:p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-primary/20 transition-shadow"
          >
            <div className="flex items-center gap-3 mb-2 sm:mb-3">
              <div className="text-primary p-1.5 rounded-xl bg-primary/5">
                {persona.icon}
              </div>
              <h3 className="text-base sm:text-lg font-bold text-primary">
                {persona.title}
              </h3>
            </div>
            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-3">
              {persona.description}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {persona.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 bg-[#F4F6F8] text-primary/90 text-xs font-medium rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
