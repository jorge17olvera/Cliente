class MenuApp extends HTMLElement {
    constructor() {
        super();
    }
    get template() {
        return `<nav>
            <a href="fichar.html">Fichar</a>
            <a href="empleados.html">Empleados</a>
            <a href="fichajes.html">Fichajes</a>
            <a href="index.html" id="cerrarSesion">Cerrar sesion</a>
        </nav>`;
    }
    connectedCallback() {
        if (!sessionStorage.getItem("usuario")) {
            location.replace("index.html");
        }
        this.innerHTML = this.template;
        document.getElementById("cerrarSesion").addEventListener("click", cerrarSesion);
    }
}
function cerrarSesion() {
    sessionStorage.setItem("usuario", "");
}
export let etiquetaMenu = window.customElements.define("menu-app", MenuApp);
