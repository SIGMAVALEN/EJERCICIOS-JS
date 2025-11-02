// 1. Pide dos números y muestra cuál es mayor
let num1 = prompt("Ingresa el primer número:");
let num2 = prompt("Ingresa el segundo número:");

if (num1 > num2) {
  alert("El primer número es mayor");
} else if (num2 > num1) {
  alert("El segundo número es mayor");
} else {
  alert("Ambos números son iguales");
}

// 2. Edad: mayor o menor de edad
let edad = prompt("Ingresa tu edad:");
if (edad >= 18) {
  alert("Eres mayor de edad");
} else {
  alert("Eres menor de edad");
}

// 3. Día laboral o fin de semana
let dia = prompt("Ingresa un día de la semana:");
if (dia === "lunes" || dia === "martes" || dia === "miércoles" || dia === "jueves" || dia === "viernes") {
  alert("Día laboral");
} else {
  alert("Fin de semana");
}

// 4. Calculadora simple
let a = prompt("Primer número:");
let operador = prompt("Operador (+, -, *, /):");
let b = prompt("Segundo número:");

let resultado;
if (operador === "+") {
  resultado = Number(a) + Number(b);
} else if (operador === "-") {
  resultado = Number(a) - Number(b);
} else if (operador === "*") {
  resultado = Number(a) * Number(b);
} else if (operador === "/") {
  resultado = Number(a) / Number(b);
} else {
  resultado = "Operador no válido";
}

alert("Resultado: " + resultado);