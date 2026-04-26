import { create } from "zustand";
import type { VehicleDocument } from "../types/vehicle";

interface SmartSearchState {
  searchQuery: string;
  isLoading: boolean;
  results: VehicleDocument[];
  fallbackResults: VehicleDocument[];
  isFallback: boolean;
}

interface SmartSearchActions {
  setSearchQuery: (query: string) => void;
  setLoading: (loading: boolean) => void;
  setResults: (
    results: VehicleDocument[],
    fallbackResults: VehicleDocument[],
    isFallback: boolean,
  ) => void;
  clearResults: () => void;
}

type SmartSearchStore = SmartSearchState & SmartSearchActions;

export const useSmartSearchStore = create<SmartSearchStore>((set) => ({
  // Initial state
  searchQuery: "",
  isLoading: false,
  results: [],
  fallbackResults: [],
  isFallback: false,

  // Actions
  setSearchQuery: (query) => set({ searchQuery: query }),

  setLoading: (loading) => set({ isLoading: loading }),

  setResults: (results, fallbackResults, isFallback) =>
    set({
      results,
      fallbackResults,
      isFallback,
      isLoading: false,
    }),

  clearResults: () =>
    set({
      results: [],
      fallbackResults: [],
      isFallback: false,
      searchQuery: "",
    }),
}));
