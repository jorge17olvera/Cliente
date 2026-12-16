import { etiquetaMenu } from "./menu.js";
import { recuperarEmpleados, guardarEmpleados, recuperarFichajes, guardarFichajes, pintarFila } from "./funcionesAuxiliares.js";

let listaEmpleados = [];
let criterioOrden = "codigo";

onload = () => {
    listaEmpleados = recuperarEmpleados();
    rellenarPuestos();
    pintarTabla();
    document.getElementById("buscar").addEventListener("keyup", pintarTabla);
    document.getElementById("puesto").addEventListener("change", pintarTabla);
    document.getElementById("porNombre").addEventListener("click", ordenarPorNombre);
    document.getElementById("porCodigo").addEventListener("click", ordenarPorCodigo);
    document.getElementById("nuevo").addEventListener("click", nuevoEmpleado);
}

function rellenarPuestos() {
    let select = document.getElementById("puesto");
    let listaPuestos = [];
    listaEmpleados.forEach(empleado => {
        if (!listaPuestos.includes(empleado.puesto)) {
            listaPuestos.push(empleado.puesto);
            let opcion = document.createElement("option");
            opcion.textContent = empleado.puesto;
            select.appendChild(opcion);
        }
    })
}

function pintarTabla() {
    let texto = document.getElementById("buscar").value.toLowerCase();
    let puesto = document.getElementById("puesto").value;
    let listaFiltrada = listaEmpleados.filter(empleado => empleado.nombreCompleto().toLowerCase().includes(texto) && empleado.esDelPuesto(puesto));

    if (criterioOrden == "nombre") {
        listaFiltrada.sort((a, b) => {
            if (a.nombre > b.nombre) return 1;
            else return -1;
        });
    } else {
        listaFiltrada.sort((a, b) => a.codigo - b.codigo);
    }

    let tbody = document.getElementById("filas");
    tbody.innerHTML = "";
    listaFiltrada.forEach(empleado => {
        let listaDatos = [empleado.codigo, empleado.nombreCompleto(), empleado.dni, empleado.email, empleado.puesto];
        pintarFila(tbody, listaDatos, empleado.codigo, editarEmpleado, borrarEmpleado);
    })
}

function ordenarPorNombre() {
    criterioOrden = "nombre";
    pintarTabla();
}

function ordenarPorCodigo() {
    criterioOrden = "codigo";
    pintarTabla();
}

function nuevoEmpleado() {
    sessionStorage.setItem("editar", "");
    location.href = "empleado.html";
}

function editarEmpleado(evento) {
    sessionStorage.setItem("editar", evento.target.value);
    location.href = "empleado.html";
}

function borrarEmpleado(evento) {
    let codigo = evento.target.value;
    let posicion = listaEmpleados.findIndex(empleado => empleado.codigo == codigo);

    if (confirm("Se borra " + listaEmpleados[posicion].imprimirDatos() + " y todos sus fichajes")) {
        listaEmpleados.splice(posicion, 1);
        guardarEmpleados(listaEmpleados);
        let listaFichajes = recuperarFichajes();
        let fichajesRestantes = listaFichajes.filter(fichaje => fichaje.codigoEmpleado != codigo);
        guardarFichajes(fichajesRestantes);
        pintarTabla();
    }
}
