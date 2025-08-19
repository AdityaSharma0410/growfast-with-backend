const express = require('express');
const router = express.Router();
const Course = require('../models/Course');

// GET /api/courses - Get all courses with filtering, sorting, and pagination
router.get('/', async (req, res) => {
  try {
    const { 
      category, 
      search, 
      minPrice, 
      maxPrice, 
      minRating, 
      sortBy, 
      page = 1, 
      limit = 12,
      level,
      instructor 
    } = req.query;
    
    // Build filter object
    const filter = {};
    
    if (category && category !== 'All') {
      filter.category = category;
    }
    
    if (level) {
      filter.level = level;
    }
    
    if (instructor) {
      filter.instructor = { $regex: instructor, $options: 'i' };
    }
    
    if (search) {
      filter.$text = { $search: search };
    }
    
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseFloat(minPrice);
      if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
    }
    
    if (minRating) {
      filter.rating = { $gte: parseFloat(minRating) };
    }
    
    // Build sort object
    let sort = {};
    if (sortBy) {
      switch (sortBy) {
        case 'price-low':
          sort = { price: 1 };
          break;
        case 'price-high':
          sort = { price: -1 };
          break;
        case 'rating':
          sort = { rating: -1 };
          break;
        case 'title':
          sort = { title: 1 };
          break;
        case 'newest':
          sort = { createdAt: -1 };
          break;
        case 'oldest':
          sort = { createdAt: 1 };
          break;
        default:
          sort = { createdAt: -1 };
      }
    } else {
      sort = { createdAt: -1 };
    }
    
    // Execute query with pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const [courses, total] = await Promise.all([
      Course.find(filter)
        .sort(sort)
        .skip(skip)
        .limit(parseInt(limit))
        .lean(),
      Course.countDocuments(filter)
    ]);
    
    res.json({
      courses,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / parseInt(limit)),
      hasNext: skip + parseInt(limit) < total,
      hasPrev: parseInt(page) > 1
    });
  } catch (error) {
    console.error('Error getting courses:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/courses/categories - Get all unique categories
router.get('/categories', async (req, res) => {
  try {
    const categories = await Course.distinct('category');
    res.json(categories);
  } catch (error) {
    console.error('Error getting categories:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/courses/levels - Get all unique levels
router.get('/levels', async (req, res) => {
  try {
    const levels = await Course.distinct('level');
    res.json(levels);
  } catch (error) {
    console.error('Error getting levels:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/courses/instructors - Get all unique instructors
router.get('/instructors', async (req, res) => {
  try {
    const instructors = await Course.distinct('instructor');
    res.json(instructors);
  } catch (error) {
    console.error('Error getting instructors:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/courses/stats - Get course statistics
router.get('/stats', async (req, res) => {
  try {
    const stats = await Course.aggregate([
      {
        $group: {
          _id: null,
          totalCourses: { $sum: 1 },
          totalCategories: { $addToSet: '$category' },
          avgPrice: { $avg: '$price' },
          avgRating: { $avg: '$rating' },
          minPrice: { $min: '$price' },
          maxPrice: { $max: '$price' }
        }
      },
      {
        $project: {
          _id: 0,
          totalCourses: 1,
          totalCategories: { $size: '$totalCategories' },
          avgPrice: { $round: ['$avgPrice', 2] },
          avgRating: { $round: ['$avgRating', 2] },
          minPrice: 1,
          maxPrice: 1
        }
      }
    ]);
    
    res.json(stats[0] || {});
  } catch (error) {
    console.error('Error getting stats:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/courses/:id - Get course by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: 'Invalid course ID format' });
    }
    
    const course = await Course.findById(id);
    
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }
    
    res.json(course);
  } catch (error) {
    console.error('Error getting course:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/courses - Create new course
router.post('/', async (req, res) => {
  try {
    const { title, description, category, price, image, instructor, duration, level } = req.body;
    
    if (!title || !description || !category || !price) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const newCourse = new Course({
      title,
      description,
      category,
      price: parseFloat(price),
      image: image || '',
      instructor: instructor || 'Anonymous',
      duration: duration || 'Not specified',
      level: level || 'Beginner'
    });
    
    const savedCourse = await newCourse.save();
    res.status(201).json(savedCourse);
  } catch (error) {
    console.error('Error creating course:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT /api/courses/:id - Update course
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: 'Invalid course ID format' });
    }
    
    // Remove id from updates if present
    delete updates.id;
    
    const updatedCourse = await Course.findByIdAndUpdate(
      id,
      { ...updates, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );
    
    if (!updatedCourse) {
      return res.status(404).json({ error: 'Course not found' });
    }
    
    res.json(updatedCourse);
  } catch (error) {
    console.error('Error updating course:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /api/courses/:id - Delete course
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: 'Invalid course ID format' });
    }
    
    const deletedCourse = await Course.findByIdAndDelete(id);
    
    if (!deletedCourse) {
      return res.status(404).json({ error: 'Course not found' });
    }
    
    res.json({ message: 'Course deleted successfully', course: deletedCourse });
  } catch (error) {
    console.error('Error deleting course:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/courses/:id/rate - Rate a course
router.post('/:id/rate', async (req, res) => {
  try {
    const { id } = req.params;
    const { rating } = req.body;
    
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: 'Invalid course ID format' });
    }
    
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }
    
    const course = await Course.findById(id);
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }
    
    // Simple rating update (in a real app, you'd want user-based ratings)
    course.rating = rating;
    await course.save();
    
    res.json(course);
  } catch (error) {
    console.error('Error rating course:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
