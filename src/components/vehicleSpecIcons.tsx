import {
  BoltIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  FireIcon,
} from "@heroicons/react/24/outline";
import type { VehicleDocument } from "../types/vehicle";

function isEv(vehicle: VehicleDocument): boolean {
  return vehicle.fuel_types.some((f) => /electric|ev/i.test(f));
}

const iconClass = "w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary/60 flex-shrink-0";

export function VehicleMileageIcon() {
  return <ChartBarIcon className={iconClass} aria-hidden />;
}

export function VehicleFuelIcon({ vehicle }: { vehicle: VehicleDocument }) {
  if (isEv(vehicle)) {
    return <BoltIcon className={iconClass} aria-hidden />;
  }
  return <FireIcon className={iconClass} aria-hidden />;
}

export function VehicleTransmissionIcon() {
  return <Cog6ToothIcon className={iconClass} aria-hidden />;
}
