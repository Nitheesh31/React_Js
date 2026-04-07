import React, { useState, useEffect } from "react";

const API_KEY = "b43da97386082baceb32ee34aad31a62";

function App() {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("Chennai"); 

  useEffect(() => {
    if (!city) return;

    const fetchWeather = async () => {
      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        setWeather(data);
      } catch (error) {
        console.error("Fetch error:", error);
      }
    };

    fetchWeather();
  }, [city]);

  return (
    <div>
      <h1>Weather App</h1>
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city"
      />
      {weather && (
        <div>
          <h2>{weather.name}</h2>
          <p>Temperature: {weather.main.temp} °C</p>
        </div>
      )}
    </div>
  );
}

export default App;