// let apiKey = '97f3adcbe290ec5c8a872f4fb095ed74'
// function getWeather() {
//     let input = document.getElementById('city').ariaValueMax.trim();
//     if(!city) return alert('Enter Your City Name');
//     fetch(`https://openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
//     .then(response => response.json())
//     .then(data => {
//         document.getElementById('result')
//     })
// }


const apiKey = "15441a22117d19fb009b29bf57cc6873";

function getWeather() {
  let city = document.getElementById("city").value;

  if (!city) return alert("Enter city name!");

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(response => response.json())
    .then(data => {
      document.getElementById("result").innerHTML =
        data.cod != 200 ? "❌ City not found" :
        `<h3>${data.name}</h3>
         🌡 ${data.main.temp}°C <br>
         💧 ${data.main.humidity}% <br>
         🌍 ${data.weather[0].main}`;
    });
}