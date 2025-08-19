import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import CourseCard from '../components/CourseCard';
import PaginationControls from '../components/PaginationControls';
import apiService from '../services/api';

function useQuery() {
  const { search } = useLocation();
  return React.useMemo(() => new URLSearchParams(search), [search]);
}

export default function Courses() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [minRating, setMinRating] = useState(0);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(9);
  const [infinite, setInfinite] = useState(false);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCourses, setTotalCourses] = useState(0);
  const [categories, setCategories] = useState([]);
  const containerRef = useRef(null);

  const searchParams = useQuery();

  useEffect(() => {
    const initial = searchParams.get('search') || '';
    if (initial) setQuery(initial);
  }, [searchParams]);

  useEffect(() => { document.title = "GrowFast • Courses"; }, []);

  // Fetch categories on component mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const categoriesData = await apiService.getCategories();
        setCategories(['All', ...categoriesData]);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    };
    fetchCategories();
  }, []);

  // Fetch courses based on filters
  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const params = {
          page,
          limit: perPage,
          search: query || undefined,
          category: selectedCategory === 'All' ? undefined : selectedCategory,
          minPrice: priceRange[0] || undefined,
          maxPrice: priceRange[1] || undefined,
          minRating: minRating || undefined,
        };

        // Remove undefined values
        Object.keys(params).forEach(key => 
          params[key] === undefined && delete params[key]
        );

        const response = await apiService.getCourses(params);
        setCourses(response.courses);
        setTotalPages(response.totalPages);
        setTotalCourses(response.total);
      } catch (error) {
        setError(error.message);
        console.error('Failed to fetch courses:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [query, selectedCategory, priceRange, minRating, page, perPage]);

  // Reset to first page when filters change
  useEffect(() => {
    setPage(1);
  }, [query, selectedCategory, priceRange, minRating, perPage]);

  // Infinite scroll: load next page when scrolled near bottom
  useEffect(() => {
    if (!infinite) return;
    const handler = () => {
      if (!containerRef.current) return;
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      if (scrollTop + clientHeight >= scrollHeight - 200) {
        setPage(p => (p < totalPages ? p + 1 : p));
      }
    };
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, [infinite, totalPages]);

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="text-red-500 text-xl mb-4">⚠️ Error loading courses</div>
          <div className="text-gray-600 dark:text-gray-400">{error}</div>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6" ref={containerRef}>
      <div className="md:col-span-3 space-y-4">
        <SearchBar query={query} setQuery={setQuery} />
        <FilterPanel
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          minRating={minRating}
          setMinRating={setMinRating}
        />
        <div className="rounded-2xl p-4 bg-white/60 dark:bg-slate-800/60 backdrop-blur shadow-skeu-1 space-y-3">
          <div className="flex items-center justify-between">
            <label className="font-semibold">Infinite Scroll</label>
            <input type="checkbox" checked={infinite} onChange={e => setInfinite(e.target.checked)} />
          </div>
          <div>
            <label className="font-semibold">Per Page</label>
            <select className="w-full mt-1 rounded-xl bg-white/70 dark:bg-slate-700/60 px-3 py-2" value={perPage} onChange={e => setPerPage(parseInt(e.target.value))}>
              <option>6</option>
              <option>9</option>
              <option>12</option>
              <option>15</option>
            </select>
          </div>
        </div>
      </div>

      <div className="md:col-span-9">
        {loading ? (
          <div className="flex items-center justify-center min-h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
              <div className="text-gray-600 dark:text-gray-400">Loading courses...</div>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-3xl font-bold">Courses</h1>
              <div className="text-gray-600 dark:text-gray-400">
                {totalCourses} courses found
              </div>
            </div>
            
            {courses.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-500 dark:text-gray-400 text-lg mb-2">No courses found</div>
                <div className="text-gray-400 dark:text-gray-500">Try adjusting your filters</div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {courses.map((course) => (
                    <CourseCard key={course._id || course.id} course={course} />
                  ))}
                </div>
                
                {!infinite && totalPages > 1 && (
                  <PaginationControls
                    currentPage={page}
                    totalPages={totalPages}
                    onPageChange={setPage}
                  />
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}