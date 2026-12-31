import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { adminLogin, adminLogout, getCurrentAdmin } from "../services/authService";
import { getAdminToken } from "../services/apiClient";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isAuthed, setIsAuthed] = useState(false);
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  // On refresh, if we already have a token, verify it and restore the session.
  useEffect(() => {
    async function restore() {
      const token = getAdminToken();
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const me = await getCurrentAdmin();
        setAdmin(me);
        setIsAuthed(true);
      } catch {
        adminLogout();
      } finally {
        setLoading(false);
      }
    }
    restore();
  }, []);

  const login = useCallback(async (email, password) => {
    const adminData = await adminLogin(email, password); // throws on failure
    setAdmin(adminData);
    setIsAuthed(true);
    return adminData;
  }, []);

  const logout = useCallback(() => {
    adminLogout();
    setIsAuthed(false);
    setAdmin(null);
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthed, admin, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
