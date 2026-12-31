import { api, toQueryString } from "./apiClient";

export async function listTradeCategories(params = {}) {
  const { data } = await api.get(`/trade/categories${toQueryString(params)}`, { auth: false });
  return data;
}

export async function createTradeCategory(payload) {
  const { data } = await api.post("/admin/trade/categories", payload);
  return data;
}

export async function updateTradeCategory(id, payload) {
  const { data } = await api.put(`/admin/trade/categories/${id}`, payload);
  return data;
}

export async function deleteTradeCategory(id) {
  await api.delete(`/admin/trade/categories/${id}`);
}
