import { useEffect, useState, type ReactNode } from "react";
import { FireIcon } from "@heroicons/react/24/outline";
import { StarIcon } from "@heroicons/react/24/solid";
import { getVehicleById } from "../services/api";
import type { VehicleDocument } from "../types/vehicle";
import { formatCurrency, formatPriceLakhsLabel } from "../utils/formatters";

interface VehicleDetailsModalProps {
  vehicleId: string;
  isOpen: boolean;
  onClose: () => void;
}

function isEv(vehicle: VehicleDocument): boolean {
  return vehicle.fuel_types.some((f) => /electric|ev/i.test(f));
}

function formatMileageLabel(vehicle: VehicleDocument): string {
  if (isEv(vehicle)) {
    if (vehicle.mileage_kmpl > 0) {
      return `${Number(vehicle.mileage_kmpl).toFixed(0)} km`;
    }
    return "—";
  }
  if (vehicle.mileage_kmpl > 0) {
    return `${Number(vehicle.mileage_kmpl).toFixed(1)} kmpl`;
  }
  return "—";
}

/** Breadcrumb: year · segment · body (deduped if same). */
function vehicleBreadcrumb(vehicle: VehicleDocument): string {
  const parts: string[] = [String(vehicle.year)];
  const seg = vehicle.segment?.trim() || "";
  const body = vehicle.body_type?.trim() || "";
  if (seg && body && seg.toLowerCase() === body.toLowerCase()) {
    parts.push(seg);
  } else {
    if (seg) parts.push(seg);
    if (body) parts.push(body);
  }
  return parts.join(" · ");
}

const btnCursor =
  "cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-2";

