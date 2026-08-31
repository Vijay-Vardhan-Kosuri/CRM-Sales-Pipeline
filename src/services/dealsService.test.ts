import { describe, it, expect } from "vitest";
import { fetchDeals, fetchDeal } from "./dealsService";

describe("dealsService", () => {
  it("lists deals", async () => {
    const res = await fetchDeals({ pageSize: 10 });
    expect(res.data.length).toBeGreaterThan(0);
  });
  it("fetches one", async () => {
    const d = await fetchDeal("d-001");
    expect(d.id).toBe("d-001");
  });
});
