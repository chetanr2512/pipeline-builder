// ThemeToggle.js
import { useEffect, useState } from "react";
import { useStore } from "./store";

const ThemeToggle = () => {
  

  const theme = useStore((state) => state.theme);
  const toggleTheme = useStore((state) => state.toggleTheme);
  
  return (
    <button
      aria-label="Toggle Dark Mode"
      onClick={toggleTheme}
      className="rounded-full p-2 transition-colors duration-200 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700"
    >
      {theme ==="dark" ? (
        <img src="/moon-icon.svg" alt="Dark Mode" className="w-6 h-6 filter invert" />
      ) : (
        <img src="/sun-icon.svg" alt="Light Mode" className="w-6 h-6" />
      )}
    </button>
  );
};

export default ThemeToggle;
