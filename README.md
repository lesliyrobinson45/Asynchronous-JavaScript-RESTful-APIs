# 🌤️ Real-Time Weather Dashboard

A modern, feature-rich weather dashboard built with vanilla JavaScript, Node.js, Express, and MongoDB. Get real-time weather updates for any city worldwide with a beautiful, responsive interface.

![Weather Dashboard](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

## ✨ Features

### 🌍 Core Features
- **Real-time Weather Data** - Get current weather for any city worldwide
- **5-Day Forecast** - Detailed weather forecast with hourly breakdowns
- **Multi-Language Support** - Available in 4 languages (English, Tamil, Hindi, French)
- **Dark Mode** - Beautiful dark theme with smooth transitions
- **Auto-Refresh** - Automatic weather updates every 60 seconds
- **Search History** - Track your recent searches with MongoDB
- **Weather Caching** - Smart 10-minute caching to reduce API calls

### 🎨 UI/UX Features
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Glassmorphism Design** - Modern glass-effect UI elements
- **Smooth Animations** - 60fps animations and transitions
- **Professional Settings Modal** - Comprehensive settings with toggles and dropdowns
- **Keyboard Shortcuts** - Quick access with Ctrl+K (search) and Ctrl+D (dark mode)

### 📊 Weather Information
- Current temperature with feels-like
- Weather conditions with animated icons
- Humidity and pressure
- Wind speed and direction
- Visibility
- Sunrise and sunset times
- Air Quality Index (AQI)
- UV Index
- 5-day forecast with daily highs/lows

## 🚀 Tech Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables and animations
- **JavaScript (ES6+)** - Vanilla JavaScript with async/await
- **OpenWeatherMap API** - Weather data provider

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database for caching and history
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- OpenWeatherMap API key (free tier available)

### Step 1: Clone the Repository
```bash
git clone https://github.com/lesliyrobinson45/Asynchronous-JavaScript-RESTful-APIs.git
cd weather-dashboard
```

### Step 2: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 3: Configure Environment Variables
Create a `.env` file in the `backend` folder:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/weather-dashboard
NODE_ENV=development
```

### Step 4: Get OpenWeatherMap API Key
1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Generate an API key
4. Replace the API key in `script.js` (line 2):
```javascript
const API_KEY = 'your_api_key_here';
```

### Step 5: Start MongoDB
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

### Step 6: Start the Backend Server
```bash
cd backend
node server.js
```

The server will start on `http://localhost:5000`

### Step 7: Open the Frontend
Simply open `index.html` in your web browser, or use a local server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js http-server
npx http-server
```

## 🎯 Usage

### Basic Usage
1. Enter a city name in the search bar
2. Press Enter or click the search button
3. View current weather and 5-day forecast

### Advanced Features
- **Change Language**: Open Settings → Language Selection → Choose your language
- **Toggle Dark Mode**: Click the sun/moon icon or press Ctrl+D
- **View Search History**: Click "Search History" in the sidebar
- **Customize Settings**: Click "Settings" to configure notifications, location, and preferences

## 📁 Project Structure

```
weather-dashboard/
├── index.html              # Main HTML file
├── script.js               # Frontend JavaScript with translations
├── style.css               # Styles with dark mode support
├── .gitignore             # Git ignore file
├── README.md              # This file
├── backend/
│   ├── server.js          # Express server with MongoDB
│   ├── package.json       # Backend dependencies
│   ├── .env               # Environment variables (not in git)
│   └── node_modules/      # Backend dependencies (not in git)
└── docs/
    ├── TEST_REPORT.md     # Comprehensive test results
    ├── CODE_CLEANUP_REPORT.md
    ├── MONGODB_STATUS_REPORT.md
    └── READY_TO_USE.md
```

## 🔌 API Endpoints

### Backend API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/weather/save` | Save weather data to MongoDB |
| GET | `/api/weather/cached/:city` | Get cached weather data |
| POST | `/api/history/save` | Save search history |
| GET | `/api/history/recent` | Get recent searches |
| GET | `/api/weather/all` | Get all cached weather |
| GET | `/api/stats` | Get database statistics |

## 🌐 Supported Languages

- 🇬🇧 English
- 🇮🇳 Tamil (தமிழ்)
- 🇮🇳 Hindi (हिन्दी)
- 🇫🇷 French (Français)

All UI elements, error messages, and labels are fully translated.

## ⚙️ Configuration

### Settings Available
- **Notifications**: Rain alerts, storm alerts, temperature alerts
- **Location Settings**: GPS location, manual search
- **Language**: Choose from 4 languages
- **Temperature Unit**: Celsius, Fahrenheit, Kelvin
- **Auto Refresh**: Enable/disable automatic updates

All settings are saved to localStorage and persist across sessions.

## 🧪 Testing

The project has been thoroughly tested:
- ✅ JavaScript syntax validation
- ✅ Backend server connectivity
- ✅ MongoDB database operations
- ✅ All 27 DOM elements verified
- ✅ Translation system (4 languages)
- ✅ Responsive design (all screen sizes)
- ✅ Dark mode functionality
- ✅ API endpoint testing

See `TEST_REPORT.md` for detailed test results.

## 🔒 Security

- API keys stored in environment variables
- CORS enabled for secure cross-origin requests
- Input validation on all user inputs
- MongoDB injection protection
- Error handling for all API calls

## 🎨 Design Features

- **Glassmorphism** - Modern glass-effect UI
- **Smooth Animations** - 60fps transitions
- **Responsive Grid** - CSS Grid and Flexbox
- **Custom Scrollbars** - Styled scrollbars
- **Hover Effects** - Interactive hover states
- **Loading States** - Spinner and skeleton screens

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Opera (latest)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

**Lesliy Robinson**
- GitHub: [@lesliyrobinson45](https://github.com/lesliyrobinson45)

## 🙏 Acknowledgments

- [OpenWeatherMap](https://openweathermap.org/) - Weather data API
- [MongoDB](https://www.mongodb.com/) - Database
- [Express.js](https://expressjs.com/) - Backend framework
- [Google Fonts](https://fonts.google.com/) - Inter & Outfit fonts

## 📞 Support

If you have any questions or issues, please open an issue on GitHub.

---

**Made with ❤️ by Lesliy Robinson**

⭐ Star this repository if you find it helpful!
