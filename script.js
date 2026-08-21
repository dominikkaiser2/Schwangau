const sources=[
"https://www.wetter.com/deutschland/schwangau/DE0009661.html",
"https://www.camping-brunnen.de/webcam",
"https://www.bergfex.de/tegelberg-ostallgaeu/webcams/c1449/"
];
const frames=[...document.querySelectorAll("iframe")];

function updateClock(){
 const d=new Date();
 document.querySelector("#clock").textContent=d.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"});
 document.querySelector("#date").textContent=d.toLocaleDateString("de-DE",{weekday:"long",day:"2-digit",month:"long",year:"numeric"});
 document.querySelector("#updated").textContent=d.toLocaleTimeString("de-DE");
}
function refresh(){
 frames.forEach((f,i)=>{
   const base=sources[i];
   f.src=base+(base.includes("?")?"&":"?")+"_refresh="+Date.now();
 });
 updateClock();
}
document.querySelector("#refresh").addEventListener("click",refresh);
setInterval(updateClock,1000);
setInterval(refresh,5*60*1000);
updateClock();
