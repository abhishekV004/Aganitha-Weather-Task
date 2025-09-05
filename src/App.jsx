import React, { useState } from "react";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    try {
      setError("");
      setWeather(null);

      // Step 1: Get latitude & longitude for city
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
      );
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        setError("❌ City not found!");
        return;
      }

      const { latitude, longitude, name, country } = geoData.results[0];

      // Step 2: Get current weather
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&temperature_unit=celsius`
      );
      const weatherData = await weatherRes.json();

      setWeather({
        ...weatherData.current_weather,
        location: `${name}, ${country}`,
      });
    } catch (err) {
      setError("⚠️ Failed to fetch weather data.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 via-indigo-400 to-purple-500 text-gray-800">
      <div className="bg-white bg-opacity-80 backdrop-blur-md shadow-2xl rounded-2xl p-10 w-96 text-center">
        <h1 className="text-4xl font-extrabold mb-6 text-indigo-700 drop-shadow-md">
          🌤️ Weather Now
        </h1>

        {/* Input + Search */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-1 p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            onClick={fetchWeather}
            className="bg-indigo-600 text-white px-5 py-3 rounded-lg font-semibold shadow-md hover:bg-indigo-700 transition duration-300"
          >
            Search
          </button>
        </div>

        {/* Error */}
        {error && (
          <p className="text-red-600 font-medium mt-2 animate-pulse">{error}</p>
        )}

        {/* Weather Card */}
        {weather && (
          <div className="mt-6 p-6 bg-gradient-to-br from-indigo-100 via-white to-indigo-50 shadow-lg rounded-xl">
            <h2 className="text-lg font-bold mb-2 text-indigo-700">
              📍 {weather.location}
            </h2>
            <p className="text-3xl font-extrabold text-gray-900">
              🌡️ {weather.temperature}&deg;C
            </p>
            <p className="mt-2">💨 Wind: {weather.windspeed} km/h</p>
            <p>⏰ {new Date(weather.time).toLocaleString()}</p>
          </div>
        )}
      </div>
    </div>
  );
}
