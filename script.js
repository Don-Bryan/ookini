function calcularPrecio(precioUnitario, cantidad) {
    const total = precioUnitario * cantidad;
    return total
}

function puedeReservar (tazasDisponbles) {
    return tazasDisponbles > 1;
}

const botonReservar = document.querySelector("#boton-reservar");
const contadorTazas = document.querySelector("#contador-tazas");

botonReservar.addEventListener("click", function () {

    const tazasActuales = Number(contadorTazas.textContent);

    if (puedeReservar(tazasActuales)) {
        contadorTazas.textContent = tazasActuales -1;

    } else {

        contadorTazas.textContent = tazasActuales -1;
        botonReservar.textContent = "sin cupos";
        botonReservar.disabled = true;
    }
});

botonReservar.addEventListener("click", function() {
    const tazas_actuales = Number(contadorTazas.textContent);

    if ( tazas_actuales >= 1 ) {
        console.log("Reserva registrada")
    } else {
        console.log("Reserva registrada")
        console.log("No hay Cupos disponible")
    }
})
