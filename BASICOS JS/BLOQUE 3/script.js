// 1. Función que muestra "Hola, mundo"
function saludar() {
  console.log("Hola, mundo");
}

// 2. Función que retorna la suma de dos números
function suma(a, b) {
  return a + b;
}

// 3. Función que retorna un saludo personalizado
function saludoPersonalizado(nombre) {
  
  return "Hola, " + nombre;
}
let nombrep=prompt ("ingresa tu nombre")
 console.log(saludoPersonalizado(nombrep))

// FUNCIONES FLECHA

// 1. Flecha: saludar
const saludarFlecha = () => console.log("Hola, mundo");

// 2. Flecha: suma
const sumaFlecha = (a, b) => a + b;

// 3. Flecha: saludo personalizado
const saludoPersonalizadoFlecha = (nombre) => "Hola, " + nombre;

// CONSOLA
saludar();
console.log("Suma (flecha):", suma(3, 5));
console.log("Saludo (flecha):", saludoPersonalizado(nombrep));

