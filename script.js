// ===== API CONFIGURATION =====
const API_KEY = 'bd5e378503939ddaee76f12ad7a97608';
const API_BASE_URL = 'https://api.openweathermap.org/data/2.5';
const WEATHER_ICON_URL = 'https://openweathermap.org/img/wn';

// ===== BACKEND API CONFIGURATION =====
const BACKEND_URL = 'http://localhost:5000/api';

// ===== TRANSLATIONS =====
const translations = {
    en: {
        // Sidebar
        weather: "Weather",
        dashboard: "Dashboard",
        searchHistory: "Search History",
        settings: "Settings",
        recentSearches: "Recent Searches",
        noRecentSearches: "No recent searches",
        
        // Header
        searchPlaceholder: "Location, Place",
        autoRefresh: "Auto refresh in",
        
        // Weather Details
        feelsLike: "Feels like",
        pressure: "Pressure",
        humidity: "Humidity",
        visibility: "Visibility",
        windSpeed: "Wind Speed",
        sunriseSunset: "Sunrise / Sunset",
        
        // Forecast
        dayForecast: "5 Day Forecast",
        
        // Info Cards
        airQuality: "Air Quality Index",
        uvIndex: "UV Index",
        aqi: "AQI",
        uv: "UV",
        
        // Air Quality Labels
        good: "Good",
        moderate: "Moderate",
        unhealthySensitive: "Unhealthy for Sensitive Groups",
        unhealthy: "Unhealthy",
        veryUnhealthy: "Very Unhealthy",
        hazardous: "Hazardous",
        
        // UV Index Labels
        low: "Low",
        high: "High",
        veryHigh: "Very High",
        extreme: "Extreme",
        
        // Messages
        fetchingWeather: "Fetching weather data...",
        enterLocation: "Please enter a location",
        locationNotFound: "Location not found in weather database",
        tryAddingCountry: "Try adding country",
        checkSpelling: "Check spelling",
        tryNearbyCity: "Try nearby major city",
        weatherStations: "Weather stations are typically in larger cities. Small towns/villages will show weather from the nearest available station.",
        showingNearest: "Showing nearest weather station for",
        
        // Settings
        settingsTitle: "Settings",
        notifications: "Notifications",
        rainAlerts: "Rain alerts",
        rainAlertsDesc: "Get notified when rain is expected",
        stormAlerts: "Storm alerts",
        stormAlertsDesc: "Severe weather warnings",
        tempAlerts: "Extreme temperature alerts",
        tempAlertsDesc: "High/low temperature warnings",
        locationSettings: "Location Settings",
        useGPS: "Use current GPS location",
        useGPSDesc: "Automatically detect your location",
        manualSearch: "Manual city search only",
        manualSearchDesc: "Disable automatic location",
        languageSelection: "Language Selection",
        temperatureUnit: "Temperature Unit",
        celsius: "Celsius",
        fahrenheit: "Fahrenheit",
        kelvin: "Kelvin",
        autoRefreshSetting: "Auto Refresh",
        enableAutoRefresh: "Enable auto refresh",
        autoRefreshDesc: "Refresh weather every 60 seconds",
        about: "About",
        version: "Version",
        poweredBy: "Powered by OpenWeatherMap API",
        database: "Database",
        saveSettings: "Save Settings",
        resetSettings: "Reset to Default",
        settingsSaved: "Settings saved successfully!",
        settingsReset: "Settings reset to default!",
        confirmReset: "Are you sure you want to reset all settings to default?"
    },
    ta: {
        // Sidebar
        weather: "வானிலை",
        dashboard: "முகப்பு",
        searchHistory: "தேடல் வரலாறு",
        settings: "அமைப்புகள்",
        recentSearches: "சமீபத்திய தேடல்கள்",
        noRecentSearches: "சமீபத்திய தேடல்கள் இல்லை",
        
        // Header
        searchPlaceholder: "இடம், ஊர்",
        autoRefresh: "தானாக புதுப்பிக்கும் நேரம்",
        
        // Weather Details
        feelsLike: "உணர்வு",
        pressure: "அழுத்தம்",
        humidity: "ஈரப்பதம்",
        visibility: "தெரிவுநிலை",
        windSpeed: "காற்றின் வேகம்",
        sunriseSunset: "சூரிய உதயம் / அஸ்தமனம்",
        
        // Forecast
        dayForecast: "5 நாள் முன்னறிவிப்பு",
        
        // Info Cards
        airQuality: "காற்று தர குறியீடு",
        uvIndex: "UV குறியீடு",
        aqi: "AQI",
        uv: "UV",
        
        // Air Quality Labels
        good: "நல்லது",
        moderate: "மிதமான",
        unhealthySensitive: "உணர்திறன் உள்ளவர்களுக்கு தீங்கு",
        unhealthy: "தீங்கு",
        veryUnhealthy: "மிகவும் தீங்கு",
        hazardous: "ஆபத்தானது",
        
        // UV Index Labels
        low: "குறைவு",
        high: "அதிகம்",
        veryHigh: "மிக அதிகம்",
        extreme: "தீவிரம்",
        
        // Messages
        fetchingWeather: "வானிலை தரவை பெறுகிறது...",
        enterLocation: "தயவுசெய்து இடத்தை உள்ளிடவும்",
        locationNotFound: "இடம் வானிலை தரவுத்தளத்தில் இல்லை",
        tryAddingCountry: "நாட்டைச் சேர்க்க முயற்சிக்கவும்",
        checkSpelling: "எழுத்துப்பிழையை சரிபார்க்கவும்",
        tryNearbyCity: "அருகிலுள்ள பெரிய நகரத்தை முயற்சிக்கவும்",
        weatherStations: "வானிலை நிலையங்கள் பொதுவாக பெரிய நகரங்களில் உள்ளன.",
        showingNearest: "அருகிலுள்ள வானிலை நிலையத்தைக் காட்டுகிறது",
        
        // Settings
        settingsTitle: "அமைப்புகள்",
        notifications: "அறிவிப்புகள்",
        rainAlerts: "மழை எச்சரிக்கைகள்",
        rainAlertsDesc: "மழை எதிர்பார்க்கப்படும்போது அறிவிப்பு பெறுங்கள்",
        stormAlerts: "புயல் எச்சரிக்கைகள்",
        stormAlertsDesc: "கடுமையான வானிலை எச்சரிக்கைகள்",
        tempAlerts: "தீவிர வெப்பநிலை எச்சரிக்கைகள்",
        tempAlertsDesc: "அதிக/குறைந்த வெப்பநிலை எச்சரிக்கைகள்",
        locationSettings: "இட அமைப்புகள்",
        useGPS: "தற்போதைய GPS இடத்தைப் பயன்படுத்தவும்",
        useGPSDesc: "உங்கள் இடத்தை தானாகக் கண்டறியவும்",
        manualSearch: "கைமுறை நகர தேடல் மட்டும்",
        manualSearchDesc: "தானியங்கு இடத்தை முடக்கு",
        languageSelection: "மொழி தேர்வு",
        temperatureUnit: "வெப்பநிலை அலகு",
        celsius: "செல்சியஸ்",
        fahrenheit: "ஃபாரன்ஹீட்",
        kelvin: "கெல்வின்",
        autoRefreshSetting: "தானாக புதுப்பிப்பு",
        enableAutoRefresh: "தானாக புதுப்பிப்பை இயக்கு",
        autoRefreshDesc: "ஒவ்வொரு 60 விநாடிகளுக்கும் வானிலையை புதுப்பிக்கவும்",
        about: "பற்றி",
        version: "பதிப்பு",
        poweredBy: "OpenWeatherMap API மூலம் இயக்கப்படுகிறது",
        database: "தரவுத்தளம்",
        saveSettings: "அமைப்புகளை சேமி",
        resetSettings: "இயல்புநிலைக்கு மீட்டமை",
        settingsSaved: "அமைப்புகள் வெற்றிகரமாக சேமிக்கப்பட்டன!",
        settingsReset: "அமைப்புகள் இயல்புநிலைக்கு மீட்டமைக்கப்பட்டன!",
        confirmReset: "அனைத்து அமைப்புகளையும் இயல்புநிலைக்கு மீட்டமைக்க விரும்புகிறீர்களா?"
    },
    hi: {
        // Sidebar
        weather: "मौसम",
        dashboard: "डैशबोर्ड",
        searchHistory: "खोज इतिहास",
        settings: "सेटिंग्स",
        recentSearches: "हाल की खोजें",
        noRecentSearches: "कोई हालिया खोज नहीं",
        
        // Header
        searchPlaceholder: "स्थान, जगह",
        autoRefresh: "ऑटो रिफ्रेश में",
        
        // Weather Details
        feelsLike: "महसूस होता है",
        pressure: "दबाव",
        humidity: "आर्द्रता",
        visibility: "दृश्यता",
        windSpeed: "हवा की गति",
        sunriseSunset: "सूर्योदय / सूर्यास्त",
        
        // Forecast
        dayForecast: "5 दिन का पूर्वानुमान",
        
        // Info Cards
        airQuality: "वायु गुणवत्ता सूचकांक",
        uvIndex: "UV सूचकांक",
        aqi: "AQI",
        uv: "UV",
        
        // Air Quality Labels
        good: "अच्छा",
        moderate: "मध्यम",
        unhealthySensitive: "संवेदनशील समूहों के लिए अस्वास्थ्यकर",
        unhealthy: "अस्वास्थ्यकर",
        veryUnhealthy: "बहुत अस्वास्थ्यकर",
        hazardous: "खतरनाक",
        
        // UV Index Labels
        low: "कम",
        high: "उच्च",
        veryHigh: "बहुत उच्च",
        extreme: "अत्यधिक",
        
        // Messages
        fetchingWeather: "मौसम डेटा प्राप्त कर रहा है...",
        enterLocation: "कृपया एक स्थान दर्ज करें",
        locationNotFound: "स्थान मौसम डेटाबेस में नहीं मिला",
        tryAddingCountry: "देश जोड़ने का प्रयास करें",
        checkSpelling: "वर्तनी जांचें",
        tryNearbyCity: "पास के प्रमुख शहर का प्रयास करें",
        weatherStations: "मौसम स्टेशन आमतौर पर बड़े शहरों में होते हैं।",
        showingNearest: "निकटतम मौसम स्टेशन दिखा रहा है",
        
        // Settings
        settingsTitle: "सेटिंग्स",
        notifications: "सूचनाएं",
        rainAlerts: "बारिश की चेतावनी",
        rainAlertsDesc: "बारिश की उम्मीद होने पर सूचित हों",
        stormAlerts: "तूफान की चेतावनी",
        stormAlertsDesc: "गंभीर मौसम चेतावनी",
        tempAlerts: "अत्यधिक तापमान चेतावनी",
        tempAlertsDesc: "उच्च/निम्न तापमान चेतावनी",
        locationSettings: "स्थान सेटिंग्स",
        useGPS: "वर्तमान GPS स्थान का उपयोग करें",
        useGPSDesc: "अपने स्थान का स्वचालित रूप से पता लगाएं",
        manualSearch: "केवल मैनुअल शहर खोज",
        manualSearchDesc: "स्वचालित स्थान अक्षम करें",
        languageSelection: "भाषा चयन",
        temperatureUnit: "तापमान इकाई",
        celsius: "सेल्सियस",
        fahrenheit: "फ़ारेनहाइट",
        kelvin: "केल्विन",
        autoRefreshSetting: "ऑटो रिफ्रेश",
        enableAutoRefresh: "ऑटो रिफ्रेश सक्षम करें",
        autoRefreshDesc: "हर 60 सेकंड में मौसम रिफ्रेश करें",
        about: "के बारे में",
        version: "संस्करण",
        poweredBy: "OpenWeatherMap API द्वारा संचालित",
        database: "डेटाबेस",
        saveSettings: "सेटिंग्स सहेजें",
        resetSettings: "डिफ़ॉल्ट पर रीसेट करें",
        settingsSaved: "सेटिंग्स सफलतापूर्वक सहेजी गईं!",
        settingsReset: "सेटिंग्स डिफ़ॉल्ट पर रीसेट हो गईं!",
        confirmReset: "क्या आप सभी सेटिंग्स को डिफ़ॉल्ट पर रीसेट करना चाहते हैं?"
    },
    fr: {
        // Sidebar
        weather: "Météo",
        dashboard: "Tableau de bord",
        searchHistory: "Historique de recherche",
        settings: "Paramètres",
        recentSearches: "Recherches récentes",
        noRecentSearches: "Aucune recherche récente",
        
        // Header
        searchPlaceholder: "Lieu, Endroit",
        autoRefresh: "Actualisation automatique dans",
        
        // Weather Details
        feelsLike: "Ressenti",
        pressure: "Pression",
        humidity: "Humidité",
        visibility: "Visibilité",
        windSpeed: "Vitesse du vent",
        sunriseSunset: "Lever / Coucher du soleil",
        
        // Forecast
        dayForecast: "Prévisions sur 5 jours",
        
        // Info Cards
        airQuality: "Indice de qualité de l'air",
        uvIndex: "Indice UV",
        aqi: "IQA",
        uv: "UV",
        
        // Air Quality Labels
        good: "Bon",
        moderate: "Modéré",
        unhealthySensitive: "Malsain pour les groupes sensibles",
        unhealthy: "Malsain",
        veryUnhealthy: "Très malsain",
        hazardous: "Dangereux",
        
        // UV Index Labels
        low: "Faible",
        high: "Élevé",
        veryHigh: "Très élevé",
        extreme: "Extrême",
        
        // Messages
        fetchingWeather: "Récupération des données météo...",
        enterLocation: "Veuillez entrer un lieu",
        locationNotFound: "Lieu introuvable dans la base de données météo",
        tryAddingCountry: "Essayez d'ajouter le pays",
        checkSpelling: "Vérifiez l'orthographe",
        tryNearbyCity: "Essayez une grande ville à proximité",
        weatherStations: "Les stations météo sont généralement dans les grandes villes.",
        showingNearest: "Affichage de la station météo la plus proche pour",
        
        // Settings
        settingsTitle: "Paramètres",
        notifications: "Notifications",
        rainAlerts: "Alertes pluie",
        rainAlertsDesc: "Soyez averti quand la pluie est prévue",
        stormAlerts: "Alertes tempête",
        stormAlertsDesc: "Avertissements météo sévères",
        tempAlerts: "Alertes température extrême",
        tempAlertsDesc: "Avertissements haute/basse température",
        locationSettings: "Paramètres de localisation",
        useGPS: "Utiliser la position GPS actuelle",
        useGPSDesc: "Détecter automatiquement votre position",
        manualSearch: "Recherche manuelle de ville uniquement",
        manualSearchDesc: "Désactiver la localisation automatique",
        languageSelection: "Sélection de la langue",
        temperatureUnit: "Unité de température",
        celsius: "Celsius",
        fahrenheit: "Fahrenheit",
        kelvin: "Kelvin",
        autoRefreshSetting: "Actualisation automatique",
        enableAutoRefresh: "Activer l'actualisation automatique",
        autoRefreshDesc: "Actualiser la météo toutes les 60 secondes",
        about: "À propos",
        version: "Version",
        poweredBy: "Propulsé par l'API OpenWeatherMap",
        database: "Base de données",
        saveSettings: "Enregistrer les paramètres",
        resetSettings: "Réinitialiser par défaut",
        settingsSaved: "Paramètres enregistrés avec succès!",
        settingsReset: "Paramètres réinitialisés par défaut!",
        confirmReset: "Voulez-vous vraiment réinitialiser tous les paramètres par défaut?"
    }
};

