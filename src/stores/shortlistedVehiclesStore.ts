import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ShortlistedVehiclesState {
  shortlistedVehicles: string[];
}

interface ShortlistedVehiclesActions {
  addVehicleToShortlist: (vehicleId: string) => void;
  removeVehicleFromShortlist: (vehicleId: string) => void;
  toggleShortlist: (vehicleId: string) => void;
  isVehicleInShortlist: (vehicleId: string) => boolean;
}

type ShortlistedVehiclesStore = ShortlistedVehiclesState &
  ShortlistedVehiclesActions;

export const useShortlistedVehiclesStore = create<ShortlistedVehiclesStore>()(
  persist(
    (set, get) => ({
      // Initial state
      shortlistedVehicles: [],

      // Actions
      addVehicleToShortlist: (vehicleId) =>
        set((state) => ({
          shortlistedVehicles: [...state.shortlistedVehicles, vehicleId],
        })),

      removeVehicleFromShortlist: (vehicleId) =>
        set((state) => ({
          shortlistedVehicles: state.shortlistedVehicles.filter(
            (id) => id !== vehicleId,
          ),
        })),

      toggleShortlist: (vehicleId) => {
        const { shortlistedVehicles } = get();
        if (shortlistedVehicles.includes(vehicleId)) {
          get().removeVehicleFromShortlist(vehicleId);
        } else {
          get().addVehicleToShortlist(vehicleId);
        }
      },

      isVehicleInShortlist: (vehicleId) => {
        const { shortlistedVehicles } = get();
        return shortlistedVehicles.includes(vehicleId);
      },
    }),
    {
      name: "cariq-shortlist",
    },
  ),
);
