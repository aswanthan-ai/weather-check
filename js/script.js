import {API_KEY,API_URL} from "./config.js";

const searchInput=document.querySelector(".search-input");
const searchicon=document.querySelector(".search-icon");
const weathericon=document.querySelector(".weather-icon");
const temperatureEL=document.querySelector(".temperature");
const cityEL=document.querySelector(".City");
const humidetails=document.querySelector(".humi-details span");
const winddetails=document.querySelector(".wind-details span");


async function weathercheck(city) {
    try {
        const response= await fetch(`${API_URL}${city}&appid=${API_KEY}`);
        if(!response.ok) throw new Error("Invaild City Not found..");
        const data=await response.json();
        console.log({data});
        
    } catch (error) {
        
    }
    
}

weathercheck("Germany");