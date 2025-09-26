import React, { createContext, useState, useEffect, useContext } from "react";
import api from "../services/api";

// Context
export const AuthContext = createContext(null);

// Hook
export const useAuth = () => {
  return useContext(AuthContext);
};

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to load user from localStorage:", error);
      localStorage.removeItem("user");
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (credentials) => {
    try {
      const response = await api.post("/auth/login", credentials);
      const userData = response.data; // { message, role, email, id }

      // Store only relevant info (no fake tokens needed)
      const userObj = {
        email: userData.email,
        role: userData.role,
        id: userData.id,
      };

      localStorage.setItem("user", JSON.stringify(userObj));
      setUser(userObj);
    } catch (error) {
      console.error("Login failed:", error);
      throw new Error("Invalid credentials or account not approved by admin.");
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const value = { user, loading, login, logout };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
