export class Fichaje {
    constructor(codigo, codigoEmpleado, fecha, horaEntrada, horaSalida, observaciones) {
        this.codigo = codigo;
        this.codigoEmpleado = codigoEmpleado;
        this.fecha = fecha;
        this.horaEntrada = horaEntrada;
        this.horaSalida = horaSalida;
        this.observaciones = observaciones;
    }
    estaAbierto() {
        return this.horaSalida == "";
    }
    horasTrabajadas() {
        if (this.estaAbierto()) {
            return 0;
        }
        let entrada = this.horaEntrada.split(":");
        let salida = this.horaSalida.split(":");
        let minutosEntrada = parseInt(entrada[0]) * 60 + parseInt(entrada[1]);
        let minutosSalida = parseInt(salida[0]) * 60 + parseInt(salida[1]);
        return parseInt((minutosSalida - minutosEntrada) / 60 * 100) / 100;
    }
    imprimirDatos() {
        return `Fichaje ${this.codigo}: dia ${this.fecha}, de ${this.horaEntrada} a ${this.horaSalida}`;
    }
}
