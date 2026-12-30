# 🌦️ Weather Website

Type in a city and see its current weather.

This is a small learning project. I'm a computer science student with a Java background, and I'm building it to learn how JavaScript works with data from a real API. It uses plain HTML, CSS and JavaScript, with no frameworks.

> 🚧 **Status:** work in progress

## Features

- [x] Search for a city by name
- [x] Show the current temperature
- [x] Show a message if the input is empty or the city isn't found
- [ ] Show the country, wind speed and weather in words
- [ ] Show a loading message
- [ ] Handle connection and server errors
- [ ] Split the code into modules

## How it works

The weather service only knows coordinates, not city names, so each search sends two requests:

1. **Geocoding API:** city name → latitude and longitude
2. **Forecast API:** latitude and longitude → current weather

## Run it yourself

1. Clone the repository:

   ```bash
   git clone https://github.com/markoBeep/weather-website.git
   ```

2. Open the folder in VS Code.
3. Start `index.html` with the Live Server extension.

You don't need an API key or any packages.

## What I learned so far

- Getting data from an API with `fetch`
- What a promise is, and why `async` functions need `await`
- Telling "city not found" apart from a real error
- Making user input safe to use in a URL

## Credits

Weather data by [Open-Meteo.com](https://open-meteo.com/), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
