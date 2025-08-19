const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Course title is required'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Course description is required'],
    trim: true,
    maxlength: [500, 'Description cannot be more than 500 characters']
  },
  category: {
    type: String,
    required: [true, 'Course category is required'],
    trim: true,
    enum: {
      values: [
        'Data Science',
        'Design',
        'Web Development',
        'Mobile Development',
        'Photography',
        'Marketing',
        'Business',
        'Music',
        'Other'
      ],
      message: 'Please select a valid category'
    }
  },
  rating: {
    type: Number,
    default: 0,
    min: [0, 'Rating must be at least 0'],
    max: [5, 'Rating cannot exceed 5']
  },
  price: {
    type: Number,
    required: [true, 'Course price is required'],
    min: [0, 'Price must be at least 0']
  },
  image: {
    type: String,
    default: '',
    trim: true
  },
  instructor: {
    type: String,
    default: 'Anonymous',
    trim: true
  },
  duration: {
    type: String,
    default: 'Not specified',
    trim: true
  },
  level: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    default: 'Beginner'
  },
  isPublished: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Index for better search performance
courseSchema.index({ title: 'text', description: 'text' });
courseSchema.index({ category: 1 });
courseSchema.index({ price: 1 });
courseSchema.index({ rating: -1 });

// Virtual for formatted price
courseSchema.virtual('formattedPrice').get(function() {
  return `$${this.price.toFixed(2)}`;
});

// Virtual for rating stars
courseSchema.virtual('ratingStars').get(function() {
  return '★'.repeat(Math.floor(this.rating)) + '☆'.repeat(5 - Math.floor(this.rating));
});

// Pre-save middleware to update updatedAt
courseSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Course', courseSchema);
