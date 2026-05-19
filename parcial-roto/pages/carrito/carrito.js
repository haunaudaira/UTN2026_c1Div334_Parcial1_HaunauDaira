function obtenerCarrito() 
{   //misma logica usada en el index
    const carritoGuardado = localStorage.getItem('carritoBurger');
    
    if (carritoGuardado) {
        return JSON.parse(carritoGuardado);
    } else {
        return []; 
    }
}

function cargarProductosCarrito() 
{
    let tabla = document.getElementById("tabla-carrito");

    //tabla.innerHTML = "";

    let carrito = obtenerCarrito();
    let totalAcumulado = 0;

    let productosValidos = carrito.filter(item => item.cantidad >= 1); // validacion numeracion
    
    // gestion manual de dom para mostrar los productos de manera ordenada
    productosValidos.forEach(producto => {
        totalAcumulado += (producto.precio * producto.cantidad);

        tabla.innerHTML += `
            <tr class="fila-producto-carrito">
                <td>${producto.nombre}</td>
                <td>${producto.cantidad}</td>
                <td>$${producto.precio}</td>
            </tr>
        `; // esto fue una tortura china 
    });

    let elementoTotal = document.getElementById("valor-final");

    elementoTotal.innerText = `total $${totalAcumulado}`;

}

function limpiarCarrito() 
{
    localStorage.removeItem('carritoBurger');
    cargarProductosCarrito(); // recargo la tabla para mostrarla vacia
    
}

// Asociar evento al botón cuando la página carga
window.addEventListener("DOMContentLoaded", () =>
{
    cargarProductosCarrito();
    document.querySelector(".btn-limpiar-carrito").addEventListener("click", limpiarCarrito);
});