// Current language
let currentLanguage = localStorage.getItem('language') || 'en';

// ===== GLOBAL VARIABLES =====
let currentCity = 'New York';
let autoRefreshInterval;
let refreshCountdown = 60;

// ===== DOM ELEMENTS =====
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const loadingSpinner = document.getElementById('loadingSpinner');
const weatherContent = document.getElementById('weatherContent');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');
const closeError = document.getElementById('closeError');
const themeToggle = document.getElementById('themeToggle');
const autoRefreshText = document.getElementById('autoRefreshText');
const recentSearchesList = document.getElementById('recentSearchesList');
const historyBtn = document.getElementById('historyBtn');
const settingsBtn = document.getElementById('settingsBtn');

// Weather display elements
const cityName = document.getElementById('cityName');
const currentDate = document.getElementById('currentDate');
const weatherIcon = document.getElementById('weatherIcon');
const temperature = document.getElementById('temperature');
const weatherCondition = document.getElementById('weatherCondition');
const tempMax = document.getElementById('tempMax');
const tempMin = document.getElementById('tempMin');
const feelsLike = document.getElementById('feelsLike');
const pressure = document.getElementById('pressure');
const humidity = document.getElementById('humidity');
const visibility = document.getElementById('visibility');
const windSpeed = document.getElementById('windSpeed');
const sunriseSunset = document.getElementById('sunriseSunset');
const forecastContainer = document.getElementById('forecastContainer');
const airQuality = document.getElementById('airQuality');
const aqiValue = document.getElementById('aqiValue');
const uvIndex = document.getElementById('uvIndex');
const uvValue = document.getElementById('uvValue');

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Initializing Weather Dashboard...');
    
    // Load language first
    currentLanguage = localStorage.getItem('language') || 'en';
    translatePage();
    
    initializeApp();
});

