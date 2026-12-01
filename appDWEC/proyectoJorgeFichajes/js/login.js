onload = () => {
    inicializarDatos().then(() => {
        const correoGuardado = obtenerCookie("ultimoEmail");
        if (correoGuardado !== "") {
            document.getElementById("email").value = correoGuardado;
            document.getElementById("recordarEmail").checked = true;
        }
    });

    document.getElementById("formLogin").addEventListener("submit", validarLogin);
};

function validarLogin(evento) {
    evento.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const recordar = document.getElementById("recordarEmail").checked;

    document.getElementById("errorEmail").textContent = "";
    document.getElementById("errorPassword").textContent = "";

    const patronEmail = /^\S+@\S+\.\S+$/;
    let valido = true;

    if (!patronEmail.test(email)) {
        document.getElementById("errorEmail").textContent = "Introduce un correo electrónico válido.";
        valido = false;
    }

    if (password.length < 6) {
        document.getElementById("errorPassword").textContent = "La contraseña debe tener al menos 6 caracteres.";
        valido = false;
    }

    if (!valido) return;

    const empleados = obtenerEmpleados();
    const encontrado = empleados.find(emp => emp.email === email && emp.password === password);

    if (encontrado) {
        if (recordar) {
            establecerCookie("ultimoEmail", email, 15);
        } else {
            establecerCookie("ultimoEmail", "", -1);
        }
        sessionStorage.setItem("usuarioLogueado", JSON.stringify(encontrado));
        location.href = "index.html";
    } else {
        mostrarMensaje("mensajeLogin", "Correo o contraseña incorrectos.", true);
    }
}