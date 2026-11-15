import { useEffect, useState } from "react";
import { ThemeContext } from "./ThemeContext";

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("blog-theme");
    return savedTheme == "dark" ? "dark" : "light";
  });

  useEffect(() => {
    localStorage.setItem("blog-theme", theme);
  }, [theme]);

  // Theme preference: a manual toggle between light and dark modes.
  // The selected theme is stored in localStorage and applied to the app.
  function toggleTheme() {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}