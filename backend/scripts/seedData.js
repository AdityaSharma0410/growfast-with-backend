require('dotenv').config();
const mongoose = require('mongoose');
const Course = require('../models/Course');

const seedData = [
  {
    title: "Data Science Masterclass 1",
    description: "Comprehensive data science course covering essentials and advanced topics. Hands-on projects included.",
    category: "Data Science",
    rating: 3.5,
    price: 999,
    image: "",
    instructor: "Dr. Sarah Johnson",
    duration: "12 weeks",
    level: "Intermediate"
  },
  {
    title: "Design Masterclass 2",
    description: "Comprehensive design course covering essentials and advanced topics. Hands-on projects included.",
    category: "Design",
    rating: 3.8,
    price: 1999,
    image: "",
    instructor: "Mike Chen",
    duration: "8 weeks",
    level: "Beginner"
  },
  {
    title: "Data Science Masterclass 3",
    description: "Comprehensive data science course covering essentials and advanced topics. Hands-on projects included.",
    category: "Data Science",
    rating: 4.5,
    price: 1499,
    image: "",
    instructor: "Dr. Sarah Johnson",
    duration: "16 weeks",
    level: "Advanced"
  },
  {
    title: "Data Science Masterclass 4",
    description: "Comprehensive data science course covering essentials and advanced topics. Hands-on projects included.",
    category: "Data Science",
    rating: 4.4,
    price: 499,
    image: "",
    instructor: "Dr. Sarah Johnson",
    duration: "6 weeks",
    level: "Beginner"
  },
  {
    title: "Web Development Masterclass 5",
    description: "Comprehensive web development course covering essentials and advanced topics. Hands-on projects included.",
    category: "Web Development",
    rating: 3.6,
    price: 799,
    image: "",
    instructor: "Alex Rodriguez",
    duration: "10 weeks",
    level: "Beginner"
  },
  {
    title: "Web Development Masterclass 6",
    description: "Comprehensive web development course covering essentials and advanced topics. Hands-on projects included.",
    category: "Web Development",
    rating: 4.3,
    price: 1999,
    image: "",
    instructor: "Alex Rodriguez",
    duration: "14 weeks",
    level: "Advanced"
  },
  {
    title: "Photography Masterclass 7",
    description: "Comprehensive photography course covering essentials and advanced topics. Hands-on projects included.",
    category: "Photography",
    rating: 3.8,
    price: 1499,
    image: "",
    instructor: "Emma Wilson",
    duration: "8 weeks",
    level: "Intermediate"
  },
  {
    title: "Marketing Masterclass 8",
    description: "Comprehensive marketing course covering essentials and advanced topics. Hands-on projects included.",
    category: "Marketing",
    rating: 4.7,
    price: 499,
    image: "",
    instructor: "David Kim",
    duration: "6 weeks",
    level: "Beginner"
  },
  {
    title: "Mobile Development Masterclass 9",
    description: "Comprehensive mobile development course covering essentials and advanced topics. Hands-on projects included.",
    category: "Mobile Development",
    rating: 4.5,
    price: 999,
    image: "",
    instructor: "Lisa Park",
    duration: "12 weeks",
    level: "Intermediate"
  },
  {
    title: "Marketing Masterclass 10",
    description: "Comprehensive marketing course covering essentials and advanced topics. Hands-on projects included.",
    category: "Marketing",
    rating: 3.7,
    price: 2499,
    image: "",
    instructor: "David Kim",
    duration: "16 weeks",
    level: "Advanced"
  },
  {
    title: "Business Masterclass 11",
    description: "Comprehensive business course covering essentials and advanced topics. Hands-on projects included.",
    category: "Business",
    rating: 3.7,
    price: 1299,
    image: "",
    instructor: "Prof. Robert Smith",
    duration: "10 weeks",
    level: "Intermediate"
  },
  {
    title: "Data Science Masterclass 12",
    description: "Comprehensive data science course covering essentials and advanced topics. Hands-on projects included.",
    category: "Data Science",
    rating: 4.0,
    price: 999,
    image: "",
    instructor: "Dr. Sarah Johnson",
    duration: "8 weeks",
    level: "Beginner"
  },
  {
    title: "Marketing Masterclass 13",
    description: "Comprehensive marketing course covering essentials and advanced topics. Hands-on projects included.",
    category: "Marketing",
    rating: 4.7,
    price: 1999,
    image: "",
    instructor: "David Kim",
    duration: "14 weeks",
    level: "Advanced"
  },
  {
    title: "Music Masterclass 14",
    description: "Comprehensive music course covering essentials and advanced topics. Hands-on projects included.",
    category: "Music",
    rating: 4.3,
    price: 1299,
    image: "",
    instructor: "Maria Garcia",
    duration: "12 weeks",
    level: "Intermediate"
  },
  {
    title: "Data Science Masterclass 15",
    description: "Comprehensive data science course covering essentials and advanced topics. Hands-on projects included.",
    category: "Data Science",
    rating: 4.3,
    price: 2499,
    image: "",
    instructor: "Dr. Sarah Johnson",
    duration: "20 weeks",
    level: "Advanced"
  },
  {
    title: "Business Masterclass 16",
    description: "Comprehensive business course covering essentials and advanced topics. Hands-on projects included.",
    category: "Business",
    rating: 4.4,
    price: 1999,
    image: "",
    instructor: "Prof. Robert Smith",
    duration: "16 weeks",
    level: "Advanced"
  },
  {
    title: "Data Science Masterclass 17",
    description: "Comprehensive data science course covering essentials and advanced topics. Hands-on projects included.",
    category: "Data Science",
    rating: 3.6,
    price: 799,
    image: "",
    instructor: "Dr. Sarah Johnson",
    duration: "8 weeks",
    level: "Beginner"
  },
  {
    title: "Marketing Masterclass 18",
    description: "Comprehensive marketing course covering essentials and advanced topics. Hands-on projects included.",
    category: "Marketing",
    rating: 5.0,
    price: 2499,
    image: "",
    instructor: "David Kim",
    duration: "18 weeks",
    level: "Advanced"
  },
  {
    title: "Design Masterclass 19",
    description: "Comprehensive design course covering essentials and advanced topics. Hands-on projects included.",
    category: "Design",
    rating: 4.8,
    price: 1299,
    image: "",
    instructor: "Mike Chen",
    duration: "10 weeks",
    level: "Intermediate"
  },
  {
    title: "Marketing Masterclass 20",
    description: "Comprehensive marketing course covering essentials and advanced topics. Hands-on projects included.",
    category: "Marketing",
    rating: 4.2,
    price: 2499,
    image: "",
    instructor: "David Kim",
    duration: "16 weeks",
    level: "Advanced"
  },
  {
    title: "Business Masterclass 21",
    description: "Comprehensive business course covering essentials and advanced topics. Hands-on projects included.",
    category: "Business",
    rating: 3.7,
    price: 999,
    image: "",
    instructor: "Prof. Robert Smith",
    duration: "8 weeks",
    level: "Beginner"
  },
  {
    title: "Design Masterclass 22",
    description: "Comprehensive design course covering essentials and advanced topics. Hands-on projects included.",
    category: "Design",
    rating: 4.5,
    price: 1999,
    image: "",
    instructor: "Mike Chen",
    duration: "14 weeks",
    level: "Advanced"
  },
  {
    title: "Data Science Masterclass 23",
    description: "Comprehensive data science course covering essentials and advanced topics. Hands-on projects included.",
    category: "Data Science",
    rating: 4.4,
    price: 799,
    image: "",
    instructor: "Dr. Sarah Johnson",
    duration: "6 weeks",
    level: "Beginner"
  },
  {
    title: "Design Masterclass 24",
    description: "Comprehensive design course covering essentials and advanced topics. Hands-on projects included.",
    category: "Design",
    rating: 3.7,
    price: 1299,
    image: "",
    instructor: "Mike Chen",
    duration: "10 weeks",
    level: "Intermediate"
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/growfast');
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Course.deleteMany({});
    console.log('🗑️ Cleared existing courses');

    // Insert seed data
    const courses = await Course.insertMany(seedData);
    console.log(`🌱 Seeded ${courses.length} courses successfully`);

    // Display some stats
    const stats = await Course.aggregate([
      {
        $group: {
          _id: null,
          totalCourses: { $sum: 1 },
          totalCategories: { $addToSet: '$category' },
          avgPrice: { $avg: '$price' },
          avgRating: { $avg: '$rating' }
        }
      }
    ]);

    if (stats.length > 0) {
      console.log('\n📊 Database Statistics:');
      console.log(`Total Courses: ${stats[0].totalCourses}`);
      console.log(`Categories: ${stats[0].totalCategories.join(', ')}`);
      console.log(`Average Price: $${stats[0].avgPrice.toFixed(2)}`);
      console.log(`Average Rating: ${stats[0].avgRating.toFixed(1)}/5`);
    }

    console.log('\n🎉 Database seeding completed successfully!');
    process.exit(0);

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seed function
seedDatabase();
