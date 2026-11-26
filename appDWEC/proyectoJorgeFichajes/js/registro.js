onload = () => {
    document.getElementById("formRegistro").addEventListener("submit", validarRegistro);
};

function validarRegistro(evento) {
    evento.preventDefault();

    document.getElementById("errorDni").textContent = "";
    document.getElementById("errorNombre").textContent = "";
    document.getElementById("errorApellidos").textContent = "";
    document.getElementById("errorEmail").textContent = "";
    document.getElementById("errorPassword").textContent = "";
    document.getElementById("mensajeGlobal").textContent = "";

    let dni = document.getElementById("dni").value.trim();
    let nombre = document.getElementById("nombre").value.trim();
    let apellidos = document.getElementById("apellidos").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let departamento = document.getElementById("departamento").value.trim();

    let hayErrores = false;

    let patronDni = /^\d{8}[A-Za-z]$/;
    let patronEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+rit?$/i;
    let patronEmailSimple = /^\S+@\S+\.\S+$/;
    let patronPassword = /^(?=.*[A-Z])(?=.*\d).{8,}$/; // Al menos 8 caracteres, 1 mayúscula y 1 número

    if (!patronDni.test(dni)) {
        document.getElementById("errorDni").textContent = "DNI no válido (8 números y 1 letra).";
        hayErrores = true;
    }

    if (nombre === "") {
        document.getElementById("errorNombre").textContent = "El nombre es obligatorio.";
        hayErrores = true;
    }

    if (apellidos === "") {
        document.getElementById("errorApellidos").textContent = "Los apellidos son obligatorios.";
        hayErrores = true;
    }

    if (!patronEmailSimple.test(email)) {
        document.getElementById("errorEmail").textContent = "Formato de correo no válido.";
        hayErrores = true;
    }

    if (!patronPassword.test(password)) {
        document.getElementById("errorPassword").textContent = "Mínimo 8 caracteres, una mayúscula y un número.";
        hayErrores = true;
    }

    if (hayErrores) {
        return;
    }

    let empleados = JSON.parse(localStorage.getItem("empleados")) || [];

    // Comprobamos si el DNI o email ya existen
    let existe = empleados.some(emp => emp.dni === dni || emp.email === email);
    if (existe) {
        document.getElementById("mensajeGlobal").textContent = "Ya existe un empleado con ese DNI o correo.";
        return;
    }

    let nuevoEmpleado = {
        dni: dni,
        nombre: nombre,
        apellidos: apellidos,
        email: email,
        password: password,
        departamento: departamento || "General",
        horas: 8
    };

    empleados.push(nuevoEmpleado);
    localStorage.setItem("empleados", JSON.stringify(empleados));

    alert("¡Registro completado con éxito! Ahora puedes iniciar sesión.");
    location.href = "login.html";
}