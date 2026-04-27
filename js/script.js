// Esperamos a que el contenido esté cargado
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            console.log("Menú clickeado"); // Esto te ayudará a ver en la consola si funciona
        });
    }
});


// Lógica del Carrusel
const fila = document.querySelector('.carrusel-fotos');
const fotos = document.querySelectorAll('.foto-carrusel');
const btnIzq = document.querySelector('.btn-izq');
const btnDer = document.querySelector('.btn-der');

let indice = 0;

function mostrarImagen(i) {
    if (i >= fotos.length) indice = 0; // Vuelve al inicio
    else if (i < 0) indice = fotos.length - 1; // Va a la última
    else indice = i;

    // Desplaza la fila de imágenes
    fila.style.transform = `translateX(-${indice * 100}%)`;
}

btnDer.addEventListener('click', () => {
    mostrarImagen(indice + 1);
});

btnIzq.addEventListener('click', () => {
    mostrarImagen(indice - 1);
});

// Opcional: Carrusel automático cada 5 segundos
setInterval(() => {
    mostrarImagen(indice + 1);
}, 5000);

// CONFIGURACIÓN DEL CONTADOR
// Formato: "Mes Día, Año Hora:Minuto:Segundo"
const fechaEvento = new Date("Dec 31, 2026 23:59:59").getTime();

const timer = setInterval(function() {
    const ahora = new Date().getTime();
    const diferencia = fechaEvento - ahora;

    // Cálculos de tiempo
    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

    // Inyectar en el HTML
    document.getElementById("days").innerText = dias < 10 ? "0" + dias : dias;
    document.getElementById("hours").innerText = horas < 10 ? "0" + horas : horas;
    document.getElementById("minutes").innerText = minutos < 10 ? "0" + minutos : minutos;
    document.getElementById("seconds").innerText = segundos < 10 ? "0" + segundos : segundos;

    // Si la cuenta llega a cero
    if (diferencia < 0) {
        clearInterval(timer);
        document.getElementById("countdown").innerHTML = "<h3>¡El evento ha comenzado!</h3>";
    }
}, 1000);