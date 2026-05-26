# 🚀 Backend Setup Instructions

## ⚡ **Quick Setup (5 Minutes)**

### **Step 1: Install Node.js**
If you don't have Node.js installed:
1. Download from: https://nodejs.org/
2. Install LTS version
3. Verify: `node --version` and `npm --version`

### **Step 2: Install MongoDB**

**Option A: Local MongoDB (Recommended for Development)**

**Windows:**
1. Download: https://www.mongodb.com/try/download/community
2. Run installer
3. Install as Windows Service
4. MongoDB will start automatically

**Mac:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

**Option B: MongoDB Atlas (Cloud - Free)**
1. Go to: https://www.mongodb.com/cloud/atlas
2. Sign up for free account
3. Create a free cluster (M0)
4. Get connection string
5. Update `.env` file with connection string

### **Step 3: Install Backend Dependencies**

Open terminal in `backend` folder:

```bash
cd backend
npm install
```

This will install:
- express
- mongoose
- cors
- dotenv
- body-parser
- nodemon

### **Step 4: Configure Environment**

The `.env` file is already created. Just verify:

```env
MONGODB_URI=mongodb://localhost:27017/weather-dashboard
PORT=5000
WEATHER_API_KEY=bd5e378503939ddaee76f12ad7a97608
NODE_ENV=development
```

**For MongoDB Atlas**, change `MONGODB_URI` to:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/weather-dashboard
```

### **Step 5: Start the Server**

```bash
npm run dev
```

You should see:
```
🚀 ================================
🌤️  Weather Dashboard Backend
🚀 ================================
📡 Server running on: http://localhost:5000
🗄️  Database: MongoDB
✅ Connected to MongoDB successfully
```

### **Step 6: Test the Server**

Open browser and go to:
```
http://localhost:5000/api/health
```

You should see:
```json
{
  "status": "OK",
  "message": "Weather Dashboard Backend is running",
  "database": "Connected"
}
```

---

## ✅ **Verification Checklist**

- [ ] Node.js installed (`node --version`)
- [ ] MongoDB installed and running
- [ ] Dependencies installed (`npm install`)
- [ ] `.env` file configured
- [ ] Server starts without errors
- [ ] Health check returns OK
- [ ] Database shows "Connected"

---

## 🐛 **Common Issues & Solutions**

### **Issue 1: MongoDB Connection Failed**

**Error:** `MongooseServerSelectionError`

**Solutions:**
1. **Check if MongoDB is running:**
   ```bash
   # Windows
   net start MongoDB
   
   # Mac
   brew services start mongodb-community
   
   # Linux
   sudo systemctl start mongodb
   ```

2. **Check connection string in `.env`**
3. **For Atlas:** Make sure IP is whitelisted (0.0.0.0/0 for testing)

### **Issue 2: Port Already in Use**

**Error:** `EADDRINUSE: address already in use :::5000`

**Solution:**
Change PORT in `.env`:
```env
PORT=5001
```

### **Issue 3: npm install fails**

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### **Issue 4: Module not found**

**Solution:**
Make sure you're in the `backend` folder:
```bash
cd backend
npm install
```

---

## 📊 **Testing the Backend**

### **Test 1: Health Check**
```bash
curl http://localhost:5000/api/health
```

### **Test 2: Save Weather Data**
```bash
curl -X POST http://localhost:5000/api/weather/save \
  -H "Content-Type: application/json" \
  -d '{"city":"Mumbai","currentWeather":{"temp":25}}'
```

### **Test 3: Get Cached Weather**
```bash
curl http://localhost:5000/api/weather/cached/mumbai
```

### **Test 4: Get Statistics**
```bash
curl http://localhost:5000/api/stats
```

---

## 🔄 **Next Steps**

After backend is running:

1. ✅ Backend server is running on `http://localhost:5000`
2. ⏭️ Update frontend to connect to backend
3. ⏭️ Test full integration
4. ⏭️ Deploy to production (optional)

---

## 📞 **Need Help?**

**Check logs:**
- Server logs show in terminal
- MongoDB logs: Check MongoDB installation folder

**Verify MongoDB:**
```bash
# Connect to MongoDB
mongo

# Or for newer versions
mongosh

# Check databases
show dbs

# Use weather database
use weather-dashboard

# Check collections
show collections
```

---

## 🎉 **Success!**

If you see:
```
✅ Connected to MongoDB successfully
📡 Server running on: http://localhost:5000
```

**Your backend is ready!** 🚀

---

**Status: Ready for Integration**

*Node.js + Express + MongoDB Backend*
