
    //--- Funcion que obtiene el carrito del LocalStorage, lo parsea a un array y lo retorna ---//
    function obtenerCarrito() 
    { // realizamos lo que indica el comentario usando retornos
        const carritoGuardado = localStorage.getItem('carritoBurger');
        
        if (carritoGuardado) {
            return JSON.parse(carritoGuardado);
        } else {
            return []; 
        }
    }

    //--- Funcion que guarda el carrito recibido al LocalStorage, previamente transformado a string ---//
    function guardarCarrito(carrito) 
    {
        localStorage.setItem('carritoBurger', JSON.stringify(carrito));
    }


    function sumarAlCarrito(e) 
    {
        //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
        let elementoClickeado = e.target;
        let elemento = elementoClickeado.parentElement; 

        // usamos inner text para tener el texto del nombre precio y parsearlo
        let nombre = elemento.querySelector('.nombre-producto').innerText;
        let precioTexto = elemento.querySelector('.precio-producto').innerText;
        const precio = parseInt(precioTexto.replace("$", ""));

        let carrito = obtenerCarrito();

        // validamos existencia de prods
        let productoExistente = carrito.find(item => item.nombre === nombre);

        if (productoExistente) {
            // si ya existe en el ls, aumenta en 1
            productoExistente.cantidad += 1;
        } else {
            // sino, lo agrega al carrito con cantidad 1
            carrito.push({
                nombre: nombre,
                precio: precio,
                cantidad: 1
            });
        }
        
        alert(`${nombre} agregado al carrito`);

        console.log("carrito antes de guardar...", carrito); // !! validar bien la info q trae antes de mandar

        guardarCarrito(carrito);
    }

    function restarDelCarrito(e) 
    {
        //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
        let elementoClickeado = e.target;
        let elemento = elementoClickeado.parentElement;
        let nombre = elemento.querySelector('.nombre-producto').innerText;

        let carrito = obtenerCarrito();

        // validamos carrito vacio para el mensaje en pantalla
        if (carrito.length === 0) {
            alert("carrito vacio");
            return; 
        }

        // buscar por indice el producto
        let index = carrito.findIndex(item => item.nombre === nombre);

        if (index === -1) {
            alert(`no hay mas ${nombre} en el carrito`);
        } 
        else {
            // si lo encuentra al id del producto, le resta 1 a la cantidad guardada
            carrito[index].cantidad -= 1;
            alert(`${nombre} eliminado del carrito`);

            // si queda en cero eliminarlo directamente
            if (carrito[index].cantidad === 0) {
                carrito.splice(index, 1);
            }
            
            guardarCarrito(carrito);
        }
    }

    //--- [EVENTOS] Asociacion del evento "click" a los botones "+" y "-" con la funcion manejadora del evento ---//
    window.addEventListener("DOMContentLoaded", () => 
    {
        const botonesSumar = document.querySelectorAll(".btn-sumar-a-carrito");
        const botonesRestar = document.querySelectorAll(".btn-restar-a-carrito");

        botonesSumar.forEach(btn => btn.addEventListener("click", sumarAlCarrito));
        botonesRestar.forEach(btn => btn.addEventListener("click", restarDelCarrito));
    });

