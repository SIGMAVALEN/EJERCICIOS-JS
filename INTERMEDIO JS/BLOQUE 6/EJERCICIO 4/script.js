// 1. 
let usuarios = [
  { id: 1, nombre: "valen", email: "dragon911yt@gmail.com" },
  { id: 2, nombre: "erik", email: "erikp@gmail.com" },
  { id: 3, nombre: "lucas", email: "lucassotovargas@gmail.com" },
  { id: 4, nombre: "ari", email: "leira@gmail.com" }
];

// 2. 
let usuarioBuscado = usuarios.find(usuario => usuario.id === 3);

// 3. 
console.log("Usuario con id 3:", usuarioBuscado);