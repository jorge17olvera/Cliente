let empleadoActivo = null;
let intervaloReloj = null;

onload = () => {
    inicializarDatosPrueba();

    let cookieSesion = recuperarCookie("empleadoActivo");
    if (!cookieSesion) {
        location.href = "index.html";
        return;
    }

    empleadoActivo = JSON.parse(cookieSesion);

    cargarDatosEnComponentes();

    actualizarReloj();
    intervaloReloj = setInterval(actualizarReloj, 1000);

    document.getElementById("btnEntrada").addEventListener("click", () => registrarFichaje("Entrada"));
    document.getElementById("btnSalida").addEventListener("click", () => registrarFichaje("Salida"));

    document.getElementById("filtroTipo").addEventListener("change", aplicarFiltrosYMostrar);
    document.getElementById("filtroFecha").addEventListener("keyup", aplicarFiltrosYMostrar);
    document.getElementById("chkSoloMios").addEventListener("change", aplicarFiltrosYMostrar);
    document.getElementById("btnLimpiarFiltros").addEventListener("click", limpiarFiltros);

    actualizarEstadoEmpleado();
    aplicarFiltrosYMostrar();
};

function cargarDatosEnComponentes() {
    let cabecera = document.getElementById("cabeceraPrincipal");
    cabecera.setAttribute("usuario", `${empleadoActivo.nombre} ${empleadoActivo.apellidos}`);
    cabecera.setAttribute("departamento", empleadoActivo.departamento);

    cabecera.addEventListener("click", (evento) => {
        if (evento.target && evento.target.id === "btnCerrarSesion") {
            evento.preventDefault();
            borrarCookie("empleadoActivo");
            location.href = "index.html";
        }
    });

    let tarjeta = document.getElementById("tarjetaUsuario");
    tarjeta.setAttribute("nombre", empleadoActivo.nombre);
    tarjeta.setAttribute("apellidos", empleadoActivo.apellidos);
    tarjeta.setAttribute("dni", empleadoActivo.dni);
    tarjeta.setAttribute("departamento", empleadoActivo.departamento);
}

function actualizarReloj() {
    let ahora = new Date();
    document.getElementById("fechaActual").textContent = formatearFecha(ahora);
    document.getElementById("relojTiempoReal").textContent = formatearHora(ahora);
}

function formatearFecha(fecha) {
    let dia = String(fecha.getDate()).padStart(2, "0");
    let mes = String(fecha.getMonth() + 1).padStart(2, "0");
    let year = fecha.getFullYear();
    return `${dia}/${mes}/${year}`;
}

function formatearHora(fecha) {
    let horas = String(fecha.getHours()).padStart(2, "0");
    let minutos = String(fecha.getMinutes()).padStart(2, "0");
    let segundos = String(fecha.getSeconds()).padStart(2, "0");
    return `${horas}:${minutos}:${segundos}`;
}

function obtenerEstadoActualEmpleado() {
    let listaFichajes = obtenerListaStorage("fichajes");
    let misFichajes = listaFichajes.filter(f => f.dni === empleadoActivo.dni);

    if (misFichajes.length === 0) {
        return "Fuera";
    }

    let ultimoFichaje = misFichajes[misFichajes.length - 1];
    return ultimoFichaje.tipo === "Entrada" ? "Dentro" : "Fuera";
}

function actualizarEstadoEmpleado() {
    let estadoActual = obtenerEstadoActualEmpleado();
    let tarjeta = document.getElementById("tarjetaUsuario");
    tarjeta.setAttribute("estado", estadoActual);

    let listaFichajes = obtenerListaStorage("fichajes");
    let misFichajes = listaFichajes.filter(f => f.dni === empleadoActivo.dni);

    let entradas = misFichajes.filter(f => f.tipo === "Entrada").length;
    let salidas = misFichajes.filter(f => f.tipo === "Salida").length;

    document.getElementById("totalRegistros").textContent = misFichajes.length;
    document.getElementById("totalEntradas").textContent = entradas;
    document.getElementById("totalSalidas").textContent = salidas;

    if (misFichajes.length > 0) {
        let ultimo = misFichajes[misFichajes.length - 1];
        document.getElementById("ultimoMovimiento").textContent = `${ultimo.tipo} (${ultimo.hora})`;
    } else {
        document.getElementById("ultimoMovimiento").textContent = "Sin registros";
    }
}

