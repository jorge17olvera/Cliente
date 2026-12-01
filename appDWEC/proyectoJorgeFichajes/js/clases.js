
class Turno {
    constructor(codigo, nombre, horaInicio, horaFin, tolerancia = 10, ubicacion = "Oficina Central") {
        this.codigo = codigo;
        this.nombre = nombre;
        this.horaInicio = horaInicio;
        this.horaFin = horaFin;
        this.tolerancia = Number(tolerancia);
        this.ubicacion = ubicacion;
    }

    obtenerFranja() {
        return `${this.horaInicio} - ${this.horaFin}`;
    }

    calcularMinutosTeoricos() {
        const [hIni, mIni] = this.horaInicio.split(":").map(Number);
        const [hFin, mFin] = this.horaFin.split(":").map(Number);
        let total = (hFin * 60 + mFin) - (hIni * 60 + mIni);
        if (total < 0) total += 24 * 60;
        return total;
    }

    esTurnoLargo() {
        return this.calcularMinutosTeoricos() > 480 ? "Sí" : "No";
    }
}

class Empleado {
    constructor(dni, nombre, apellidos, email, password, departamento, turnoCodigo = "T-MAN", horasDiarias = 8) {
        this.dni = dni;
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.email = email;
        this.password = password;
        this.departamento = departamento;
        this.turnoCodigo = turnoCodigo;
        this.horasDiarias = Number(horasDiarias);
    }

    obtenerNombreCompleto() {
        return `${this.nombre} ${this.apellidos}`;
    }

    calcularHorasSemanales() {
        return this.horasDiarias * 5;
    }

    cambiarTurno(nuevoCodigo) {
        this.turnoCodigo = nuevoCodigo;
    }
}

class Fichaje {
    constructor(id, dniEmpleado, codigoTurno, fecha, entrada, salida = "", observaciones = "") {
        this.id = Number(id);
        this.dniEmpleado = dniEmpleado;
        this.codigoTurno = codigoTurno;
        this.fecha = fecha;
        this.entrada = entrada;
        this.salida = salida;
        this.observaciones = observaciones;
    }

    estaAbierto() {
        return this.salida === "" || this.salida === null;
    }

    registrarSalida(horaSalida, obs = "") {
        this.salida = horaSalida;
        if (obs.trim() !== "") {
            this.observaciones = obs.trim();
        }
    }

    calcularTiempoTrabajado() {
        if (this.estaAbierto()) return "En curso";
        const [hEnt, mEnt] = this.entrada.split(":").map(Number);
        const [hSal, mSal] = this.salida.split(":").map(Number);
        let minutos = (hSal * 60 + mSal) - (hEnt * 60 + mEnt);
        if (minutos < 0) minutos += 24 * 60;
        const horas = Math.floor(minutos / 60);
        const mins = minutos % 60;
        return `${horas}h ${mins}m`;
    }
}