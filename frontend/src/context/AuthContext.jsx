import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem('authUser');
    const t = localStorage.getItem('authToken');
    if (raw) { try { setUser(JSON.parse(raw)); } catch (_) {} }
    if (t) setToken(t);
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem('authUser', JSON.stringify(user));
    else localStorage.removeItem('authUser');
  }, [user]);

  useEffect(() => {
    if (token) localStorage.setItem('authToken', token);
    else localStorage.removeItem('authToken');
  }, [token]);

  const login = (payload, tkn) => { setUser(payload); setToken(tkn || null); };
  const logout = () => { setUser(null); setToken(null); };

  const value = { user, token, login, logout, sidebarOpen, setSidebarOpen };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}


