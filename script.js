// =====================
// SELECT ELEMENTS
// =====================
const cityInput = document.querySelector(".city-input");
const searchBtn = document.querySelector(".search-button");

const weatherInfo = document.querySelector(".weather-info");
const searchMsg = document.querySelector(".search-city-msg");

const cityName = document.querySelector(".city-name");
const dateEl = document.querySelector(".date");
const temperature = document.querySelector(".temperature");
const description = document.querySelector(".weather-description");
const humidityValue = document.querySelector(".humidity-value");
const windValue = document.querySelector(".wind-value");
const weatherIcon = document.querySelector(".weather-icon");

// =====================
// API KEY
// =====================
const apiKey = "8f203ed216014939f54a14d7569d7f13";


// =====================
// EVENT LISTENERS
// =====================
searchBtn.addEventListener("click", searchWeather);

cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchWeather();
  }
});

// =====================
// MAIN FUNCTION
// =====================
function searchWeather() {
  const city = cityInput.value.trim();

  if (city === "") return;

  fetchWeather(city);
  cityInput.value = "";
  cityInput.blur();
}

// =====================
// FETCH WEATHER DATA
// =====================
async function fetchWeather(city) {
  try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    updateUI(data);
  } catch (error) {
    console.error("Error fetching weather data:", error);
    weatherInfo.style.display = "none";
    searchMsg.style.display = "block";
    searchMsg.querySelector(".message-heading").textContent = "City Not Found";
    searchMsg.querySelector(".message-txt").textContent =
      "Please enter a valid city name.";
  }
}

// =====================
// UPDATE UI
// =====================
function updateUI(data) {
  weatherInfo.style.display = "block";
  searchMsg.style.display = "none";

  cityName.textContent = data.name;
  temperature.textContent = Math.round(data.main.temp) + "°C";
  description.textContent = data.weather[0].description;
  humidityValue.textContent = data.main.humidity + "%";
  windValue.textContent = (data.wind.speed * 3.6).toFixed(1) + " km/h";

  dateEl.textContent = formatDate(new Date());
  updateWeatherIcon(data.weather[0].main);
  console.log(data);
}

// =====================
// DATE FORMAT
// =====================
function formatDate(date) {
  const options = { weekday: "short", day: "2-digit", month: "short" };
  return date.toLocaleDateString("en-US", options);
}

// =====================
// WEATHER ICONS
// =====================
function updateWeatherIcon(condition) {
  let iconPath = "";
  if (condition === "Clear") {
    iconPath = "assests/clear.svg";
  } else if (condition === "Rain") {
    iconPath = "assests/rain.svg";
  } else if (condition === "Snow") {
    iconPath = "assests/snow.svg";
  } else if (condition === "Thunderstorm") {
    iconPath = "assests/thunderstorm.svg";
  } else if (condition === "Drizzle") {
    iconPath = "assests/drizzle.svg";
  } else if (condition === "Mist" || condition === "Fog" || condition === "Haze") {
    iconPath = "assests/atmosphere.svg";
  } else {
    iconPath = "assests/clouds.svg";
  }
  weatherIcon.src = iconPath;
}


