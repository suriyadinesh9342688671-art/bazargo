import React, { createContext, useContext, useState, useCallback } from "react";

interface User {
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string, name?: string) => boolean;
  signup: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  showAuthModal: boolean;
  setShowAuthModal: (show: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Simple local auth store
const USERS_KEY = "bazargo_users";
const SESSION_KEY = "bazargo_session";

const getStoredUsers = (): Record<string, { name: string; password: string }> => {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
  } catch {
    return {};
  }
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const session = localStorage.getItem(SESSION_KEY);
      return session ? JSON.parse(session) : null;
    } catch {
      return null;
    }
  });
  const [showAuthModal, setShowAuthModal] = useState(false);

  const login = useCallback((email: string, password: string) => {
    const users = getStoredUsers();
    const stored = users[email];
    if (stored && stored.password === password) {
      const u = { name: stored.name, email };
      setUser(u);
      localStorage.setItem(SESSION_KEY, JSON.stringify(u));
      setShowAuthModal(false);
      return true;
    }
    return false;
  }, []);

  const signup = useCallback((name: string, email: string, password: string) => {
    const users = getStoredUsers();
    if (users[email]) return false; // already exists
    users[email] = { name, password };
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    const u = { name, email };
    setUser(u);
    localStorage.setItem(SESSION_KEY, JSON.stringify(u));
    setShowAuthModal(false);
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, signup, logout, showAuthModal, setShowAuthModal }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
