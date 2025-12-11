"use strict"

// Ejercicio 1.1.1
// Conversió de funcions: Tens una funció add que accepta dos paràmetres i retorna la seva suma. Converteix-la en una funció de fletxa. Per exemple: function add(a, b) {return a + b;}.

const add = (a, b) => a + b;
console.log(add(4,6))


// Ejercicio 1.1.2
// Funció de fletxa sense paràmetres: Crea una funció de fletxa anomenada randomNumber que no necessiti paràmetres i que retorni un número aleatori entre 0 i 100.

const random = () => Math.floor(Math.random() * 101);
console.log(random())


// Ejercicio 1.1.3
// Ús de 'this' en les funcions de fletxa: Crea una classe person que tingui una propietat name i una funció greet que utilitzi una funció de fletxa. La funció ha d'imprimir una salutació que inclogui el nom de la persona. Per exemple: console.log(Hola, ${this.name});.

class Person {
    
    constructor(name) {
        this.name = name
    }

    greet = () => `Hola, ${this.name}`
    
}

let persona1 = new Person('Carlos');
console.log(persona1.greet())


// Ejercicio 1.1.4
// Funció de fletxa dins d'un loop: Crea una funció anomenada printNumbers que accepti un array de números i utilitzi un loop for per imprimir cada número a la consola utilitzant una funció de fletxa.

function printNumbers(array) {
    array.forEach(element => {
        console.log(element)   
    });
}


// Ejercicio 1.2.1
// Operador ternari bàsic: Escriu una funció potConduir que accepti l'edat com a paràmetre i utilitzi l'operador ternari per determinar si l'usuari pot conduir. Si l'edat és 18 o més, ha de retornar 'Pots conduir'. Si no, ha de retornar 'No pots conduir'.

function potConduir(edad) {
    return edad >= 18 ? 'Pots conduir' : 'No pots conduir';
}

console.log(potConduir(21))
console.log(potConduir(13))

// Ejercicio 1.2.2
// Ús amb operadors de comparació: Escriu una expressió que utilitzi l'operador ternari per determinar quin dels dos nombres donats (num1 i num2) és més gran. Si num1 és més gran, retorna 'num1 és més gran'. Si no, retorna 'num2 és més gran'.

function mesGran(num1, num2) {
    return num1 > num2 ? 'num1 es más grande' : num1 == num2 ? 'num1 y num2 son iguales' : 'num2 es más grande';
}

console.log(mesGran(8, 76))
console.log(mesGran(8, 8))
console.log(mesGran(2, -3))

// Ejercicio 1.2.3
// Ús enllaçat d'operadors ternaris: Escriu una expressió que utilitzi enllaços d'operadors ternaris per determinar si un número és positiu, negatiu o zero. Operador ternari amb funcions: Crea una funció trobarMaxim que accepti tres paràmetres (a, b, c) i utilitzi l'operador ternari per determinar el valor màxim.

function trobarMaxim(a, b, c) {
    return a > b ? a > c ? a : c : b > c ? b : c
}

console.log(trobarMaxim(1, 2, 3))
console.log(trobarMaxim(5, 2, 8))
console.log(trobarMaxim(2, 1, 3))
console.log(trobarMaxim(1, -4, 2))


// Ejercicio 1.2.4
// Operador ternari dins un bucle: Escriu una funció parOImpar que accepti un array de números i utilitzi un bucle per a recórrer l'array. Dins del bucle, utilitza l'operador ternari per a determinar si cada número és parell o imparell.

function parOImpar(arrNum) {
    let arrayResult = [];
    for (let i = 0; i < arrNum.length; i++) {
        const element = arrNum[i];
        let resultado = element % 2 == 0 ? element + ' -> Par' : element + ' -> Impar'
        arrayResult.push(resultado)
    }
    return arrayResult;
}

console.log(parOImpar([1, 2, 3, 4, -6, 0, 33]))


// Ejercicio 1.3.1
// Callback bàsic: Escriu una funció anomenada processar que accepti dos paràmetres: un nombre i una funció de callback. La funció processar ha d'invocar la funció de callback, passant el nombre com a paràmetre.

function processar(num, callback) {
    return callback(num)
}

console.log(processar(3, potConduir))


// Ejercicio 1.3.2
// Callbacks amb operacions matemàtiques: Escriu una funció calculadora que accepti tres paràmetres: dos nombres i una funció de callback. La funció calculadora ha d'invocar la funció de callback amb els dos nombres com a paràmetres. Després, crida calculadora amb una funció que faci la suma dels dos nombres.

function calculadora(num1, num2, callback) {
    return callback(num1, num2)
}

console.log(calculadora(2, 3, add))

// Ejercicio 1.3.3
// Ús de callbacks en funcions asíncrones: Escriu una funció esperarISaludar que accepti dos paràmetres: un nom i una funció de callback. La funció ha d'esperar 2 segons i llavors invocar la funció de callback, passant el nom com a paràmetre.

