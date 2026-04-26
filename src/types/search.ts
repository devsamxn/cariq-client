import type { VehicleDocument } from "./vehicle";

export interface SearchResponse {
  exactMatches: VehicleDocument[];
  fallbackMatches: VehicleDocument[];
  isFallback: boolean;
}
