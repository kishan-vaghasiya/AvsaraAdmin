import { api, setAdminToken } from "./apiClient";

export async function adminLogin(email, password) {
  const { data } = await api.post("/admin/auth/login", { email, password }, { auth: false });
  setAdminToken(data.token);
  return data.admin; // { id, name, email, role }
}

export async function getCurrentAdmin() {
  const { data } = await api.get("/admin/auth/me");
  return data;
}

export function adminLogout() {
  setAdminToken(null);
}
