class MiTabla extends HTMLElement{
    constructor(){
        super();
        this.filas = this.getAttribute("filas");
        this.columnas = this.getAttribute("columnas");
        this.color = this.getAttribute("color");
    }
    connectedCallback(){
        this.innerHTML = this.template;
    }
    get template(){
        let contenidoHTML = `
        <style>
        table{
        background-color: ${this.color};
        border: 2px solid blue;
        }
        </style>
        <table><tbody>`

        for(let i=0;i<this.filas;i++){
            contenidoHTML +="<tr>"
            for(let j=0;j<this.columnas;j++){
                contenidoHTML +="<td>"
                contenidoHTML +="HOLA"
                contenidoHTML +="</td>"
            }
            contenidoHTML +="</tr>"
        }
        contenidoHTML +="</tbody></table>"

        return contenidoHTML;
    }
}
export let etiquetaMiTabla = window.customElements.define("mi-tabla",MiTabla);

