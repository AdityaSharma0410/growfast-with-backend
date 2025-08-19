# GrowFast Full-Stack Setup Guide

This guide will help you set up and run both the frontend and backend of the GrowFast course platform.

## 🏗️ Project Structure

```
growfast/
├── growfast/          # React Frontend
│   ├── src/
│   ├── package.json
│   └── ...
├── backend/           # Node.js Backend
│   ├── server.js
│   ├── routes/
│   ├── models/
│   ├── config/
│   ├── scripts/
│   └── package.json
└── SETUP.md
```

## 🚀 Quick Start

### 1. Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd growfast/backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   # Copy the example file
   cp env.example .env
   
   # Edit .env file with your MongoDB connection
   MONGODB_URI=mongodb://localhost:27017/growfast
   ```

4. **Start MongoDB:**
   - **Local MongoDB:** Make sure MongoDB is running on your machine
   - **MongoDB Atlas:** Use your cloud connection string

5. **Seed the database (optional):**
   ```bash
   npm run seed
   ```

6. **Start the backend server:**
   ```bash
   # Development mode (with auto-reload)
   npm run dev
   
   # Production mode
   npm start
   ```

   The backend will run on `http://localhost:5000`

### 2. Frontend Setup

1. **Open a new terminal and navigate to frontend directory:**
   ```bash
   cd growfast/growfast
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the frontend development server:**
   ```bash
   npm start
   ```

   The frontend will run on `http://localhost:3000`

## 🗄️ MongoDB Setup

### Option 1: Local MongoDB

1. **Install MongoDB Community Edition:**
   - [Download MongoDB](https://www.mongodb.com/try/download/community)
   - Follow installation instructions for your OS

2. **Start MongoDB service:**
   ```bash
   # Windows
   net start MongoDB
   
   # macOS/Linux
   sudo systemctl start mongod
   ```

3. **Verify connection:**
   ```bash
   mongosh
   # or
   mongo
   ```

### Option 2: MongoDB Atlas (Cloud)

1. **Create MongoDB Atlas account:**
   - Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
   - Sign up for free account

2. **Create a cluster:**
   - Choose free tier
   - Select your preferred region

3. **Get connection string:**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string

4. **Update .env file:**
   ```bash
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/growfast?retryWrites=true&w=majority
   ```

## 🔧 Configuration

### Backend Environment Variables

Create a `.env` file in the backend directory:

```bash
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/growfast

# For production, use MongoDB Atlas
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/growfast?retryWrites=true&w=majority
```

### Frontend Configuration

The frontend automatically connects to `http://localhost:5000` for the API. If you need to change this:

1. Create `.env` file in frontend directory:
   ```bash
   REACT_APP_API_URL=http://localhost:5000/api
   ```

2. Restart the frontend development server

## 📊 Database Operations

### Seeding Data

The backend includes a seed script with 24 sample courses:

```bash
cd backend
npm run seed
```

This will:
- Connect to MongoDB
- Clear existing data
- Insert sample courses
- Display database statistics

### Database Schema

Courses are stored with the following structure:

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

## 🌐 API Endpoints

### Health Check
- `GET /api/health` - API status and database connection

### Courses
- `GET /api/courses` - Get all courses with filtering
- `GET /api/courses/categories` - Get all categories
- `GET /api/courses/levels` - Get all difficulty levels
- `GET /api/courses/instructors` - Get all instructors
- `GET /api/courses/stats` - Get course statistics
- `GET /api/courses/:id` - Get course by ID
- `POST /api/courses` - Create new course
- `PUT /api/courses/:id` - Update course
- `DELETE /api/courses/:id` - Delete course
- `POST /api/courses/:id/rate` - Rate a course

### Query Parameters
- `category` - Filter by category
- `search` - Search in title and description
- `minPrice` / `maxPrice` - Price range filter
- `minRating` - Minimum rating filter
- `level` - Difficulty level filter
- `instructor` - Instructor name filter
- `sortBy` - Sorting options
- `page` / `limit` - Pagination

## 🚦 Running the Application

### Development Mode

1. **Terminal 1 - Backend:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Terminal 2 - Frontend:**
   ```bash
   cd growfast
   npm start
   ```

3. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api
   - Health Check: http://localhost:5000/api/health

### Production Mode

1. **Build the frontend:**
   ```bash
   cd growfast
   npm run build
   ```

2. **Start the backend:**
   ```bash
   cd backend
   npm start
   ```

3. **The backend will serve the frontend build files**

## 🔍 Troubleshooting

### Common Issues

1. **MongoDB Connection Failed:**
   - Check if MongoDB is running
   - Verify connection string in `.env`
   - Check firewall settings

2. **Port Already in Use:**
   - Change PORT in `.env` file
   - Kill process using the port

3. **Frontend Can't Connect to Backend:**
   - Verify backend is running on port 5000
   - Check CORS settings
   - Verify API URL in frontend

4. **Database Empty:**
   - Run the seed script: `npm run seed`
   - Check MongoDB connection

### Logs and Debugging

- **Backend logs:** Check terminal running `npm run dev`
- **Frontend logs:** Check browser console
- **Database logs:** Check MongoDB logs

## 🛠️ Development

### Adding New Features

1. **Backend:**
   - Add routes in `routes/courses.js`
   - Update models in `models/Course.js`
   - Test with API endpoints

2. **Frontend:**
   - Update components in `src/components/`
   - Add new pages in `src/pages/`
   - Update API service in `src/services/api.js`

### Code Structure

- **Backend:** MVC pattern with Express.js
- **Frontend:** React functional components with hooks
- **API:** RESTful endpoints with proper error handling
- **Database:** MongoDB with Mongoose ODM

## 📚 Next Steps

- [ ] Add user authentication
- [ ] Implement course enrollment
- [ ] Add payment processing
- [ ] Create admin dashboard
- [ ] Add course reviews and comments
- [ ] Implement search with Elasticsearch
- [ ] Add file upload for course materials
- [ ] Create mobile app with React Native

## 🆘 Support

If you encounter issues:

1. Check the logs for error messages
2. Verify all dependencies are installed
3. Ensure MongoDB is running and accessible
4. Check environment variables are set correctly
5. Restart both frontend and backend servers

## 🎉 Success!

Once everything is running:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api
- Database: MongoDB with sample courses

You now have a full-stack course platform with:
- ✅ React frontend with modern UI
- ✅ Node.js backend with Express
- ✅ MongoDB database with Mongoose
- ✅ RESTful API with filtering and pagination
- ✅ Real-time data updates
- ✅ Responsive design with Tailwind CSS
