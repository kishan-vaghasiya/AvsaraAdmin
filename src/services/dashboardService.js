import { api } from "./apiClient";

export async function getDashboardStats() {
  const { data } = await api.get("/admin/dashboard/stats");
  return data;
}
