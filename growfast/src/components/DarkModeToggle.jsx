import React, { useEffect, useState } from 'react';

export default function DarkModeToggle() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('gf-theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = saved ? saved === 'dark' : prefersDark;
    setEnabled(isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }, []);

  const toggle = () => {
    const next = !enabled;
    setEnabled(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('gf-theme', next ? 'dark' : 'light');
  };

  return (
    <button onClick={toggle}
      className="px-3 py-1.5 rounded-xl bg-white/50 dark:bg-slate-800/60 shadow-skeu-1 hover:scale-[1.02] active:scale-100 transition"
      aria-label="Toggle theme"
    >
      {enabled ? '🌙' : '☀️'}
    </button>
  );
}