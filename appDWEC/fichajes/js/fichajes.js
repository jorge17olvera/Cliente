import { etiquetaMenu } from "./menu.js";
import { recuperarEmpleados, recuperarFichajes, guardarFichajes, rellenarSelectEmpleados, pintarFila } from "./funcionesAuxiliares.js";

let listaEmpleados = [];
let listaFichajes = [];
let criterioOrden = "fecha";

onload = () => {
    listaEmpleados = recuperarEmpleados();
    listaFichajes = recuperarFichajes();
    rellenarSelectEmpleados(document.getElementById("empleado"));
    pintarTabla();
    document.getElementById("empleado").addEventListener("change", pintarTabla);
    document.getElementById("fecha").addEventListener("change", pintarTabla);
    document.getElementById("porFecha").addEventListener("click", ordenarPorFecha);
    document.getElementById("porHoras").addEventListener("click", ordenarPorHoras);
    document.getElementById("nuevo").addEventListener("click", nuevoFichaje);
}

function pintarTabla() {
    let codigoEmpleado = document.getElementById("empleado").value;
    let fecha = document.getElementById("fecha").value;

    let listaFiltrada = listaFichajes;
    if (codigoEmpleado != "") {
        listaFiltrada = listaFiltrada.filter(fichaje => fichaje.codigoEmpleado == codigoEmpleado);
    }
    if (fecha != "") {
        listaFiltrada = listaFiltrada.filter(fichaje => fichaje.fecha == fecha);
    }

    if (criterioOrden == "horas") {
        listaFiltrada.sort((a, b) => b.horasTrabajadas() - a.horasTrabajadas());
    } else {
        listaFiltrada.sort((a, b) => {
            if (a.fecha < b.fecha) return 1;
            else return -1;
        });
    }

    let tbody = document.getElementById("filas");
    tbody.innerHTML = "";
    listaFiltrada.forEach(fichaje => {
        let empleado = listaEmpleados.find(e => e.codigo == fichaje.codigoEmpleado);
        let listaDatos = [empleado.nombreCompleto(), fichaje.fecha, fichaje.horaEntrada, fichaje.horaSalida, fichaje.horasTrabajadas(), fichaje.observaciones];
        pintarFila(tbody, listaDatos, fichaje.codigo, editarFichaje, borrarFichaje);
    })
}

function ordenarPorFecha() {
    criterioOrden = "fecha";
    pintarTabla();
}

function ordenarPorHoras() {
    criterioOrden = "horas";
    pintarTabla();
}

function nuevoFichaje() {
    sessionStorage.setItem("editar", "");
    location.href = "fichaje.html";
}

function editarFichaje(evento) {
    sessionStorage.setItem("editar", evento.target.value);
    location.href = "fichaje.html";
}

function borrarFichaje(evento) {
    let posicion = listaFichajes.findIndex(fichaje => fichaje.codigo == evento.target.value);
    if (confirm("Se borra el " + listaFichajes[posicion].imprimirDatos())) {
        listaFichajes.splice(posicion, 1);
        guardarFichajes(listaFichajes);
        pintarTabla();
    }
}
