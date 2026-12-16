import { recuperarUsuarios, guardarUsuarios, limpiarErrores, mostrarError } from "./funcionesAuxiliares.js";

onload = () => {
    document.getElementById("botonEnviar").addEventListener("click", validarRegistro);
}

function validarRegistro(evento) {
    evento.preventDefault();
    limpiarErrores();

    let errores = false;
    let listaUsuarios = recuperarUsuarios();

    let cajaUsuario = document.getElementById("usuario");
    let patronUsuario = /^[a-zA-Z0-9]{4,12}$/;
    if (!patronUsuario.test(cajaUsuario.value.trim())) {
        errores = true;
        mostrarError(cajaUsuario, "Entre 4 y 12 letras o numeros");
    } else if (listaUsuarios.find(usuario => usuario.usuario == cajaUsuario.value.trim())) {
        errores = true;
        mostrarError(cajaUsuario, "Ese usuario ya existe");
    }

    let cajaEmail = document.getElementById("email");
    let patronEmail = /^[\w.]+@\w+\.[a-z]{2,3}$/;
    if (!patronEmail.test(cajaEmail.value.trim())) {
        errores = true;
        mostrarError(cajaEmail, "El email no es valido");
    }

    let cajaClave = document.getElementById("clave");
    let patronClave = /^[a-zA-Z0-9]{6,}$/;
    if (!patronClave.test(cajaClave.value)) {
        errores = true;
        mostrarError(cajaClave, "Minimo 6 letras o numeros");
    }

    let cajaClave2 = document.getElementById("clave2");
    if (cajaClave2.value != cajaClave.value) {
        errores = true;
        mostrarError(cajaClave2, "Las claves no coinciden");
    }

    if (!errores) {
        listaUsuarios.push({
            "usuario": cajaUsuario.value.trim(),
            "email": cajaEmail.value.trim(),
            "clave": cajaClave.value
        })
        guardarUsuarios(listaUsuarios);
        location.href = "index.html";
    }
}
