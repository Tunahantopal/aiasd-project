import Constants from "expo-constants";
import { createContext, useContext, useState, type ReactNode } from "react";

const host = Constants.expoConfig?.hostUri?.split(":")[0] ?? "127.0.0.1";
export const API_BASE = `http://${host}:8002`;

type User = { email: string; token: string };

const AuthContext = createContext<{
  user: User | null;
  setUser: (user: User) => void;
}>({ user: null, setUser: () => {} });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  return <AuthContext.Provider value={{ user, setUser }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