// ===== TRANSLATION FUNCTION =====
function translatePage() {
    const t = translations[currentLanguage];
    
    // Sidebar
    document.querySelector('.logo h1').textContent = t.weather;
    document.querySelectorAll('.nav-item')[0].childNodes[2].textContent = ' ' + t.dashboard;
    document.querySelectorAll('.nav-item')[1].childNodes[2].textContent = ' ' + t.searchHistory;
    document.querySelectorAll('.nav-item')[2].childNodes[2].textContent = ' ' + t.settings;
    document.querySelector('.recent-searches h3').textContent = t.recentSearches;
    
    // Header
    document.getElementById('cityInput').placeholder = t.searchPlaceholder;
    
    // Weather Details Labels
    const detailLabels = document.querySelectorAll('.detail-label');
    if (detailLabels[0]) detailLabels[0].textContent = t.feelsLike;
    if (detailLabels[1]) detailLabels[1].textContent = t.pressure;
    if (detailLabels[2]) detailLabels[2].textContent = t.humidity;
    if (detailLabels[3]) detailLabels[3].textContent = t.visibility;
    if (detailLabels[4]) detailLabels[4].textContent = t.windSpeed;
    if (detailLabels[5]) detailLabels[5].textContent = t.sunriseSunset;
    
    // Forecast
    document.querySelector('.forecast-section h3').textContent = t.dayForecast;
    
    // Info Cards
    document.querySelectorAll('.info-card h4')[0].textContent = t.airQuality;
    document.querySelectorAll('.info-card h4')[1].textContent = t.uvIndex;
    document.querySelectorAll('.info-detail span')[0].textContent = t.aqi;
    document.querySelectorAll('.info-detail span')[2].textContent = t.uv;
    
    // Loading
    document.querySelector('.loading-spinner p').textContent = t.fetchingWeather;
    
    // Settings Modal
    document.querySelector('.settings-header h2').textContent = `⚙️ ${t.settingsTitle}`;
    const settingsSections = document.querySelectorAll('.settings-section h3');
    settingsSections[0].textContent = `🔔 ${t.notifications}`;
    settingsSections[1].textContent = `📍 ${t.locationSettings}`;
    settingsSections[2].textContent = `🌐 ${t.languageSelection}`;
    settingsSections[3].textContent = `🌡️ ${t.temperatureUnit}`;
    settingsSections[4].textContent = `🔄 ${t.autoRefreshSetting}`;
    settingsSections[5].textContent = `ℹ️ ${t.about}`;
    
    // Settings Labels
    const settingLabels = document.querySelectorAll('.setting-label');
    settingLabels[0].textContent = t.rainAlerts;
    settingLabels[1].textContent = t.stormAlerts;
    settingLabels[2].textContent = t.tempAlerts;
    settingLabels[3].textContent = t.useGPS;
    settingLabels[4].textContent = t.manualSearch;
    settingLabels[5].textContent = t.enableAutoRefresh;
    
    const settingDescs = document.querySelectorAll('.setting-desc');
    settingDescs[0].textContent = t.rainAlertsDesc;
    settingDescs[1].textContent = t.stormAlertsDesc;
    settingDescs[2].textContent = t.tempAlertsDesc;
    settingDescs[3].textContent = t.useGPSDesc;
    settingDescs[4].textContent = t.manualSearchDesc;
    settingDescs[5].textContent = t.autoRefreshDesc;
    
    // Temperature Unit Options
    const tempOptions = document.querySelectorAll('#tempUnitSelect option');
    tempOptions[0].textContent = `${t.celsius} (°C)`;
    tempOptions[1].textContent = `${t.fahrenheit} (°F)`;
    tempOptions[2].textContent = `${t.kelvin} (K)`;
    
    // About Section
    const aboutInfo = document.querySelectorAll('.about-info p');
    aboutInfo[1].textContent = `${t.version} 1.0.0`;
    aboutInfo[2].textContent = t.poweredBy;
    aboutInfo[3].textContent = `${t.database}: MongoDB`;
    
    // Buttons
    document.getElementById('saveSettings').textContent = t.saveSettings;
    document.getElementById('resetSettings').textContent = t.resetSettings;
}

