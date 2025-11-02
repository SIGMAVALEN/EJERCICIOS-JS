
let concierto = new Date("2025-12-20");


let hoy = new Date();


let diferenciaMs = concierto - hoy;


let diasFaltantes = Math.ceil(diferenciaMs / (1000 * 60 * 60 * 24));


console.log("Faltan " + diasFaltantes + " días para el concierto");