function registrarFichaje(tipoMovimiento) {
    let inputObs = document.getElementById("observacionesFichaje");
    let spanErrorObs = document.getElementById("errorObservaciones");
    let observaciones = inputObs.value.trim();

    spanErrorObs.classList.add("oculto");
    spanErrorObs.textContent = "";

    let patronObs = /^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑüÜ\s.,;:()-]{0,100}$/;
    if (!patronObs.test(observaciones)) {
        spanErrorObs.textContent = "Las observaciones solo admiten texto estándar (máx. 100 caracteres).";
        spanErrorObs.classList.remove("oculto");
        return;
    }

    let estadoActual = obtenerEstadoActualEmpleado();

    if (tipoMovimiento === "Entrada" && estadoActual === "Dentro") {
        mostrarMensajeFeedback("Ya tienes una entrada abierta. Debes fichar salida antes.", "error");
        return;
    }

    if (tipoMovimiento === "Salida" && estadoActual === "Fuera") {
        mostrarMensajeFeedback("No puedes fichar salida sin haber registrado una entrada previa.", "error");
        return;
    }

    let ahora = new Date();
    let nuevoFichaje = {
        id: Date.now(),
        dni: empleadoActivo.dni,
        nombreCompleto: `${empleadoActivo.nombre} ${empleadoActivo.apellidos}`,
        departamento: empleadoActivo.departamento,
        fecha: formatearFecha(ahora),
        hora: formatearHora(ahora),
        tipo: tipoMovimiento,
        observaciones: observaciones !== "" ? observaciones : "Jornada ordinaria"
    };

    let listaFichajes = obtenerListaStorage("fichajes");
    listaFichajes.push(nuevoFichaje);
    guardarListaStorage("fichajes", listaFichajes);

    inputObs.value = "";
    actualizarEstadoEmpleado();
    aplicarFiltrosYMostrar();
    mostrarMensajeFeedback(`${tipoMovimiento} registrada correctamente a las ${nuevoFichaje.hora}.`, "exito");
}

function mostrarMensajeFeedback(texto, tipo) {
    let cajaMensaje = document.getElementById("mensajeFichaje");
    cajaMensaje.textContent = texto;
    cajaMensaje.className = `mensaje-estado ${tipo === "error" ? "mensaje-error" : "mensaje-exito"}`;
}

function aplicarFiltrosYMostrar() {
    let listaFichajes = obtenerListaStorage("fichajes");
    let tipoSeleccionado = document.getElementById("filtroTipo").value;
    let textoFecha = document.getElementById("filtroFecha").value.trim();
    let soloMios = document.getElementById("chkSoloMios").checked;

    let listaFiltrada = listaFichajes.filter(fichaje => {
        let cumpleUsuario = !soloMios || fichaje.dni === empleadoActivo.dni;
        let cumpleTipo = tipoSeleccionado === "Todos" || fichaje.tipo === tipoSeleccionado;
        let cumpleFecha = textoFecha === "" || fichaje.fecha.includes(textoFecha);
        return cumpleUsuario && cumpleTipo && cumpleFecha;
    });

    listaFiltrada.reverse();
    pintarTablaFichajes(listaFiltrada);
}

function pintarTablaFichajes(lista) {
    let tbody = document.getElementById("tbodyFichajes");
    tbody.innerHTML = "";

    if (lista.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="texto-centrado">No hay fichajes que coincidan con los filtros seleccionados.</td>
            </tr>`;
        return;
    }

    lista.forEach(fichaje => {
        let tr = document.createElement("tr");

        let claseBadge = fichaje.tipo === "Entrada" ? "badge-entrada" : "badge-salida";
        let esMio = fichaje.dni === empleadoActivo.dni;

        tr.innerHTML = `
            <td>${fichaje.fecha}</td>
            <td><strong>${fichaje.hora}</strong></td>
            <td>${fichaje.nombreCompleto}</td>
            <td>${fichaje.departamento}</td>
            <td><span class="badge ${claseBadge}">${fichaje.tipo}</span></td>
            <td>${fichaje.observaciones}</td>
            <td>
                ${esMio
                    ? `<button type="button" class="btn-eliminar" data-id="${fichaje.id}">Eliminar</button>`
                    : `<span>-</span>`}
            </td>
        `;

        let btnEliminar = tr.querySelector(".btn-eliminar");
        if (btnEliminar) {
            btnEliminar.addEventListener("click", () => eliminarFichaje(fichaje.id));
        }

        tbody.appendChild(tr);
    });
}

function eliminarFichaje(idFichaje) {
    let listaFichajes = obtenerListaStorage("fichajes");
    let posicion = listaFichajes.findIndex(f => f.id === idFichaje);

    if (posicion !== -1) {
        listaFichajes.splice(posicion, 1);
        guardarListaStorage("fichajes", listaFichajes);
        actualizarEstadoEmpleado();
        aplicarFiltrosYMostrar();
        mostrarMensajeFeedback("Registro eliminado del historial.", "exito");
    }
}

function limpiarFiltros() {
    document.getElementById("filtroTipo").value = "Todos";
    document.getElementById("filtroFecha").value = "";
    document.getElementById("chkSoloMios").checked = true;
    aplicarFiltrosYMostrar();
}