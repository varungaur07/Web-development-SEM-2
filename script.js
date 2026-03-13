const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherData = document.getElementById('weather-data');
const historyList = document.getElementById('history-list');
const consoleLog = document.getElementById('console-log');

let searchHistory = [];

searchBtn.addEventListener('click', async () => {
    const city = cityInput.value;
    if (city) {
        consoleLog.innerHTML += `Sync Start: Search for ${city}<br>`;
        await fetchWeather(city);
        addToHistory(city);
        cityInput.value = '';
    }
});

async function fetchWeather(city) {
    consoleLog.innerHTML += `[ASYNC] Start fetching weather for ${city}<br>`;
    // Simulating API call with setTimeout
    await new Promise(resolve => setTimeout(resolve, 1000));
    consoleLog.innerHTML += `[ASYNC] Promise fulfilled (Microtask)<br>`;
    const weather = {
        city: city,
        temp: '21.1°C',
        weather: 'Haze',
        humidity: '52%',
        wind: '5.14 m/s'
    };
    displayWeather(weather);
    consoleLog.innerHTML += `[ASYNC] Data received<br>`;
}

function displayWeather(data) {
    weatherData.innerHTML = `
        <p><strong>City:</strong> ${data.city}</p>
        <p><strong>Temp:</strong> ${data.temp}</p>
        <p><strong>Weather:</strong> ${data.weather}</p>
        <p><strong>Humidity:</strong> ${data.humidity}</p>
        <p><strong>Wind:</strong> ${data.wind}</p>
    `;
}

function addToHistory(city) {
    searchHistory.push(city);
    historyList.innerHTML += `<li>${city}</li>`;
}