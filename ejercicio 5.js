const productos = [
  { nombre: "Mouse", precio: 50000 },
  { nombre: "Teclado", precio: 120000 },
  { nombre: "Monitor", precio: 800000 }
];

let precioTotal = 0;

for (let i = 0; i < productos.length; i++) {
  precioTotal += productos[i].precio;
}

console.log("El precio total es:", precioTotal);
