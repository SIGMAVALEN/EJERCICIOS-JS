// Pide al usuario su nombre
let nombre = prompt("Ingresa tu nombre:");

// Verifica si tiene al menos 3 caracteres
if (nombre.length >= 3) {
  alert("Nombre válido");
} else {
  alert("El nombre es demasiado corto");
}