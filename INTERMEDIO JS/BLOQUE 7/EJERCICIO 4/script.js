
let hoy = new Date();


let dia = hoy.getDate();
let mes = hoy.getMonth() + 1; 
let año = hoy.getFullYear();


if (dia < 10) dia = "0" + dia;
if (mes < 10) mes = "0" + mes;


let fechaFormateada = dia + "/" + mes + "/" + año;
console.log("Hoy es " + fechaFormateada);