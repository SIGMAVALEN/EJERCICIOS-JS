// 1. Crea un array de películas con título y edadMínima
let peliculas = [
  { titulo: "Toy Story", edadMinima: 0 },
  { titulo: "Deadpool", edadMinima: 16 },
  { titulo: "Harry Potter", edadMinima: 13 },
  { titulo: "Joker", edadMinima: 18 },
  { titulo: "Buscando a Nemo", edadMinima: 0 }
];

// 2. Usa .filter() para obtener películas con edadMinima <= 13
let peliculasAptas = peliculas.filter(pelicula => pelicula.edadMinima <= 13);

// 3. Muestra el resultado en consola
console.log("Películas aptas para mayores de 13 años (edad mínima ≤ 13):", peliculasAptas);