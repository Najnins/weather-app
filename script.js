function getWeatherCondition(code) {

    if (code === 0) {
        return { icon: "☀️", text: "Clear Sky" };
    }
    else if (code === 1 || code === 2) {
        return { icon: "🌤️", text: "Partly Cloudy" };
    }
    else if (code === 3) {
        return { icon: "☁️", text: "Overcast" };
    }
    else if (code === 71) {
        return { icon: "❄️", text: "Light Snow" };
    }
    else if (code === 73) {
        return { icon: "🌨️", text: "Moderate Snow" };
    }
    else if (code === 75) {
        return { icon: "🌨️", text: "Heavy Snow" };
    }
    else if (code === 61 || code === 63 || code === 65) {
        return { icon: "🌧️", text: "Rain" };
    }
    else if (code === 45 || code === 48) {
        return { icon: "🌫️", text: "Fog" };
    }
    else if (code === 95 || code === 96 || code === 99) {
        return { icon: "⛈️", text: "Thunderstorm" };
    }
    else {
        return { icon: "🌡️", text: "Other Weather" };
    }

}
    async function getWeather() {

    // Step 1: Get city name from input
    const city = document.getElementById("cityInput").value.trim();

    const errorMessage = document.getElementById("errorMessage");
    const loadingMessage = document.getElementById("loadingMessage");

    const searchBtn = document.getElementById("searchBtn");
    const weatherResult = document.getElementById("weatherResult");
    errorMessage.textContent = "";

    weatherResult.style.display = "none";

    if (city === "") {
        errorMessage.textContent = "Please enter a city name";
        return;
    }

    loadingMessage.style.display = "block";
    searchBtn.disabled = true;



    searchBtn.textContent = "Searching...";
    try {

        // Step 2: Geocoding API
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;

        const geoResponse = await fetch(geoUrl);

        if (!geoResponse.ok) {
            throw new Error("Geocoding request failed.");
        }

        const geoData = await geoResponse.json();

        //  console.log("Geocoding Data:", geoData);

        // Step 3: Check if city exists
        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found.");
        }

        // Step 4: Extract coordinates
        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;

        // Step 5: Weather API
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;

        const weatherResponse = await fetch(weatherUrl);

        if (!weatherResponse.ok) {
            throw new Error("Weather request failed.");
        }

        const weatherData = await weatherResponse.json();

        //  console.log("Weather Data:", weatherData);
        const weatherCode = weatherData.current.weather_code;

        //console.log("Weather Code:", weatherCode);
        const condition = getWeatherCondition(
            weatherData.current.weather_code
        );

        // console.log("Weather Condition:", condition);
        document.getElementById("weatherIcon").textContent =
            condition.icon;

        document.getElementById("weatherDescription").textContent =
            condition.text;

        // Step 6: Display weather information
        document.getElementById("cityName").textContent =
            location.name + ", " + location.country;

        document.getElementById("temperature").textContent =
            "Temperature: " + weatherData.current.temperature_2m + " °C";

        document.getElementById("humidity").textContent =
            "Humidity: " + weatherData.current.relative_humidity_2m + " %";

        document.getElementById("windSpeed").textContent =
            "Wind Speed: " + weatherData.current.wind_speed_10m + " km/h";
            weatherResult.style.display = "block";

    } catch (error) {

        errorMessage.textContent = error.message;

        console.error(error);

    } finally {

        loadingMessage.style.display = "none";

        searchBtn.disabled = false;

        searchBtn.textContent = "Search";

    }
}

// Step 7: Connect Search button to function
     document.getElementById("searchBtn")
    .addEventListener("click", getWeather);
 
    document.getElementById("cityInput")
    .addEventListener("keydown", function (event) {

        if (event.key === "Enter" && !document.getElementById("searchBtn").disabled) {
            getWeather();
        }

    });