"use client";
import { useEffect, useState } from "react";
import { Menu, X, SunMoon } from "lucide-react";
import { navigation } from "@/data/profile";
export function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  function theme() {
    const value =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = value;
    try {
      localStorage.setItem("dias-theme", value);
    } catch {}
  }
  return (
    <header className="top">
      <div className="wrap head">
        <a href="#home" className="brand" aria-label="Dias Sabit home">
          <span className="sig">ds</span>
          <span>Dias Sabit</span>
        </a>
        <nav
          aria-label="Main navigation"
          id="main-menu"
          className={open ? "nav open" : "nav"}
        >
          {navigation.map(([label, id]) => (
            <a key={id} href={"#" + id} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="head-actions">
          <button
            onClick={theme}
            aria-label="Switch color theme"
            className="icon"
          >
            <SunMoon size={20} />
          </button>
          <button
            className="icon menu"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="main-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
