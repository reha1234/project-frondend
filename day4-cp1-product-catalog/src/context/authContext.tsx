import { createContext } from "react";

export interface User {
  username: string;
  name: string;
  role: "admin" | "user";
}

export interface AuthContextType {
  token: string | null;
  user: User | null;
  login: (data: {
    username: string;
    password: string;
  }) => Promise<{ ok: boolean; message?: string }>;
  logout: () => void;
  isAuthenticated: boolean;
}

export const AuthContext = createContext<AuthContextType>({
  token: null,
  user: null,
  login: async () => ({ ok: false }),
  logout: () => {},
  isAuthenticated: false,
});
