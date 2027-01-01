let cityInput = document.getElementById("cityInput");
let searchBtn = document.getElementById("searchBtn");

let cityName = document.getElementById("cityName");
let temperature = document.getElementById("temperature");
let description = document.getElementById("description");
let humidity = document.getElementById("humidity");

searchBtn.addEventListener("click", function () {
  let city = cityInput.value.trim();

  if (city === "") {
    alert("Please enter a city name!");
    return;
  }

  cityName.innerText = city;
  temperature.innerText = "Temperature: 30 °C";
  description.innerText = "Weather: Sunny";
  humidity.innerText = "Humidity: 45%";
});
