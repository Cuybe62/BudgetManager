"use client";
import { useEffect, useState, useId } from "react";
import "./ThemeToggle.css";

const THEMES = ["default", "dark"];

export default function ThemeToggle() {
  const [theme, setTheme] = useState("default");
  const autoId = useId();
  const inputId = `toggle-${autoId}`;

  // Lecture initiale: localStorage > préférence système > "default"
  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved && THEMES.includes(saved)) {
        setTheme(saved);
        document.documentElement.setAttribute("data-theme", saved);
        return;
      }
      const prefersDark =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-color-scheme: dark)").matches;
      const initial = prefersDark ? "dark" : "default";
      setTheme(initial);
      document.documentElement.setAttribute("data-theme", initial);
    } catch {}
  }, []);

  // Appliquer à chaque changement + persister
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("theme", theme); } catch {}
  }, [theme]);

  const handleChange = () => setTheme(theme === "dark" ? "default" : "dark");

  return (
    <div className="tn-root">
      <div className="tn-wrapper">
      
        {/* Le switch reflète le thème courant */}
        <input
          id={inputId}
          type="checkbox"
          className="tn-checkbox"
          checked={theme === "dark"}
          onChange={handleChange}
          role="switch"
          aria-checked={theme === "dark"}
          aria-label="Basculer le thème"
        />
        <label className="tn-button" htmlFor={inputId}>
          <span className="tn-dot" />
        </label>
      </div>
    </div>
  );
}
