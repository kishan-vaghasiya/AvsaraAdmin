import { api, toQueryString } from "./apiClient";

// page/limit default to a generous page size here since the admin table
// itself handles scrolling; pass { page, limit } to paginate server-side.
export async function listTradeListings(params = {}) {
  const res = await api.get(`/admin/trade/posts${toQueryString({ limit: 100, ...params })}`);
  return res; // { data, pagination }
}

export async function createTradeListing(payload) {
  // payload: plain object OR FormData if photos are attached
  const isFormData = payload instanceof FormData;
  const { data } = await api.post("/admin/trade/posts", payload, { isFormData });
  return data;
}

export async function updateTradeListingStatus(id, statusPayload) {
  const { data } = await api.patch(`/admin/trade/posts/${id}/status`, statusPayload);
  return data;
}

export async function deleteTradeListing(id) {
  await api.delete(`/admin/trade/posts/${id}`);
}
