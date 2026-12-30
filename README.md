# 🌦️ Weather Website

Type in a city and see its current weather.

This is a small learning project. I'm a computer science student with a Java background, and I'm building it to learn how JavaScript works with data from a real API. It uses plain HTML, CSS and JavaScript, with no frameworks.

> 🚧 **Status:** work in progress

## Features

- [x] Search for a city by name
- [x] Show the current temperature
- [x] Show a message if the input is empty or the city isn't found
- [x] Show the country, wind speed and weather in words
- [x] Show a loading message
- [x] Handle connection and server errors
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

2. Start a local web server in the project folder. If you have Python installed, for example:

   ```bash
   cd weather-website
   python3 -m http.server
   ```

3. Open the address of your server in the browser. For the Python example, that's `http://localhost:8000`.

The project uses JavaScript modules, so opening `index.html` directly won't work. You don't need an API key or any packages.

## What I learned so far

- Getting data from an API with `fetch`
- What a promise is, and why calls to `jasync` functions need `await`
- Telling "city not found" apart from a real error
- Making user input safe to use in a URL
- Handling server errors and connection problems separately
- Why modules need a server to load in a browser 

## Credits

Weather data by [Open-Meteo.com](https://open-meteo.com/), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