function getTranslation(key) {
    return translations[currentLanguage][key] || translations['en'][key] || key;
}

async function initializeApp() {
    try {
        // Check backend connection
        await checkBackendConnection();
        console.log('✅ Backend connected');
        
        // Load saved theme
        loadTheme();
        console.log('✅ Theme loaded');
        
        // Load recent searches from backend
        await loadRecentSearchesFromBackend();
        console.log('✅ Recent searches loaded');
        
        // Fetch default city weather
        await fetchWeather(currentCity);
        console.log('✅ Default weather loaded');
        
        // Start auto-refresh
        startAutoRefresh();
        console.log('✅ Auto-refresh started');
        
        // Update current date and time
        updateDateTime();
        setInterval(updateDateTime, 60000);
        
        // Event listeners
        searchBtn.addEventListener('click', handleSearch);
        cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleSearch();
            }
        });
        closeError.addEventListener('click', hideError);
        themeToggle.addEventListener('click', toggleDarkMode);
        historyBtn.addEventListener('click', showBackendStats);
        settingsBtn.addEventListener('click', showSettings);
        
        console.log('✅ All event listeners attached');
        console.log('🎉 Weather Dashboard ready!');
        
    } catch (error) {
        console.error('❌ Initialization error:', error);
        showError('Failed to connect to backend. Make sure the server is running at http://localhost:5000');
    }
}

