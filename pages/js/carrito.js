import { obtenerCarrito } from "./storage.js";
import { eliminarProducto, vaciarCarrito } from "./funcionesCarrito.js";
import { actualizarContador } from "./ui.js";

const renderizarCarrito = () => {
    const carrito = obtenerCarrito();
    actualizarContador(carrito);

    const contenedor = document.getElementById("contenedor-carrito");
    const acciones = document.getElementById("acciones-carrito");

    if (!contenedor || !acciones) return;

    contenedor.innerHTML = "";
    acciones.innerHTML = "";

    if (carrito.length === 0) {
        contenedor.innerHTML = "<h2>Tu carrito está vacío</h2>";
        return;
    }

    carrito.forEach((producto, index) => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("card", "text-dark");

        tarjeta.innerHTML = `
            <img src="../${producto.img}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p>$${producto.precio}</p>
        `;

        const boton = document.createElement("button");
        boton.classList.add("btn", "bg-primary", "text-secondary");
        boton.textContent = "Eliminar";

        boton.addEventListener("click", () => {
            eliminarProducto(index);
            renderizarCarrito();
        });

        tarjeta.appendChild(boton);
        contenedor.appendChild(tarjeta);
    });

    const total = carrito.reduce((acum, producto) => acum + Number(producto.precio), 0);

    const totalTexto = document.createElement("h2");
    totalTexto.textContent = `Total: $${total}`;

    const btnVaciar = document.createElement("button");
    btnVaciar.classList.add("btn", "bg-primary", "text-secondary");
    btnVaciar.textContent = "Vaciar carrito";

    btnVaciar.addEventListener("click", () => {
        vaciarCarrito();
        renderizarCarrito();
    });

    acciones.appendChild(totalTexto);
    acciones.appendChild(btnVaciar);
};

document.addEventListener("DOMContentLoaded", renderizarCarrito);