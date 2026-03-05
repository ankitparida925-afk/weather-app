async function getWeather(){

    let city = document.getElementById("city").value;

    let apiKey = "ed75c6faa65b91066f15ee677c2643ce";

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    let response = await fetch(url);

    let data = await response.json();

    document.getElementById("cityName").innerText = data.name;

    document.getElementById("temperature").innerText =
        "Temperature: " + data.main.temp + "°C";

    document.getElementById("description").innerText =
        "Weather: " + data.weather[0].description;
}

 console.log(data); 