// ===== BACKEND CONNECTION =====
async function checkBackendConnection() {
    try {
        const response = await fetch(`${BACKEND_URL}/health`);
        const data = await response.json();
        
        if (data.status === 'OK') {
            console.log('✅ Backend health check passed');
            return true;
        } else {
            throw new Error('Backend health check failed');
        }
    } catch (error) {
        console.error('❌ Backend connection failed:', error);
        throw new Error('Cannot connect to backend server. Please start the backend server.');
    }
}

// ===== WEATHER FETCHING =====
async function fetchWeather(location) {
    const t = translations[currentLanguage];
    
    if (!location || location.trim() === '') {
        showError(t.enterLocation);
        return;
    }

    showLoading();
    hideError();

    try {
        console.log(`🔍 Searching for: ${location}`);
        
        const searchQuery = location.trim();
        
        // Try to get cached data from backend first
        const cachedData = await getCachedWeatherFromBackend(searchQuery);
        if (cachedData) {
            console.log('📦 Using cached data from MongoDB');
            displayWeather(cachedData.current, cachedData.forecast);
            currentCity = searchQuery;
            cityInput.value = '';
            hideLoading();
            return;
        }
        
        let weatherData = null;
        let forecastData = null;
        
        // Try direct search first
        console.log('🔄 Searching for location...');
        
        try {
            console.log(`   Trying: "${searchQuery}"`);
            
            const weatherResponse = await fetch(
                `${API_BASE_URL}/weather?q=${encodeURIComponent(searchQuery)}&appid=${API_KEY}&units=metric`
            );

            if (weatherResponse.ok) {
                weatherData = await weatherResponse.json();
                console.log(`   ✅ Found: ${weatherData.name}, ${weatherData.sys.country}`);
                
                // Fetch forecast
                try {
                    const forecastResponse = await fetch(
                        `${API_BASE_URL}/forecast?q=${encodeURIComponent(searchQuery)}&appid=${API_KEY}&units=metric`
                    );
                    if (forecastResponse.ok) {
                        forecastData = await forecastResponse.json();
                    }
                } catch (error) {
                    console.log('   ⚠️ Forecast not available');
                }
            } else {
                console.log(`   ❌ Not found`);
            }
        } catch (error) {
            console.log(`   ❌ Error: ${error.message}`);
        }

        // If still not found, show helpful error
        if (!weatherData) {
            const errorMsg = `${t.locationNotFound}

💡 Tips:
• ${t.tryAddingCountry}: "${searchQuery}, USA" or "${searchQuery}, UK"
• ${t.checkSpelling}
• ${t.tryNearbyCity}

${t.weatherStations}`;
            throw new Error(errorMsg);
        }

        console.log(`✅ Found weather station: ${weatherData.name}, ${weatherData.sys.country}`);
        
        // Show info if it's a nearby location
        if (searchQuery.toLowerCase() !== weatherData.name.toLowerCase() && 
            !searchQuery.toLowerCase().includes(weatherData.name.toLowerCase())) {
            console.log(`ℹ️ Note: ${t.showingNearest} (${weatherData.name}) for "${searchQuery}"`);
        }

        // Save to MongoDB backend
        await saveWeatherToBackend(searchQuery, weatherData, forecastData);
        await saveSearchHistoryToBackend(searchQuery);

        // Update UI
        displayWeather(weatherData, forecastData);
        
        // Save to localStorage for backward compatibility
        saveToRecentSearches(searchQuery);
        
        // Update current city
        currentCity = searchQuery;
        
        // Clear input
        cityInput.value = '';
        
        console.log('✅ Weather displayed successfully');

    } catch (error) {
        console.error('❌ Error fetching weather:', error);
        showError(error.message || t.locationNotFound);
    } finally {
        hideLoading();
    }
}

