const button = document.getElementById("search-btn");
const input = document.getElementById("city-input");
const cityName = document.getElementById("city-name");
const message = document.getElementById("message");
const result = document.getElementById("result");
const temperature = document.getElementById("temperature");

async function getCoordinates(city) {
    try{
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);

        if(!response.ok) {
            throw new Error("Unable to catch coordinates");
        }
        const data = await response.json();

        if(!data.results) {
            throw new Error("City not found");
        }

        return {name: data.results[0].name, latitude: data.results[0].latitude, longitude: data.results[0].longitude};
        
    } catch (error) {
        message.innerText = error.message;
    }
    
}

async function getWeather(latitude, longitude) {
    try{
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m`);

        if(!response.ok) {
            throw new Error("Unable to fetch temperature")
        }
        const data = await response.json();

        if(!data.current) {
            throw new Error(`Error reading Temp of ${city}`)
        }

        return data.current.temperature_2m;

    } catch (error) {
        message.innerText = error.message;
    }
}

button.addEventListener("click",async () => {

    const city = input.value.trim(); 

    if(!city) {
        message.innerText = "Please enter a city";
        return;
    }
    
    try {
        message.innerText = "Fetching Data...";

        const place = await getCoordinates(city);
        const temp = await getWeather(place.latitude,place.longitude);
        
        cityName.innerText = place.name;
        temperature.innerText = `${temp} °C`;

        message.innerText = "";
        
    } catch (error) {
        message.innerText = error.message;
    }
})
