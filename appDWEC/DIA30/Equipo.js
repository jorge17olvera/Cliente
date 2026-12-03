export class Equipo {
    constructor(nombre="Sin nombre",ciudad,capacidad){
        this.nombre = nombre;
        this.ciudad = ciudad;
        this.capacidad = capacidad
    }
    getNombre(){
        return this.nombre
    }
}