import {getCoordinatesFromCityName, getWeatherFromCoordinates, ServerError} from "./api.js";
import {isInputEmpty, removeError, removeWeatherMessage, showError, showLoading, drawWeather, removeLoading, clearInput, cityInput} from "./ui.js";

const form = document.querySelector("form");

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
        clearInput();
        
    } catch (error) {
        if (error instanceof ServerError) {
            console.error(error.message);
            showError("The weather service has a problem. Please try again later!");
            return;
        }
        console.error(error.message)
        showError("The weather could not be loaded. Check your internet connection and try again!");
    } finally {
        removeLoading();
    }
});