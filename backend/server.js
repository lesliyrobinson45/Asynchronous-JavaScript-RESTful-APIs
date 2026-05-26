// ===== IMPORTS =====
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

// ===== APP INITIALIZATION =====
const app = express();
const PORT = process.env.PORT || 5000;

// ===== MIDDLEWARE =====
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ===== MONGODB CONNECTION =====
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/weather-dashboard';

mongoose.connect(MONGODB_URI)
.then(() => {
    console.log('✅ Connected to MongoDB successfully');
    console.log(`📦 Database: ${mongoose.connection.name}`);
})
.catch((error) => {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
});

// ===== MONGOOSE SCHEMAS =====

// Weather Data Schema
const weatherDataSchema = new mongoose.Schema({
    city: {
        type: String,
        required: true,
        lowercase: true,
        index: true
    },
    currentWeather: {
        type: Object,
        required: true
    },
    forecast: {
        type: Object,
        default: null
    },
    timestamp: {
        type: Date,
        default: Date.now,
        index: true
    }
});

// Search History Schema
const searchHistorySchema = new mongoose.Schema({
    city: {
        type: String,
        required: true
    },
    searchedAt: {
        type: Date,
        default: Date.now,
        index: true
    },
    userIp: {
        type: String,
        default: 'unknown'
    }
});

// Create Models
const WeatherData = mongoose.model('WeatherData', weatherDataSchema);
const SearchHistory = mongoose.model('SearchHistory', searchHistorySchema);

// ===== API ROUTES =====

// Health Check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Weather Dashboard Backend is running',
        database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected',
        timestamp: new Date().toISOString()
    });
});

// Save Weather Data
app.post('/api/weather/save', async (req, res) => {
    try {
        const { city, currentWeather, forecast } = req.body;

        if (!city || !currentWeather) {
            return res.status(400).json({
                success: false,
                message: 'City and currentWeather are required'
            });
        }

        // Check if weather data already exists for this city
        let weatherData = await WeatherData.findOne({ city: city.toLowerCase() });

        if (weatherData) {
            // Update existing data
            weatherData.currentWeather = currentWeather;
            weatherData.forecast = forecast;
            weatherData.timestamp = new Date();
            await weatherData.save();
        } else {
            // Create new data
            weatherData = new WeatherData({
                city: city.toLowerCase(),
                currentWeather,
                forecast,
                timestamp: new Date()
            });
            await weatherData.save();
        }

        res.json({
            success: true,
            message: 'Weather data saved successfully',
            data: weatherData
        });

    } catch (error) {
        console.error('Error saving weather data:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to save weather data',
            error: error.message
        });
    }
});

// Get Cached Weather Data
app.get('/api/weather/cached/:city', async (req, res) => {
    try {
        const { city } = req.params;
        const cacheMinutes = 10; // Cache duration in minutes

        const weatherData = await WeatherData.findOne({ 
            city: city.toLowerCase() 
        });

        if (!weatherData) {
            return res.json({
                success: false,
                message: 'No cached data found',
                cached: false
            });
        }

        // Check if data is still fresh (within cache duration)
        const now = new Date();
        const dataAge = (now - weatherData.timestamp) / 1000 / 60; // Age in minutes

        if (dataAge > cacheMinutes) {
            return res.json({
                success: false,
                message: 'Cached data is too old',
                cached: false,
                age: Math.round(dataAge)
            });
        }

        res.json({
            success: true,
            message: 'Cached data found',
            cached: true,
            age: Math.round(dataAge),
            data: {
                current: weatherData.currentWeather,
                forecast: weatherData.forecast
            }
        });

    } catch (error) {
        console.error('Error fetching cached weather:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch cached weather',
            error: error.message
        });
    }
});

// Save Search History
app.post('/api/history/save', async (req, res) => {
    try {
        const { city } = req.body;
        const userIp = req.ip || req.connection.remoteAddress || 'unknown';

        if (!city) {
            return res.status(400).json({
                success: false,
                message: 'City is required'
            });
        }

        const searchHistory = new SearchHistory({
            city,
            searchedAt: new Date(),
            userIp
        });

        await searchHistory.save();

        res.json({
            success: true,
            message: 'Search history saved',
            data: searchHistory
        });

    } catch (error) {
        console.error('Error saving search history:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to save search history',
            error: error.message
        });
    }
});

