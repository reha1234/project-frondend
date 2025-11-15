import React, { useState, useEffect, ReactNode } from "react";
import { AuthContext, AuthContextType, User } from "./authContext";

interface AuthProviderProps {
  children: ReactNode;
}

// Simulasi user database
const usersDB = [
  {
    username: "admin",
    password: "admin",
    name: "Administrator",
    role: "admin",
  },
  {
    username: "user",
    password: "user123",
    name: "Regular User",
    role: "user",
  },
];

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem("token")
  );
  const [user, setUser] = useState<User | null>(() => {
    const userData = localStorage.getItem("user");
    return userData ? JSON.parse(userData) : null;
  });

  // Sync token → localStorage
  useEffect(() => {
    token
      ? localStorage.setItem("token", token)
      : localStorage.removeItem("token");
  }, [token]);

  // Sync user → localStorage
  useEffect(() => {
    user
      ? localStorage.setItem("user", JSON.stringify(user))
      : localStorage.removeItem("user");
  }, [user]);

  // ✔ Login support multi user + role
  const login = async ({
    username,
    password,
  }: {
    username: string;
    password: string;
  }): Promise<{ ok: boolean; message?: string }> => {
    if (!username || !password) {
      return { ok: false, message: "Username and password are required" };
    }

    await new Promise((resolve) => setTimeout(resolve, 500));

    const found = usersDB.find(
      (u) => u.username === username && u.password === password
    );

    if (!found) {
      return { ok: false, message: "Invalid credentials" };
    }

    const fakeToken = "fake-jwt-token-12345";

    setToken(fakeToken);
    setUser({
      username: found.username,
      name: found.name,
      role: found.role, // ⬅ penting!
    });

    return { ok: true };
  };

  const logout = () => {
    setToken(null);
    setUser(null);
  };

  const isAuthenticated = !!token;

  const contextValue: AuthContextType = {
    token,
    user,
    login,
    logout,
    isAuthenticated,
  };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};