// ===== BACKEND API FUNCTIONS =====
async function saveWeatherToBackend(city, currentData, forecastData) {
    try {
        const response = await fetch(`${BACKEND_URL}/weather/save`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                city: city,
                currentWeather: currentData,
                forecast: forecastData
            })
        });
        
        const data = await response.json();
        if (data.success) {
            console.log('✅ Weather saved to MongoDB');
        }
    } catch (error) {
        console.error('Error saving to backend:', error);
    }
}

async function getCachedWeatherFromBackend(city) {
    try {
        const response = await fetch(`${BACKEND_URL}/weather/cached/${encodeURIComponent(city)}`);
        const data = await response.json();
        
        if (data.success && data.cached) {
            console.log(`✅ Using cached data from MongoDB (${data.age} min old)`);
            return data.data;
        }
        return null;
    } catch (error) {
        console.error('Error fetching cached weather:', error);
        return null;
    }
}

async function saveSearchHistoryToBackend(city) {
    try {
        const response = await fetch(`${BACKEND_URL}/history/save`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ city: city })
        });
        
        const data = await response.json();
        if (data.success) {
            console.log('✅ Search history saved to MongoDB');
        }
    } catch (error) {
        console.error('Error saving search history:', error);
    }
}

async function getSearchHistoryFromBackend() {
    try {
        const response = await fetch(`${BACKEND_URL}/history/recent?limit=5`);
        const data = await response.json();
        
        if (data.success) {
            return data.data.map(item => item.city);
        }
        return [];
    } catch (error) {
        console.error('Error fetching search history:', error);
        return [];
    }
}

async function showBackendStats() {
    try {
        const response = await fetch(`${BACKEND_URL}/stats`);
        const data = await response.json();
        
        if (data.success) {
            const stats = `
📊 MONGODB DATABASE STATISTICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📦 Cached Cities: ${data.stats.cachedCities}
📜 Total Searches: ${data.stats.totalSearches}
💾 Database: MongoDB
🔄 Cache Duration: 10 minutes
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Recent Searches:
${data.stats.recentSearches.map((s, i) => `${i + 1}. ${s.city} (${new Date(s.searchedAt).toLocaleTimeString()})`).join('\n')}
            `;
            alert(stats);
        }
    } catch (error) {
        console.error('Error fetching stats:', error);
        alert('Error connecting to backend. Make sure server is running at http://localhost:5000');
    }
}

// ===== SETTINGS =====
function showSettings() {
    const settingsModal = document.getElementById('settingsModal');
    settingsModal.classList.remove('hidden');
    loadSettingsFromStorage();
}

function closeSettingsModal() {
    const settingsModal = document.getElementById('settingsModal');
    settingsModal.classList.add('hidden');
}

function loadSettingsFromStorage() {
    // Load saved settings from localStorage
    const settings = {
        rainAlerts: localStorage.getItem('rainAlerts') !== 'false',
        stormAlerts: localStorage.getItem('stormAlerts') !== 'false',
        tempAlerts: localStorage.getItem('tempAlerts') !== 'false',
        useGPS: localStorage.getItem('useGPS') === 'true',
        manualSearch: localStorage.getItem('manualSearch') !== 'false',
        language: localStorage.getItem('language') || 'en',
        tempUnit: localStorage.getItem('tempUnit') || 'metric',
        autoRefresh: localStorage.getItem('autoRefresh') !== 'false'
    };

    // Apply settings to UI
    document.getElementById('rainAlerts').checked = settings.rainAlerts;
    document.getElementById('stormAlerts').checked = settings.stormAlerts;
    document.getElementById('tempAlerts').checked = settings.tempAlerts;
    document.getElementById('useGPS').checked = settings.useGPS;
    document.getElementById('manualSearch').checked = settings.manualSearch;
    document.getElementById('languageSelect').value = settings.language;
    document.getElementById('tempUnitSelect').value = settings.tempUnit;
    document.getElementById('autoRefreshToggle').checked = settings.autoRefresh;
}

function saveSettings() {
    // Get all settings values
    const settings = {
        rainAlerts: document.getElementById('rainAlerts').checked,
        stormAlerts: document.getElementById('stormAlerts').checked,
        tempAlerts: document.getElementById('tempAlerts').checked,
        useGPS: document.getElementById('useGPS').checked,
        manualSearch: document.getElementById('manualSearch').checked,
        language: document.getElementById('languageSelect').value,
        tempUnit: document.getElementById('tempUnitSelect').value,
        autoRefresh: document.getElementById('autoRefreshToggle').checked
    };

    // Save to localStorage
    Object.keys(settings).forEach(key => {
        localStorage.setItem(key, settings[key]);
    });

    // Apply language change
    if (settings.language !== currentLanguage) {
        currentLanguage = settings.language;
        translatePage();
    }

    // Apply settings
    if (!settings.autoRefresh && autoRefreshInterval) {
        clearInterval(autoRefreshInterval);
        autoRefreshInterval = null;
    } else if (settings.autoRefresh && !autoRefreshInterval) {
        startAutoRefresh();
    }

    // Show success message
    const t = translations[currentLanguage];
    showError(`✅ ${t.settingsSaved}`);
    setTimeout(() => hideError(), 2000);

    // Close modal
    closeSettingsModal();

    console.log('Settings saved:', settings);
}

