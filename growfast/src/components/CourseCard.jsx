import React from 'react';
import { Link } from 'react-router-dom';

export default function CourseCard({ course }) {
  return (
    <Link to={`/course/${course.id}`} className="group">
      <div className="rounded-2xl p-4 bg-white/60 dark:bg-slate-800/60 backdrop-blur shadow-skeu-1 hover:shadow-xl transition">
        <div className="aspect-video rounded-xl overflow-hidden mb-3 bg-gradient-to-br from-teal-200/40 to-sky-200/40 dark:from-teal-700/30 dark:to-sky-700/30">
          {course.image ? (
            <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition" />
          ) : (
            <div className="h-full w-full flex items-center justify-center opacity-70">No Image</div>
          )}
        </div>
        <h3 className="font-bold line-clamp-2">{course.title}</h3>
        <p className="text-sm opacity-80 line-clamp-2 mt-1">{course.description}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-xs px-2 py-1 rounded-full bg-white/70 dark:bg-slate-700/60">{course.category}</span>
          <div className="text-sm font-semibold">₹{course.price}</div>
        </div>
        <div className="mt-2 text-amber-500">{'★'.repeat(Math.round(course.rating))}<span className="opacity-70 text-xs ml-2">({course.rating.toFixed(1)})</span></div>
      </div>
    </Link>
  );
}