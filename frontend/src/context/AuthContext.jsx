
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  loginUser,
  getCurrentUser,
} from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore existing login session
  useEffect(() => {
    let active = true;

    async function checkAuth() {
      const token = sessionStorage.getItem(
        "resolveiq_token"
      );

      if (!token) {
        if (active) setLoading(false);
        return;
      }

      try {
        const response = await getCurrentUser();

        if (active) {
          setUser(response.data);
        }
      } catch {
        if (active) {
          sessionStorage.removeItem("resolveiq_token");
          setUser(null);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    function handleUnauthorized() {
      sessionStorage.removeItem("resolveiq_token");
      setUser(null);
      setLoading(false);
    }

    window.addEventListener(
      "resolveiq:unauthorized",
      handleUnauthorized
    );

    checkAuth();

    return () => {
      active = false;

      window.removeEventListener(
        "resolveiq:unauthorized",
        handleUnauthorized
      );
    };
  }, []);

  // Login
  async function login(email, password) {
    const response = await loginUser({
      email,
      password,
    });

    const { access_token, user } = response.data;

    sessionStorage.setItem(
      "resolveiq_token",
      access_token
    );

    setUser(user);

    return user;
  }

  // Logout
  function logout() {
    sessionStorage.removeItem("resolveiq_token");
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === "admin",
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}
