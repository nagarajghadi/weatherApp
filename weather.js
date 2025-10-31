const apiKey = "3d5f1fa0b9242919e7b1dd976c0f45d2";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function search(city) {
  const response = await fetch(`${apiUrl}&q=${city}&appid=${apiKey}`);

  if (response.status == 404) {
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "none";
  } else {
    const data = await response.json();
    console.log(data);
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML =
      Math.round(data.main.temp) + "°c";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";
   document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
  }
}

searchBtn.addEventListener("click", () => {
  search(searchBox.value);
});
 // if(data.weather[0].main == "Clouds"){
    //   weatherIcon.src = './cloud.png'
    // }else if(data.weather[0].main == "Rain"){
    //   weatherIcon.src = './heavy-rain.png'
    // }else if(data.weather[0].main == 'Clear')
