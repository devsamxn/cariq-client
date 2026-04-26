import { useState, useEffect, useRef, useMemo, type FormEvent } from "react";
import { useSmartSearchStore } from "../stores/smartSearchStore";
import { useShortlistedVehiclesStore } from "../stores/shortlistedVehiclesStore";
import { searchVehicles } from "../services/api";
import { VehicleCard } from "./VehicleCard";
import { PersonaCards } from "./PersonaCards";
import { VehicleDetailsModal } from "./VehicleDetailsModal";

const NAV_SEARCH_SCROLL = 64;

type SortKey = "price" | "name";

export function DiscoveryPage() {
  const {
    searchQuery,
    isLoading,
    results,
    fallbackResults,
    isFallback,
    setSearchQuery,
    setLoading,
    setResults,
  } = useSmartSearchStore();
  const shortlistedCount = useShortlistedVehiclesStore(
    (s) => s.shortlistedVehicles.length,
  );

  const [error, setError] = useState<string | null>(null);
  const [localQuery, setLocalQuery] = useState("");
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showNavSearch, setShowNavSearch] = useState(false);
  const [sortBy, setSortBy] = useState<SortKey>("price");

  const resultsAnchorRef = useRef<HTMLDivElement | null>(null);
  const scrollToResultsAfterSearch = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      setShowNavSearch(window.scrollY > NAV_SEARCH_SCROLL);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isLoading) return;
    if (!scrollToResultsAfterSearch.current) return;
    const hasAny = results.length > 0 || fallbackResults.length > 0;
    if (!hasAny) {
      scrollToResultsAfterSearch.current = false;
      return;
    }
    scrollToResultsAfterSearch.current = false;
    requestAnimationFrame(() => {
      resultsAnchorRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }, [isLoading, results, fallbackResults]);

  const sortedResults = useMemo(() => {
    const list = [...results];
    if (sortBy === "price") {
      return list.sort(
        (a, b) => a.price_on_road_approx - b.price_on_road_approx,
      );
    }
    return list.sort((a, b) =>
      `${a.make} ${a.model}`.localeCompare(
        `${b.make} ${b.model}`,
        "en",
        { sensitivity: "base" },
      ),
    );
  }, [results, sortBy]);

  const sortedFallback = useMemo(() => {
    const list = [...fallbackResults];
    if (sortBy === "price") {
      return list.sort(
        (a, b) => a.price_on_road_approx - b.price_on_road_approx,
      );
    }
    return list.sort((a, b) =>
      `${a.make} ${a.model}`.localeCompare(
        `${b.make} ${b.model}`,
        "en",
        { sensitivity: "base" },
      ),
    );
  }, [fallbackResults, sortBy]);

  const handleSearch = async (query: string) => {
    if (!query.trim()) return;
    setSearchQuery(query);
    setLoading(true);
    setError(null);
    try {
      const response = await searchVehicles(query);
      setResults(
        response.exactMatches,
        response.fallbackMatches,
        response.isFallback,
      );
      if (
        response.exactMatches.length > 0 ||
        response.fallbackMatches.length > 0
      ) {
        scrollToResultsAfterSearch.current = true;
      }
    } catch {
      setError("Connection error. Please check your internet connection.");
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void handleSearch(localQuery);
  };

  const searchField = (variant: "hero" | "nav") => (
    <form
      onSubmit={handleSubmit}
      className={
        variant === "nav"
          ? "flex-1 w-full min-w-0 max-w-2xl mx-2 sm:mx-4"
          : "w-full max-w-2xl mx-auto"
      }
    >
      <div
        className={
          variant === "nav"
            ? "grid grid-cols-[auto_minmax(0,1fr)_auto] items-stretch bg-white border border-gray-200 rounded-full shadow-sm min-w-0"
            : "grid grid-cols-[auto_minmax(0,1fr)_auto] items-stretch bg-white rounded-full shadow-lg border border-white/20 min-w-0"
        }
      >
        <div className="pl-3 sm:pl-5 pr-1 self-center text-gray-400">
          <svg
            className="w-4 h-4 sm:w-5 sm:h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <input
          type="text"
          role="searchbox"
          enterKeyHint="search"
          value={localQuery}
          onChange={(e) => setLocalQuery(e.target.value)}
          placeholder="Discover your needs, e.g. safe SUV under 15 Lakhs"
          className={
            variant === "nav"
              ? "min-w-0 w-full py-2 sm:py-2.5 pl-0 pr-2 sm:pr-1 text-sm text-primary placeholder-gray-500 focus:outline-none border-0 bg-transparent [appearance:none]"
              : "min-w-0 w-full py-3 sm:py-4 pl-0 pr-2 sm:pr-1 text-sm sm:text-base text-primary placeholder-gray-500 focus:outline-none border-0 bg-transparent [appearance:none]"
          }
          aria-label="Search vehicles"
        />
        <div className="relative z-10 flex p-0.5 pl-0 sm:pr-0.5">
          <button
            type="submit"
            disabled={isLoading}
            className="shrink-0 self-stretch cursor-pointer rounded-full bg-primary px-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-50 min-h-[2.5rem] sm:min-h-0 sm:px-6"
          >
            {isLoading ? "…" : "Search"}
          </button>
        </div>
      </div>
    </form>
  );

  const handlePersonaClick = (query: string) => {
    setLocalQuery(query);
    void handleSearch(query);
  };

  const handleViewDetails = (vehicleId: string) => {
    setSelectedVehicleId(vehicleId);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedVehicleId(null);
  };

  const showEmptyState =
    !isLoading &&
    results.length === 0 &&
    fallbackResults.length === 0 &&
    searchQuery;

  const hasResultsOrFallback =
    results.length > 0 || fallbackResults.length > 0;

  return (
    <div className="flex min-h-0 w-full min-w-0 flex-1 flex-col bg-[#F4F6F8]">
      <header className="fixed top-0 left-0 right-0 z-50 w-full min-w-0 bg-white/95 backdrop-blur-md border-b border-gray-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center h-14 sm:h-16 gap-1 sm:gap-2 min-w-0">
            <a href="/" className="text-lg sm:text-xl font-bold text-primary shrink-0">
              CarIQ
            </a>
            {showNavSearch && searchField("nav")}
            <nav className="flex items-center gap-3 sm:gap-8 ml-auto shrink-0">
              <a
                href="#"
                className="hidden sm:inline text-sm font-medium text-primary/80 hover:text-primary"
              >
                Discover
              </a>
              <a
                href="#"
                className="hidden sm:inline text-sm font-medium text-primary/80 hover:text-primary"
              >
                Compare
              </a>
              <div className="relative pl-0.5">
                {shortlistedCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] min-w-[1.125rem] h-[1.125rem] flex items-center justify-center rounded-full px-0.5 z-10">
                    {shortlistedCount > 9 ? "9+" : shortlistedCount}
                  </span>
                )}
                <span className="inline-block p-1.5 text-primary/80" aria-hidden>
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </span>
              </div>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex min-h-0 w-full min-w-0 flex-1 flex-col pt-14 sm:pt-16">
        <section className="hero-gradient text-white px-4 pb-10 sm:pb-14 pt-6 sm:pt-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-2 sm:mb-4 leading-tight text-white">
              Find the right car in plain English.
            </h1>
            <p className="text-sm sm:text-lg text-white/80 mb-5 sm:mb-8 max-w-2xl mx-auto">
              Describe how you drive and what matters. We will match you to
              trims that fit.
            </p>
            {!showNavSearch && <div>{searchField("hero")}</div>}
            {showNavSearch && (
              <p className="text-white/60 text-sm">
                Use the search in the top bar to refine your query.
              </p>
            )}
          </div>
        </section>

        <div
          id="search-results"
          ref={resultsAnchorRef}
          className="scroll-mt-16"
        >
          {error && (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            </div>
          )}

          {showEmptyState && (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
              <p className="text-gray-600 text-base sm:text-lg">
                No vehicles found. Try different keywords or pick a lifestyle
                below.
              </p>
            </div>
          )}

          {isLoading && (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
              <div className="inline-block h-10 w-10 sm:h-12 sm:w-12 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              <p className="mt-4 text-primary/80 text-sm sm:text-base">
                Searching for vehicles…
              </p>
            </div>
          )}

          {!isLoading && hasResultsOrFallback && (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-5 sm:mb-6">
                <div>
                  {searchQuery && results.length > 0 && (
                    <h2 className="text-lg sm:text-2xl font-bold text-primary">
                      Top Matches for &apos;{searchQuery}&apos;
                    </h2>
                  )}
                  {searchQuery && results.length === 0 && isFallback && (
                    <h2 className="text-lg sm:text-2xl font-bold text-primary">
                      No exact match for &apos;{searchQuery}&apos;
                    </h2>
                  )}
                  {results.length > 0 && (
                    <p className="text-sm text-gray-600 mt-1">
                      Showing {results.length} top
                      {results.length === 1 ? " result" : " results"} for your
                      search.
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <span className="text-xs sm:text-sm text-gray-500">
                    Sort by
                  </span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortKey)}
                    className="text-sm font-medium text-primary border border-gray-200 rounded-lg px-2.5 py-1.5 bg-white shadow-sm"
                  >
                    <option value="price">Price</option>
                    <option value="name">Name A–Z</option>
                  </select>
                </div>
              </div>
              {results.length > 0 && (
                <div className="grid-results mb-10 sm:mb-12">
                  {sortedResults.map((vehicle) => (
                    <VehicleCard
                      key={vehicle.id}
                      vehicle={vehicle}
                      onViewDetails={handleViewDetails}
                    />
                  ))}
                </div>
              )}

              {isFallback && sortedFallback.length > 0 && (
                <div
                  className={
                    results.length > 0
                      ? "rounded-2xl bg-white sm:bg-[#F8F9FA] p-4 sm:p-6 sm:p-8 -mx-4 sm:mx-0 border-t sm:border border-gray-100"
                      : "rounded-2xl bg-white sm:bg-[#F8F9FA] p-4 sm:p-6 sm:p-8 -mx-4 sm:mx-0 border border-gray-100/80"
                  }
                >
                  {results.length > 0 && (
                    <h3 className="text-base sm:text-lg font-bold text-primary mb-2 flex flex-wrap items-center gap-2">
                      <span className="text-gray-500" aria-hidden>
                        <svg
                          className="w-5 h-5 sm:w-6 sm:h-6"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </span>
                      Next best options
                    </h3>
                  )}
                  {results.length === 0 && searchQuery && (
                    <p className="text-sm text-gray-600 mb-4 max-w-3xl">
                      Here are the next best options based on your query. Compare
                      specs and open details in one click.
                    </p>
                  )}
                  {results.length > 0 && (
                    <p className="text-sm text-gray-600 mb-4 sm:mb-6 max-w-3xl">
                      We could not find a perfect match for everything you
                      asked, but these are the closest options.
                    </p>
                  )}
                  <div className="grid-results">
                    {sortedFallback.map((vehicle) => (
                      <VehicleCard
                        key={vehicle.id}
                        vehicle={vehicle}
                        onViewDetails={handleViewDetails}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <PersonaCards onPersonaClick={handlePersonaClick} />
      </main>

      <footer
        className="mt-4 w-full min-w-0 shrink-0 bg-primary text-white"
        role="contentinfo"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/80">
          <span className="font-semibold text-white">CarIQ</span>
          <p className="text-center sm:text-left">
            Prices and specs are indicative. Confirm with dealers before you
            buy. © 2026 CarIQ.
          </p>
        </div>
      </footer>

      {selectedVehicleId && (
        <VehicleDetailsModal
          key={selectedVehicleId}
          vehicleId={selectedVehicleId}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}