export function VehicleDetailsModal({
  vehicleId,
  isOpen,
  onClose,
}: VehicleDetailsModalProps) {
  const [vehicle, setVehicle] = useState<VehicleDocument | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen || !vehicleId) return;
    let active = true;
    getVehicleById(vehicleId)
      .then((v) => {
        if (active) {
          setVehicle(v);
          setLoadError(null);
        }
      })
      .catch(() => {
        if (active) {
          setLoadError("Could not load this vehicle. Try again.");
          setVehicle(null);
        }
      });
    return () => {
      active = false;
    };
  }, [isOpen, vehicleId]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="modal-overlay"
      style={{ zIndex: 60 }}
      role="presentation"
      onClick={onClose}
    >
      <div
        className="vehicle-modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="vehicle-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        {loadError && (
          <div className="p-6 text-center text-red-700 text-sm sm:p-8">
            {loadError}
            <div className="mt-4">
              <button
                type="button"
                onClick={onClose}
                className={`rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white ${btnCursor}`}
              >
                Close
              </button>
            </div>
          </div>
        )}

        {!loadError && !vehicle && (
          <div className="flex min-h-[12rem] items-center justify-center p-8">
            <div
              className="inline-block h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent"
              aria-hidden
            />
          </div>
        )}

        {!loadError && vehicle && (
          <div className="flex min-h-0 flex-col text-[#0B2239]">
            {/* Top bar: back + breadcrumb · close */}
            <div className="shrink-0 border-b border-slate-200/90 bg-white px-4 py-2.5 sm:px-5">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0 text-xs leading-snug text-slate-600 sm:text-[13px]">
                  <button
                    type="button"
                    onClick={onClose}
                    className={`font-semibold text-primary hover:underline ${btnCursor}`}
                  >
                    Back to results
                  </button>
                  <span className="mx-1.5 text-slate-300">·</span>
                  <span className="[overflow-wrap:anywhere] break-words">
                    {vehicle.make} · {vehicleBreadcrumb(vehicle)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className={`shrink-0 rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-primary ${btnCursor}`}
                  aria-label="Close"
                >
                  <svg
                    className="h-5 w-5"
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

            <div className="min-h-0 max-h-[calc(92dvh-4.5rem)] overflow-y-auto overscroll-contain">
              <div className="px-4 py-3 sm:px-5 sm:py-4">
                <h2
                  id="vehicle-modal-title"
                  className="text-lg font-bold leading-tight text-primary [overflow-wrap:anywhere] sm:text-2xl"
                >
                  {vehicle.make} {vehicle.model}
                  {isEv(vehicle) && (
                    <span className="font-semibold text-slate-500"> · EV</span>
                  )}
                </h2>
                <p className="mt-0.5 text-sm text-slate-600 [overflow-wrap:anywhere] sm:text-base">
                  {vehicle.variant}
                </p>

                {/* Key stats — 4-up */}
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5">
                  {(
                    [
                      [
                        "On-road price",
                        <span>{formatPriceLakhsLabel(vehicle.price_on_road_approx)}</span>,
                      ],
                      [
                        isEv(vehicle) ? "Range (claimed)" : "Mileage",
                        <span>{formatMileageLabel(vehicle)}</span>,
                      ],
                      [
                        "Power",
                        <span>{Number(vehicle.power_bhp).toFixed(0)} bhp</span>,
                      ],
                      [
                        "Safety (NCAP)",
                        <span className="inline-flex items-center gap-0.5">
                          {Number(vehicle.safety_rating_ncap).toFixed(0)}
                          <StarIcon
                            className="h-4 w-4 text-amber-500"
                            aria-hidden
                          />
                        </span>,
                      ],
                    ] as [string, ReactNode][]
                  ).map(([label, value]) => (
                    <div
                      key={String(label)}
                      className="rounded-xl bg-[#e8edf3] px-3 py-2.5"
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                        {label}
                      </p>
                      <div className="mt-1 text-sm font-bold text-primary [overflow-wrap:anywhere] sm:text-base">
                        {value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Cost · Pros · Cons */}
                <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-3 lg:gap-3">
                  <div className="rounded-xl bg-[#e8edf3] p-3.5 sm:p-4">
                    <h3 className="text-[11px] font-bold uppercase tracking-wider text-primary/85">
                      Cost of ownership
                    </h3>
                    <ul className="mt-2.5 space-y-0 divide-y divide-slate-300/40 text-sm">
                      {(
                        [
                          [
                            "Monthly service (est.)",
                            formatCurrency(vehicle.avg_monthly_service_cost),
                          ],
                          [
                            "Insurance 1st year (est.)",
                            formatCurrency(vehicle.insurance_first_year_approx),
                          ],
                          [
                            "Fuel / energy / km (est.)",
                            `₹${vehicle.fuel_cost_per_km.toFixed(1)}/km`,
                          ],
                        ] as [string, string][]
                      ).map(([label, val]) => (
                        <li
                          key={String(label)}
                          className="flex justify-between gap-2 py-2 first:pt-0"
                        >
                          <span className="text-slate-600 leading-snug">
                            {label}
                          </span>
                          <span className="shrink-0 text-right text-sm font-semibold text-primary">
                            {val}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-sm sm:p-4">
                    <h3 className="text-[11px] font-bold uppercase tracking-wider text-primary/85">
                      Pros
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-800">
                      {(vehicle.pros.length
                        ? vehicle.pros
                        : ["Key strengths will appear when available"]
                      )
                        .slice(0, 5)
                        .map((p) => (
                          <li key={p} className="flex gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                              style={{ backgroundColor: "#0B2239" }}
                            />
                            <span className="[overflow-wrap:anywhere]">{p}</span>
                          </li>
                        ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-sm sm:p-4">
                    <h3 className="text-[11px] font-bold uppercase tracking-wider text-primary/85">
                      Cons
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-800">
                      {(vehicle.cons.length
                        ? vehicle.cons
                        : ["Trade-offs will appear when available"]
                      )
                        .slice(0, 5)
                        .map((c) => (
                          <li key={c} className="flex gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                            <span className="[overflow-wrap:anywhere]">{c}</span>
                          </li>
                        ))}
                    </ul>
                  </div>
                </div>

                {/* Specifications — 5×2 in container */}
                <div className="mt-4 rounded-xl bg-[#e8edf3] p-3.5 sm:p-4">
                  <h3 className="text-[11px] font-bold uppercase tracking-wider text-primary/85">
                    Specifications
                  </h3>
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                    {(
                      [
                        ["Year", String(vehicle.year)],
                        ["Segment", vehicle.segment],
                        ["Body type", vehicle.body_type],
                        ["Seating", `${vehicle.seating_capacity} seats`],
                        [
                          "Fuel type",
                          vehicle.fuel_types.join(", ") || "—",
                        ],
                        [
                          "Boot space",
                          `${vehicle.boot_space_litres} l`,
                        ],
                        [
                          isEv(vehicle) ? "Range (claimed)" : "Mileage",
                          formatMileageLabel(vehicle),
                        ],
                        [
                          "Transmission",
                          vehicle.transmission_options.length
                            ? vehicle.transmission_options.join(", ")
                            : "—",
                        ],
                        [
                          "Ground clearance",
                          `${vehicle.ground_clearance_mm} mm`,
                        ],
                        [
                          "Engine",
                          isEv(vehicle)
                            ? "Electric"
                            : vehicle.engine_cc > 0
                              ? `${vehicle.engine_cc} cc`
                              : "—",
                        ],
                      ] as [string, string][]
                    ).map(([a, b]) => (
                      <div
                        key={a}
                        className="flex min-h-[3.25rem] flex-col justify-center gap-0.5 rounded-lg border border-slate-200/60 bg-white px-2.5 py-2 shadow-sm"
                      >
                        <span className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                          {a === "Fuel type" && (
                            <FireIcon
                              className="h-3.5 w-3.5 shrink-0 text-primary/40"
                              aria-hidden
                            />
                          )}
                          {a}
                        </span>
                        <span className="text-sm font-semibold text-primary [overflow-wrap:anywhere] break-words">
                          {b}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
