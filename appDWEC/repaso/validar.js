onload = () => {
    document.getElementsByClassName("enviar")[0].addEventListener("click", validar);

}
function validar(evento) {
    limpiarErrores();

    let errores = false;

    let cajaNumeroHoras = document.getElementById("numeroHoras");
    if (cajaNumeroHoras.value == "" || isNaN(cajaNumeroHoras.value) || cajaNumeroHoras.value < 1 || cajaNumeroHoras.value > 10) {
        errores = true;
        cajaNumeroHoras.insertAdjacentHTML("afterend", "<p class='error' style='color:red;'>ERROR</p>");
    }

    let listaDias = [...document.getElementsByName("dia")];

    let contadorDiasSeleccionados = 0;
    let findeSeleccionado = false;

    let diasSeleccionados = [];
    listaDias.forEach(dia => {
        if (dia.checked) {
            contadorDiasSeleccionados++;
            diasSeleccionados.push(dia.value);
            if (dia.value == "fin-de-semana") {
                findeSeleccionado = true;
            }
        }
    })

    if (contadorDiasSeleccionados == 0 || (findeSeleccionado && contadorDiasSeleccionados > 1)) {
        errores = true;
        document.getElementsByClassName("dias")[0].insertAdjacentHTML("afterend", "<p class='error' style='color:red;'>ERROR</p>");
    }


    let arrayNombres = ["Maria", "Juan", "Jose", "Carmen", "Sonia", "Belen", "Susana"];
    let cajaContacto = document.getElementById("contacto");

    if (!arrayNombres.includes(cajaContacto.value)) {
        errores = true;
        cajaContacto.insertAdjacentHTML("afterend", "<p class='error' style='color:red;'>ERROR</p>");
    }

    let cajaFecha = document.getElementById("fechaLimite");
    let patronFecha = /^\d{4}\/\d{2}\/\d{2}$/;
    if (!patronFecha.test(cajaFecha.value) || noEsFechaValida(cajaFecha.value) || noEsMayor5MesSiguiente(cajaFecha.value)) {
        errores = true;
        cajaFecha.insertAdjacentHTML("afterend", "<p class='error' style='color:red;'>ERROR</p>");
    }

    let codigoCliente = document.getElementById("codigo").value;
    let mes = document.getElementById("mes").value;


    if (errores) {
        evento.preventDefault();
    } else {//localStorage
        let listaCitas = [];
        if (localStorage.getItem("listaCitas")) {
            listaCitas = JSON.parse(localStorage.getItem("listaCitas"));
        }

        let citaBuscada = listaCitas.find(cita => cita.codigoCliente == codigoCliente && cita.fechaLimite.split("/")[1] == mes);
        if (citaBuscada) {
            alert("Ya existe una cita para este cliente en este mes");
            evento.preventDefault();
        } else {
            listaCitas.push({
                "codigoCliente": codigoCliente,
                "personaContacto": cajaContacto.value,
                "fechaLimite": cajaFecha.value,
                "dia": JSON.stringify(diasSeleccionados),
                "numeroHoras": cajaNumeroHoras.value
            })
            localStorage.setItem("listaCitas", JSON.stringify(listaCitas));
        }

    }

}

function limpiarErrores() {
    let listaErrores = [...document.getElementsByClassName("error")];
    listaErrores.forEach(error => error.remove());
}

function noEsFechaValida(textoFecha) {
    let dia = textoFecha.split("/")[2];
    let mes = textoFecha.split("/")[1];
    let year = textoFecha.split("/")[0];
    let fecha = new Date(year, mes - 1, dia);
    if (fecha.getFullYear() != year ||
        fecha.getMonth() != mes - 1 ||
        fecha.getDate() != dia) {
        return true;
    } else {
        return false;
    }
}

function noEsMayor5MesSiguiente(textoFecha) {
    let dia = textoFecha.split("/")[2];
    let mes = textoFecha.split("/")[1];
    let year = textoFecha.split("/")[0];
    let fecha = new Date(year, mes - 1, dia);

    let hoy = new Date();
    let mesSiguiente5 = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 5);
    if (fecha > mesSiguiente5 || fecha < hoy) {
        return true;
    } else {
        return false;
    }
}