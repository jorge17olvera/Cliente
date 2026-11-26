class MiMenu extends HTMLElement {
    connectedCallback() {
        const sesion = sessionStorage.getItem("usuarioLogueado");
        const usuario = sesion ? JSON.parse(sesion) : null;

        if (obtenerCookie("tema") === "oscuro") {
            document.body.classList.add("oscuro");
        }

        if (!usuario) {
            this.innerHTML = `
                <nav>
                    <div>
                        <a href="login.html">Iniciar Sesión</a>
                        <a href="registro.html">Registro</a>
                    </div>
                    <div>
                        <button type="button" id="btnTema" class="btn-gris">Cambiar Tema</button>
                    </div>
                </nav>
            `;
        } else {
            this.innerHTML = `
                <nav>
                    <div>
                        <a href="index.html">Inicio / Fichar</a>
                        <a href="empleados.html">Empleados</a>
                        <a href="turnos.html">Turnos</a>
                        <a href="fichajes.html">Historial Fichajes</a>
                    </div>
                    <div>
                        <span id="relojMenu" style="color: #fff; margin-right: 10px;">--:--:--</span>
                        <span style="color: #ffd700; margin-right: 10px;">${usuario.nombre}</span>
                        <button type="button" id="btnTema" class="btn-gris">Tema</button>
                        <button type="button" id="btnCerrarSesion" class="btn-rojo">Salir</button>
                    </div>
                </nav>
            `;

            const actualizarRelojMenu = () => {
                const reloj = this.querySelector("#relojMenu");
                if (reloj) reloj.textContent = new Date().toLocaleTimeString();
            };
            actualizarRelojMenu();
            setInterval(actualizarRelojMenu, 1000);

            this.querySelector("#btnCerrarSesion").addEventListener("click", () => {
                sessionStorage.removeItem("usuarioLogueado");
                location.href = "login.html";
            });
        }

        this.querySelector("#btnTema").addEventListener("click", () => {
            document.body.classList.toggle("oscuro");
            const esOscuro = document.body.classList.contains("oscuro");
            establecerCookie("tema", esOscuro ? "oscuro" : "claro", 30);
        });
    }
}

customElements.define("mi-menu", MiMenu);