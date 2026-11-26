
const getWeather = async (city) => {
    try {
        // Step 1: Get city coordinates
        cityName.innerHTML = city;

        const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found!");
        }

        const { latitude, longitude, name } = geoData.results[0];

        cityName.innerHTML = name;

        // Step 2: Get weather information
        const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,wind_direction_10m&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto`;

        const weatherResponse = await fetch(weatherURL);
        const weatherData = await weatherResponse.json();

        if (!weatherResponse.ok) {
            throw new Error("Weather data unavailable");
        }

        const current = weatherData.current;
        const daily = weatherData.daily;

        console.log(weatherData);

        // Temperature
        temp.innerHTML = current.temperature_2m;
        temp2.innerHTML = current.temperature_2m;
        feels_like.innerHTML = current.apparent_temperature;

        // Humidity
        humidity.innerHTML = current.relative_humidity_2m;
        humidity2.innerHTML = current.relative_humidity_2m;

        // Min and Max temperature
        min_temp.innerHTML = daily.temperature_2m_min[0];
        max_temp.innerHTML = daily.temperature_2m_max[0];

        // Wind
        wind_speed.innerHTML = current.wind_speed_10m;
        wind_speed2.innerHTML = current.wind_speed_10m;
        wind_degrees.innerHTML = current.wind_direction_10m;

        // Sunrise and Sunset
        sunrise.innerHTML = new Date(daily.sunrise[0])
            .toLocaleTimeString();

        sunset.innerHTML = new Date(daily.sunset[0])
            .toLocaleTimeString();

    } catch (error) {
        console.error("Weather Error:", error);
        alert(error.message);
    }
};

// Search button
submit.addEventListener("click", (e) => {
    e.preventDefault();
    getWeather(city.value);
});

// Default city
getWeather("Bangalore");
