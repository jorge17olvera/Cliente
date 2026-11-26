onload = () => {
    let usuarioLogueado = sessionStorage.getItem("usuarioLogueado");
    if (!usuarioLogueado) {
        location.href = "login.html";
        return;
    }

    let empleado = JSON.parse(usuarioLogueado);
    document.getElementById("nombreUsuario").textContent = `${empleado.nombre} ${empleado.apellidos}`;

    let hoy = new Date();
    let fechaFormateada = hoy.toLocaleDateString();
    document.getElementById("fechaActual").textContent = fechaFormateada;

    setInterval(() => {
        let ahora = new Date();
        document.getElementById("reloj").textContent = ahora.toLocaleTimeString();
    }, 1000);

    document.getElementById("btnCerrarSesion").addEventListener("click", () => {
        sessionStorage.removeItem("usuarioLogueado");
        location.href = "login.html";
    });

    document.getElementById("btnEntrada").addEventListener("click", registrarEntrada);
    document.getElementById("btnSalida").addEventListener("click", registrarSalida);

    cargarFichajesHoy(empleado.dni);
};

function registrarEntrada() {
    let empleado = JSON.parse(sessionStorage.getItem("usuarioLogueado"));
    let fichajes = JSON.parse(localStorage.getItem("fichajes")) || [];
    let fechaHoy = new Date().toISOString().split("T")[0]; // YYYY-MM-DD
    let horaActual = new Date().toTimeString().split(" ")[0].substring(0, 5); // HH:MM

    let fichajeAbierto = fichajes.find(f => f.dni === empleado.dni && f.fecha === fechaHoy && f.salida === "");

    if (fichajeAbierto) {
        document.getElementById("mensajeEstado").textContent = "Ya tienes una entrada registrada hoy sin cerrar.";
        document.getElementById("mensajeEstado").style.color = "orange";
        return;
    }

    let nuevoFichaje = {
        id: fichajes.length > 0 ? fichajes[fichajes.length - 1].id + 1 : 1,
        dni: empleado.dni,
        turno: "T-MAN",
        fecha: fechaHoy,
        entrada: horaActual,
        salida: ""
    };

    fichajes.push(nuevoFichaje);
    localStorage.setItem("fichajes", JSON.stringify(fichajes));

    document.getElementById("mensajeEstado").textContent = `¡Entrada registrada a las ${horaActual}!`;
    document.getElementById("mensajeEstado").style.color = "green";

    cargarFichajesHoy(empleado.dni);
}

function registrarSalida() {
    let empleado = JSON.parse(sessionStorage.getItem("usuarioLogueado"));
    let fichajes = JSON.parse(localStorage.getItem("fichajes")) || [];
    let fechaHoy = new Date().toISOString().split("T")[0];
    let horaActual = new Date().toTimeString().split(" ")[0].substring(0, 5);

    let fichajeAbierto = fichajes.find(f => f.dni === empleado.dni && f.fecha === fechaHoy && f.salida === "");

    if (!fichajeAbierto) {
        document.getElementById("mensajeEstado").textContent = "No tienes ninguna entrada abierta hoy para cerrar.";
        document.getElementById("mensajeEstado").style.color = "red";
        return;
    }

    fichajeAbierto.salida = horaActual;
    localStorage.setItem("fichajes", JSON.stringify(fichajes));

    document.getElementById("mensajeEstado").textContent = `¡Salida registrada a las ${horaActual}! Jornada cerrada.`;
    document.getElementById("mensajeEstado").style.color = "green";

    cargarFichajesHoy(empleado.dni);
}

function cargarFichajesHoy(dniEmpleado) {
    let fichajes = JSON.parse(localStorage.getItem("fichajes")) || [];
    let tbody = document.getElementById("tablaFichajesHoy");
    tbody.innerHTML = "";

    let misFichajes = fichajes.filter(f => f.dni === dniEmpleado);

    misFichajes.forEach(f => {
        let fila = `
            <tr>
                <td>${f.fecha}</td>
                <td>${f.entrada}</td>
                <td>${f.salida !== "" ? f.salida : "En curso..."}</td>
                <td>${f.salida !== "" ? "Completado" : "Abierto"}</td>
            </tr>
        `;
        tbody.insertAdjacentHTML("beforeend", fila);
    });
}