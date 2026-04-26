import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, waitFor } from "@testing-library/react";
import { VehicleDetailsModal } from "./VehicleDetailsModal";
import * as api from "../services/api";

// Mock the API service
vi.mock("../services/api", () => ({
  getVehicleById: vi.fn(),
}));

describe("VehicleDetailsModal", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should not render when isOpen is false", () => {
    const { container } = render(
      <VehicleDetailsModal
        vehicleId="test-id"
        isOpen={false}
        onClose={vi.fn()}
      />,
    );
    expect(container.firstChild).toBeNull();
  });

  it("should render loading state when isOpen is true", async () => {
    // Mock getVehicleById to return a pending promise
    vi.mocked(api.getVehicleById).mockReturnValue(
      new Promise(() => {}), // Never resolves to keep loading state
    );

    render(
      <VehicleDetailsModal
        vehicleId="test-id"
        isOpen={true}
        onClose={vi.fn()}
      />,
    );

    // Loading spinner should be present
    await waitFor(() => {
      const spinner = document.querySelector(".animate-spin");
      expect(spinner).toBeTruthy();
    });
  });
});
