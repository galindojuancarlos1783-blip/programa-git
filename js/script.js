// =======================================
// CAFEPLAY1783
// Archivo: script.js
// =======================================

// Mensaje de bienvenida al cargar la página
window.addEventListener("load", function () {
    console.log("Bienvenido a Cafeplay1783");
});

// Botón "Ver Productos"
const boton = document.querySelector(".boton");

if (boton) {
    boton.addEventListener("click", function (e) {
        e.preventDefault();

        alert(
            "Bienvenido a Cafeplay1783 ☕\n\nConoce nuestra variedad de cafés de alta calidad."
        );

        const productos = document.querySelector(".productos");

        if (productos) {
            productos.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
}

// Animación al pasar el mouse por las tarjetas
const tarjetas = document.querySelectorAll(".tarjeta");

tarjetas.forEach(function (tarjeta) {

    tarjeta.addEventListener("mouseenter", function () {

        tarjeta.style.transform = "scale(1.05)";

    });

    tarjeta.addEventListener("mouseleave", function () {

        tarjeta.style.transform = "scale(1)";

    });

});