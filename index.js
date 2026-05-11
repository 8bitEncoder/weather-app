//Weather app
const weatherForm = document.querySelector('.weatherForm');
const cityInput = document.querySelector('.cityInput');
const card = document.querySelector('.card');
const APIKEY = '9d30993866d6d5ffbb9844e6ff1a5bbd';

weatherForm.addEventListener('submit', async event => {

    event.preventDefault(); //Stop the default behaviour which is reload the page
    
    const city = cityInput.value;

    if (city) {
        try {

            const weatherData = await getWeatherData(city);     //await get the weather data means do something else in the mean time
            displayWeatherInfo(weatherData);

        } catch (error) {
            console.error(error);
            displayError(error);
        }
    } else {
        displayError("Please enter a city");
    }

});

async function getWeatherData (city) {
    const APIURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKEY}`;
    const response = await fetch(APIURL);   //fetch the data using our url from the open weather backend server
    if (!response.ok) {
        throw new Error ("Could not fetch weather data");
    }

    return await response.json();
}

function displayWeatherInfo (data) {
    const { name : city, 
            main : {temp, humidity}, 
            weather : [{description, id}]} = data;  //using obj deconstructor to access the data

    card.textContent = "";
    card.style.display = 'flex';

    /*Rebuilding the html page dynamically*/
    const cityDisplay = document.createElement('h1');  
    const tempDisplay = document.createElement('p');
    const humidityDisplay = document.createElement('p');
    const descDisplay = document.createElement('p');
    const emojiDisplay = document.createElement('p');

    cityDisplay.textContent = city;
    cityDisplay.classList.add('cityDisplay');

    tempDisplay.textContent = `${(temp - 273.15).toFixed(1)}° C`;
    tempDisplay.classList.add('tempDisplay');
    
    humidityDisplay.textContent = `Humidity : ${humidity}%`;
    humidityDisplay.classList.add('humidityDisplay');
    
    descDisplay.textContent = `${description}`;
    descDisplay.classList.add('descDisplay');

    emojiDisplay.textContent = getWeatherEmoji(id);
    emojiDisplay.classList.add('emojiDisplay');

    /*Adding all the nodes to the html*/
    card.appendChild(cityDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(humidityDisplay);
    card.appendChild(descDisplay);
    card.appendChild(emojiDisplay);
}

function getWeatherEmoji (weatherID) {

    switch(true) {
        case (weatherID >= 200 && weatherID < 300) :
            return "⛈️";
        case (weatherID >= 300 && weatherID < 400) :
            return "🌧️";
        case (weatherID >= 500 && weatherID < 600) :
            return "🌧️";
        case (weatherID >= 600 && weatherID < 700) :
            return "🌨️";
        case (weatherID >= 700 && weatherID < 800) :
            return "🌫️";
        case (weatherID === 800) :
            return "☀️";
        case (weatherID >= 801 && weatherID < 810) :
            return "☁️";
        default :
            return "❓";
    }

}

function displayError (message) {
    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = message;
    errorDisplay.classList.add('errorDisplay')
    card.textContent = "";
    card.style.display = 'flex';
    card.appendChild(errorDisplay);
}