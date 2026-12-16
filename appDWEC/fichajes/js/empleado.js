import { etiquetaMenu } from "./menu.js";
import { Empleado } from "./Empleado.js";
import { recuperarEmpleados, guardarEmpleados, nuevoCodigo, limpiarErrores, mostrarError } from "./funcionesAuxiliares.js";

let listaEmpleados = [];
let posicionEditar = -1;

onload = () => {
    listaEmpleados = recuperarEmpleados();
    let codigoEditar = sessionStorage.getItem("editar");
    if (codigoEditar) {
        posicionEditar = listaEmpleados.findIndex(empleado => empleado.codigo == codigoEditar);
        document.getElementById("nombre").value = listaEmpleados[posicionEditar].nombre;
        document.getElementById("apellidos").value = listaEmpleados[posicionEditar].apellidos;
        document.getElementById("dni").value = listaEmpleados[posicionEditar].dni;
        document.getElementById("email").value = listaEmpleados[posicionEditar].email;
        document.getElementById("puesto").value = listaEmpleados[posicionEditar].puesto;
    }
    document.getElementById("botonEnviar").addEventListener("click", validar);
}

function validar(evento) {
    evento.preventDefault();
    limpiarErrores();
    let errores = false;

    let cajaNombre = document.getElementById("nombre");
    let cajaApellidos = document.getElementById("apellidos");
    let cajaDni = document.getElementById("dni");
    let cajaEmail = document.getElementById("email");
    let cajaPuesto = document.getElementById("puesto");

    let patronLetras = /^[a-zA-Z ]+$/;
    if (!patronLetras.test(cajaNombre.value.trim())) {
        errores = true;
        mostrarError(cajaNombre, "Solo letras");
    }
    if (!patronLetras.test(cajaApellidos.value.trim())) {
        errores = true;
        mostrarError(cajaApellidos, "Solo letras");
    }

    let patronDni = /^\d{8}[A-Z]$/;
    let posicionDni = listaEmpleados.findIndex(empleado => empleado.dni == cajaDni.value.trim());
    if (!patronDni.test(cajaDni.value.trim())) {
        errores = true;
        mostrarError(cajaDni, "8 numeros y una letra mayuscula");
    } else if (posicionDni != -1 && posicionDni != posicionEditar) {
        errores = true;
        mostrarError(cajaDni, "Ya existe un empleado con ese DNI");
    }

    let patronEmail = /^[\w.]+@\w+\.[a-z]{2,3}$/;
    if (!patronEmail.test(cajaEmail.value.trim())) {
        errores = true;
        mostrarError(cajaEmail, "El email no es valido");
    }

    if (cajaPuesto.value.trim() == "") {
        errores = true;
        mostrarError(cajaPuesto, "Escribe el puesto");
    }

    if (!errores) {
        if (posicionEditar == -1) {
            listaEmpleados.push(new Empleado(nuevoCodigo(listaEmpleados), cajaNombre.value.trim(), cajaApellidos.value.trim(), cajaDni.value.trim(), cajaEmail.value.trim(), cajaPuesto.value.trim()));
        } else {
            listaEmpleados[posicionEditar].nombre = cajaNombre.value.trim();
            listaEmpleados[posicionEditar].apellidos = cajaApellidos.value.trim();
            listaEmpleados[posicionEditar].dni = cajaDni.value.trim();
            listaEmpleados[posicionEditar].email = cajaEmail.value.trim();
            listaEmpleados[posicionEditar].puesto = cajaPuesto.value.trim();
        }
        guardarEmpleados(listaEmpleados);
        location.href = "empleados.html";
    }
}
