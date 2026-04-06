// src/context/AuthContext.tsx
import { createContext, useState, ReactNode } from "react";

// 1️⃣ Интерфейс контекста
export interface AuthContextType {
  isAuthenticated: boolean;
  user: {
    id: number;
    name: string;
    email: string;
  } | null;
  login: (email: string) => void;
  logout: () => void;
}

// 2️⃣ Создание контекста
export const AuthContext = createContext<AuthContextType | null>(null);

// 3️⃣ Провайдер
interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<{ id: number; name: string; email: string } | null>(null);

  const login = async (email: string) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
      const userData = await response.json();

      setIsAuthenticated(true);
      setUser({ ...userData, email });
    } catch (error) {
      console.error("Помилка авторизації:", error);
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};