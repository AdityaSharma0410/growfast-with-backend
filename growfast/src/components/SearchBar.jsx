import React from 'react';

export default function SearchBar({ query, setQuery }) {
  return (
    <div className="rounded-2xl p-2 bg-white/60 dark:bg-slate-800/60 backdrop-blur shadow-skeu-1 flex items-center gap-2">
      <span className="pl-2">🔎</span>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search courses..."
        className="w-full bg-transparent outline-none px-2 py-2"
      />
    </div>
  );
}