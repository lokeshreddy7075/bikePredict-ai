import {
  createContext,
  useState,
  useEffect
} from "react";

export const ThemeContext =
  createContext();

function ThemeProvider({ children }) {

  /* Load Theme */

  const savedTheme =
    localStorage.getItem("theme")
    || "dark";

  const [theme, setTheme] =
    useState(savedTheme);

  /* Toggle Theme */

  const toggleTheme = () => {

    if(theme === "dark") {

      setTheme("light");

    }

    else {

      setTheme("dark");

    }

  };

  /* Save Theme */

  useEffect(() => {

    localStorage.setItem(
      "theme",
      theme
    );

  }, [theme]);

  return (

    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme
      }}
    >

      {children}

    </ThemeContext.Provider>

  );
}

export default ThemeProvider;