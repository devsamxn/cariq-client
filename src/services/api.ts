import type { SearchResponse } from "../types/search";
import type { VehicleDocument } from "../types/vehicle";

// Read API base URL from environment variables
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

/**
 * Search for vehicles using natural language query
 * @param query - Natural language search query
 * @returns SearchResponse with exact and fallback matches
 * @throws Error if search fails
 */
export async function searchVehicles(query: string): Promise<SearchResponse> {
  const response = await fetch(`${API_BASE_URL}/smart-search`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query }),
  });

  if (!response.ok) {
    throw new Error("Search failed");
  }

  return response.json();
}

/**
 * Get vehicle details by ID
 * @param id - Vehicle ID
 * @returns VehicleDocument with complete vehicle information
 * @throws Error if vehicle not found or fetch fails
 */
export async function getVehicleById(id: string): Promise<VehicleDocument> {
  const response = await fetch(`${API_BASE_URL}/vehicles/${id}`);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("Vehicle not found");
    }
    throw new Error("Failed to fetch vehicle details");
  }

  return response.json();
}
