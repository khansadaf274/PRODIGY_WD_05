const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const temperature = document.getElementById("temperature");
const cityName = document.getElementById("cityName");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

const weatherImage = document.getElementById("weatherImage");
const weatherDescription = document.getElementById("weatherDescription");
const errorMessage = document.getElementById("errorMessage");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city === "") {
        errorMessage.innerText = "Please enter a city name.";
        return;
    }
    getWeather(city);
});

cityInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        const city = cityInput.value.trim();

        if (city === "") {
            errorMessage.innerText = "Please enter a city name.";
            return;
        }
        getWeather(city);
    }
});

async function getWeather(city) {
    try {
        errorMessage.innerText = "Loading...";
        const locationResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );

        if (!locationResponse.ok) {
            throw new Error("Location API error");
        }
        const locationData = await locationResponse.json();

        if (!locationData.results || locationData.results.length === 0) {
            errorMessage.innerText = "City not found. Please try another city.";
            return;
        }
        const location = locationData.results[0];
        const latitude = location.latitude;
        const longitude = location.longitude;
        const actualCity = location.name;
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`
        );

        if (!weatherResponse.ok) {
            throw new Error("Weather API error");
        }
        const weatherData = await weatherResponse.json();
        if (!weatherData.current) {
            throw new Error("Weather data unavailable");
        }
        const current = weatherData.current;
        temperature.innerText = Math.round(current.temperature_2m);

        cityName.innerText = actualCity;
        humidity.innerText = current.relative_humidity_2m;
        wind.innerText = current.wind_speed_10m.toFixed(2);

        const code = current.weather_code;

        weatherDescription.innerText = getWeatherDescription(code);
        weatherImage.src = getWeatherImage(code);
        errorMessage.innerText = "";

    } catch (error) {
        console.error("Weather Error:", error);
        errorMessage.innerText = "Unable to get weather. Please try again.";
    }
}
function getWeatherDescription(code) {
    if (code === 0) {
        return "Clear Sky";
    }
    if (code === 1 || code === 2 || code === 3) {
        return "Cloudy";
    }
    if (code === 45 || code === 48) {
        return "Mist";
    }
    if (code >= 51 && code <= 57) {
        return "Drizzle";
    }
    if (code >= 61 && code <= 67) {
        return "Rain";
    }
    if (code >= 71 && code <= 77) {
        return "Snow";
    }
    if (code >= 80 && code <= 82) {
        return "Rain Showers";
    }
    if (code >= 95 && code <= 99) {
        return "Thunderstorm";
    }
    return "Weather";
}
function getWeatherImage(code) {
    if (code === 0) {
        return "image/clear.png";
    }
    if (code === 1 || code === 2 || code === 3) {
        return "image/clouds.png";
    }
    if (code === 45 || code === 48) {
        return "image/mist.png";
    }
    if (code >= 51 && code <= 57) {
        return "image/drizzle.png";
    }
    if (code >= 61 && code <= 67) {
        return "image/rain.png";
    }
    if (code >= 71 && code <= 77) {
        return "image/snow.png";
    }
    if (code >= 80 && code <= 82) {
        return "image/rain.png";
    }
    if (code >= 95 && code <= 99) {
        return "image/rain.png";
    }
    return "image/clouds.png";
}
getWeather("Mumbai");