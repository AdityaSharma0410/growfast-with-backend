import React from 'react';

export default function FilterPanel({ categories, selectedCategory, setSelectedCategory, priceRange, setPriceRange, minRating, setMinRating }) {
  return (
    <aside className="rounded-2xl p-4 bg-white/60 dark:bg-slate-800/60 backdrop-blur shadow-skeu-1 space-y-4">
      <div>
        <h4 className="font-semibold mb-2">Category</h4>
        <select
          className="w-full rounded-xl bg-white/70 dark:bg-slate-700/60 px-3 py-2"
          value={selectedCategory}
          onChange={e => setSelectedCategory(e.target.value)}
        >
          {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
      </div>

      <div>
        <h4 className="font-semibold mb-2">Price (₹{priceRange[0]} - ₹{priceRange[1]})</h4>
        <input type="range" min="0" max="10000" step="100" value={priceRange[0]} onChange={e => setPriceRange([parseInt(e.target.value), priceRange[1]])} className="w-full"/>
        <input type="range" min="0" max="10000" step="100" value={priceRange[1]} onChange={e => setPriceRange([priceRange[0], parseInt(e.target.value)])} className="w-full"/>
      </div>

      <div>
        <h4 className="font-semibold mb-2">Minimum Rating ({minRating}★)</h4>
        <input type="range" min="0" max="5" step="0.5" value={minRating} onChange={e => setMinRating(parseFloat(e.target.value))} className="w-full"/>
      </div>
    </aside>
  );
}