const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const statusMessage = document.getElementById("status-message");
const weatherDisplay = document.getElementById("weather-display");

const cityNameEl = document.getElementById("city-name");
const weatherDescEl = document.getElementById("weather-desc");
const temperatureEl = document.getElementById("temperature");
const humidityEl = document.getElementById("humidity");
const windSpeedEl = document.getElementById("wind-speed");

const weatherCodes = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  71: "Slight snow",
  73: "Moderate snow",
  75: "Heavy snow",
  80: "Slight rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  95: "Thunderstorm",
};

async function fetchWeather(city) {
  statusMessage.textContent = "Loading...";
  weatherDisplay.classList.add("hidden");

  try {
    // 1. Convert city name to latitude & longitude
    const geoUrl =
      "https://open-meteo.com" +
      encodeURIComponent(city) +
      "&count=1&language=en&format=json";

    const geoRes = await fetch(geoUrl);
    if (!geoRes.ok) throw new Error("Geocoding service unavailable.");
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("City not found. Please try another name.");
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // 2. Fetch current weather using coordinates
    const weatherUrl =
      "https://open-meteo.com" +
      latitude +
      "&longitude=" +
      longitude +
      "&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m";

    const weatherRes = await fetch(weatherUrl);
    if (!weatherRes.ok) throw new Error("Weather service unavailable.");
    const weatherData = await weatherRes.json();

    const current = weatherData.current;

    // 3. Update UI
    cityNameEl.textContent = `${name}, ${country}`;
    weatherDescEl.textContent =
      weatherCodes[current.weather_code] || "Weather update";
    temperatureEl.textContent = Math.round(current.temperature_2m);
    humidityEl.textContent = `${current.relative_humidity_2m}%`;
    windSpeedEl.textContent = `${current.wind_speed_10m} km/h`;

    statusMessage.textContent = "";
    weatherDisplay.classList.remove("hidden");
  } catch (error) {
    statusMessage.textContent = error.message || "Failed to fetch weather data.";
  }
}

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (city) {
    fetchWeather(city);
  }
});

// Load a default city on startup
fetchWeather("Addis Ababa");

  } catch (error) {
    statusMessage.textContent = error.message || "Failed to fetch weather data.";
  }
}

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (city) {
    fetchWeather(city);
  }
});

// Load a default city on startup
fetchWeather("    // 1. Convert city name to latitude & longitude
    const geoUrl = `https://open-meteo.com{encodeURIComponent(city)}&count=1&language=en&format=json`;
    const geoRes = await fetch(geoUrl);
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("City not found. Please try another name.");
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // 2. Fetch current weather using coordinates
    const weatherUrl = `https://open-meteo.com{latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`;
    const weatherRes = await fetch(weatherUrl);
    const weatherData = await weatherRes.json();
");
