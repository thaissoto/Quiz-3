const casilla0 = document.getElementById("casilla0");
const casilla1 = document.getElementById("casilla1");
const casilla2 = document.getElementById("casilla2");
const casilla3 = document.getElementById("casilla3");
const casilla4 = document.getElementById("casilla4");
const casilla5 = document.getElementById("casilla5");
const casilla6 = document.getElementById("casilla6");
const casilla7 = document.getElementById("casilla7");
const casilla8 = document.getElementById("casilla8");
const mostrarGanadas = document.getElementById("ganadas");
const mostrarPerdidas = document.getElementById("perdidas");
const mostrarEmpates = document.getElementById("empates");
const btnReiniciar = document.getElementById("btnReiniciar");
const ganadorX = document.getElementById("ganadorX")
const ganadorO = document.getElementById("ganadorO")
const empate = document.getElementById("empate")
const msgGanador = document.getElementById("msgGanador")



const elementos = [casilla0, casilla1, casilla2, casilla3, casilla4, casilla5, casilla6, casilla7, casilla8];
let movimientosTablero = 0
const combinaciones = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // filas
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columnas
  [0, 4, 8], [2, 4, 6]              // diagonales
];

// Contadores
let ganadas = localStorage.getItem("ganadas") || 0;
let perdidas = localStorage.getItem("perdidas") || 0;
let empates = localStorage.getItem("empates") || 0;

function actualizarMarcador() {
  mostrarGanadas.textContent = ganadas;
  mostrarPerdidas.textContent = perdidas;
  mostrarEmpates.textContent = empates;
}

function movimientos() {
  elementos.forEach((casilla) => {
    casilla.addEventListener("click", () => {
      if (casilla.textContent !== "") return;
      casilla.textContent = "❤️"
      movimientosTablero++
      if (revisarGanador("❤️")) {
        ganadorX.textContent = "¡Ganaste ❤️!"
        setTimeout(() => {
          ganadorX.textContent = ""
        }, 1500);
        msgGanador.appendChild(ganadorX)
        ganadas++;
        localStorage.setItem("ganadas", ganadas)
        actualizarMarcador();
        reiniciar();
      }
      if (movimientosTablero == 9 && !revisarGanador("✨") || revisarGanador("❤️")) {
        empates++;
        msgGanador.textContent = "EMPATE 🤝"
         setTimeout(() => {
          msgGanador.textContent = ""
        }, 1500);
        msgGanador.appendChild(empate)
        localStorage.setItem("empates", empates)
        actualizarMarcador()
        reiniciar();
        return
      }

      setTimeout(() => {
        marcarAleatorio();
      }, 700);
    });
  });
}

function marcarAleatorio() {
  movimientosTablero++
  const vacias = elementos.filter(c => c.textContent === "")
  if (vacias.length === 0) return;

  const aleatoria = vacias[Math.floor(Math.random() * vacias.length)];
  aleatoria.textContent = "✨";

  if (revisarGanador("✨")) {
    msgGanador.textContent = "Perdiste 😢"
    perdidas++;
    localStorage.setItem("perdidas", perdidas)
    setTimeout(() => {
      msgGanador.textContent = ""
    }, 1500);
    actualizarMarcador();
    reiniciar();
  }
  if (movimientosTablero == 9 && !revisarGanador("✨") || revisarGanador("❤️")) {
    empates++;
    msgGanador.textContent = "EMPATE 🤝"
     setTimeout(() => {
          msgGanador.textContent = ""
        }, 1500);
        msgGanador.appendChild(empate)
        localStorage.setItem("empates", empates)  
    actualizarMarcador()
    reiniciar();
    return
  }

  // if (!revisarGanador("✨") || !revisarGanador("❤️")) {
  //   ("¡Empate!");
  //   empates++;
  //   actualizarMarcador();
  //   reiniciar();
  //   return;
  // }
}

function revisarGanador(simbolo) {
  return combinaciones.some(comb =>
    comb.every(i => elementos[i].textContent === simbolo)
  );


}

function Empate() {

  return elementos.every(c => c.textContent !== "");
}

function reiniciar() {
  elementos.forEach(c => c.textContent = "");
  movimientosTablero = 0
}

movimientos();

btnReiniciar.addEventListener("click", reiniciar);
actualizarMarcador()