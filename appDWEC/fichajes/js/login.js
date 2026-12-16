import { recuperarUsuarios, limpiarErrores, mostrarError } from "./funcionesAuxiliares.js";

onload = () => {
    document.getElementById("botonEnviar").addEventListener("click", validarAcceso);
}

function validarAcceso(evento) {
    evento.preventDefault();
    limpiarErrores();

    let cajaUsuario = document.getElementById("usuario");
    let cajaClave = document.getElementById("clave");

    let patronUsuario = /^[a-zA-Z0-9]{4,12}$/;
    if (!patronUsuario.test(cajaUsuario.value.trim())) {
        mostrarError(cajaUsuario, "El usuario tiene entre 4 y 12 letras o numeros");
        return;
    }

    let listaUsuarios = recuperarUsuarios();
    let posicion = listaUsuarios.findIndex(usuario => usuario.usuario == cajaUsuario.value.trim() && usuario.clave == cajaClave.value);

    if (posicion == -1) {
        mostrarError(cajaClave, "Usuario o clave incorrectos");
    } else {
        sessionStorage.setItem("usuario", cajaUsuario.value.trim());
        location.href = "fichar.html";
    }
}
