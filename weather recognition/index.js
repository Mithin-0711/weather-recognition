const cityInput = document.querySelector(".cityInput");
const apikey = 'add your key';
const weatherForm = document.querySelector(".weatherForm");
const card = document.querySelector(".card");

weatherForm.addEventListener("submit", async event => {
    event.preventDefault();
    const city = cityInput.value;

    if (city) {
        try {
            const weatherData = await getWeatherData(city);
            displayWeatherInfo(weatherData);
        } catch (error) {
            displayError("City not found or error in fetching data.");
        }
    } else {
        displayError("Please enter a city name");
    }
});

async function getWeatherData(city) {
    const apiurl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`; // add units=metric for °C
    const response = await fetch(apiurl);
    if (!response.ok) {
        throw new Error("Could not fetch data");
    }
    return response.json();
}

function displayWeatherInfo(data) {
    const { name: city, main: { temp, humidity }, weather } = data;
    const { description, id } = weather[0]; // FIX: weather is an array

    card.textContent = "";
    card.style.display = "flex";

    const cityDisplay = document.createElement("p");
    cityDisplay.textContent = `City: ${city}`;
    card.appendChild(cityDisplay);

    const tempDisplay = document.createElement("p");
    tempDisplay.textContent = `Temp: ${temp}°C`;
    card.appendChild(tempDisplay);

    const humidityDisplay = document.createElement("p");
    humidityDisplay.textContent = `Humidity: ${humidity}%`;
    card.appendChild(humidityDisplay);

    const descDisplay = document.createElement("p");
    descDisplay.textContent = `Description: ${description}`;
    card.appendChild(descDisplay);

    const weatherEmoji = document.createElement("p");
    weatherEmoji.textContent = getWeatherEmoji(id);
    card.appendChild(weatherEmoji);
}

function getWeatherEmoji(weatherId) {
    switch (true) {
        case (weatherId >= 200 && weatherId < 300):
            return "⚡";
        case (weatherId >= 300 && weatherId < 400):
            return "🌦️";
        case (weatherId >= 500 && weatherId < 600):
            return "🌧️";
        case (weatherId >= 600 && weatherId < 700):
            return "❄️";
        case (weatherId >= 700 && weatherId < 800):
            return "🌫️";
        case (weatherId === 800):
            return "☀️";
        case (weatherId > 800 && weatherId < 900):
            return "☁️";
        default:
            return "🌈";
    }
}

function displayError(message) {
    card.textContent = "";
    card.style.display = "flex";

    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = message;
    errorDisplay.classList.add("errorDisplay");
    card.appendChild(errorDisplay);
}
