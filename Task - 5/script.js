const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");

async function getWeather() {
    const city = cityInput.value.trim();

    if (city === "") {
        message.textContent = "Please enter a city name.";
        return;
    }

    message.textContent = "Loading weather...";
    searchBtn.disabled = true;

    try {
        // Find the city coordinates
        const geoURL =
            "https://geocoding-api.open-meteo.com/v1/search?name=" +
            encodeURIComponent(city) + "&count=1&language=en&format=json";

        const geoResponse = await fetch(geoURL);
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found. Try another city.");
        }

        const place = geoData.results[0];

        // Get weather using latitude and longitude
        const weatherURL =
            "https://api.open-meteo.com/v1/forecast?latitude=" +
            place.latitude +
            "&longitude=" +
            place.longitude +
            "&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m";

        const weatherResponse = await fetch(weatherURL);
        const weatherData = await weatherResponse.json();

        if (!weatherResponse.ok || !weatherData.current) {
            throw new Error("Unable to get weather data.");
        }

        const current = weatherData.current;
        const code = current.weather_code;

        let description = "Unknown";
        let icon = "🌤️";

        if (code === 0) {
            description = "Clear sky";
            icon = current.is_day ? "☀️" : "🌙";
        } else if ([1, 2, 3].includes(code)) {
            description = "Partly cloudy";
            icon = "⛅";
        } else if ([45, 48].includes(code)) {
            description = "Foggy";
            icon = "🌫️";
        } else if ([51, 53, 55, 56, 57].includes(code)) {
            description = "Drizzle";
            icon = "🌦️";
        } else if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
            description = "Rainy";
            icon = "🌧️";
        } else if ([71, 73, 75, 77, 85, 86].includes(code)) {
            description = "Snowy";
            icon = "❄️";
        } else if ([95, 96, 99].includes(code)) {
            description = "Thunderstorm";
            icon = "⛈️";
        }

        document.getElementById("cityName").textContent =
            place.name + (place.country ? ", " + place.country : "");

        document.getElementById("weatherIcon").textContent = icon;

        document.getElementById("temperature").textContent =
            current.temperature_2m + "°C";

        document.getElementById("description").textContent = description;

        document.getElementById("humidity").textContent =
            current.relative_humidity_2m + "%";

        document.getElementById("wind").textContent =
            current.wind_speed_10m + " km/h";

        message.textContent = "";

    } catch (error) {
        message.textContent = error.message;
    } finally {
        searchBtn.disabled = false;
    }
}

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});