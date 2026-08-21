const countdownTarget = new Date("2026-08-27T14:00:00+02:00");

function countdown(){
 const el=document.querySelector("#countdown");
 let diff=countdownTarget.getTime()-Date.now();
 if(diff<=0){
   el.textContent="00:00:00";
   document.querySelector(".countdown-label").textContent="URLAUB BEGONNEN";
   return;
 }
 const days=Math.floor(diff/86400000); diff%=86400000;
 const hours=Math.floor(diff/3600000); diff%=3600000;
 const minutes=Math.floor(diff/60000); diff%=60000;
 const seconds=Math.floor(diff/1000);
 el.textContent=`${days}T ${String(hours).padStart(2,"0")}:${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;
}

const weatherUrl="https://api.open-meteo.com/v1/forecast?latitude=47.5774&longitude=10.7338&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=temperature_2m_min,temperature_2m_max,precipitation_probability_max&timezone=Europe%2FBerlin&forecast_days=1";
const cams={
 camping:"https://webcam.camping-brunnen.de/",
 tegel:"https://images.bergfex.at/webcams/?format=4&id=9714"
};
const codes={0:["☀️","Klar"],1:["🌤️","Überwiegend klar"],2:["⛅","Teilweise bewölkt"],3:["☁️","Bedeckt"],45:["🌫️","Nebel"],48:["🌫️","Nebel"],51:["🌦️","Leichter Nieselregen"],53:["🌦️","Nieselregen"],55:["🌧️","Starker Nieselregen"],61:["🌦️","Leichter Regen"],63:["🌧️","Regen"],65:["🌧️","Starker Regen"],71:["🌨️","Leichter Schneefall"],73:["🌨️","Schneefall"],75:["❄️","Starker Schneefall"],80:["🌦️","Regenschauer"],81:["🌧️","Regenschauer"],82:["⛈️","Starke Regenschauer"],95:["⛈️","Gewitter"],96:["⛈️","Gewitter mit Hagel"],99:["⛈️","Starkes Gewitter"]};

function clock(){const d=new Date();document.querySelector("#time").textContent=d.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"});document.querySelector("#date").textContent=d.toLocaleDateString("de-DE",{weekday:"long",day:"2-digit",month:"long",year:"numeric"});document.querySelector("#updated").textContent=d.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"});}
async function weather(){try{const r=await fetch(weatherUrl,{cache:"no-store"});const d=await r.json(),c=d.current,day=d.daily,[icon,name]=codes[c.weather_code]||["🌦️","Unbekannt"];document.querySelector("#symbol").textContent=icon;document.querySelector("#condition").textContent=name;document.querySelector("#temp").textContent=Math.round(c.temperature_2m);document.querySelector("#humidity").textContent=Math.round(c.relative_humidity_2m)+" %";document.querySelector("#wind").textContent=Math.round(c.wind_speed_10m);document.querySelector("#rain").textContent=(day.precipitation_probability_max?.[0]??0)+" %";document.querySelector("#range").textContent=Math.round(day.temperature_2m_min[0])+"° / "+Math.round(day.temperature_2m_max[0])+"°";document.querySelector("#weatherTime").textContent=new Date(c.time).toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"});}catch(e){document.querySelector("#condition").textContent="Wetterdaten momentan nicht verfügbar";}}

function loadCams(){const stamp=Date.now();const c=document.querySelector("#campingCam"),t=document.querySelector("#tegelCam");c.src=cams.camping+"?v="+stamp;t.src=cams.tegel+"&v="+stamp;}
document.querySelector("#campingCam").onload=()=>document.querySelector("#campingFallback").style.display="none";
document.querySelector("#tegelCam").onload=()=>document.querySelector("#tegelFallback").style.display="none";
document.querySelector("#campingCam").onerror=()=>document.querySelector("#campingFallback").innerHTML="<strong>Camping-Webcam nicht direkt erreichbar</strong><span>Bitte auf das Bild klicken, um die Original-Webcam zu öffnen.</span>";
document.querySelector("#tegelCam").onerror=()=>document.querySelector("#tegelFallback").innerHTML="<strong>Tegelberg-Webcam nicht direkt erreichbar</strong><span>Bitte auf das Bild klicken, um die Original-Webcam zu öffnen.</span>";
document.querySelector("#refresh").onclick=()=>{loadCams();weather();};
loadCams();weather();clock();countdown();setInterval(clock,1000);setInterval(countdown,1000);setInterval(loadCams,5*60*1000);setInterval(weather,10*60*1000);
