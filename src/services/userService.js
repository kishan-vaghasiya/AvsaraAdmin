import { api, toQueryString } from "./apiClient";

export async function listUsers(params = {}) {
  const res = await api.get(`/admin/users${toQueryString({ limit: 100, ...params })}`);
  return res; // { data, pagination }
}

export async function updateUserStatus(id, status) {
  const { data } = await api.patch(`/admin/users/${id}/status`, { status });
  return data;
}

export async function toggleUserVerified(id, verified) {
  const { data } = await api.patch(`/admin/users/${id}/verify`, { verified });
  return data;
}
