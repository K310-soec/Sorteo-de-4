let equipos = [
  { nombre: "Alfa-ntasma", presentacion: "Nunca van a clases" },
  { nombre: "Los Beta-Test", presentacion: "Siempre reprobando a prueba y error" },
  { nombre: "Los Gamma-zombies", presentacion: "Llegan a primera hora sin alma despues de desvelarse" },
  { nombre: "Fuerza Delta-sastre", presentacion: "Un desastre total pero con actitud" }
];

let pendientes = equipos.slice();

function sortear() {
  let boton = document.getElementById("btn-sortear");
  if (!boton) return;

  if (boton.disabled === true || pendientes.length === 0) {
    return;
  }

  boton.disabled = true;
  boton.innerText = "Sorteando...";
  boton.classList.add("animando");

  setTimeout(function() {
    let azar = Math.floor(Math.random() * pendientes.length);
    let elegido = pendientes.splice(azar, 1)[0];

    let lista = document.getElementById("lista-turnos");
    let nuevoElemento = document.createElement("li");
    nuevoElemento.innerText = elegido.nombre + " - " + elegido.presentacion;
    lista.appendChild(nuevoElemento);

    boton.classList.remove("animando");

    if (pendientes.length > 0) {
      boton.disabled = false;
      boton.innerText = "Sortear Turnos";
    } else {
      boton.disabled = true;
      boton.innerText = "Sortear Turnos";
      document.getElementById("estado-ronda").innerText = "sorteo completado";
      document.getElementById("btn-nueva-ronda").style.display = "inline-block";
    }
  }, 1500);
}

function nuevaRonda() {
  pendientes = equipos.slice();
  document.getElementById("lista-turnos").innerHTML = "";
  document.getElementById("estado-ronda").innerText = "La ronda se ah reinicidao lo puse para que quede claro";

  let boton = document.getElementById("btn-sortear");
  boton.disabled = false;
  boton.innerText = "Sortear Turnos";

  document.getElementById("btn-nueva-ronda").style.display = "none";
}