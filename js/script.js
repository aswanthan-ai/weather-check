import { API_KEY, API_URL } from "./config.js";

const searchInput = document.querySelector(".search-input");
const searchicon = document.querySelector(".search-icon");
const weathericon = document.querySelector(".we-icon");
const temperatureEL = document.querySelector(".temperature");
const cityEL = document.querySelector(".City");
const humidetails = document.querySelector(".humi-details span");
const winddetails = document.querySelector(".wind-details span");
const locationBtn = document.querySelector(".location-btn");

locationBtn.addEventListener("click", () => {
  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      weatherByLocation(lat, lon);
    },
    (error) => {
      alert("Location access denied");
      console.log(error);
    },
  );
});

async function weatherByLocation(lat, lon) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`,
    );

    if (!response.ok) {
      throw new Error("Unable to get weather data");
    }

    const data = await response.json();

    cityEL.textContent = data.name;
    temperatureEL.textContent = `${Math.round(data.main.temp)}°C`;
    humidetails.textContent = `${data.main.humidity}%`;
    winddetails.textContent = `${data.wind.speed}Km/hr`;
    weathericon.src = getweather(data.clouds.all);
  } catch (error) {
    console.log(error);
  }
}

function getweather(cloud) {
  if (cloud > 50) return "./assest/cloud.webp";
  else if (cloud > 20) return "./assest/dissy.webp";
  else if (cloud > 5) return "./assest/sun.png";
  else return "./assest/sun.png";
}

searchicon.addEventListener("click", () => {
  const input = searchInput.value.trim();
  weathercheck(input);
});

searchInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        searchicon.click();
    }

});

async function weathercheck(city) {
  try {
    const response = await fetch(`${API_URL}${city}&appid=${API_KEY}`);
    if (!response.ok) {
      alert("Invaild City Not found..");
      throw new Error("Invaild Or City Not found..");
    }
    const data = await response.json();
    console.log({ data });

    cityEL.textContent = data.name;
    temperatureEL.textContent = `${Math.round(data.main.temp)}°C`;
    humidetails.textContent = `${data.main.humidity}%`;
    winddetails.textContent = `${data.wind.speed}Km/hr`;
    weathericon.src = getweather(data.clouds.all);
  } catch (error) {
    console.log(error);
  }
}