// Get Search History
app.get('/api/history/recent', async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 5;

        const history = await SearchHistory
            .find()
            .sort({ searchedAt: -1 })
            .limit(limit * 2); // Get more to filter duplicates

        // Remove duplicate cities, keep most recent
        const uniqueHistory = [];
        const seenCities = new Set();

        for (const item of history) {
            const cityLower = item.city.toLowerCase();
            if (!seenCities.has(cityLower) && uniqueHistory.length < limit) {
                uniqueHistory.push(item);
                seenCities.add(cityLower);
            }
        }

        res.json({
            success: true,
            count: uniqueHistory.length,
            data: uniqueHistory
        });

    } catch (error) {
        console.error('Error fetching search history:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch search history',
            error: error.message
        });
    }
});

// Get All Cached Weather Data
app.get('/api/weather/all', async (req, res) => {
    try {
        const allWeather = await WeatherData
            .find()
            .sort({ timestamp: -1 })
            .limit(50);

        res.json({
            success: true,
            count: allWeather.length,
            data: allWeather
        });

    } catch (error) {
        console.error('Error fetching all weather data:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch weather data',
            error: error.message
        });
    }
});

// Delete Old Weather Data (Cleanup)
app.delete('/api/weather/cleanup', async (req, res) => {
    try {
        const hoursOld = parseInt(req.query.hours) || 1;
        const cutoffDate = new Date(Date.now() - hoursOld * 60 * 60 * 1000);

        const result = await WeatherData.deleteMany({
            timestamp: { $lt: cutoffDate }
        });

        res.json({
            success: true,
            message: `Deleted ${result.deletedCount} old weather records`,
            deletedCount: result.deletedCount
        });

    } catch (error) {
        console.error('Error cleaning up old data:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to cleanup old data',
            error: error.message
        });
    }
});

// Get Database Statistics
app.get('/api/stats', async (req, res) => {
    try {
        const weatherCount = await WeatherData.countDocuments();
        const historyCount = await SearchHistory.countDocuments();
        const recentSearches = await SearchHistory
            .find()
            .sort({ searchedAt: -1 })
            .limit(5);

        res.json({
            success: true,
            stats: {
                cachedCities: weatherCount,
                totalSearches: historyCount,
                recentSearches: recentSearches.map(s => ({
                    city: s.city,
                    searchedAt: s.searchedAt
                }))
            }
        });

    } catch (error) {
        console.error('Error fetching stats:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch statistics',
            error: error.message
        });
    }
});

// ===== ERROR HANDLING =====
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

app.use((error, req, res, next) => {
    console.error('Server error:', error);
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message
    });
});

// ===== START SERVER =====
app.listen(PORT, () => {
    console.log('');
    console.log('🚀 ================================');
    console.log('🌤️  Weather Dashboard Backend');
    console.log('🚀 ================================');
    console.log(`📡 Server running on: http://localhost:${PORT}`);
    console.log(`🗄️  Database: MongoDB`);
    console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log('🚀 ================================');
    console.log('');
    console.log('📋 Available Endpoints:');
    console.log(`   GET  /api/health - Health check`);
    console.log(`   POST /api/weather/save - Save weather data`);
    console.log(`   GET  /api/weather/cached/:city - Get cached weather`);
    console.log(`   POST /api/history/save - Save search history`);
    console.log(`   GET  /api/history/recent - Get recent searches`);
    console.log(`   GET  /api/weather/all - Get all cached weather`);
    console.log(`   GET  /api/stats - Get database statistics`);
    console.log('');
});

// ===== GRACEFUL SHUTDOWN =====
process.on('SIGINT', async () => {
    console.log('\n🛑 Shutting down gracefully...');
    await mongoose.connection.close();
    console.log('✅ MongoDB connection closed');
    process.exit(0);
});
