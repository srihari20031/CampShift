"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [swap, setSwap] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const t =
      saved === "light" || saved === "dark"
        ? saved
        : window.matchMedia("(prefers-color-scheme: light)").matches
          ? "light"
          : "dark";
    const s = localStorage.getItem("swap") === "true";
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(t);
    setSwap(s);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.swap = String(swap);
  }, [theme, swap]);

  const btn =
    "grid h-10 w-10 place-items-center rounded-full border border-line text-sm transition-colors hover:bg-surface-2";
  return (
    <div className="flex gap-2">
      <button
        className={btn}
        aria-label="Swap developer accent colours"
        title="Swap accents"
        onClick={() => {
          setSwap(!swap);
          localStorage.setItem("swap", String(!swap));
        }}
      >
        ⇄
      </button>
      <button
        className={btn}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        onClick={() => {
          const n = theme === "dark" ? "light" : "dark";
          setTheme(n);
          localStorage.setItem("theme", n);
        }}
      >
        {theme === "dark" ? "☀" : "☾"}
      </button>
    </div>
  );
}
