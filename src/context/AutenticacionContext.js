import React, { createContext, useState, useContext } from "react";

// Creamos el contexto de autenticacion
const AuthContext = createContext();

// Hook de useContext para usar el contexto fácilmente
export const useAuth = () => useContext(AuthContext);

// Provider que envolverá toda la app
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);

  // Función para iniciar sesión y fetch al backend
  const login = async (email, password) => {
    try {
      const res = await fetch("https://localhost:7253/api/Auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) throw new Error("Credenciales inválidas");
      const data = await res.json();
      localStorage.setItem("token", data.token);
      setToken(data.token);
      setUser({ email });
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
