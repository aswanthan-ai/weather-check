import {API_KEY,API_URL} from "./config.js";

const searchInput=document.querySelector(".search-input");
const searchicon=document.querySelector(".search-icon");
const weathericon=document.querySelector(".we-icon");
const temperatureEL=document.querySelector(".temperature");
const cityEL=document.querySelector(".City");
const humidetails=document.querySelector(".humi-details span");
const winddetails=document.querySelector(".wind-details span");


function getweather(cloud){
    if(cloud>50)
        return "./assest/cloud.webp";
    else if(cloud>20)
        return "./assest/dissy.webp";
    else if(cloud>5)
        return "./assest/sun.png";
    else
        return "./assest/sun.png";
}

searchicon.addEventListener("click",() => {
    const input=searchInput.value.trim();
    weathercheck(input);
})

async function weathercheck(city) {
    try {
        const response= await fetch(`${API_URL}${city}&appid=${API_KEY}`);
        if(!response.ok) {
            alert("Invaild City Not found..");
            throw new Error("Invaild Or City Not found..");
        }
        const data=await response.json();
        console.log({data});
        
        cityEL.textContent=data.name;
        temperatureEL.textContent=`${Math.round(data.main.temp)}°C`;
        humidetails.textContent=`${data.main.humidity}%`;
        winddetails.textContent=`${data.wind.speed}Km/hr`;
        weathericon.src=getweather(data.clouds.all);

    } catch (error) {
        console.log(error);
    }
    
}

