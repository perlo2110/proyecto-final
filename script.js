// ===============================
// VARIABLES
// ===============================

const contenedor = document.getElementById("contenedor-productos");
const listaCarrito = document.getElementById("lista-carrito");
const contador = document.getElementById("contador-carrito");
const total = document.getElementById("total");

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// ===============================
// FETCH PRODUCTOS
// ===============================

async function cargarProductos() {

    try {

        const respuesta = await fetch("productos.json");

        const productos = await respuesta.json();

        mostrarProductos(productos);

    } catch (error) {

        contenedor.innerHTML = "<h2>Error al cargar productos.</h2>";

    }

}

// ===============================
// MOSTRAR PRODUCTOS
// ===============================

function mostrarProductos(productos) {

    contenedor.innerHTML = "";

    productos.forEach(producto => {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.titulo}">
            <h3>${producto.titulo}</h3>
            <p>$${producto.precio.toLocaleString("es-AR")}</p>
            <button data-id="${producto.id}">
                Agregar al carrito
            </button>
        `;

        const boton = card.querySelector("button");

        boton.addEventListener("click", () => {
            agregarAlCarrito(producto);
        });

        contenedor.appendChild(card);

    });

}

// ===============================
// AGREGAR
// ===============================

function agregarAlCarrito(producto) {

    const existe = carrito.find(item => item.id === producto.id);

    if (existe) {

        existe.cantidad++;

    } else {

        carrito.push({

            ...producto,

            cantidad: 1

        });

    }

    guardarCarrito();

    mostrarCarrito();

}

// ===============================
// MOSTRAR CARRITO
// ===============================

function mostrarCarrito() {

    listaCarrito.innerHTML = "";

    let totalCompra = 0;

    let cantidad = 0;

    carrito.forEach(producto => {

        totalCompra += producto.precio * producto.cantidad;

        cantidad += producto.cantidad;

        const item = document.createElement("div");

        item.className = "item-carrito";

        item.innerHTML = `

            <div>

                <h4>${producto.titulo}</h4>

                <p>

                    $${producto.precio.toLocaleString("es-AR")}

                </p>

            </div>

            <div>

                <button class="menos">-</button>

                <span>${producto.cantidad}</span>

                <button class="mas">+</button>

            </div>

            <div>

                <strong>

                    $${(producto.precio * producto.cantidad).toLocaleString("es-AR")}

                </strong>

            </div>

            <button class="eliminar">

                Eliminar

            </button>

        `;

        item.querySelector(".mas").addEventListener("click", () => {

            producto.cantidad++;

            guardarCarrito();

            mostrarCarrito();

        });

        item.querySelector(".menos").addEventListener("click", () => {

            producto.cantidad--;

            if (producto.cantidad <= 0) {

                carrito = carrito.filter(p => p.id !== producto.id);

            }

            guardarCarrito();

            mostrarCarrito();

        });

        item.querySelector(".eliminar").addEventListener("click", () => {

            carrito = carrito.filter(p => p.id !== producto.id);

            guardarCarrito();

            mostrarCarrito();

        });

        listaCarrito.appendChild(item);

    });

    contador.textContent = cantidad;

    total.textContent = totalCompra.toLocaleString("es-AR");

}

// ===============================
// LOCAL STORAGE
// ===============================

function guardarCarrito() {

    localStorage.setItem(

        "carrito",

        JSON.stringify(carrito)

    );

}

// ===============================
// FORMULARIO
// ===============================

const formulario = document.getElementById("formulario");

const mensaje = document.getElementById("mensajeFormulario");

formulario.addEventListener("submit", function (e) {

    const nombre = document.getElementById("nombre").value.trim();

    const correo = document.getElementById("correo").value.trim();

    const texto = document.getElementById("mensaje").value.trim();

    const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (

        nombre === "" ||

        correo === "" ||

        texto === ""

    ) {

        e.preventDefault();

        mensaje.style.color = "red";

        mensaje.textContent = "Complete todos los campos.";

        return;

    }

    if (!email.test(correo)) {

        e.preventDefault();

        mensaje.style.color = "red";

        mensaje.textContent = "Correo electronico invalido.";

        return;

    }

    mensaje.style.color = "#22c55e";

    mensaje.textContent = "Formulario enviado correctamente.";

});

// ===============================
// INICIO
// ===============================

cargarProductos();

mostrarCarrito();