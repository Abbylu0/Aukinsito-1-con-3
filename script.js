const password = document.getElementById("password");
const unlockBtn = document.getElementById("unlockBtn");
const togglePassword = document.getElementById("togglePassword");

const lockScreen = document.getElementById("lockScreen");
const questionScreen = document.getElementById("questionScreen");
const moonScreen = document.getElementById("moonScreen");
const letterScreen = document.getElementById("letterScreen");

const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

const moon = document.getElementById("moon");

const backMoon =
document.getElementById("backMoon");

/* OJITO */

togglePassword.addEventListener("click",()=>{

if(password.type==="password"){
password.type="text";
}else{
password.type="password";
}

});

/* CLAVE */

unlockBtn.addEventListener("click",()=>{

if(password.value==="200326"){

lockScreen.classList.remove("active");
questionScreen.classList.add("active");

}else{

alert("Esa no es nuestra fecha 💗");

}

});

/* BOTON NO */

let noClicks = 0;

noBtn.addEventListener("click",()=>{

noClicks++;

if(noClicks===1){

noBtn.innerText="¿Seguro que sí?";

}
else if(noClicks===2){

noBtn.innerText="¡Es un sí!";

}
else{

questionScreen.classList.remove("active");
moonScreen.classList.add("active");

}

});

/* BOTON SI */

yesBtn.addEventListener("click",()=>{

questionScreen.classList.remove("active");
moonScreen.classList.add("active");

});

/* LUNA */

moon.addEventListener("click",()=>{

moon.style.transition="2s";

moon.style.transform="scale(1.4)";

moon.style.boxShadow=
"0 0 150px white, 0 0 350px #fff8d6";

setTimeout(()=>{

moonScreen.classList.remove("active");
letterScreen.classList.add("active");

},1800);

});

/* VOLVER A LA LUNA */

if(backMoon){

backMoon.addEventListener("click",()=>{

letterScreen.classList.remove("active");
moonScreen.classList.add("active");

});

}

/* ESTRELLAS LUNA */

function createStars(){

const starsContainer =
document.querySelector(".stars");

for(let i=0;i<800;i++){

const star =
document.createElement("div");

star.classList.add("star");

const size =
Math.random()*4;

star.style.width =
size+"px";

star.style.height =
size+"px";

star.style.left =
Math.random()*100+"%";

star.style.top =
Math.random()*100+"%";

star.style.animationDelay =
Math.random()*3+"s";

starsContainer.appendChild(star);

}

}

createStars();

/* ESTRELLAS CARTA */

const bg =
document.querySelector(".space-background");

for(let i=0;i<1200;i++){

const star =
document.createElement("div");

star.style.position="absolute";

star.style.width=
Math.random()*3+"px";

star.style.height=
star.style.width;

star.style.background="white";

star.style.borderRadius="50%";

star.style.left=
Math.random()*100+"%";

star.style.top=
Math.random()*100+"%";

star.style.opacity=
Math.random();

star.style.animation=
"twinkle 2s infinite";

bg.appendChild(star);

}

/* LLUVIA CORAZONES Y CONEJOS */

const rain =
document.getElementById("rain");

function createRain(){

const item =
document.createElement("div");

item.classList.add("falling");

item.innerHTML =
Math.random()>0.5 ? "💗" : "🐰";

item.style.left=
Math.random()*100+"%";

item.style.animationDuration=
(5+Math.random()*6)+"s";

rain.appendChild(item);

setTimeout(()=>{

item.remove();

},10000);

}

setInterval(createRain,300);

/* LLUVIA CONEJITOS PREGUNTA */

const bunnyRain =
document.getElementById("bunnyRain");

if(bunnyRain){

function createBunny(){

const bunny =
document.createElement("div");

bunny.classList.add("falling");

bunny.innerHTML="🐰";

bunny.style.left=
Math.random()*100+"%";

bunny.style.animationDuration=
(4+Math.random()*4)+"s";

bunnyRain.appendChild(bunny);

setTimeout(()=>{

bunny.remove();

},8000);

}

setInterval(createBunny,400);

}