import { etiquetaMenu } from "./menu.js";
import { Fichaje } from "./Fichaje.js";
import { recuperarFichajes, guardarFichajes, rellenarSelectEmpleados, nuevoCodigo, ponerCero } from "./funcionesAuxiliares.js";

onload = () => {
    rellenarSelectEmpleados(document.getElementById("empleado"));
    pintarReloj();
    setInterval(pintarReloj, 1000);
    document.getElementById("entrada").addEventListener("click", ficharEntrada);
    document.getElementById("salida").addEventListener("click", ficharSalida);
}

function pintarReloj() {
    let ahora = new Date();
    document.getElementById("reloj").textContent = devolverHoraActual() + ":" + ponerCero(ahora.getSeconds());
}

function devolverHoraActual() {
    let ahora = new Date();
    return ponerCero(ahora.getHours()) + ":" + ponerCero(ahora.getMinutes());
}

function devolverFechaHoy() {
    let hoy = new Date();
    return hoy.getFullYear() + "-" + ponerCero(hoy.getMonth() + 1) + "-" + ponerCero(hoy.getDate());
}

function mostrarAviso(texto) {
    document.getElementById("aviso").textContent = texto;
    setTimeout(() => {
        document.getElementById("aviso").textContent = "";
    }, 3000);
}

function ficharEntrada() {
    let codigoEmpleado = document.getElementById("empleado").value;
    if (codigoEmpleado == "") {
        mostrarAviso("No hay empleados");
        return;
    }
    let listaFichajes = recuperarFichajes();
    let fichajeAbierto = listaFichajes.find(fichaje => fichaje.codigoEmpleado == codigoEmpleado && fichaje.estaAbierto());

    if (fichajeAbierto) {
        mostrarAviso("Ya tiene una entrada sin salida");
    } else {
        listaFichajes.push(new Fichaje(nuevoCodigo(listaFichajes), parseInt(codigoEmpleado), devolverFechaHoy(), devolverHoraActual(), "", ""));
        guardarFichajes(listaFichajes);
        mostrarAviso("Entrada guardada");
    }
}

function ficharSalida() {
    let codigoEmpleado = document.getElementById("empleado").value;
    let listaFichajes = recuperarFichajes();
    let fichajeAbierto = listaFichajes.find(fichaje => fichaje.codigoEmpleado == codigoEmpleado && fichaje.estaAbierto());

    if (fichajeAbierto) {
        fichajeAbierto.horaSalida = devolverHoraActual();
        guardarFichajes(listaFichajes);
        mostrarAviso("Salida guardada");
    } else {
        mostrarAviso("Primero tiene que fichar la entrada");
    }
}
