import type { VehicleDocument } from "../types/vehicle";
import { useShortlistedVehiclesStore } from "../stores/shortlistedVehiclesStore";
import { formatPriceLakhsLabel } from "../utils/formatters";
import {
  VehicleFuelIcon,
  VehicleMileageIcon,
  VehicleTransmissionIcon,
} from "./vehicleSpecIcons";

function isEv(vehicle: VehicleDocument): boolean {
  return vehicle.fuel_types.some((f) => /electric|ev/i.test(f));
}

function mileageLine(vehicle: VehicleDocument): string {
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

interface VehicleCardProps {
  vehicle: VehicleDocument;
  onViewDetails?: (vehicleId: string) => void;
}

export function VehicleCard({ vehicle, onViewDetails }: VehicleCardProps) {
  const { isVehicleInShortlist, toggleShortlist } =
    useShortlistedVehiclesStore();
  const isShortlisted = isVehicleInShortlist(vehicle.id);
  const fuel = vehicle.fuel_types[0] ?? "—";
  const trans = vehicle.transmission_options[0] ?? "—";
  const title = `${vehicle.make} ${vehicle.model}`.trim();

  const handleShortlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleShortlist(vehicle.id);
  };

  return (
    <article
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100/80 transition-shadow duration-300 flex flex-col"
      aria-label={title}
    >
      <div className="p-4 sm:p-5 pb-0">
        <div className="flex items-start justify-between gap-3 min-w-0">
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-1.5 gap-y-1">
              {vehicle.safety_rating_ncap >= 4 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/8 px-2 py-0.5 text-[10px] sm:text-xs font-semibold text-primary">
                  <svg
                    className="w-3.5 h-3.5 text-primary shrink-0"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
                  </svg>
                  {Number(vehicle.safety_rating_ncap).toFixed(0)}★ NCAP
                </span>
              )}
              <span className="text-[10px] sm:text-xs font-medium text-gray-500 uppercase tracking-wide">
                {vehicle.segment}
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-primary leading-snug break-words [overflow-wrap:anywhere]">
              {vehicle.make} {vehicle.model}
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 line-clamp-2 break-words">
              {vehicle.variant}
            </p>
          </div>
          <button
            type="button"
            onClick={handleShortlistClick}
            className="shrink-0 -mr-0.5 -mt-0.5 p-1.5 rounded-full text-gray-400 hover:text-red-500 hover:bg-red-50/80 transition-colors"
            aria-label={
              isShortlisted ? "Remove from shortlist" : "Add to shortlist"
            }
          >
            {isShortlisted ? (
              <svg
                className="w-5 h-5 text-red-500 fill-current"
                viewBox="0 0 24 24"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            ) : (
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            )}
          </button>
        </div>
        <p className="text-base sm:text-lg font-bold text-primary tabular-nums mt-3">
          {formatPriceLakhsLabel(vehicle.price_on_road_approx)}
        </p>
      </div>
      <div className="p-4 sm:p-5 pt-2 flex flex-col flex-1">
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2 mb-4 min-w-0 mt-1">
          <div className="bg-[#F4F6F8] rounded-lg px-1.5 sm:px-2 py-2 text-center min-w-0">
            <div className="flex items-center justify-center text-gray-500 mb-0.5">
              <VehicleMileageIcon />
            </div>
            <p className="text-[10px] sm:text-xs font-semibold text-primary leading-tight line-clamp-2 break-words">
              {mileageLine(vehicle)}
            </p>
          </div>
          <div className="bg-[#F4F6F8] rounded-lg px-1.5 sm:px-2 py-2 text-center min-w-0">
            <div className="flex items-center justify-center text-gray-500 mb-0.5">
              <VehicleFuelIcon vehicle={vehicle} />
            </div>
            <p className="text-[10px] sm:text-xs font-semibold text-primary leading-tight line-clamp-2 capitalize break-words">
              {fuel}
            </p>
          </div>
          <div className="bg-[#F4F6F8] rounded-lg px-1.5 sm:px-2 py-2 text-center min-w-0">
            <div className="flex items-center justify-center text-gray-500 mb-0.5">
              <VehicleTransmissionIcon />
            </div>
            <p className="text-[10px] sm:text-xs font-semibold text-primary leading-tight line-clamp-2 capitalize break-words">
              {trans}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onViewDetails?.(vehicle.id)}
          className="w-full mt-auto bg-primary hover:bg-primary-dark text-white text-sm font-semibold py-2.5 sm:py-3 rounded-xl transition-colors"
        >
          View Details
        </button>
      </div>
    </article>
  );
}
