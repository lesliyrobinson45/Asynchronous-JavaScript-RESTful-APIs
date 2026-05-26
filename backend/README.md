# 🌤️ Weather Dashboard Backend

Node.js + Express + MongoDB backend server for the Weather Dashboard application.

## 📦 **Features**

- ✅ MongoDB database integration
- ✅ Weather data caching (10 minutes)
- ✅ Search history tracking
- ✅ RESTful API endpoints
- ✅ CORS enabled
- ✅ Automatic data cleanup
- ✅ Database statistics

---

## 🚀 **Quick Start**

### **Step 1: Install MongoDB**

**Option A: Install MongoDB Locally**
- Download from: https://www.mongodb.com/try/download/community
- Install and start MongoDB service

**Option B: Use MongoDB Atlas (Cloud)**
- Sign up at: https://www.mongodb.com/cloud/atlas
- Create a free cluster
- Get connection string

### **Step 2: Install Dependencies**

```bash
cd backend
npm install
```

### **Step 3: Configure Environment**

Edit `.env` file:

```env
# For Local MongoDB
MONGODB_URI=mongodb://localhost:27017/weather-dashboard

# For MongoDB Atlas
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/weather-dashboard

PORT=5000
WEATHER_API_KEY=bd5e378503939ddaee76f12ad7a97608
NODE_ENV=development
```

### **Step 4: Start Server**

```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

Server will start at: **http://localhost:5000**

---

## 📡 **API Endpoints**

### **1. Health Check**
```
GET /api/health
```
**Response:**
```json
{
  "status": "OK",
  "message": "Weather Dashboard Backend is running",
  "database": "Connected",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### **2. Save Weather Data**
```
POST /api/weather/save
```
**Body:**
```json
{
  "city": "Mumbai",
  "currentWeather": { ... },
  "forecast": { ... }
}
```

### **3. Get Cached Weather**
```
GET /api/weather/cached/:city
```
**Example:** `/api/weather/cached/mumbai`

### **4. Save Search History**
```
POST /api/history/save
```
**Body:**
```json
{
  "city": "Mumbai"
}
```

### **5. Get Recent Searches**
```
GET /api/history/recent?limit=5
```

### **6. Get All Cached Weather**
```
GET /api/weather/all
```

### **7. Get Statistics**
```
GET /api/stats
```

### **8. Cleanup Old Data**
```
DELETE /api/weather/cleanup?hours=1
```

---

## 🗄️ **Database Schema**

### **WeatherData Collection**
```javascript
{
  city: String (lowercase, indexed),
  currentWeather: Object,
  forecast: Object,
  timestamp: Date (indexed)
}
```

### **SearchHistory Collection**
```javascript
{
  city: String,
  searchedAt: Date (indexed),
  userIp: String
}
```

---

## 🔧 **Configuration**

### **Environment Variables**

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/weather-dashboard` |
| `PORT` | Server port | `5000` |
| `WEATHER_API_KEY` | OpenWeatherMap API key | Required |
| `NODE_ENV` | Environment | `development` |

---

## 🧪 **Testing the API**

### **Using cURL**

```bash
# Health check
curl http://localhost:5000/api/health

# Get cached weather
curl http://localhost:5000/api/weather/cached/mumbai

# Get recent searches
curl http://localhost:5000/api/history/recent

# Get statistics
curl http://localhost:5000/api/stats
```

### **Using Browser**

Open in browser:
- http://localhost:5000/api/health
- http://localhost:5000/api/stats
- http://localhost:5000/api/history/recent

---

## 📊 **Database Management**

### **View Data in MongoDB**

```bash
# Connect to MongoDB
mongo

# Use database
use weather-dashboard

# View collections
show collections

# View weather data
db.weatherdatas.find().pretty()

# View search history
db.searchhistories.find().pretty()

# Count documents
db.weatherdatas.countDocuments()
db.searchhistories.countDocuments()
```

### **Clear All Data**

```bash
db.weatherdatas.deleteMany({})
db.searchhistories.deleteMany({})
```

---

## 🛠️ **Troubleshooting**

### **MongoDB Connection Error**

**Problem:** `MongooseServerSelectionError: connect ECONNREFUSED`

**Solution:**
1. Make sure MongoDB is running
2. Check connection string in `.env`
3. For local MongoDB: `net start MongoDB` (Windows) or `brew services start mongodb-community` (Mac)

### **Port Already in Use**

**Problem:** `Error: listen EADDRINUSE: address already in use :::5000`

**Solution:**
1. Change PORT in `.env` to different number (e.g., 5001)
2. Or kill process using port 5000

### **CORS Error**

**Problem:** Frontend can't connect to backend

**Solution:**
- CORS is already enabled in server.js
- Make sure backend is running
- Check frontend API URL

---

## 📦 **Dependencies**

```json
{
  "express": "^4.18.2",      // Web framework
  "mongoose": "^8.0.0",      // MongoDB ODM
  "cors": "^2.8.5",          // CORS middleware
  "dotenv": "^16.3.1",       // Environment variables
  "body-parser": "^1.20.2"   // Request body parser
}
```

---

## 🚀 **Deployment**

### **Deploy to Heroku**

```bash
# Install Heroku CLI
# Login to Heroku
heroku login

# Create app
heroku create weather-dashboard-api

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_atlas_uri
heroku config:set WEATHER_API_KEY=your_api_key

# Deploy
git push heroku main
```

### **Deploy to Railway**

1. Go to https://railway.app
2. Connect GitHub repository
3. Add MongoDB plugin
4. Set environment variables
5. Deploy

---

## 📝 **Notes**

- Weather data is cached for **10 minutes**
- Old data (>1 hour) can be cleaned up via API
- Search history tracks all searches
- Database automatically creates indexes
- Server handles graceful shutdown

---

## 🎯 **Next Steps**

1. ✅ Backend is ready
2. ⏭️ Update frontend to use backend API
3. ⏭️ Test integration
4. ⏭️ Deploy to production

---

**Backend Status: ✅ Ready to Use**

*Built with Node.js + Express + MongoDB*
