onload=()=>{
    document.getElementsByClassName("enviar")[0].addEventListener("click", validar);
    document.getElementsByClassName("limpiar")[0].addEventListener("click", limpiarErrores);
    document.getElementsByClassName("enviar")[0].setAttribute("type", "button");

}
function validar() {
    limpiarErrores();

    let errores=false;
    
    let cajaNumeroHoras=document.getElementById("numeroHoras");
    if (cajaNumeroHoras.value==""||isNaN(cajaNumeroHoras.value)|| cajaNumeroHoras.value<1||cajaNumeroHoras.value>10) {
        errores=true;

        cajaNumeroHoras.insertAdjacentHTML("afterend", "<p class='error' style='color:red;'>ERROR</p>");
    }

    let lunes=document.getElementsByName("dia")[0];
    let martes=document.getElementsByName("dia")[1];
    let mier=document.getElementsByName("dia")[2];
    let juev=document.getElementsByName("dia")[3];
    let vie=document.getElementsByName("dia")[4];
    let finde=document.getElementsByName("dia")[5];
    
    if ((!lunes.checked && !martes.checked && !mier.checked && !juev.checked && !vie.checked && !finde.checked) || 
        ((lunes.checked || martes.checked || mier.checked || juev.checked || vie.checked) && finde.checked)) {
        errores=true;
        document.getElementsByClassName("dias")[0].insertAdjacentHTML("afterend", "<p class='error' style='color:red;'>ERROR</p>");
    }


    let arrayNombres=["Maria","Juan","Jose","Carmen","Sonia","Belen","Susana"];
    let cajaContacto=document.getElementById("contacto");

    if (!arrayNombres.includes(cajaContacto.value)) {
        errores=true;
        cajaContacto.insertAdjacentHTML("afterend", "<p class='error' style='color:red;'>ERROR</p>");
    }

    let cajaFecha=document.getElementById("fechaLimite");
    let patronFecha = /^\d{4}\/\d{2}\/\d{2}$/;
    if (!patronFecha.test(cajaFecha.value) || noEsFechaValida(cajaFecha.value) || noEsMayor5MesSiguiente(cajaFecha.value)) {
        errores=true;
        cajaFecha.insertAdjacentHTML("afterend", "<p class='error' style='color:red;'>ERROR</p>");
    }


    if (!errores) {
        document.forms[0].submit();
    }

}

function limpiarErrores() {
    let listaErrores=[...document.getElementsByClassName("error")];
    listaErrores.forEach(error=>error.remove());
}

function noEsFechaValida(textoFecha) {
            var dia = textoFecha.split("/")[2];
            var mes = textoFecha.split("/")[1];
            var year = textoFecha.split("/")[0];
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
    var dia = textoFecha.split("/")[2];
    var mes = textoFecha.split("/")[1];
    var year = textoFecha.split("/")[0];
    var fecha = new Date(year, mes - 1, dia);

    let hoy=new Date();
    let mesSiguiente5=new Date(hoy.getFullYear(), hoy.getMonth()+1, 5);
    if (fecha>mesSiguiente5||fecha<hoy) {
        return true;
    } else {
        return false;
    }
}