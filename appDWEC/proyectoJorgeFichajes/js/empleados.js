onload = () => {
    let usuarioLogueado = sessionStorage.getItem("usuarioLogueado");
    if (!usuarioLogueado) {
        location.href = "login.html";
        return;
    }

    pintarTablaEmpleados();

    document.getElementById("buscador").addEventListener("keyup", filtrarEmpleados);

    document.getElementById("formEmpleado").addEventListener("submit", guardarEmpleado);

    document.getElementById("btnCancelar").addEventListener("click", limpiarFormulario);
};

function pintarTablaEmpleados(listaPersonalizada = null) {
    let empleados = listaPersonalizada || JSON.parse(localStorage.getItem("empleados")) || [];
    let tbody = document.getElementById("tablaEmpleados");
    tbody.innerHTML = "";

    empleados.forEach((emp, index) => {
        let fila = `
            <tr>
                <td>${emp.dni}</td>
                <td>${emp.nombre} ${emp.apellidos}</td>
                <td>${emp.email}</td>
                <td>${emp.departamento}</td>
                <td>
                    <button type="button" onclick="cargarParaEditar(${index})">Editar</button>
                    <button type="button" onclick="eliminarEmpleado('${emp.dni}')" style="background: #dc3545; color: white; border: none; padding: 3px 8px; cursor: pointer;">Eliminar</button>
                </td>
            </tr>
        `;
        tbody.insertAdjacentHTML("beforeend", fila);
    });
}

function filtrarEmpleados() {
    let texto = document.getElementById("buscador").value.trim().toLowerCase();
    let empleados = JSON.parse(localStorage.getItem("empleados")) || [];

    let filtrados = empleados.filter(emp => 
        emp.nombre.toLowerCase().includes(texto) || 
        emp.apellidos.toLowerCase().includes(texto) || 
        emp.departamento.toLowerCase().includes(texto)
    );

    pintarTablaEmpleados(filtrados);
}

function guardarEmpleado(e) {
    e.preventDefault();

    let dni = document.getElementById("dni").value.trim();
    let nombre = document.getElementById("nombre").value.trim();
    let apellidos = document.getElementById("apellidos").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let departamento = document.getElementById("departamento").value.trim();
    let indiceEditando = Number(document.getElementById("indiceEditando").value);

    let empleados = JSON.parse(localStorage.getItem("empleados")) || [];

    if (indiceEditando === -1) {
        let existe = empleados.some(emp => emp.dni === dni);
        if (existe) {
            alert("Ya existe un empleado con ese DNI.");
            return;
        }

        let nuevo = { dni, nombre, apellidos, email, password, departamento, horas: 8 };
        empleados.push(nuevo);
    } else {
        empleados[indiceEditando].nombre = nombre;
        empleados[indiceEditando].apellidos = apellidos;
        empleados[indiceEditando].email = email;
        empleados[indiceEditando].password = password;
        empleados[indiceEditando].departamento = departamento;
    }

    localStorage.setItem("empleados", JSON.stringify(empleados));
    limpiarFormulario();
    pintarTablaEmpleados();
}

function cargarParaEditar(index) {
    let empleados = JSON.parse(localStorage.getItem("empleados")) || [];
    let emp = empleados[index];

    document.getElementById("dni").value = emp.dni;
    document.getElementById("dni").disabled = true;
    document.getElementById("nombre").value = emp.nombre;
    document.getElementById("apellidos").value = emp.apellidos;
    document.getElementById("email").value = emp.email;
    document.getElementById("password").value = emp.password;
    document.getElementById("departamento").value = emp.departamento;

    document.getElementById("indiceEditando").value = index;
    document.getElementById("tituloFormulario").textContent = "Modificar Empleado";
    document.getElementById("btnGuardar").textContent = "Actualizar Empleado";
    document.getElementById("btnCancelar").style.display = "inline-block";
}

function eliminarEmpleado(dni) {
    if (!confirm("¿Estás seguro de que deseas eliminar este empleado?")) return;

    let empleados = JSON.parse(localStorage.getItem("empleados")) || [];
    let filtrados = empleados.filter(emp => emp.dni !== dni);

    localStorage.setItem("empleados", JSON.stringify(filtrados));
    pintarTablaEmpleados();
}

function limpiarFormulario() {
    document.getElementById("formEmpleado").reset();
    document.getElementById("dni").disabled = false;
    document.getElementById("indiceEditando").value = "-1";
    document.getElementById("tituloFormulario").textContent = "Añadir Nuevo Empleado";
    document.getElementById("btnGuardar").textContent = "Guardar Empleado";
    document.getElementById("btnCancelar").style.display = "none";
}