import { ServerError } from "./ServerError.js";

const weatherCodeMap = {
	"0": "Clear sky",
	"1": "Mainly clear",
	"2": "Partly cloudy",
	"3": "Overcast",
	"45": "Fog",
	"48": "Depositing rime fog",
	"51": "Light drizzle",
	"53": "Moderate drizzle",
	"55": "Dense drizzle",
	"56": "Light freezing drizzle",
	"57": "Dense freezing drizzle",
	"61": "Slight rain",
	"63": "Moderate rain",
	"65": "Heavy rain",
	"66": "Light freezing rain",
	"67": "Heavy freezing rain",
	"71": "Slight snowfall",
	"73": "Moderate snowfall",
	"75": "Heavy snowfall",
	"77": "Snow grains",
	"80": "Slight rain showers",
	"81": "Moderate rain showers",
	"82": "Violent rain showers",
	"85": "Slight snow showers",
	"86": "Heavy snow showers",
	"95": "Thunderstorm",
	"96": "Thunderstorm with slight hail",
	"97": "Heavy thunderstorm",
	"99": "Thunderstorm with heavy hail"
};

const form = document.querySelector("form");
const cityInput = document.querySelector("#city-input");
const searchButton = document.querySelector(".search-btn");
const error = document.querySelector(".error");
const loading = document.querySelector(".loading");
const weatherContainer = document.querySelector(".weather-container");
const weatherCity = document.querySelector(".weather-city");
const weatherCountry = document.querySelector(".weather-country");
const weatherTemperature = document.querySelector(".weather-temperature");
const weatherWindSpeed = document.querySelector(".weather-wind-speed");
const weatherText = document.querySelector(".weather-text");

async function getCoordinatesFromCityName(name) {

    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}`;

    const response = await fetch(url);
    if (!response.ok) {
        throw new ServerError();
    }
    const data = await response.json();

    if (data.results === undefined) { 
        return null;
    }

    const results = data.results[0];

    const cityName = results.name;
    const countryName = results.country;
    const long = results.longitude;
    const lat = results.latitude;

    return { 
        city: cityName,
        country: countryName,
        latitude: lat,
        longitude: long 
    };
}

async function getWeatherFromCoordinates(latitude, longitude) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(latitude)}&longitude=${encodeURIComponent(longitude)}&current=temperature_2m,weather_code,wind_speed_10m`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new ServerError();
    }
    const data = await response.json();

    return {
        weatherCode: data.current.weather_code,
        temperature: data.current.temperature_2m,
        windSpeed: data.current.wind_speed_10m
    }

}

function drawWeather(coordinateObject, weatherObject) { 
    // show weather on the page on top of the form
    weatherCity.textContent = `City: ${coordinateObject.city}`;
    weatherCountry.textContent = `Country: ${coordinateObject.country}`;
    weatherTemperature.textContent = `Current Temperature: ${weatherObject.temperature} °C`;
    weatherWindSpeed.textContent = `Wind Speed: ${weatherObject.windSpeed} km/h`

    const weatherCode = weatherObject.weatherCode;
    weatherText.textContent = getTextFromWeatherCode(weatherCode);
    
    weatherContainer.classList.add("on");
}

function getTextFromWeatherCode(code) {
    const text = weatherCodeMap[code];
    if (text === undefined) {
        return "Unknown weather";
    }
    return text;
}

function showLoading() {
    loading.textContent = "Loading...";
}

function removeLoading() {
    loading.textContent = "";
}

function removeWeatherMessage() {
    weatherContainer.classList.remove("on");
}

function clearInput() {
    cityInput.value = "";
}

function isInputEmpty(text) {
    return text === "";
}

function showError(message) {
    error.textContent = message; 
}

function removeError() {
    error.textContent = "";
}


form.addEventListener("submit", async (event) => {
    event.preventDefault();
    removeError();
    removeWeatherMessage();

    try {
        const trimmedCityInput = cityInput.value.trim();

        if (isInputEmpty(trimmedCityInput)) {
            showError("Please enter a city");
            return;
        }

        showLoading();
        const coordinateObject = await getCoordinatesFromCityName(trimmedCityInput); 
        if (coordinateObject === null) {
            showError("No city found. Please enter another city name");
            return;
        }
        const longitude = coordinateObject.longitude;
        const latitude = coordinateObject.latitude; 

        const weatherObject = await getWeatherFromCoordinates(latitude, longitude);
        
        drawWeather(coordinateObject, weatherObject);

    } catch (error) {
        if (error instanceof ServerError) {
            console.error("The weather service has a problem. Please try again later!");
            showError("The weather service has a problem. Please try again later!");
            return;
        }
        console.error("The weather could not be loaded. Check your internet connection and try again!")
        showError("The weather could not be loaded. Check your internet connection and try again!");
    } finally {
        removeLoading();
    }
    
    clearInput();

});