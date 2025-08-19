import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import DarkModeToggle from './DarkModeToggle';

export default function Navbar() {
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/60 dark:bg-slate-900/60 border-b border-white/30 dark:border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.svg" alt="GrowFast" className="h-8 w-auto" />
          <span className="font-extrabold text-xl tracking-tight">GrowFast</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" className={({isActive}) => isActive ? 'font-semibold' : 'opacity-80 hover:opacity-100'}>Home</NavLink>
          <NavLink to="/courses" className={({isActive}) => isActive ? 'font-semibold' : 'opacity-80 hover:opacity-100'}>Courses</NavLink>
        </nav>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/courses')}
            className="px-3 py-1.5 rounded-xl bg-white/50 dark:bg-slate-800/60 shadow-skeu-1 hover:scale-[1.02] active:scale-100 transition"
            aria-label="Explore Courses"
          >
            Explore
          </button>
          <DarkModeToggle />
        </div>
      </div>
    </header>
  );
}