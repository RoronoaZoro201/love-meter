const button = document.getElementById("calculateBtn");

const loadingContainer = document.getElementById("loadingContainer");

const resultContainer = document.getElementById("resultContainer");

const loadingText = document.getElementById("loadingText");

const progress = document.getElementById("progress");

const loveResult = document.getElementById("loveResult");

const resultMessage = document.getElementById("resultMessage");

const messages = [

"Reading Destiny... ❤️",

"Checking Chemistry... 💕",

"Scanning Hearts... 💖",

"Analyzing Compatibility... 💘",

"Consulting Cupid... 🏹",

"Final Calculation... 💝"

];
let currentName1 = "";
let currentName2 = "";

button.onclick = function(){
    
    currentName1 = document.getElementById("name1").value.trim();
currentName2 = document.getElementById("name2").value.trim();
    const first=document.getElementById("name1").value.trim();

const second=document.getElementById("name2").value.trim();

if(first===""||second===""){

alert("Please enter both names ❤️");

return;

}

loadingContainer.classList.remove("hidden");

resultContainer.classList.add("hidden");

button.disabled=true;

let percent=0;

let step=0;

const interval=setInterval(()=>{

percent+=2;

progress.style.width=percent+"%";

if(percent%20===0){

loadingText.innerHTML=messages[step];

step++;

}

if(percent>=100){

clearInterval(interval);

showResult();

}

},80);

}

function showResult(){

loadingContainer.classList.add("hidden");

resultContainer.classList.remove("hidden");

const name1 = document.getElementById("name1").value.trim().toLowerCase();
const name2 = document.getElementById("name2").value.trim().toLowerCase();
document.getElementById("resultNames").innerHTML=

name1+" ❤️ "+name2;

let final = calculateLove(name1,name2);

let count=0;

const counter=setInterval(()=>{

loveResult.innerHTML=count+"%";

count++;

if(count>=final){

clearInterval(counter);
createExplosion();
showMessage(final);
saveResult(currentName1, currentName2, final);

button.disabled=false;

progress.style.width="0%";

}

},25);


}

function showMessage(score){
    if(score>=90){

confetti({

particleCount:250,

spread:180,

origin:{y:.6}

});

}

if(score>=90){
    

resultMessage.innerHTML="💍 Soulmates Found!";

}

else if(score>=75){

resultMessage.innerHTML="💕 Perfect Match!";

}

else if(score>=50){

resultMessage.innerHTML="😊 Looking Good!";

}

else if(score>=30){

resultMessage.innerHTML="😅 Needs More Effort";

}

else{

resultMessage.innerHTML=

"💔 Better Stay Friends<br><br>😭";

}

}function calculateLove(name1, name2) {

    const secretCouples = [

    ["hari","sumithraa"],

    ["harivardhan","sumithraa"],

    ["hari vardhan","sumithraa"]

];

for (let pair of secretCouples){

    if(
        (name1===pair[0] && name2===pair[1]) ||
        (name1===pair[1] && name2===pair[0])
    ){

        return 101;

    }

}

    // Convert to lowercase for comparison
    name1 = name1.toLowerCase().trim();
    name2 = name2.toLowerCase().trim();

    // ===== YOUR SPECIAL RULES =====

    const myNames = [
        "harivardhan",
        "hari",
        "hari vardhan"
    ];

    // If either person entered your name
    if (myNames.includes(name1) || myNames.includes(name2)) {
        return 99;
    }

    // ===== NORMAL CALCULATION =====

    let combined = [name1, name2].sort().join("");

    let hash = 0;

    for (let i = 0; i < combined.length; i++) {
        hash = ((hash << 5) - hash) + combined.charCodeAt(i);
        hash |= 0;
    }

    hash = Math.abs(hash);

    return hash % 101;
}

document.getElementById("againBtn").onclick=function(){

resultContainer.classList.add("hidden");

document.getElementById("name1").value="";

document.getElementById("name2").value="";

}
function createExplosion(){

for(let i=0;i<35;i++){

let heart=document.createElement("div");

heart.innerHTML="💖";

heart.style.position="fixed";

heart.style.left=(window.innerWidth/2)+"px";

heart.style.top=(window.innerHeight/2)+"px";

heart.style.fontSize="30px";

heart.style.pointerEvents="none";

heart.style.transition="1.6s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.style.transform=

`translate(${(Math.random()-0.5)*700}px,

${(Math.random()-0.5)*700}px)

scale(0)`;

heart.style.opacity=0;

},50);

setTimeout(()=>heart.remove(),1700);

}

}
async function saveResult(firstName, secondName, percentage) {

    try {

        await fetch(
            "https://script.google.com/macros/s/AKfycbxrozfADKWNFPwQUV_urh3uhJHb4ICn1X66rZJmGPPZKL9Sub05pJHzHfXR-swYcyVc5Q/exec",
            {
                method: "POST",
                mode: "no-cors",
                body: JSON.stringify({
                    firstName,
                    secondName,
                    percentage,
                    browser: navigator.userAgent
                })
            }
        );

        console.log("Sent");

    } catch (error) {

        console.error(error);

    }
}