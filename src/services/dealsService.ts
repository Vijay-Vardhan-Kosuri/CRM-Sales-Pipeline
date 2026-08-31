import type { Deal, PaginatedResponse, ListQueryParams } from "@/shared/types";
import { mockDeals } from "@/mocks/deals";

export async function fetchDeals(params?: ListQueryParams): Promise<PaginatedResponse<Deal>> {
  let data = [...mockDeals];
  if (params?.search) {
    const q = params.search.toLowerCase();
    data = data.filter((d) => d.name.toLowerCase().includes(q) || d.accountName.toLowerCase().includes(q));
  }
  if (params?.stage) data = data.filter((d) => d.stage === params.stage);
  data.sort((a, b) => b.amount - a.amount);
  const page = params?.page ?? 1;
  const pageSize = params?.pageSize ?? 20;
  const start = (page - 1) * pageSize;
  return {
    data: data.slice(start, start + pageSize), page, pageSize, totalItems: data.length,
    totalPages: Math.ceil(data.length / pageSize) || 1,
    hasNext: start + pageSize < data.length, hasPrev: page > 1,
  };
}

export async function fetchDeal(id: string): Promise<Deal> {
  const d = mockDeals.find((x) => x.id === id);
  if (!d) throw new Error("Deal not found");
  return d;
}
