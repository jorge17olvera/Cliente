function inicializarDatos() {
    if (!localStorage.getItem("empleados") || !localStorage.getItem("turnos") || !localStorage.getItem("fichajes")) {
        return fetch("json/datos.json")
            .then(respuesta => respuesta.json())
            .then(datos => {
                localStorage.setItem("turnos", JSON.stringify(datos.turnos));
                localStorage.setItem("empleados", JSON.stringify(datos.empleados));
                localStorage.setItem("fichajes", JSON.stringify(datos.fichajes));
            })
            .catch(error => console.error("Error al cargar json/datos.json:", error));
    }
    return Promise.resolve();
}


function obtenerTurnos() {
    const lista = JSON.parse(localStorage.getItem("turnos")) || [];
    return lista.map(t => new Turno(t.codigo, t.nombre, t.horaInicio, t.horaFin, t.tolerancia, t.ubicacion));
}

function guardarTurnos(lista) {
    localStorage.setItem("turnos", JSON.stringify(lista));
}

function obtenerEmpleados() {
    const lista = JSON.parse(localStorage.getItem("empleados")) || [];
    return lista.map(e => new Empleado(e.dni, e.nombre, e.apellidos, e.email, e.password, e.departamento, e.turnoCodigo, e.horasDiarias));
}

function guardarEmpleados(lista) {
    localStorage.setItem("empleados", JSON.stringify(lista));
}

function obtenerFichajes() {
    const lista = JSON.parse(localStorage.getItem("fichajes")) || [];
    return lista.map(f => new Fichaje(f.id, f.dniEmpleado, f.codigoTurno, f.fecha, f.entrada, f.salida, f.observaciones));
}

function guardarFichajes(lista) {
    localStorage.setItem("fichajes", JSON.stringify(lista));
}


function establecerCookie(nombre, valor, dias = 7) {
    const fecha = new Date();
    fecha.setTime(fecha.getTime() + (dias * 24 * 60 * 60 * 1000));
    document.cookie = `${nombre}=${encodeURIComponent(valor)};expires=${fecha.toUTCString()};path=/`;
}

function obtenerCookie(nombre) {
    const cookies = document.cookie.split("; ");
    for (let c of cookies) {
        const [clave, valor] = c.split("=");
        if (clave === nombre) return decodeURIComponent(valor);
    }
    return "";
}


function verificarSesion() {
    const datos = sessionStorage.getItem("usuarioLogueado");
    if (!datos) {
        location.href = "login.html";
        return null;
    }
    const u = JSON.parse(datos);
    return new Empleado(u.dni, u.nombre, u.apellidos, u.email, u.password, u.departamento, u.turnoCodigo, u.horasDiarias);
}


function mostrarMensaje(idElemento, texto, esError = false) {
    const el = document.getElementById(idElemento);
    if (!el) return;
    el.textContent = texto;
    el.className = esError ? "error" : "aviso-ok";
    setTimeout(() => {
        el.textContent = "";
    }, 3000);
}

function fechaHoyISO() {
    const hoy = new Date();
    const y = hoy.getFullYear();
    const m = String(hoy.getMonth() + 1).padStart(2, "0");
    const d = String(hoy.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
}

function horaActualHHMM() {
    const ahora = new Date();
    const h = String(ahora.getHours()).padStart(2, "0");
    const m = String(ahora.getMinutes()).padStart(2, "0");
    return `${h}:${m}`;
}