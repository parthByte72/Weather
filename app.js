const button = document.getElementById("search-btn");
const input = document.getElementById("city-input");
const cityName = document.getElementById("city-name");
const message = document.getElementById("message");
const result = document.getElementById("result");
const temperature = document.getElementById("temperature");

async function getCoordinates(city) {
  try {
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`,
    );

    if (!response.ok) {
      throw new Error("Unable to catch coordinates");
    }
    const data = await response.json();

    if (!data.results) {
      throw new Error("City not found");
    }

    return {
      name: data.results[0].name,
      latitude: data.results[0].latitude,
      longitude: data.results[0].longitude,
    };
  } catch (error) {
    message.innerText = error.message;
  }
}

async function getRecords(latitude, longitude) {
  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`,
    );

    if (!response.ok) {
      throw new Error("Unable to get Coordinates");
    }

    const data = await response.json();

    if (!data) {
      throw new Error(`Error reading weather of ${city}`);
    }

    // console.log(data.daily.temperature_2m_max);

    return {
      max_temp: data.daily.temperature_2m_max,
      min_temp: data.daily.temperature_2m_min,
    };
  } catch (error) {
    message.innerText = error.message;
  }
}

async function getWeather(latitude, longitude) {
  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m`,
    );

    if (!response.ok) {
      throw new Error("Unable to fetch temperature");
    }
    const data = await response.json();

    if (!data.current) {
      throw new Error(`Error reading Temp of ${city}`);
    }

    return data.current.temperature_2m;
  } catch (error) {
    message.innerText = error.message;
  }
}

button.addEventListener("click", async () => {
  const city = input.value.trim();

  if (!city) {
    message.innerText = "Please enter a city";
    return;
  }

  try {
    message.innerText = "Fetching Data...";

    const place = await getCoordinates(city);
    const temp = await getRecords(place.latitude, place.longitude);

    const ctx = document.getElementById("myChart");

    new Chart(ctx, {
        type: "line",

        data: {
            labels: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            datasets: [{
                label: "Maximum Temperatures",
                data: temp.max_temp,
                borderWidth: 0.5
            },
            {
                label: "Minimum Temperatures",
                data: temp.min_temp,
                borderWidth: 0.5
            }]
        },

        options: {
            responsive: true
        }
    });


    cityName.innerText = place.name;
    temperature.innerText = `Max Temperatures: ${temp.max_temp} °C \n Min Temperatures: ${temp.min_temp}`;

    message.innerText = "";

  } catch (error) {
    message.innerText = error.message;
  }
});
