import { Equipo } from './Equipo.js'
import { etiquetaMiTabla } from './componenteTabla.js';

var listaEquiposNFL = [];
listaEquiposNFL.push(new Equipo("Dallas Cowboy", "Dalla", 50000));
listaEquiposNFL.push({
  nombre: "Steelers",
  ciudad: "Pitsburgh",
  capacidad: 30000,
});
let equipo3 = new Object();
equipo3.nombre = "Ravens";
equipo3.ciudad = "Minesota";
equipo3.capacidad = 100000;
listaEquiposNFL.push(equipo3);

function pintarEquipos(lista) {
  lista.sort((a, b) => {
    if (a.capacidad > b.capacidad) return 1;
    else {
      if (a.capacidad < b.capacidad) return -1;
      else {
        if (a.nombre > b.nombre) return 1;
        else return -1;
      }
    }
  });
  
  let select = document.getElementById("equipoAEliminar");
  let listaOption=[...select.getElementsByTagName("option")];
  let posicion = listaOption.length;
  while (posicion>1){
    listaOption[posicion-1].remove();
    posicion--;
  }

  lista.forEach((element) => {
    let opcion = document.createElement("option");
    opcion.innerText = element.nombre;
    select.appendChild(opcion);
  });
}
onload = () => {
  pintarEquipos(listaEquiposNFL);
  document
    .getElementById("eliminarEquipo")
    .addEventListener("click", eliminarEquipo);
};
function eliminarEquipo() {
  let equipo = document.getElementById("equipoAEliminar").value;
  if (equipo != "0") {
    let posicion = listaEquiposNFL.findIndex((a) => a.nombre == equipo);
    if (posicion != -1) {
      listaEquiposNFL.splice(posicion, 1);
      pintarEquipos(listaEquiposNFL);
      /*let lista=[...document.getElementById("equipoAEliminar").getElementsByTagName("option")];
                let posicion2=lista.findIndex( a=>a.value==equipo);
                lista[posicion2].remove();*/
      /*let lista=[...document.getElementById("equipoAEliminar").getElementsByTagName("option")];
                let posicion2=document.getElementById("equipoAEliminar").selectedIndex
                lista[posicion2].remove();*/
    } else {
      alert("Ese equipo no esta en la lista");
    }
  } else {
    alert("Debes seleccionar el equipo");
  }
}
