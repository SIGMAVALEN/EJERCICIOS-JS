// 1. Crea un array de productos con nombre y precio
let productos = [
  { nombre: "Remera", precio: 5000 },
  { nombre: "Jean", precio: 12000 },
  { nombre: "Zapatillas", precio: 25000 }
];

// 2. Usa .map() para crear un nuevo array con precioConIVA (21% más)
let productosConIVA = productos.map(producto => {
  return {
    nombre: producto.nombre,
    precio: producto.precio,
    precioConIVA: producto.precio * 1.21
  };
});

// 3. Muestra el array original y el nuevo
console.log("Productos originales:", productos);
console.log("Productos con IVA:", productosConIVA);