const saludar = nombre => console.log('Hola ' + nombre)

function esperarISaludar(nombre, callback) {
    setTimeout(() => {
       callback(nombre)
    }, 2000);
}

esperarISaludar('Carlos', saludar)

// Ejercicio 1.3.4
// Callbacks amb arrays: Escriu una funció processarElements que accepti dos paràmetres: un array i una funció de callback. La funció processarElements ha d'invocar la funció de callback per cada element de l'array.

function processarElements(array, callback) {
    for (let i = 0; i < array.length; i++) {
        const element = array[i];
        console.log(callback(element))
    }
}

processarElements([10, 2, 20], potConduir)

// Ejercicio 1.3.5
// Escriu una funció processarCadena que accepti dos paràmetres: una cadena de caràcters i una funció de callback. La funció processarCadena ha de convertir la cadena a majúscules i llavors invocar la funció de callback amb la cadena transformada.

function processarCadena(cadena,callback) {
    callback(cadena.toUpperCase())
}

processarCadena('fdhio dsadc', saludar)


// Ejercicio 1.4.1
// Operador Spread en Arrays: Crea dues arrays, array1 i array2. Utilitza l'operador spread per a crear una tercera array que contingui tots els elements de array1 i array2.

let array1 = [1, 2, 3, 4, 5]
let array2 = [6, 7, 8, 9, 10]

let array3 = [...array1, ...array2]
console.log(array3)

// Ejercicio 1.4.2
// Operador Rest en Funcions: Crea una funció 'suma' que utilitzi l'operador rest per a acceptar un nombre indeterminat d'arguments i retornar la seva suma.

const suma = (...arg) => arg.reduce((total, numero) => total + numero, 0)
console.log(suma(1, 2, 3))

// Ejercicio 1.4.3
// Copiant objectes amb Spread: Crea un objecte 'objecte1'. Després crea un segon objecte, 'objecte2', que sigui una còpia de 'objecte1' utilitzant l'operador spread. Canvia una propietat de 'objecte2' i comprova que 'objecte1' no ha canviat.

let objeto1 = {nombre: 'Carlos', edad: 43}
let objeto2 = {...objeto1}

objeto2.edad = 44

console.log(objeto1, objeto2)

// Ejercicio 1.4.4
// Rest en Destructuring: Crea una array amb diversos elements. Utilitza destructuring i l'operador rest per a assignar els primers dos elements a variables, i després assignar la resta dels elements a una tercera variable.
let array = [1, 2, 3, 4, 5]
let [a, b, ...resto] = array
console.log(a, b, resto)

// Ejercicio 1.4.5
// Spread en Funcions: Crea una funció que accepti tres arguments. Després, crea una array amb tres elements i crida la funció utilitzant l'operador spread amb aquesta array.
const tresElementos = (a, b, c) => console.log(a, b, c)

let arrayTres = [1, 2, 3]

tresElementos(...arrayTres)

// Ejercicio 1.4.6
// Fusionant Objectes amb Spread: Crea dos objectes amb propietats diferents. Utilitza l'operador spread per a fusionar aquests dos objectes en un de nou.

let objetoUsuario1 = {nombre: 'Carlos', edad: 43}
let objetoUsuario2 = {ciudad: 'Barcelona'}
let ObjetoUsuario = {...objetoUsuario1, ...objetoUsuario2}

console.log(ObjetoUsuario)

// Ejercicio 1.5.1
// Map: Teniu un array de números [1, 2, 3, 4]. Crea una nova array que contingui el quadrat de cada número.

let arrayNum = [1, 2, 3, 4];
let cuadrados = arrayNum.map(value => value * value);
console.log(cuadrados)

// Ejercicio 1.5.2
// Filter: Teniu una array de números [1, 2, 3, 4]. Crea una nova array que només contingui els números parells.

let pares = arrayNum.filter(value => value % 2 == 0)
console.log(pares)

// Ejercicio 1.5.3
// Find: Teniu una array de números [1, 10 , 8, 11]. Utilitza la funció find per a trobar el primer número que és major a 10.

let arrayNum2 = [1, 10 , 8, 11]
console.log(arrayNum2.find(value => value > 10))

// Ejercicio 1.5.4
// Reduce: Teniu una array de números [13, 7, 8, 21]. Fes servir la funció reduce per a calcular la suma total dels números.

let arrayNum3 = [13, 7, 8, 21]
console.log(arrayNum3.reduce((total, value) => total + value, 0))

// Ejercicio 1.5.5
// Donat un array "[ 1, 3, 7, 10 ,15, 17, 11, 5, 8, 12, 9 ]", crea una funció en una sola línia que faci el següent:
// - Filtra els nombres majors o iguals a 10.
// - Multiplica cada nombre filtrat per 2.
// - Calcula la suma dels nombres filtrats i multiplicats per 2.
// - La funció ha de retornar el resultat de la suma.

