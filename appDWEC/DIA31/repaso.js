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
document.getElementById("tarjeta-bienvenida").setAttribute("style", "background-color:red; font-size: 20px; color:green; border:solid blue 2px");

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
}, 30000000)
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

/*11. Añadir tareas
Programa el botón de añadir tarea. Debe leer el campo, crear un nuevo li, insertarlo en la lista y limpiar el campo. No se permiten tareas vacías.*/
document.getElementById("boton-anadir-tarea").addEventListener("click", anadirTarea);
function anadirTarea() {
    let nuevaTarea=document.getElementById("nueva-tarea").value;
    if (nuevaTarea!="") {
        let tarea=document.createElement("li");
        tarea.textContent=`${nuevaTarea}`;
        document.getElementById("lista-tareas").appendChild(tarea);
    }
}

/*12. Eliminar tareas
Programa el botón de borrar última tarea. Controla el caso en que la lista esté vacía y muestra un mensaje informativo.*/
document.getElementById("boton-borrar-ultima").addEventListener("click", borrarUltimaTarea);
function borrarUltimaTarea() {
    let ultimoLista=document.getElementById("lista-tareas").lastElementChild;
    ultimoLista.remove();
}

/*13. Marcar tareas
Al pulsar una tarea, debe alternar entre pendiente y completada. Utiliza una clase CSS para representar visualmente el estado.*/
let elementosLista=document.getElementById("lista-tareas").querySelectorAll("li");

elementosLista.forEach(li=>{
    li.addEventListener("click", ()=>{
        li.classList.toggle("completada");
    })
})


/*14. Insertar en posiciones
Añade una tarea al principio de la lista. Después crea otro control para insertar una tarea en una posición elegida por el usuario.*/
let boton=document.createElement("button");
boton.textContent="texto-posicion";
boton.id="anadir-posicion";
document.getElementsByClassName("toolbar")[0].appendChild(boton);
document.getElementById("anadir-posicion").addEventListener("click", anadirEnPosicion);
function anadirEnPosicion() {
    let nuevaTarea=document.getElementById("nueva-tarea").value;
    if (nuevaTarea!="") {
        let tarea=document.createElement("li");
        let textoTarea=nuevaTarea.split("-")[0];
        let posicion=nuevaTarea.split("-")[1]-1;
        let referencia=document.getElementById("lista-tareas").children[posicion]||null;
        tarea.textContent=`${textoTarea}`;
        document.getElementById("lista-tareas").insertBefore(tarea, referencia);
    }
}

/*15. Eliminar por selección
Permite seleccionar una tarea y eliminarla. Añade una confirmación antes de borrarla.*/



/*23. Carrito funcional
Implementa los botones de los productos. Al añadir un producto, actualiza el número de artículos, la lista del carrito y el subtotal. 
Permite eliminar productos del carrito.*/
let listaProducto=[...document.getElementsByClassName("product")];
let listaCarrito=[];
if (localStorage.getItem("listaCarrito")) {
    listaCarrito=JSON.parse(localStorage.getItem("listaCarrito"));
}
listaProducto.forEach(producto=>{
    producto.getElementsByTagName("button")[0].addEventListener("click", ()=>{
        listaCarrito.push({
            "nombre": producto.getElementsByTagName("h3")[0].textContent,
            "precio": producto.getAttribute("data-precio")
    })
    localStorage.setItem("listaCarrito", JSON.stringify(listaCarrito));
    });
})

let subtotal=0;
let numeroProductos=0;
let carrito=document.getElementById("lista-carrito");
document.getElementById("carrito-vacio").remove();
JSON.parse(localStorage.getItem("listaCarrito")).forEach(producto=>{
    numeroProductos++;
    subtotal+=parseFloat(producto.precio);
    let prod=document.createElement("li");
    prod.textContent=producto.nombre;
    carrito.appendChild(prod);
})

document.getElementById("numero-articulos").textContent=numeroProductos;
document.getElementById("subtotal-carrito").textContent=subtotal+"€";
