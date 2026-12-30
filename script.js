const cityInput = document.querySelector("#city-input");
const searchButton = document.querySelector(".search-btn");
const messageArea = document.querySelector(".message-area");
const weatherContainer = document.querySelector(".weather-container");
const weatherText = document.querySelectorAll(".weather-containter *");
const weatherCity = document.querySelector(".weather-city");
const weatherCountry = document.querySelector(".weather-country");
const weatherTemperature = document.querySelector(".weather-temperature");
const weatherWindSpeed = document.querySelector(".weather-wind-speed");

async function getCoordinatesFromCityName(name) {

    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.results === undefined) { 
        return null;
    }

    const cityName = data.results[0].name;
    const countryName = data.results[0].country;
    const long = data.results[0].longitude;
    const lat = data.results[0].latitude;

    return { 
        city: cityName,
        country: countryName,
        latitude: lat,
        longitude: long 
    };
}

async function getWeatherFromCoordinates(longitude, latitude) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(latitude)}&longitude=${encodeURIComponent(longitude)}&current=temperature_2m,weather_code,wind_speed_10m`;
    const response = await fetch(url);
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
    
    weatherContainer.classList.add("on");
}

function removeWeatherMessage() {
    weatherText.forEach(element => {
        element.textContent = "";
    })        
}

function clearInput() {
    cityInput.value = "";
}

function isInputNotEmpty(text) {
    return text !== "";
}

function showError(message) {
    messageArea.textContent = message; 
}

function removeError() {
    messageArea.textContent = "";
}


searchButton.addEventListener("click", async (event) => {
    event.preventDefault();
    removeError();
    removeWeatherMessage();

    const trimmedCityInput = cityInput.value.trim();

    if (!isInputNotEmpty(trimmedCityInput)) {
        console.log(cityInput.value);
        showError("Please enter a city");
        return;
    }
    const coordinateObject = await getCoordinatesFromCityName(trimmedCityInput); 
    if (coordinateObject === null) {
        showError("No city found. Please enter another city name");
        return;
    }
    const longitude = coordinateObject.longitude;
    const latitude = coordinateObject.latitude; 

    const weatherObject = await getWeatherFromCoordinates(longitude, latitude);
    
    drawWeather(coordinateObject, weatherObject);

    clearInput();
});