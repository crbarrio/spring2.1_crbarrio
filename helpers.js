"use strict"

// Errors
const errNum = 'Alguno de los valores introducidos no es un número válido';
const errArrNum = 'No ha introducido un array de números válido';

// Validate number arrays
const isArryNum = array => {
    if (!Array.isArray(array)) return false;
    
    let error = 0;
    array.forEach(value => {
        if (isNaN(value)) error = 1;
    })

    if (error == 1) return false

    return true
}


// Show Results
let resultDiv = document.getElementById('resultDiv');
const showResult = result => {
    resultDiv.innerText = result;
}


// Navigation 

let currentExercise = 0;
const exercises = document.getElementsByClassName('ejercicio');

showExercise(currentExercise);
function showExercise(index) {
    for (let i = 0; i < exercises.length; i++) {
        exercises[i].style.display = 'none';
    }
    resultDiv.innerText = '';
    exercises[index].style.display = 'block';

    document.getElementById('btn_anterior').disabled = index === 0;
    document.getElementById('btn_siguiente').disabled = index === exercises.length - 1;
}

function nextExercise() {
    showExercise(currentExercise + 1);
    currentExercise++;
}

function previousExercise() {
    showExercise(currentExercise - 1);
    currentExercise--;
}