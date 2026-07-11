import { agregarAlCarrito } from "./funcionescarrito.js";
import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {

    // Mostrar la cantidad de productos del carrito al cargar la página
    const carrito = obtenerCarrito();
    actualizarContador(carrito);

    // Seleccionar todos los botones "Agregar al carrito"
    const botones = document.querySelectorAll(".card button");

    botones.forEach((boton) => {

        boton.addEventListener("click", () => {

            const tarjeta = boton.closest(".card");

            const producto = {
                nombre: tarjeta.querySelector("h3").textContent,
                precio: Number(
                    tarjeta.querySelectorAll("p")[1].textContent
                        .replace("$", "")
                        .replace(/\./g, "")
                        .replace(",", "")
                ),
                img: tarjeta.querySelector("img").getAttribute("src")
            };

            agregarAlCarrito(producto);

        });

    });

});