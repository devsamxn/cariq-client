import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App Component Integration", () => {
  it("should render the DiscoveryPage component", () => {
    render(<App />);

    expect(
      screen.getByText(/Find the right car in plain English/i),
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText(
        /Discover your needs, e.g. safe SUV under 15 Lakhs/i,
      ),
    ).toBeInTheDocument();
  });

  it("should render the CarIQ header", () => {
    render(<App />);

    expect(screen.getByRole("link", { name: /cariq/i })).toBeInTheDocument();
  });

  it("should render persona cards section", () => {
    render(<App />);

    expect(screen.getByText(/Safety-First Parent/i)).toBeInTheDocument();
    expect(screen.getByText(/City Commuter/i)).toBeInTheDocument();
    expect(screen.getByText(/Weekend Explorer/i)).toBeInTheDocument();
  });

  it("should render search bar with submit button", () => {
    render(<App />);

    const searchInput = screen.getByLabelText("Search vehicles");
    const searchButton = screen.getByRole("button", { name: /search/i });

    expect(searchInput).toBeInTheDocument();
    expect(searchButton).toBeInTheDocument();
  });
});
