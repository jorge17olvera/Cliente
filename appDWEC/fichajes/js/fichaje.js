import { etiquetaMenu } from "./menu.js";
import { Fichaje } from "./Fichaje.js";
import { recuperarFichajes, guardarFichajes, rellenarSelectEmpleados, nuevoCodigo, limpiarErrores, mostrarError } from "./funcionesAuxiliares.js";

let listaFichajes = [];
let posicionEditar = -1;

onload = () => {
    listaFichajes = recuperarFichajes();
    rellenarSelectEmpleados(document.getElementById("empleado"));
    let codigoEditar = sessionStorage.getItem("editar");
    if (codigoEditar) {
        posicionEditar = listaFichajes.findIndex(fichaje => fichaje.codigo == codigoEditar);
        document.getElementById("empleado").value = listaFichajes[posicionEditar].codigoEmpleado;
        document.getElementById("fecha").value = listaFichajes[posicionEditar].fecha;
        document.getElementById("horaEntrada").value = listaFichajes[posicionEditar].horaEntrada;
        document.getElementById("horaSalida").value = listaFichajes[posicionEditar].horaSalida;
        document.getElementById("observaciones").value = listaFichajes[posicionEditar].observaciones;
    }
    document.getElementById("botonEnviar").addEventListener("click", validar);
}

function validar(evento) {
    evento.preventDefault();
    limpiarErrores();
    let errores = false;

    let cajaEmpleado = document.getElementById("empleado");
    let cajaFecha = document.getElementById("fecha");
    let cajaEntrada = document.getElementById("horaEntrada");
    let cajaSalida = document.getElementById("horaSalida");
    let cajaObservaciones = document.getElementById("observaciones");

    if (cajaEmpleado.value == "") {
        errores = true;
        mostrarError(cajaEmpleado, "Elige un empleado");
    }
    if (cajaFecha.value == "") {
        errores = true;
        mostrarError(cajaFecha, "Elige la fecha");
    }
    if (cajaEntrada.value == "") {
        errores = true;
        mostrarError(cajaEntrada, "Escribe la hora de entrada");
    }
    if (cajaSalida.value != "" && cajaSalida.value <= cajaEntrada.value) {
        errores = true;
        mostrarError(cajaSalida, "La salida tiene que ser despues de la entrada");
    }

    if (!errores) {
        if (posicionEditar == -1) {
            listaFichajes.push(new Fichaje(nuevoCodigo(listaFichajes), parseInt(cajaEmpleado.value), cajaFecha.value, cajaEntrada.value, cajaSalida.value, cajaObservaciones.value.trim()));
        } else {
            listaFichajes[posicionEditar].codigoEmpleado = parseInt(cajaEmpleado.value);
            listaFichajes[posicionEditar].fecha = cajaFecha.value;
            listaFichajes[posicionEditar].horaEntrada = cajaEntrada.value;
            listaFichajes[posicionEditar].horaSalida = cajaSalida.value;
            listaFichajes[posicionEditar].observaciones = cajaObservaciones.value.trim();
        }
        guardarFichajes(listaFichajes);
        location.href = "fichajes.html";
    }
}
