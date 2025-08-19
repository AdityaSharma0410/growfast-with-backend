# GrowFast Backend API

A Node.js backend API for the GrowFast course platform with MongoDB integration.

## Features

- RESTful API for course management
- MongoDB database with Mongoose ODM
- CRUD operations for courses
- Advanced filtering and search with MongoDB aggregation
- Pagination support
- Category, level, and instructor management
- File-based data storage (legacy)
- Course rating system
- Database statistics and analytics

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Environment Configuration:
   - Copy `env.example` to `.env`
   - Update MongoDB connection string:
     ```bash
     MONGODB_URI=mongodb://localhost:27017/growfast
     ```

3. Start MongoDB:
   - Local: Make sure MongoDB is running on your machine
   - Cloud: Use MongoDB Atlas connection string

4. Seed the database (optional):
   ```bash
   npm run seed
   ```

5. Start the server:
   ```bash
   # Development mode with auto-reload
   npm run dev
   
   # Production mode
   npm start
   ```

6. The server will run on port 5000 by default

## API Endpoints

### Courses

- `GET /api/courses` - Get all courses with filtering, sorting, and pagination
- `GET /api/courses/categories` - Get all unique categories
- `GET /api/courses/levels` - Get all unique difficulty levels
- `GET /api/courses/instructors` - Get all unique instructors
- `GET /api/courses/stats` - Get course statistics and analytics
- `GET /api/courses/:id` - Get course by ID
- `POST /api/courses` - Create new course
- `PUT /api/courses/:id` - Update course
- `DELETE /api/courses/:id` - Delete course
- `POST /api/courses/:id/rate` - Rate a course

### Query Parameters for GET /api/courses

- `category` - Filter by category
- `search` - Search in title and description (MongoDB text search)
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `minRating` - Minimum rating filter
- `level` - Filter by difficulty level
- `instructor` - Filter by instructor name
- `sortBy` - Sort options: `price-low`, `price-high`, `rating`, `title`, `newest`, `oldest`
- `page` - Page number for pagination
- `limit` - Items per page

### Health Check

- `GET /api/health` - API health status with database connection info

## Data Structure

Courses are stored in MongoDB with the following schema:

```javascript
{
  title: String (required),
  description: String (required),
  category: String (required, enum),
  rating: Number (0-5),
  price: Number (required),
  image: String,
  instructor: String,
  duration: String,
  level: String (Beginner/Intermediate/Advanced),
  isPublished: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## Environment Variables

- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `NODE_ENV` - Environment (development/production)

## Database Operations

### Seeding
```bash
npm run seed
```

### MongoDB Connection
The API automatically connects to MongoDB on startup and handles:
- Connection events
- Graceful shutdown
- Error handling
- Reconnection logic

## Dependencies

- **Express.js** - Web framework
- **Mongoose** - MongoDB ODM
- **MongoDB** - Database driver
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security headers
- **Morgan** - HTTP request logger
- **Dotenv** - Environment variables
- **Nodemon** - Development auto-reload

## Development

### Adding New Fields
1. Update the Course model in `models/Course.js`
2. Update the seed data in `scripts/seedData.js`
3. Test with the API endpoints

### Database Migrations
For production, consider using a migration tool like `migrate-mongo` for schema changes.

## Production Considerations

- Use MongoDB Atlas or managed MongoDB service
- Set up proper indexes for performance
- Implement authentication and authorization
- Add rate limiting and security measures
- Set up monitoring and logging
- Use environment-specific configurations
