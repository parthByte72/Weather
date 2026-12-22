const button = document.getElementById("search-btn");
const input = document.getElementById("city-input");
const cityName = document.getElementById("city-name");
const message = document.getElementById("message");
const result = document.getElementById("result");

async function getCoordinates(city) {
    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
    // console.log(response);
    const data = await response.json();
    console.log(data.results[0].latitude);
    console.log(data.results[0].longitude);

}

button.addEventListener("click", () => {
    const city = input.value.trim(); 

    if(!city) {
        message.innerText = "Please enter a city";
    }
    else {
        cityName.innerText = city;
        message.innerText = "";
        getCoordinates(city);
    }
})
