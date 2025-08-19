import React from 'react';

export default function PaginationControls({ currentPage, totalPages, setPage }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-2 mt-6">
      <button
        onClick={() => setPage(Math.max(1, currentPage - 1))}
        className="px-3 py-1.5 rounded-xl bg-white/60 dark:bg-slate-800/60 shadow-skeu-1 disabled:opacity-50"
        disabled={currentPage === 1}
      >
        Prev
      </button>
      {pages.map(p => (
        <button
          key={p}
          onClick={() => setPage(p)}
          className={`px-3 py-1.5 rounded-xl shadow-skeu-1 ${p === currentPage ? 'bg-sky-500 text-white' : 'bg-white/60 dark:bg-slate-800/60'}`}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => setPage(Math.min(totalPages, currentPage + 1))}
        className="px-3 py-1.5 rounded-xl bg-white/60 dark:bg-slate-800/60 shadow-skeu-1 disabled:opacity-50"
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  );
}