onload=()=>{
    document.getElementsByClassName("enviar")[0].addEventListener('click', validar());
}

function validar(){
    let horas = document.getElementById("numeroHoras").value;

    let fechaLimite = document.getElementById("fechaLimite").value;
    let esValida = fechaLimite.match("/^([0-9]{2})\/([0-9]{2})\/([0-9]{4})$/");

    let dia = document.getElementsByClassName("dia").value;

    let personaContacto = document.getElementById("contacto").value;
    
    

    if(isNaN(horas) || horas > 10 || horas < 1){
        alert("Error, debes poner un numero de horas entre 1 y 10");
    }

    if(esValida){
        alert("La fecha esta en el formato correcto");
    } else {
        alert("La fecha tiene formato incorrecto");
    }
        

    

}