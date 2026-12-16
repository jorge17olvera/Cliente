export class Empleado {
    constructor(codigo, nombre, apellidos, dni, email, puesto) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.dni = dni;
        this.email = email;
        this.puesto = puesto;
    }
    nombreCompleto() {
        return this.nombre + " " + this.apellidos;
    }
    esDelPuesto(puesto) {
        return puesto == "" || this.puesto == puesto;
    }
    imprimirDatos() {
        return `Empleado ${this.codigo}: ${this.nombreCompleto()}, DNI ${this.dni}, puesto ${this.puesto}`;
    }
}
