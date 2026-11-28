import { createContext, useContext, useEffect, useState } from "react";
import { TOKEN_KEY, fetchMe, loginAdmin } from "../services/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // When the website opens, check if a saved login is still valid
  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      setLoading(false);
      return;
    }

    fetchMe()
      .then(setUser)
      .catch(() => localStorage.removeItem(TOKEN_KEY))
      .finally(() => setLoading(false));
  }, []);

  // Sign in with email and password
  const login = async (email, password) => {
    const data = await loginAdmin(email, password);
    localStorage.setItem(TOKEN_KEY, data.token);
    setUser({ _id: data._id, name: data.name, email: data.email });
  };

  // Sign out
  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Any page can call useAuth() to get the user, login and logout
export const useAuth = () => useContext(AuthContext);