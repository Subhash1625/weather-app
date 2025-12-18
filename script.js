async function getWeather() {
    const city = document.getElementById('cityInput').value.trim();
    if (!city) return showError('Please enter a city name');

    try {
        const response = await fetch(`${API_URL}?key=${API_KEY}&q=${city}`);
        const data = await response.json();

        if (data.error) {
            showError(data.error.message);
            return;
        }

        document.getElementById('error').textContent = '';
        document.getElementById('weatherInfo').style.display = 'block';

        document.getElementById('city').textContent = data.location.name;
        document.getElementById('temp').textContent = `${data.current.temp_c}°C`;
        document.getElementById('description').textContent =
            data.current.condition.text;
        document.getElementById('humidity').textContent =
            `${data.current.humidity}%`;
        document.getElementById('wind').textContent =
            `${data.current.wind_kph} km/h`;
        document.getElementById('pressure').textContent =
            `${data.current.pressure_mb} mb`;

    } catch (error) {
        showError('Failed to fetch weather data');
    }
}

function showError(message) {
    document.getElementById('error').textContent = message;
    document.getElementById('weatherInfo').style.display = 'none';
}

document.getElementById('cityInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        getWeather();
    }
});


