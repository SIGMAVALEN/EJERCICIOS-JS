// 1. 
let persona = {
  nombre: "Lucas",
  edad: 17,
  ciudad: "Madrid"
};
console.log("Objeto persona:", persona);

// 2. 
console.log("Nombre:", persona.nombre);
console.log("Edad:", persona.edad);
console.log("Ciudad:", persona.ciudad);

// 3. 
let personas = [
  { nombre: "valen", edad: 17, ciudad: "New York" }, //ahi vamos a vivir cuando nos peguemos con las paginas web 😎
  { nombre: "erik", edad: 18, ciudad: "Barcelona" },
  { nombre: "aucan", edad: 18, ciudad: "Chacra 30" }
];

for (let i = 0; i < personas.length; i++) {
  console.log("Nombre:", personas[i].nombre);
}

// 4. 
function presentar(persona) {
  console.log("Hola soy " + persona.nombre + " y tengo " + persona.edad + " años");
}


presentar(personas[0]); 