function resetSettings() {
    const t = translations[currentLanguage];
    if (confirm(t.confirmReset)) {
        // Clear all settings from localStorage
        localStorage.removeItem('rainAlerts');
        localStorage.removeItem('stormAlerts');
        localStorage.removeItem('tempAlerts');
        localStorage.removeItem('useGPS');
        localStorage.removeItem('manualSearch');
        localStorage.removeItem('language');
        localStorage.removeItem('tempUnit');
        localStorage.removeItem('autoRefresh');

        // Reset to English
        currentLanguage = 'en';
        translatePage();

        // Reload settings
        loadSettingsFromStorage();

        // Show success message
        showError(`✅ ${translations['en'].settingsReset}`);
        setTimeout(() => hideError(), 2000);

        console.log('Settings reset to default');
    }
}

// Add event listeners for settings modal
document.addEventListener('DOMContentLoaded', () => {
    const closeSettingsBtn = document.getElementById('closeSettings');
    const saveSettingsBtn = document.getElementById('saveSettings');
    const resetSettingsBtn = document.getElementById('resetSettings');

    if (closeSettingsBtn) {
        closeSettingsBtn.addEventListener('click', closeSettingsModal);
    }

    if (saveSettingsBtn) {
        saveSettingsBtn.addEventListener('click', saveSettings);
    }

    if (resetSettingsBtn) {
        resetSettingsBtn.addEventListener('click', resetSettings);
    }

    // Close modal when clicking outside
    const settingsModal = document.getElementById('settingsModal');
    if (settingsModal) {
        settingsModal.addEventListener('click', (e) => {
            if (e.target === settingsModal) {
                closeSettingsModal();
            }
        });
    }
});

// ===== DISPLAY WEATHER DATA =====
function displayWeather(data, forecastData) {
    try {
        const t = translations[currentLanguage];
        
        // Check if this is a nearby location (not exact match)
        const searchedLocation = currentCity;
        const foundLocation = data.name;
        
        // Update city name with helpful info
        if (searchedLocation.toLowerCase() !== foundLocation.toLowerCase() && 
            !searchedLocation.toLowerCase().includes(foundLocation.toLowerCase())) {
            cityName.innerHTML = `
                <div style="display: flex; flex-direction: column; gap: 0.25rem;">
                    <span style="font-size: 2rem; font-weight: 700;">${data.name}, ${data.sys.country}</span>
                    <span style="font-size: 0.9rem; opacity: 0.7; font-weight: 400;">
                        📍 ${t.showingNearest} "${searchedLocation}"
                    </span>
                </div>
            `;
        } else {
            cityName.textContent = `${data.name}, ${data.sys.country}`;
        }
        
        // Update temperature
        temperature.textContent = `${Math.round(data.main.temp)}°`;
        
        // Update weather condition
        weatherCondition.textContent = capitalizeWords(data.weather[0].description);
        
        // Update weather icon
        const iconCode = data.weather[0].icon;
        weatherIcon.src = `${WEATHER_ICON_URL}/${iconCode}@4x.png`;
        weatherIcon.alt = data.weather[0].description;
        
        // Update temperature range
        tempMax.textContent = `↑ ${Math.round(data.main.temp_max)}°`;
        tempMin.textContent = `↓ ${Math.round(data.main.temp_min)}°`;
        
        // Update weather details
        feelsLike.textContent = `${Math.round(data.main.feels_like)}° C`;
        pressure.textContent = `${data.main.pressure} hPa`;
        humidity.textContent = `${data.main.humidity}%`;
        visibility.textContent = `${(data.visibility / 1000).toFixed(1)} km`;
        windSpeed.textContent = `${(data.wind.speed * 3.6).toFixed(1)} km/h`;
        
        // Update sunrise and sunset
        const sunrise = new Date(data.sys.sunrise * 1000);
        const sunset = new Date(data.sys.sunset * 1000);
        sunriseSunset.textContent = `${formatTime(sunrise)} / ${formatTime(sunset)}`;
        
        // Update air quality (simulated)
        const aqiSimulated = Math.floor(Math.random() * 100) + 1;
        aqiValue.textContent = aqiSimulated;
        airQuality.textContent = getAirQualityLabel(aqiSimulated);
        
        // Update UV index (simulated)
        const uvSimulated = Math.floor(Math.random() * 11) + 1;
        uvValue.textContent = uvSimulated;
        uvIndex.textContent = getUVIndexLabel(uvSimulated);
        
        // Update forecast
        if (forecastData) {
            displayForecast(forecastData);
        }
        
        // Show weather content
        weatherContent.classList.remove('hidden');
        weatherContent.classList.add('fade-in');

    } catch (error) {
        console.error('Error displaying weather:', error);
        showError('Error displaying weather data');
    }
}

