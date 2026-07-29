const apikey="acf7e323ea4961c8b294085d924f6121"
const apiurl="https://api.openweathermap.org/data/2.5/weather?units=metric&q="

let input=document.querySelector(".search input")
let  btn=document.querySelector(".search button")
    let img=document.querySelector(".image")

async function chechwheather(city) {
    const response =await fetch(apiurl +city+`&appid=${apikey}`);
    const data=await response.json();

    console.log(data)
    document.querySelector(".city").innerHTML=data.name;
    document.querySelector(".temp").innerHTML=data.main.temp+"°C";
    document.querySelector(".humid").innerHTML=data.main.humidity+"%";
    document.querySelector(".wind").innerHTML=data.wind.speed+" km/h";


    if(data.weather[0].main=="Clear"){
        img.src="clear.png"
    }else if(data.weather[0].main=="Clouds"){
         img.src="clouds.png"
    }else if(data.weather[0].main=="Mist"){
    img.src="mist.png"
    }else if(data.weather[0].main=="Rain"){
    img.src="rain.png"
    }else if(data.weather[0].main=="Drizzle"){
    img.src="drizzle.png"
    }

}



btn.addEventListener("click",()=>{
    chechwheather(input.value);
    // console.log("hello")
})

