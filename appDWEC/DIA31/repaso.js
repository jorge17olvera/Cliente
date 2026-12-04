// 01. Seleccionar elementos Selecciona el título principal, el párrafo introductorio y el nombre del estudiante. 
// Muestra los tres elementos en la consola.
let tituloPrincipal=document.querySelector("header").querySelector("h1");
let parrafoIntroductorio=document.querySelector("header").querySelector("p");
let nombreEstudiante=document.getElementById("nombre-estudiante");
console.log(tituloPrincipal.textContent, parrafoIntroductorio.textContent, nombreEstudiante.textContent);

/*02. Modificar contenido
Cambia el título principal y el texto del párrafo introductorio. Modifica también el contenido de la palabra destacada. 
Utiliza la propiedad adecuada para no interpretar el texto como HTML.*/
tituloPrincipal.textContent="Titulo cambiado";
parrafoIntroductorio.textContent="Texto cambiado";
document.getElementById("palabra-clave").textContent="palabra importante cambiada";

/*03. Cambiar estilos
Modifica el color, el tamaño de fuente, el fondo y el borde de la tarjeta de bienvenida. Prueba tanto la propiedad style como las clases CSS.*/
document.getElementById("tarjeta-bienvenida").setAttribute("style", "background-color:red; font-size: 20px; color:white; border:solid blue 2px");

/*04. Gestionar clases
Crea una clase CSS llamada resaltado. Añádela a varios elementos, quítala y alterna su presencia. Comprueba el resultado con classList.*/
tituloPrincipal.classList="resaltado";

/*05. Atributos y propiedades
Cambia el destino del enlace de documentación, añade un atributo title y modifica el atributo alt de una imagen que añadas a la página.*/
let enlaceDocu=document.getElementById("enlace-documentacion")
enlaceDocu.setAttribute("href", "https://marca.com");
enlaceDocu.setAttribute("title", "HOLA");
let fotoAñadir=document.createElement("img");
fotoAñadir.src="./foto.jpeg"
fotoAñadir.alt='foto añadida con js'
parrafoIntroductorio.append(fotoAñadir);

/*06. Contar elementos
Calcula cuántos elementos li, tarjetas de producto, botones y campos de formulario existen. Muestra los resultados por consola.*/
let numeroLi=document.querySelectorAll("li").length;
console.log(numeroLi);
let numeroTarjetasProducto=[...document.getElementsByClassName("tarjeta-productos")].length;
console.log(numeroTarjetasProducto);
let numeroBotones=document.querySelectorAll("button").length;
console.log(numeroBotones);

/*07. Recorrer la lista
Recorre las tareas y aplica un estilo diferente a las que tengan prioridad alta. Después muestra el texto de cada tarea en la consola.*/
let listaTareas=document.getElementById("lista-tareas");
let listaDeTareas=[...listaTareas.querySelectorAll("li")];
listaDeTareas.forEach(tarea=>{
    if(tarea.getAttribute("data-prioridad")=="alta"){
    tarea.style="color:green;"
    }
})

/*08. Mostrar y ocultar
Oculta la tarjeta de perfil y vuelve a mostrarla. Repite el ejercicio usando una clase CSS en lugar de modificar directamente display.*/
/*document.getElementById("tarjeta-perfil").style.display="none"
setTimeout(()=>{
    document.getElementById("tarjeta-perfil").style.display="";
}, 3000)*/
setInterval(()=>{
    document.getElementById("tarjeta-perfil").classList.toggle("desaparecer");
}, 3000)
//document.getElementById("tarjeta-perfil").classList.remove("desaparecer");

/*09. Leer formularios
Lee el valor de cada campo del formulario y muéstralo en la consola. Distingue entre value, checked y el texto visible de una opción.*/
let listaInputs=document.querySelectorAll("input");

listaInputs.forEach(input=>{
    if (input.type=="text") {
        console.log(input.value);       
    }else if (input.type=="radio") {
        console.log(input.checked, input.value);
    }

});

/*10. Propiedades del documento
Muestra en la consola el título del documento, la URL, el número de imágenes, el número de enlaces y la fecha actual.*/
console.log(document.title);
console.log(document.URL);
let numeroImagenes=document.querySelectorAll("img").length;
console.log(numeroImagenes);
let numeroEnlaces=document.querySelectorAll("a").length;
console.log(numeroEnlaces);
let fechaActual=new Date();
console.log(fechaActual);
