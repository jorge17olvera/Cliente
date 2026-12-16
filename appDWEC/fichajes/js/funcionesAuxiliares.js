import { Empleado } from "./Empleado.js";
import { Fichaje } from "./Fichaje.js";
import { listaEmpleadosIniciales, listaFichajesIniciales } from "./datos.js";

if (!localStorage.getItem("listaEmpleados")) {
    localStorage.setItem("listaEmpleados", JSON.stringify(listaEmpleadosIniciales));
    localStorage.setItem("listaFichajes", JSON.stringify(listaFichajesIniciales));
}

export function recuperarUsuarios() {
    let listaUsuarios = [];
    if (localStorage.getItem("listaUsuarios")) {
        listaUsuarios = JSON.parse(localStorage.getItem("listaUsuarios"));
    }
    return listaUsuarios;
}

export function guardarUsuarios(lista) {
    localStorage.setItem("listaUsuarios", JSON.stringify(lista));
}

export function recuperarEmpleados() {
    let listaEmpleados = [];
    let listaGuardada = JSON.parse(localStorage.getItem("listaEmpleados"));
    listaGuardada.forEach(e => {
        listaEmpleados.push(new Empleado(e.codigo, e.nombre, e.apellidos, e.dni, e.email, e.puesto));
    })
    return listaEmpleados;
}

export function guardarEmpleados(lista) {
    localStorage.setItem("listaEmpleados", JSON.stringify(lista));
}

export function recuperarFichajes() {
    let listaFichajes = [];
    let listaGuardada = JSON.parse(localStorage.getItem("listaFichajes"));
    listaGuardada.forEach(f => {
        listaFichajes.push(new Fichaje(f.codigo, f.codigoEmpleado, f.fecha, f.horaEntrada, f.horaSalida, f.observaciones));
    })
    return listaFichajes;
}

export function guardarFichajes(lista) {
    localStorage.setItem("listaFichajes", JSON.stringify(lista));
}

export function nuevoCodigo(lista) {
    let mayor = 0;
    lista.forEach(elemento => {
        if (elemento.codigo > mayor) {
            mayor = elemento.codigo;
        }
    })
    return mayor + 1;
}

export function ponerCero(numero) {
    if (numero < 10) {
        return "0" + numero;
    } else {
        return numero;
    }
}

export function rellenarSelectEmpleados(select) {
    recuperarEmpleados().forEach(empleado => {
        let opcion = document.createElement("option");
        opcion.setAttribute("value", empleado.codigo);
        opcion.textContent = empleado.nombreCompleto();
        select.appendChild(opcion);
    })
}

export function mostrarError(caja, texto) {
    caja.insertAdjacentHTML("afterend", "<p class='error' style='color:red;'>" + texto + "</p>");
}

export function limpiarErrores() {
    let listaErrores = [...document.getElementsByClassName("error")];
    listaErrores.forEach(error => error.remove());
}

export function pintarFila(tbody, listaDatos, codigo, funcionEditar, funcionBorrar) {
    let tr = document.createElement("tr");
    tbody.appendChild(tr);
    listaDatos.forEach(dato => {
        let td = document.createElement("td");
        td.textContent = dato;
        tr.appendChild(td);
    })
    let tdBotones = document.createElement("td");
    tr.appendChild(tdBotones);
    let botonEditar = document.createElement("button");
    botonEditar.textContent = "Editar";
    botonEditar.setAttribute("value", codigo);
    botonEditar.addEventListener("click", funcionEditar);
    tdBotones.appendChild(botonEditar);
    let botonBorrar = document.createElement("button");
    botonBorrar.textContent = "Borrar";
    botonBorrar.setAttribute("value", codigo);
    botonBorrar.addEventListener("click", funcionBorrar);
    tdBotones.appendChild(botonBorrar);
}
