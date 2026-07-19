let searchbox = document.getElementById("search");
let btn = document.getElementById("btn");

let temp = document.getElementById("temp");
let city = document.getElementById("city");
let wind = document.getElementById("wind");
let humidity = document.getElementById("humidity");
let weathericon = document.getElementById("weather-img");

const apiKey = "8f280e1680366960ec3bd5ad27c3895d";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

async function checkWeather(cityName) {

    const response = await fetch(apiUrl + cityName + "&appid=" + apiKey);

    if (response.status == 404) {
        alert("City not found");
        return;
    }

    const data = await response.json();

    console.log(data);
    console.log(data.weather[0].main);

    city.innerHTML = data.name;
    temp.innerHTML = Math.round(data.main.temp) + "°C";
    humidity.innerHTML = data.main.humidity + "%";
    wind.innerHTML = data.wind.speed + " km/h";

    if (data.weather[0].main === "Clouds") {
        weathericon.src = "cloud.png";
    }
    else if (data.weather[0].main === "Clear") {
        weathericon.src = "clear.png";
    }
    else if (data.weather[0].main === "Rain") {
        weathericon.src = "rain.png";
    }
    else if (data.weather[0].main === "Drizzle") {
        weathericon.src = "drizzle.png";
    }
    else if (
        data.weather[0].main === "Mist" ||
        data.weather[0].main === "Haze" ||
        data.weather[0].main === "Fog" ||
        data.weather[0].main === "Smoke"
    ) {
        weathericon.src = "mist.png";
    }
    else if (data.weather[0].main === "Snow") {
        weathericon.src = "snow.png";
    }
}

btn.addEventListener("click", () => {
    checkWeather(searchbox.value);
});

searchbox.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        checkWeather(searchbox.value);
    }
});


checkWeather("Trichy");