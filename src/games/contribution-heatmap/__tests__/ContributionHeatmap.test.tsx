import { afterEach, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ContributionHeatmap } from "../index";

afterEach(() => {
  vi.unstubAllGlobals();
});

it("shows a short message instead of the raw error", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({ error: "raw error", details: "Bad credentials" }),
    }),
  );

  render(<ContributionHeatmap />);

  expect(
    await screen.findByText(/GitHub activity is unavailable right now/, {}, { timeout: 5000 }),
  ).toBeInTheDocument();
  expect(screen.queryByText(/raw error|Bad credentials/)).not.toBeInTheDocument();
});
