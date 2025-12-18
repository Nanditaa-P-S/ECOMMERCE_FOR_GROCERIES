import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthContext from "./AuthContext";

function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    // Initialize login state from localStorage
    const token = localStorage.getItem("token");
    return !!token;
  });

  const login = () => {
    setIsLoggedIn(true);
    // Trigger cart reload by dispatching storage event
    window.dispatchEvent(new Event('storage'));
  };
  
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("userName");
    localStorage.removeItem("userId");
    setIsLoggedIn(false);
    // Trigger cart reload by dispatching storage event
    window.dispatchEvent(new Event('storage'));
    window.location.href = "/";
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
