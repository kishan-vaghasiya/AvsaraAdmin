import { api, toQueryString } from "./apiClient";

export async function listSchemes(params = {}) {
  const res = await api.get(`/schemes${toQueryString({ limit: 100, ...params })}`, { auth: false });
  return res; // { data, pagination }
}

export async function createScheme(payload) {
  const { data } = await api.post("/admin/schemes", payload);
  return data;
}

export async function updateScheme(id, payload) {
  const { data } = await api.put(`/admin/schemes/${id}`, payload);
  return data;
}

export async function toggleScheme(id) {
  const { data } = await api.patch(`/admin/schemes/${id}/toggle`);
  return data;
}

export async function deleteScheme(id) {
  await api.delete(`/admin/schemes/${id}`);
}
