import React, { useState, ReactNode } from "react";
import { AuthContext } from "./AuthContext";

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return !!localStorage.getItem("authToken"); // ambil token saat init
  });

  const login = (username: string, password: string): boolean => {
    if (username === "admin" && password === "password") {
      const token = "fake-token-123";
      localStorage.setItem("authToken", token);
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = (): void => {
    localStorage.removeItem("authToken");
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
