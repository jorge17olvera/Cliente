onload = () => {
    document.getElementsByClassName("enviar")[0].addEventListener('click', validar);
}

function validar(evento) {
    limpiarErrores();

    let errores = false;

    let horas = document.getElementById("numeroHoras").value;
    if (horas == "" || isNaN(horas) || horas < 1 || horas > 10) {
        errores = true;
        document.getElementById("numeroHoras").insertAdjacentHTML("afterend", "<p class='error' style='color:red;'>ERROR</p>");
    }

    let listaDias = [...document.getElementsByName("dia")];

    let contadorDiasSeleccionados = 0;
    let findeSeleccionado = false;

    listaDias.forEach(dia => {
        if (dia.checked) {
            contadorDiasSeleccionados++;
            if (dia.value == "fin-de-semana") {
                findeSeleccionado = true;
            }
        }
    });

    if (contadorDiasSeleccionados == 0 || (findeSeleccionado && contadorDiasSeleccionados > 1)) {
        errores = true;
        document.getElementsByClassName("dias")[0].insertAdjacentHTML("afterend", "<p class='error' style='color:red;'>ERROR</p>");
    }

    let arrayNombres = ["Maria", "Juan", "Jose", "Carmen", "Sonia", "Belen", "Susana"];
    let personaContacto = document.getElementById("contacto").value;

    if (!arrayNombres.includes(personaContacto)) {
        errores = true;
        document.getElementById("contacto").insertAdjacentHTML("afterend", "<p class='error' style='color:red;'>ERROR</p>");
    }

    let fechaLimite = document.getElementById("fechaLimite").value;
    let esValida = fechaLimite.match(/^\d{4}-\d{2}-\d{2}$/);
    if (!esValida || noEsFechaValida(fechaLimite) || noEsMayor5MesSiguiente(fechaLimite)) {
        errores = true;
        document.getElementById("fechaLimite").insertAdjacentHTML("afterend", "<p class='error' style='color:red;'>ERROR</p>");
    }

    if (errores) {
        evento.preventDefault();
    }
}

function limpiarErrores() {
    let listaErrores = [...document.getElementsByClassName("error")];
    listaErrores.forEach(error => error.remove());
}

function noEsFechaValida(textoFecha) {
    var dia = textoFecha.split("-")[2];
    var mes = textoFecha.split("-")[1];
    var year = textoFecha.split("-")[0];
    var fecha = new Date(year, mes - 1, dia);
    if (fecha.getFullYear() != year ||
        fecha.getMonth() != mes - 1 ||
        fecha.getDate() != dia) {
        return true;
    } else {
        return false;
    }
}

function noEsMayor5MesSiguiente(textoFecha) {
    var dia = textoFecha.split("-")[2];
    var mes = textoFecha.split("-")[1];
    var year = textoFecha.split("-")[0];
    var fecha = new Date(year, mes - 1, dia);

    let hoy = new Date();
    let mesSiguiente5 = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 5);
    if (fecha > mesSiguiente5 || fecha < hoy) {
        return true;
    } else {
        return false;
    }
}