import { api, toQueryString } from "./apiClient";

export async function listMarketListings(params = {}) {
  const res = await api.get(`/admin/market/ads${toQueryString({ limit: 100, ...params })}`);
  return res; // { data, pagination }
}

export async function createMarketListing(payload) {
  const isFormData = payload instanceof FormData;
  const { data } = await api.post("/admin/market/ads", payload, { isFormData });
  return data;
}

export async function updateMarketListingStatus(id, statusPayload) {
  const { data } = await api.patch(`/admin/market/ads/${id}/status`, statusPayload);
  return data;
}

export async function deleteMarketListing(id) {
  await api.delete(`/admin/market/ads/${id}`);
}
