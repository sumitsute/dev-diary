import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GitHubGraphQLService } from "../GitHubGraphQLService";

const REQUEST = { year: 2026, month: 12 };

const user = (date: string, contributionCount: number) => ({
  contributionsCollection: {
    contributionCalendar: {
      weeks: [{ contributionDays: [{ date, contributionCount }] }],
    },
  },
});

const notFound = (alias: string) => ({
  type: "NOT_FOUND",
  path: [alias],
  message: "Could not resolve to a User",
});

describe("GitHubGraphQLService", () => {
  const mockFetch = vi.fn();
  const service = new GitHubGraphQLService("test-token");

  const respondWith = (body: unknown) =>
    mockFetch.mockResolvedValue({ ok: true, json: async () => body });

  beforeEach(() => {
    vi.stubGlobal("fetch", mockFetch);
    vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    mockFetch.mockReset();
  });

  it("adds up contributions from every account", async () => {
    respondWith({
      data: { user0: user("2026-12-01", 2), user1: user("2026-12-01", 3) },
    });

    const result = await service.getContributionsForMonth(["a", "b"], REQUEST);

    expect(result.data).toEqual({ "2026-12-01": 5 });
    expect(console.warn).not.toHaveBeenCalled();
  });

  it("shows the other account when one is not found, and logs it", async () => {
    respondWith({
      data: { user0: null, user1: user("2026-12-01", 3) },
      errors: [notFound("user0")],
    });

    const result = await service.getContributionsForMonth(["a", "b"], REQUEST);

    expect(result.data).toEqual({ "2026-12-01": 3 });
    expect(console.warn).toHaveBeenCalledOnce();
  });

  it("fails when no account is found", async () => {
    respondWith({
      data: { user0: null, user1: null },
      errors: [notFound("user0"), notFound("user1")],
    });

    await expect(
      service.getContributionsForMonth(["a", "b"], REQUEST),
    ).rejects.toThrow("GraphQL error");
  });

  it("fails on other errors, even when one account has data", async () => {
    respondWith({
      data: { user0: null, user1: user("2026-12-01", 3) },
      errors: [notFound("user0"), { type: "RATE_LIMITED", message: "Slow down" }],
    });

    await expect(
      service.getContributionsForMonth(["a", "b"], REQUEST),
    ).rejects.toThrow("RATE_LIMITED");
  });
});
