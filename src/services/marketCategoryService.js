import { api, toQueryString } from "./apiClient";

export async function listMarketCategories(params = {}) {
  const { data } = await api.get(`/market/categories${toQueryString(params)}`, { auth: false });
  return data;
}

export async function createMarketCategory(payload) {
  const { data } = await api.post("/admin/market/categories", payload);
  return data;
}

export async function updateMarketCategory(id, payload) {
  const { data } = await api.put(`/admin/market/categories/${id}`, payload);
  return data;
}

export async function deleteMarketCategory(id) {
  await api.delete(`/admin/market/categories/${id}`);
}