let arrayNum4 = [ 1, 3, 7, 10 ,15, 17, 11, 5, 8, 12, 9 ]
const transformarArray = array => array.filter(value => value >= 10).map(value => value * 2).reduce((total, value) => total + value, 0)
console.log(transformarArray(arrayNum4))

// Ejercicio 1.5.6
// Every / Some: Usa every i some per a determinar si tots o alguns dels elements de l'array [11, 12, 13, 14] són majors que 10, respectivament
let arrayNum5 = [11, 12, 13, 14]
console.log(arrayNum5.every(element => element > 10), arrayNum5.some(element => element > 10))


// Ejercicio 1.6.1
// forEach: Teniu una array de noms. Utilitza forEach per a imprimir cada nom a la consola: let noms = ['Anna', 'Bernat', 'Clara'];

let noms = ['Anna', 'Bernat', 'Clara']
noms.forEach(nom => console.log(nom))

// Ejercicio 1.6.2
// for-of: Teniu una array de noms. Utilitza un bucle for-of per a imprimir cada nom a la consola: let noms = ['Anna', 'Bernat', 'Clara'];
for (const nom of noms) {
    console.log(nom)
}

// Ejercicio 1.6.3
// filter: Teniu una array de números. Utilitza filter per a crear una nova array que només contingui els números parells. let numeros = [1, 2, 3, 4, 5, 6];

let numeros = [1, 2, 3, 4, 5, 6]
let numerosPares = numeros.filter(e => e % 2 == 0)
console.log(numerosPares)

// Ejercicio 1.6.4
// for-in: Teniu un objecte amb parells clau-valor: let obj = { nom: Ona, edat: 25, ciutat: 'Barcelona' }; Utilitza un bucle for-in per a imprimir a la consola cada clau i el seu valor corresponent.

let obj = { nom: 'Ona', edat: 25, ciutat: 'Barcelona' }

for (const key in obj) {
    console.log(key, obj[key])
}

// Ejercicio 1.6.5
// for-of amb break: Teniu una array de números. Utilitza un bucle for-of per a imprimir a la consola els números fins a trobar el número 5, llavors atura el bucle: let numeros = [1, 2, 3, 4, 5, 6];
for (const element of numeros) {
    console.log(element)
    if (element == 5) break
}

// Ejercicio 1.6.6
// for-of amb index: Utilitza un bucle for-of per a imprimir a la consola cada element de l'array i la seva posició (index): let noms = ['Anna', 'Bernat', 'Clara']
for (let [index, element] of noms.entries()) {
    console.log(index, element)
}


// Ejercicio 1.7.1
// Creació d'una Promesa: Crea una promesa que es resolgui després de 2 segons i que retorni la cadena de text 'Hola, món'.

let promise = new Promise(resolve => {
    setTimeout(() => resolve('Hola mundo'), 2000)
})

// Ejercicio 1.7.2
// Utilització d'una Promesa: Utilitza la promesa creada en l'exercici anterior. Crea un .then que imprimeixi el resultat a la consola.

promise.then(console.log)

// Ejercicio 1.7.3
// Promesa amb reject: Crea una promesa que es resolgui després de 2 segons si l'input és igual a 'Hola', i que la rebutgi si l'input és qualsevol altra cosa.

let promise2 = new Promise((resolve, reject) => {
    setTimeout(() => {
        let input = prompt('Escribe algo');
        input == 'Hola' ? resolve('resolve') : reject('reject');
    }, 2000);
})

promise2.then(console.log, alert)

// Ejercicio 1.7.4
// Ús de async/await: Escriu una funció asíncrona que utilitzi la funció await per a esperar el resultat de la promesa creada a l'exercici 1, i que després imprimeixi aquest resultat a la consola.

async function f() {
    let respuesta = await promise;
    console.log(respuesta)
}

f();

// Ejercicio 1.7.5
// Gestió d'errors amb async/await: Modifica la funció de l'exercici 4 per a que capturi qualsevol possible error utilitzant un bloc try/catch.

async function f2() {
    try {
        let respuesta = await promise;
        console.log(respuesta)
    } catch (error) {
       alert(error) 
    }
}

f2();


// Ejercicio 1.7.6
// Promise.all: Crea dues promeses que es resolguin després de 2 i 3 segons, respectivament. Utilitza Promise.all per a esperar que ambdues promeses es resolguin, i imprimeix els resultats a la consola.

let promiseA = new Promise(resolve => setTimeout(() => resolve('Promise A'), 2000));
let promiseB = new Promise(resolve => setTimeout(() => resolve('Promise B'), 3000));

Promise.all([promiseA, promiseB]).then(responses => responses.forEach(
    response => console.log(response)
))