import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Courses from './pages/Courses';
import CategoryPage from './pages/CategoryPage';
import CourseDetail from './pages/CourseDetail';
import './App.css';

export default function App() {
  return (
    <div className="min-h-screen text-slate-800 dark:text-slate-100 transition-colors">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/categories/:category" element={<CategoryPage />} />
          <Route path="/course/:id" element={<CourseDetail />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}