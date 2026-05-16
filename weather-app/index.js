const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const city = document.getElementById("city");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const pressure = document.getElementById("pressure");
const wind = document.getElementById("wind");
const visibility = document.getElementById("visibility");
const wheatherContainer = document.getElementById("wheather-container");

const WEATHER_API_KEY = "39ebe48aa56a4f6f81222003260305";
const API_URL = `https://api.weatherapi.com/v1/forecast.json?key=${WEATHER_API_KEY}&q=London&days=2&aqi=no`

console.log(WEATHER_API_KEY);

async function successCallback(position) {
    try {
        const response = await fetch(
            `http://api.weatherapi.com/v1/forecast.json?key=${WEATHER_API_KEY}&q=${position.coords.latitude},${position.coords.longitude}&days=3&aqi=no`
        ).then((res) => res.json());
        console.log('response: ', response);
        updateHourlyForecast(response.forecast.forecastday[0].hour);
        updateUIWithWeatherData(response);
    } catch (err) {
        console.log("Error fetching city: ", err);
    }
}

// i also need to show next 10 hour weather from the api response, so i need to create function for <!-- i also need to show mornigng to night hour with apple weather like icon weather from the api response, so i need to create function for that and call it in the success callback function with icon -->

function updateHourlyForecast(hourlyData) {
    const hourlyForecastContainer =
        document.getElementById("hourly-forecast");

    hourlyForecastContainer.innerHTML = "";

    const currentHour = new Date().getHours();

    // next 10 future hours
    const next10Hours =
        hourlyData.slice(currentHour, currentHour + 10);

    next10Hours.forEach((hour) => {

        const hourElement =
            document.createElement("div");

        hourElement.classList.add(
            "flex",
            "flex-col",
            "items-center",
            "gap-2",
            "bg-white/20",
            "rounded-xl",
            "p-3",
            "min-w-[80px]"
        );

        hourElement.innerHTML = `
            <p>
                ${new Date(hour.time)
                .toLocaleTimeString([], {
                    hour: "numeric"
                })}
            </p>

            <img
                src="https:${hour.condition.icon}"
                alt="${hour.condition.text}"
                class="w-10 h-10"
            >

            <p>
                ${Math.round(hour.temp_c)}°C
            </p>
        `;

        hourlyForecastContainer
            .appendChild(hourElement);

    });
}



function errorCallback(error) {
    console.log("Error fetching location: ", error);
    // we need to show error message to user and ask them to allow location access
    condition.innerText = "Please allow location access to get weather data for your location.";

}

function errorCallback(error) {
    console.log("Error fetching location: ", error);
    // we need to show error message to user and ask them to allow location access
    condition.innerText = "Please allow location access to get weather data for your location.";
}

async function getLocation() {
    const navigation = navigator.geolocation.getCurrentPosition(
        successCallback,
        errorCallback,
    );
}

searchBtn.addEventListener("click", () => {
    if (searchInput.value) {
        fetchWeatherData(null, null, true);
    }
});


// we can create function for ui change
function updateUIWithWeatherData(data) {
    city.innerText = data.location.name;
    temperature.innerText = `${Math.round(data.current.temp_c)}°C`;
    condition.innerText = data.current.condition.text;
    humidity.innerText = `Humidity: ${data.current.humidity}%`;
    pressure.innerText = `Pressure: ${data.current.pressure_mb} hPa`;
    wind.innerText = `Wind: ${data.current.wind_kph} km/h`;
    visibility.innerText = `Visibility: ${data.current.vis_km} km`;
}

async function fetchWeatherData(lat, lon, isSearch = false) {
    try {
        if (isSearch) {
            const response = await fetch(
                `http://api.weatherapi.com/v1/forecast.json?key=${WEATHER_API_KEY}&q=${searchInput.value}&days=3&aqi=no`
            ).then((res) => res.json());
            // we need to update the UI with the weather data for the searched location
            updateUIWithWeatherData(response);
            updateHourlyForecast(response.forecast.forecastday[0].hour);
            console.log("Weather data: ", response);
            return;
        }
        const response = await fetch(
            `http://api.weatherapi.com/v1/forecast.json?key=${WEATHER_API_KEY}&q=${lat},${lon}&days=3&aqi=no`
        ).then((res) => res.json());
        updateUIWithWeatherData(response);
        updateHourlyForecast(response.forecast.forecastday[0].hour);
        console.log("Weather data: ", response);
    } catch (err) {
        console.log("Error fetching weather data: ", err, wheatherContainer);
        wheatherContainer.innerHTML = "Error fetching weather data. Please try again later.";

    }
}


async function getWeatherForSearch() {
    try {
        const response = await fetch(
            `http://api.weatherapi.com/v1/forecast.json?key=${WEATHER_API_KEY}&q=${searchInput.value}&days=3&aqi=no`
        ).then((res) => res.json());
        console.log("Weather data: ", response);
    } catch (err) {
        console.log("Error fetching weather data: ", err);
    }
}



getLocation();

//demo location get api = https://nominatim.openstreetmap.org/reverse?lat=-37.834&lon=144.9832&format=json
// weather api: https://api.openweathermap.org/data/3.0/onecall?lat=33.44&lon=-94.04&exclude=hourly,daily&appid={API key}
// https://api.openweathermap.org/data/2.5/weather?q=Melbourne&appid=YOUR_API_KEY