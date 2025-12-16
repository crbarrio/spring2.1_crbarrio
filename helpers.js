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
    let output = '';
    if (Array.isArray(result)) {
        for (let i = 0; i < result.length; i++) {
            output += result[i] + '</br>';
        }
    } else if (result.constructor === Object) {
        for (const key in result) {
            output += `${key}: ${result[key]}` + '<br>';
        }
    } else {
        output = result;
    }
    resultDiv.innerHTML = resultDiv.innerHTML + '<br>' + output;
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