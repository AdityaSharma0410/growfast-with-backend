import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import CourseCard from '../components/CourseCard';
import apiService from '../services/api';

export default function Home() {
  const [query, setQuery] = useState('');
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch featured courses (top rated)
        const featuredResponse = await apiService.getCourses({ 
          sortBy: 'rating', 
          limit: 6 
        });
        setFeatured(featuredResponse.courses);
        
        // Fetch categories
        const categoriesData = await apiService.getCategories();
        setCategories(categoriesData.slice(0, 8));
        
      } catch (error) {
        console.error('Failed to fetch home data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    document.title = "GrowFast";
  }, []);

  return (
    <div className="space-y-10">
      <section className="rounded-2xl p-8 bg-white/50 dark:bg-slate-800/50 shadow-skeu-1 backdrop-blur">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1">
            <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">Level up with GrowFast</h1>
            <p className="opacity-80 mt-2">Discover top-rated courses, filter by what matters, and learn at your pace.</p>
            <div className="mt-4 max-w-xl">
              <SearchBar query={query} setQuery={setQuery} />
              <div className="mt-3">
                <button
                  onClick={() => navigate(`/courses?search=${encodeURIComponent(query)}`)}
                  className="px-4 py-2 rounded-2xl bg-sky-500 text-white shadow hover:scale-[1.02] transition"
                >
                  Search Courses
                </button>
              </div>
            </div>
          </div>
          <img src="/logo.svg" alt="GrowFast" className="w-72 md:w-80 rounded-2xl shadow-skeu-1" />
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Featured Courses</h2>
          <Link to="/courses" className="opacity-80 hover:opacity-100">See all</Link>
        </div>
        
        {loading ? (
          <div className="flex items-center justify-center min-h-32">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
              <div className="text-gray-600 dark:text-gray-400">Loading featured courses...</div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.map(course => (
              <CourseCard key={course._id || course.id} course={course} />
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Popular Categories</h2>
        
        {loading ? (
          <div className="flex items-center justify-center min-h-32">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
              <div className="text-gray-600 dark:text-gray-400">Loading categories...</div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {categories.map(cat => (
              <Link key={cat} to={`/categories/${encodeURIComponent(cat)}`}
                className="rounded-2xl p-4 bg-white/60 dark:bg-slate-800/60 shadow-skeu-1 hover:scale-[1.02] transition text-center">
                {cat}
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}