import { useState } from "react";
import { DiscoveryPage } from "./components/DiscoveryPage";

function ColdStartNotice() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div
      role="status"
      className="shrink-0 border-b border-primary/15 bg-primary/[0.06] px-3 py-2.5 sm:px-4"
    >
      <div className="mx-auto flex max-w-7xl items-start gap-2 sm:items-center">
        <p className="min-w-0 flex-1 text-center text-[13px] leading-snug text-primary/90 sm:text-left sm:text-sm">
          <span className="font-semibold text-primary">Heads up:</span> this
          backend is on{" "}
          <span className="whitespace-nowrap">Render&apos;s free tier</span>,
          so the first request can take a second or two while the instance spins
          up. Hope you have a great time! —{" "}
          <span className="font-medium">Sameer</span>
        </p>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="shrink-0 cursor-pointer rounded-md p-1.5 text-primary/50 transition-colors hover:bg-primary/10 hover:text-primary"
          aria-label="Dismiss notice"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}

/**
 * Main App component for CarIQ Phase 1
 *
 * This component serves as the root of the application and renders the DiscoveryPage.
 * Future phases may introduce React Router for multi-page navigation.
 */
function App() {
  return (
    <div className="flex min-h-0 w-full min-w-0 flex-1 flex-col">
      <ColdStartNotice />
      <DiscoveryPage />
    </div>
  );
}

export default App;