// ===== DISPLAY FORECAST =====
function displayForecast(data) {
    try {
        forecastContainer.innerHTML = '';
        
        const dailyForecasts = data.list.filter(item => {
            const date = new Date(item.dt * 1000);
            return date.getHours() === 12;
        }).slice(0, 5);

        dailyForecasts.forEach(forecast => {
            const date = new Date(forecast.dt * 1000);
            const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
            const monthDay = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            
            const forecastCard = document.createElement('div');
            forecastCard.className = 'forecast-card';
            forecastCard.innerHTML = `
                <div class="forecast-day">${dayName}</div>
                <div class="forecast-date">${monthDay}</div>
                <div class="forecast-icon">
                    <img src="${WEATHER_ICON_URL}/${forecast.weather[0].icon}@2x.png" alt="${forecast.weather[0].description}">
                </div>
                <div class="forecast-temp">${Math.round(forecast.main.temp_max)}° / ${Math.round(forecast.main.temp_min)}°</div>
            `;
            
            forecastContainer.appendChild(forecastCard);
        });

    } catch (error) {
        console.error('Error displaying forecast:', error);
    }
}

// ===== SEARCH HANDLING =====
async function handleSearch() {
    const location = cityInput.value.trim();
    const t = translations[currentLanguage];
    
    if (!location) {
        showError(t.enterLocation);
        cityInput.focus();
        return;
    }
    
    console.log(`🔍 User searching for: ${location}`);
    await fetchWeather(location);
}

// ===== RECENT SEARCHES =====
function saveToRecentSearches(city) {
    try {
        let searches = JSON.parse(localStorage.getItem('recentSearches')) || [];
        searches = searches.filter(s => s.toLowerCase() !== city.toLowerCase());
        searches.unshift(city);
        searches = searches.slice(0, 5);
        localStorage.setItem('recentSearches', JSON.stringify(searches));
        loadRecentSearchesFromBackend();
    } catch (error) {
        console.error('Error saving recent searches:', error);
    }
}

async function loadRecentSearchesFromBackend() {
    try {
        const searches = await getSearchHistoryFromBackend();
        const t = translations[currentLanguage];
        
        recentSearchesList.innerHTML = '';
        
        if (searches.length === 0) {
            recentSearchesList.innerHTML = `<p style="opacity: 0.6; font-size: 0.9rem; padding: 1rem;">${t.noRecentSearches}</p>`;
            return;
        }
        
        searches.forEach(city => {
            const searchItem = document.createElement('div');
            searchItem.className = 'search-item';
            searchItem.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z" fill="currentColor"/>
                </svg>
                <span>${city}</span>
            `;
            
            searchItem.addEventListener('click', () => {
                fetchWeather(city);
            });
            
            recentSearchesList.appendChild(searchItem);
        });
        
        // Also update localStorage for backward compatibility
        localStorage.setItem('recentSearches', JSON.stringify(searches));
    } catch (error) {
        console.error('Error loading recent searches from backend:', error);
        // Fallback to localStorage
        const searches = JSON.parse(localStorage.getItem('recentSearches')) || [];
        if (searches.length > 0) {
            searches.forEach(city => {
                const searchItem = document.createElement('div');
                searchItem.className = 'search-item';
                searchItem.innerHTML = `
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z" fill="currentColor"/>
                    </svg>
                    <span>${city}</span>
                `;
                searchItem.addEventListener('click', () => fetchWeather(city));
                recentSearchesList.appendChild(searchItem);
            });
        }
    }
}

// ===== AUTO REFRESH =====
function startAutoRefresh() {
    if (autoRefreshInterval) {
        clearInterval(autoRefreshInterval);
    }
    
    refreshCountdown = 60;
    const t = translations[currentLanguage];
    
    autoRefreshInterval = setInterval(() => {
        refreshCountdown--;
        autoRefreshText.textContent = `${t.autoRefresh} ${refreshCountdown}s`;
        
        if (refreshCountdown <= 0) {
            fetchWeather(currentCity);
            refreshCountdown = 60;
        }
    }, 1000);
}

// ===== THEME MANAGEMENT =====
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
}

function loadTheme() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
    }
}

// ===== UI HELPERS =====
function showLoading() {
    loadingSpinner.classList.remove('hidden');
    weatherContent.classList.add('hidden');
}

function hideLoading() {
    loadingSpinner.classList.add('hidden');
}

function showError(message) {
    errorText.textContent = message;
    errorMessage.classList.remove('hidden');
    setTimeout(() => hideError(), 5000);
}

function hideError() {
    errorMessage.classList.add('hidden');
}

function updateDateTime() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    const dateTimeString = now.toLocaleDateString('en-US', options);
    currentDate.textContent = dateTimeString.replace(',', ' •');
}

// ===== UTILITY FUNCTIONS =====
function capitalizeWords(str) {
    return str.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

function formatTime(date) {
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
}

function getAirQualityLabel(aqi) {
    const t = translations[currentLanguage];
    if (aqi <= 50) return t.good;
    if (aqi <= 100) return t.moderate;
    if (aqi <= 150) return t.unhealthySensitive;
    if (aqi <= 200) return t.unhealthy;
    if (aqi <= 300) return t.veryUnhealthy;
    return t.hazardous;
}

function getUVIndexLabel(uv) {
    const t = translations[currentLanguage];
    if (uv <= 2) return t.low;
    if (uv <= 5) return t.moderate;
    if (uv <= 7) return t.high;
    if (uv <= 10) return t.veryHigh;
    return t.extreme;
}

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        cityInput.focus();
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault();
        toggleDarkMode();
    }
});
