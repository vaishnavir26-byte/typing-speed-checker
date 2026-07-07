const quoteElement = document.getElementById("quote");
const input = document.getElementById("input");

const timeElement = document.getElementById("time");
const wpmElement = document.getElementById("wpm");
const accuracyElement = document.getElementById("accuracy");
const errorElement = document.getElementById("errors");

const restart = document.getElementById("restart");

let timer = 60;
let interval = null;
let started = false;
let errors = 0;

function loadQuote(){

    const quote = quotes[Math.floor(Math.random()*quotes.length)];

    quoteElement.innerHTML="";

    quote.split("").forEach(char=>{
        const span=document.createElement("span");
        span.innerText=char;
        quoteElement.appendChild(span);
    });

    input.value="";
    timer=60;
    errors=0;
    started=false;

    timeElement.innerText=timer;
    wpmElement.innerText=0;
    accuracyElement.innerText=100;
    errorElement.innerText=0;

    clearInterval(interval);

}

function startTimer(){

    interval=setInterval(()=>{

        timer--;

        timeElement.innerText=timer;

        if(timer===0){

            clearInterval(interval);
            input.disabled=true;

        }

    },1000);

}

input.addEventListener("input",()=>{

    if(!started){

        started=true;
        startTimer();

    }

    const quoteChars=quoteElement.querySelectorAll("span");
    const typed=input.value.split("");

    errors=0;

    quoteChars.forEach((char,index)=>{

        const current=typed[index];

        if(current==null){

            char.classList.remove("correct","wrong");

        }
        else if(current===char.innerText){

            char.classList.add("correct");
            char.classList.remove("wrong");

        }
        else{

            char.classList.add("wrong");
            char.classList.remove("correct");
            errors++;

        }

    });

    errorElement.innerText=errors;

    const correct=input.value.length-errors;

    const minutes=(60-timer)/60;

    if(minutes>0){

        const wpm=Math.round((correct/5)/minutes);

        wpmElement.innerText=wpm;

    }

    const accuracy=Math.max(0,Math.round((correct/input.value.length)*100)||100);

    accuracyElement.innerText=accuracy;

});

restart.addEventListener("click",()=>{

    input.disabled=false;
    loadQuote();

});

loadQuote();