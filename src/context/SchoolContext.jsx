
import { createContext, useContext, useState } from "react";

const SchoolContext = createContext(null);

export const SchoolProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "light" ? "dark" : "light"
    );
  };

  return (
    <SchoolContext.Provider
      value={{
        theme,
        toggleTheme
      }}
    >
      {children}
    </SchoolContext.Provider>
  );
};

export const useSchool = () => {
  const context = useContext(SchoolContext);

  if (!context) {
    throw new Error(
      "useSchool must be used inside SchoolProvider"
    );
  }

  return context;
};
