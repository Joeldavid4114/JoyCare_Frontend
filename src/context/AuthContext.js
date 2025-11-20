import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(localStorage.getItem("jwt") || null);

  // Normalize role (ADMIN / USER)
  const normalizeRole = (role) => {
    if (!role) return null;
    role = role.toUpperCase();
    if (role.startsWith("ROLE_")) role = role.replace("ROLE_", "");
    return role;
  };

  // Login
  const login = (jwtToken, userData) => {
    const normalizedUser = {
      ...userData,
      role: normalizeRole(userData.role),
    };

    localStorage.setItem("jwt", jwtToken);
    localStorage.setItem("user", JSON.stringify(normalizedUser));

    setUser(normalizedUser);
    setToken(jwtToken);
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("jwt");
    localStorage.removeItem("user");
    setUser(null);
    setToken(null);
  };

  // Auto-remove expired token (optional but useful)
  useEffect(() => {
    const checkToken = () => {
      if (!token) return;

      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        const exp = payload.exp * 1000;
        if (Date.now() > exp) {
          logout();
        }
      } catch (e) {
        console.error("Invalid token:", e);
        logout();
      }
    };

    checkToken();
  }, [token]);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoggedIn: !!user,
        isAdmin: user?.role === "ADMIN",
        isUser: user?.role === "USER",
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
