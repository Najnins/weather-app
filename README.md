# Weather App

## Project Description

A responsive Weather App built using HTML, CSS, and JavaScript.
This application allows users to search for a city and retrieve
current weather information using the Open-Meteo API.

The application displays temperature, humidity, wind speed,
and weather conditions with appropriate weather icons.

## Features

- Search weather by city name
- Display city and country name
- Display current temperature in Celsius
- Display humidity percentage
- Display wind speed in km/h
- Dynamic weather icons and descriptions
- Search using the Enter key
- Loading indicator while fetching data
- Prevent duplicate requests during loading
- Error handling for invalid city names
- Input validation for empty searches
- Responsive user interface

## Technologies Used

- **HTML5** - Application structure
- **CSS3** - Styling and responsive design
- **JavaScript (ES6+)** - Application logic and DOM manipulation
- **Fetch API** - HTTP requests
- **Open-Meteo Geocoding API** - City coordinates
- **Open-Meteo Weather API** - Current weather data
- **VS Code** - Development environment
- **Live Server** - Local development and testing

## How It Works

1. The user enters a city name.
2. JavaScript validates the user input.
3. The Geocoding API retrieves the latitude and longitude.
4. The Weather API retrieves current weather information.
5. JavaScript processes the JSON response.
6. Weather codes are converted into icons and descriptions.
7. The DOM is updated with the weather information.

## API Resources

- [Open-Meteo Weather API](https://open-meteo.com/)
- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)

## Installation and Usage

1. Download or clone the project from GitHub.
2. Open the WeatherApp folder in VS Code.
3. Install the Live Server extension if needed.
4. Right-click on index.html.
5. Select Open with Live Server.
6. Enter a city name in the search box.
7. Click Search or press Enter.
8. View the current weather information.

No API key is required for this project.

## Project Structure

```text
WeatherApp/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Future Improvements

- Add a 7-day weather forecast.
- Add Celsius and Fahrenheit conversion.
- Add automatic location detection.
- Add dark mode.
- Add recent search history.
- Add dynamic backgrounds based on weather conditions.
- Improve mobile responsiveness.