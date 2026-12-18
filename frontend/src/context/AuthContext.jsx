import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

const storageKeys = {
  token: "campusNotesHubToken",
  user: "campusNotesHubUser",
  theme: "campusNotesHubTheme",
};

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem(storageKeys.token));
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem(storageKeys.user);
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [theme, setTheme] = useState(localStorage.getItem(storageKeys.theme) || "dark");

  useEffect(() => {
    localStorage.setItem(storageKeys.theme, theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const login = ({ token: nextToken, user: nextUser }) => {
    localStorage.setItem(storageKeys.token, nextToken);
    localStorage.setItem(storageKeys.user, JSON.stringify(nextUser));
    setToken(nextToken);
    setUser(nextUser);
  };

  const logout = () => {
    localStorage.removeItem(storageKeys.token);
    localStorage.removeItem(storageKeys.user);
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        theme,
        setTheme,
        login,
        logout,
        isAuthenticated: Boolean(token),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
