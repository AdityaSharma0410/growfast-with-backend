import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import apiService from '../services/api';
import CourseCard from '../components/CourseCard';

export default function CategoryPage() {
  const { category } = useParams();
  const decoded = decodeURIComponent(category || '');
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => { 
    document.title = `GrowFast • ${decoded}`; 
  }, [decoded]);

  useEffect(() => {
    const fetchCategoryCourses = async () => {
      try {
        setLoading(true);
        const response = await apiService.getCourses({ 
          category: decoded,
          limit: 50 // Get more courses for category page
        });
        setCourses(response.courses);
      } catch (error) {
        setError(error.message);
        console.error('Failed to fetch category courses:', error);
      } finally {
        setLoading(false);
      }
    };

    if (decoded) {
      fetchCategoryCourses();
    }
  }, [decoded]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <div className="text-gray-600 dark:text-gray-400">Loading courses...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="text-center">
          <div className="text-red-500 text-xl mb-4">⚠️ Error loading courses</div>
          <div className="text-gray-600 dark:text-gray-400">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Category: {decoded}</h1>
      {courses.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-500 dark:text-gray-400 text-lg mb-2">No courses found in this category</div>
          <div className="text-gray-400 dark:text-gray-500">Try browsing other categories</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {courses.map(course => (
            <CourseCard key={course._id || course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}