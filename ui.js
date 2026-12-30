const error = document.querySelector(".error");
const loading = document.querySelector(".loading");
const weatherContainer = document.querySelector(".weather-container");
const weatherCity = document.querySelector(".weather-city");
const weatherCountry = document.querySelector(".weather-country");
const weatherTemperature = document.querySelector(".weather-temperature");
const weatherWindSpeed = document.querySelector(".weather-wind-speed");
const weatherText = document.querySelector(".weather-text");
export const cityInput = document.querySelector("#city-input");

export function drawWeather(coordinateObject, weatherObject) { 
    // show weather on the page on top of the form
    weatherCity.textContent = `City: ${coordinateObject.city}`;
    weatherCountry.textContent = `Country: ${coordinateObject.country}`;
    weatherTemperature.textContent = `Current Temperature: ${weatherObject.temperature} °C`;
    weatherWindSpeed.textContent = `Wind Speed: ${weatherObject.windSpeed} km/h`

    const weatherCode = weatherObject.weatherCode;
    weatherText.textContent = weatherObject.description;
    
    weatherContainer.classList.add("on");
}



export function showLoading() {
    loading.textContent = "Loading...";
}

export function removeLoading() {
    loading.textContent = "";
}

export function removeWeatherMessage() {
    weatherContainer.classList.remove("on");
}

export function clearInput() {
    cityInput.value = "";
}

export function isInputEmpty(text) {
    return text === "";
}

export function showError(message) {
    error.textContent = message; 
}

export function removeError() {
    error.textContent = "";
}