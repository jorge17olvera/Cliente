onload = () => {
    let usuarioLogueado = sessionStorage.getItem("usuarioLogueado");
    if (!usuarioLogueado) {
        location.href = "login.html";
        return;
    }

    pintarTablaTurnos();

    document.getElementById("formTurno").addEventListener("submit", guardarTurno);

    document.getElementById("btnCancelarTurno").addEventListener("click", limpiarFormularioTurno);
};

function pintarTablaTurnos() {
    let turnos = JSON.parse(localStorage.getItem("turnos")) || [];
    let tbody = document.getElementById("tablaTurnos");
    tbody.innerHTML = "";

    turnos.forEach((t, index) => {
        let fila = `
            <tr>
                <td>${t.codigo}</td>
                <td>${t.nombre}</td>
                <td>${t.horaInicio} - ${t.horaFin}</td>
                <td>${t.tolerancia} min</td>
                <td>
                    <button type="button" onclick="cargarTurnoEditar(${index})">Editar</button>
                    <button type="button" onclick="eliminarTurno('${t.codigo}')" style="background: #dc3545; color: white; border: none; padding: 3px 8px; cursor: pointer;">Eliminar</button>
                </td>
            </tr>
        `;
        tbody.insertAdjacentHTML("beforeend", fila);
    });
}

function guardarTurno(e) {
    e.preventDefault();

    let codigo = document.getElementById("codigo").value.trim();
    let nombre = document.getElementById("nombre").value.trim();
    let horaInicio = document.getElementById("horaInicio").value.trim();
    let horaFin = document.getElementById("horaFin").value.trim();
    let tolerancia = Number(document.getElementById("tolerancia").value);
    let indiceEditando = Number(document.getElementById("indiceEditando").value);

    let turnos = JSON.parse(localStorage.getItem("turnos")) || [];

    if (indiceEditando === -1) {
        let existe = turnos.some(t => t.codigo === codigo);
        if (existe) {
            alert("Ya existe un turno con ese código.");
            return;
        }

        let nuevoTurno = { codigo, nombre, horaInicio, horaFin, tolerancia };
        turnos.push(nuevoTurno);
    } else {
        turnos[indiceEditando].nombre = nombre;
        turnos[indiceEditando].horaInicio = horaInicio;
        turnos[indiceEditando].horaFin = horaFin;
        turnos[indiceEditando].tolerancia = tolerancia;
    }

    localStorage.setItem("turnos", JSON.stringify(turnos));
    limpiarFormularioTurno();
    pintarTablaTurnos();
}

function cargarTurnoEditar(index) {
    let turnos = JSON.parse(localStorage.getItem("turnos")) || [];
    let t = turnos[index];

    document.getElementById("codigo").value = t.codigo;
    document.getElementById("codigo").disabled = true; // El código no se edita
    document.getElementById("nombre").value = t.nombre;
    document.getElementById("horaInicio").value = t.horaInicio;
    document.getElementById("horaFin").value = t.horaFin;
    document.getElementById("tolerancia").value = t.tolerancia;

    document.getElementById("indiceEditando").value = index;
    document.getElementById("tituloFormularioTurno").textContent = "Modificar Turno";
    document.getElementById("btnGuardarTurno").textContent = "Actualizar Turno";
    document.getElementById("btnCancelarTurno").style.display = "inline-block";
}

function eliminarTurno(codigo) {
    if (!confirm("¿Estás seguro de eliminar este turno?")) return;

    let turnos = JSON.parse(localStorage.getItem("turnos")) || [];
    let filtrados = turnos.filter(t => t.codigo !== codigo);

    localStorage.setItem("turnos", JSON.stringify(filtrados));
    pintarTablaTurnos();
}

function limpiarFormularioTurno() {
    document.getElementById("formTurno").reset();
    document.getElementById("codigo").disabled = false;
    document.getElementById("indiceEditando").value = "-1";
    document.getElementById("tituloFormularioTurno").textContent = "Añadir Nuevo Turno";
    document.getElementById("btnGuardarTurno").textContent = "Guardar Turno";
    document.getElementById("btnCancelarTurno").style.display = "none";
}