"use strict"

let inputEl = document.getElementById("number");
let clearBtn = document.querySelector(".clear");
let submitBtn = document.querySelector(".submit");
let displayResult = document.querySelector(".display-result");




const checkPrime = () =>{
    let number = Number.parseInt(inputEl.value);

    if(number <= 1){
        displayResult.textContent = `${number} is not a prime number`;
    }

    if(number === 2){
        displayResult.textContent = `${number} is a prime number`;
    }

    if(number % 2 === 0 && number !== 2){
        displayResult.textContent = `${number} is not a prime number`;
    }

    if(number %2 !== 0 && number !== 1){
        displayResult.textContent = `${number} is a prime number.`
    }
}

const clearResult = () =>{
    displayResult.textContent = "Result";
}

submitBtn.addEventListener("click", checkPrime); 
clearBtn.addEventListener("click", clearResult);