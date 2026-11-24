onload=()=>{
    document.getElementsByClassName("enviar")[0].addEventListener("click", validar);
    document.getElementsByClassName("limpiar")[0].addEventListener("click", limpiarErrores);
}
function validar() {
    let errores=false;
    document.getElementsByClassName("enviar")[0].setAttribute("type", "button");
    
    let cajaNumeroHoras=document.getElementById("numeroHoras");
    if (cajaNumeroHoras.value=""||isNaN(cajaNumeroHoras.value)|| cajaNumeroHoras.value<1||cajaNumeroHoras.value>10) {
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


    if (!errores) {
        document.forms[0].submit();
    }

}

function limpiarErrores() {
    document.getElementsByClassName("error").textContent="";
}