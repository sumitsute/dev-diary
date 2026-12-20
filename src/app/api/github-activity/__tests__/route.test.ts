import { afterEach, describe, expect, it, vi } from "vitest";
import { defaultGitHubService } from "@/services/github";
import { GET } from "../route";

describe("GET /api/github-activity", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("logs the GitHub error and keeps it out of the response", async () => {
    const error = new Error("GitHub API error: Unauthorized - Bad credentials");
    vi.spyOn(defaultGitHubService, "getContributionsForMonth").mockRejectedValue(error);
    const log = vi.spyOn(console, "error").mockImplementation(() => {});

    const response = await GET(
      new Request("http://localhost/api/github-activity?year=2026&month=12"),
    );

    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({
      error: "GitHub activity is unavailable right now.",
    });
    expect(log).toHaveBeenCalledWith(expect.any(String), error);
  });
});
