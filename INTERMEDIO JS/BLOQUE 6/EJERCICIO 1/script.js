// Crea un array 
let carrito = [];

// Agrega productos con .push()
carrito.push({ id: 1, nombre: "Remera", precio: 5000 });
console.log("Carrito después de agregar Remera:", carrito);

carrito.push({ id: 2, nombre: "Jean", precio: 12000 });
console.log("Carrito después de agregar Jean:", carrito);

carrito.push({ id: 3, nombre: "Zapatillas", precio: 25000 });
console.log("Carrito después de agregar Zapatillas:", carrito);

// Quita el último producto con .pop()
carrito.pop();
console.log("Carrito sin el ultimo producto", carrito);