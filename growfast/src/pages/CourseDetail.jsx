import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import apiService from '../services/api';

export default function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setLoading(true);
        const courseData = await apiService.getCourseById(id);
        setCourse(courseData);
      } catch (error) {
        setError(error.message);
        console.error('Failed to fetch course:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  useEffect(() => {
    document.title = course ? `GrowFast • ${course.title}` : 'GrowFast • Course';
  }, [course]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <div className="text-gray-600 dark:text-gray-400">Loading course...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="text-center">
          <div className="text-red-500 text-xl mb-4">⚠️ Error loading course</div>
          <div className="text-gray-600 dark:text-gray-400">{error}</div>
          <Link to="/courses" className="mt-4 inline-block px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="text-center">
          <div className="text-gray-500 text-xl mb-4">Course not found</div>
          <Link to="/courses" className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 rounded-2xl p-6 bg-white/60 dark:bg-slate-800/60 backdrop-blur shadow-skeu-1">
        <div className="aspect-video rounded-xl overflow-hidden bg-gradient-to-br from-teal-200/40 to-sky-200/40 dark:from-teal-700/30 dark:to-sky-700/30">
          {course.image ? <img src={course.image} alt={course.title} className="w-full h-full object-cover"/> : null}
        </div>
        <h1 className="text-2xl font-bold mt-4">{course.title}</h1>
        <div className="mt-2 text-amber-500">{'★'.repeat(Math.round(course.rating))}<span className="opacity-70 text-xs ml-2">({course.rating.toFixed(1)})</span></div>
        <p className="mt-3 opacity-90">{course.description}</p>
        
        {/* Additional course details */}
        {course.instructor && (
          <div className="mt-4 p-4 bg-gray-50 dark:bg-slate-700/50 rounded-lg">
            <h3 className="font-semibold mb-2">About the Instructor</h3>
            <p className="text-gray-700 dark:text-gray-300">{course.instructor}</p>
          </div>
        )}
      </div>

      <aside className="rounded-2xl p-6 bg-white/60 dark:bg-slate-800/60 backdrop-blur shadow-skeu-1 h-fit">
        <div className="text-3xl font-extrabold">₹{course.price}</div>
        <button className="w-full mt-4 px-4 py-2 rounded-2xl bg-sky-500 text-white shadow hover:scale-[1.02] transition">Enroll</button>
        <Link to="/courses" className="block text-center mt-3 opacity-80 hover:opacity-100">Back to Courses</Link>
        <div className="mt-6 text-sm opacity-80 space-y-2">
          <div>Category: <span className="font-semibold">{course.category}</span></div>
          <div>Level: <span className="font-semibold">{course.level || 'Beginner'}</span></div>
          <div>Duration: <span className="font-semibold">{course.duration || 'Not specified'}</span></div>
          <div>Language: <span className="font-semibold">English</span></div>
          {course.instructor && (
            <div>Instructor: <span className="font-semibold">{course.instructor}</span></div>
          )}
        </div>
      </aside>
    </div>
  );
}