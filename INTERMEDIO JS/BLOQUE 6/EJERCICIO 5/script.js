// 1. 
let productos = [
  { nombre: "Remera", precio: 5000 },
  { nombre: "Notebook", precio: 250000 },
  { nombre: "Mouse", precio: 8000 },
  { nombre: "Auriculares", precio: 15000 },
  { nombre: "Teclado", precio: 12000 }
];

// 2. 
let productosCarosConDescuento = productos
  .filter(producto => producto.precio > 10000)
  .map(producto => {
    return {
      nombre: producto.nombre,
      precio: producto.precio,
      precioConDescuento: producto.precio * 0.9 // 10% de descuento
    };
  });

// 3. 
console.log("Productos caros con 10% de descuento:", productosCarosConDescuento);