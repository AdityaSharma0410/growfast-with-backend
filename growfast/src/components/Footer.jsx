import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 rounded-2xl bg-white/40 dark:bg-slate-800/40 shadow-skeu-1 backdrop-blur">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src="/logo.svg" className="h-8" alt="GrowFast"/>
            <span className="font-bold">GrowFast</span>
          </div>
          <nav className="flex items-center gap-6 text-sm opacity-80">
            <Link to="/">Home</Link>
            <Link to="/courses">Courses</Link>
          </nav>
          <p className="text-xs opacity-70">© {new Date().getFullYear()} GrowFast. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}