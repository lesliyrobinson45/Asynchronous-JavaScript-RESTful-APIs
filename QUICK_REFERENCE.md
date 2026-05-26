# ⚡ Quick Reference Card

## 🚀 3-Step Setup

### 1️⃣ Get API Key
- Visit: https://openweathermap.org/api
- Sign up (free)
- Copy your API key
- Wait 10-15 minutes for activation

### 2️⃣ Configure
- Open `script.js`
- Line 3: Replace `YOUR_API_KEY_HERE` with your key
- Save file

### 3️⃣ Run
- Double-click `index.html`
- Done! 🎉

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+K` / `Cmd+K` | Focus search bar |
| `Ctrl+D` / `Cmd+D` | Toggle dark mode |
| `Enter` | Search weather |
| `Esc` | Close error message |

---

## 🎯 Features at a Glance

### Weather Data
- ✅ Current temperature (°C)
- ✅ Feels-like temperature
- ✅ Weather condition + icon
- ✅ Humidity & pressure
- ✅ Wind speed
- ✅ Visibility
- ✅ Sunrise/sunset times
- ✅ 5-day forecast

### UI Features
- ✅ Dark/Light mode
- ✅ Search history (last 5)
- ✅ Auto-refresh (60s)
- ✅ Loading animations
- ✅ Error handling
- ✅ Responsive design
- ✅ Dynamic backgrounds

---

## 🔧 Common Customizations

### Change Default City
```javascript
// script.js, line 10
let currentCity = 'London'; // Change this
```

### Use Fahrenheit
```javascript
// script.js, in fetchWeather function
// Change: units=metric
// To: units=imperial
```

### Change Refresh Interval
```javascript
// script.js, line 11
let refreshCountdown = 120; // 120 seconds = 2 minutes
```

### Change Theme Colors
```css
/* style.css, in :root */
--accent: #667eea; /* Primary color */
--error-bg: #ff4757; /* Error color */
```

---

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| "Please add API key" | Replace `YOUR_API_KEY_HERE` in script.js |
| "Invalid API key" | Wait 10-15 min for activation |
| "City not found" | Check spelling, try "London,UK" |
| "Rate limit exceeded" | Wait a few minutes (60 calls/min limit) |
| Icons not showing | Check internet connection |
| Weather not loading | Check console (F12) for errors |

---

## 📊 API Limits (Free Tier)

- **Per Minute:** 60 calls
- **Per Month:** 1,000,000 calls
- **Cost:** FREE (no credit card needed)

---

## 🌐 Browser Support

| Browser | Minimum Version |
|---------|----------------|
| Chrome | 90+ |
| Firefox | 88+ |
| Safari | 14+ |
| Edge | 90+ |
| Opera | 76+ |

---

## 📱 Responsive Breakpoints

- **Desktop:** 1200px+
- **Tablet:** 768px - 1199px
- **Mobile:** 320px - 767px

---

## 🎨 Color Scheme

### Light Mode
- Primary: `#667eea` (Purple-Blue)
- Secondary: `#764ba2` (Purple)
- Background: Gradient

### Dark Mode
- Primary: `#1e3c72` (Dark Blue)
- Secondary: `#2a5298` (Blue)
- Background: Dark Gradient

---

## 📁 File Structure

```
weather-dashboard/
│
├── index.html                    # Main HTML file
├── style.css                     # All styles & animations
├── script.js                     # JavaScript functionality
├── README.md                     # Full documentation
├── SETUP_GUIDE.txt              # Text setup guide
├── API_KEY_INSTRUCTIONS.html    # Visual setup guide
└── QUICK_REFERENCE.md           # This file
```

---

## 🔗 Important Links

- **OpenWeatherMap API:** https://openweathermap.org/api
- **API Documentation:** https://openweathermap.org/current
- **Forecast API:** https://openweathermap.org/forecast5
- **Get API Key:** https://home.openweathermap.org/api_keys

---

## 💡 Pro Tips

1. **Search Tips:**
   - Use city name: `Tokyo`
   - Add country: `Paris,FR`
   - Add state (US): `Portland,OR,US`

2. **Performance:**
   - App caches last 5 searches
   - Auto-refresh keeps data fresh
   - Minimal API calls (efficient)

3. **Customization:**
   - All colors in CSS variables
   - Easy to modify layouts
   - No framework dependencies

4. **Development:**
   - Open console (F12) for debugging
   - Check Network tab for API calls
   - Use browser DevTools for styling

---

## 🎓 Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Flexbox, Grid, Animations
- **JavaScript ES6+** - Async/Await, Fetch API
- **LocalStorage** - Search history
- **OpenWeatherMap API** - Weather data

---

## 📞 Need Help?

1. Check `README.md` for detailed docs
2. Open `API_KEY_INSTRUCTIONS.html` for visual guide
3. Read `SETUP_GUIDE.txt` for step-by-step
4. Press F12 in browser to see console errors
5. Verify API key at openweathermap.org

---

## ✨ Features Checklist

- [x] Real-time weather data
- [x] 5-day forecast
- [x] Search by city
- [x] Search history
- [x] Dark/Light mode
- [x] Auto-refresh
- [x] Loading states
- [x] Error handling
- [x] Keyboard shortcuts
- [x] Responsive design
- [x] Dynamic backgrounds
- [x] Weather icons
- [x] Smooth animations
- [x] Glassmorphism UI
- [x] LocalStorage persistence

---

**Built with ❤️ using Vanilla JavaScript**

*No frameworks • No dependencies • 100% working*
