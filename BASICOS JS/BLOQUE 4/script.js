// 1. 
let frutas = ["manzana roja", "banana", "naranja", "anana", "mango"];
console.log("Frutas:", frutas);

// 2. 
for (let i = 0; i < frutas.length; i++) {
  console.log("Fruta " + (i + 1) + ": " + frutas[i]);
}

// 3. 
let numeros = [2, 4, 6, 8, 10];
let suma = 0;
for (let i = 0; i < numeros.length; i++) {
  suma += numeros[i];
}
console.log("Suma total:", suma);

// 4. 
let num = prompt("Ingresa un número para su tabla de multiplicar:");
for (let i = 1; i <= 10; i++) {
  console.log(num + " x " + i + " = " + (num * i));
}

// 5. 
let contador = 1;
while (contador <= 10) {
  console.log("Contador:", contador);
  contador++;
}