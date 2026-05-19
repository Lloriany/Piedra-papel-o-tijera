
let puntos = 0;


const btnPapel = document.getElementById('btn-papel');
const btnTijera = document.getElementById('btn-tijera');
const btnPiedra = document.getElementById('btn-piedra');

const pantallaJuego = document.getElementById('pantalla-juego');
const pantallaResultado = document.getElementById('pantalla-resultado');

const tuEleccion = document.getElementById('tu-eleccion');
const eleccionCasa = document.getElementById('eleccion-casa');
const textoResultado = document.getElementById('texto-resultado');
const btnJugarDeNuevo = document.getElementById('btn-jugar-de-nuevo');
const puntosEl = document.getElementById('puntos');


const iconos = {
  papel: 'images/icon-paper.svg',
  tijera: 'images/icon-scissors.svg',
  piedra: 'images/icon-rock.svg'
};


const colores = {
  papel: 'hsl(230, 89%, 62%)',
  tijera: 'hsl(39, 89%, 49%)',
  piedra: 'hsl(349, 71%, 52%)'
};


function eleccionComputadora() {
  const opciones = ['papel', 'tijera', 'piedra'];
  return opciones[Math.floor(Math.random() * 3)];
}


function decidirGanador(jugador, computadora) {
  if (jugador === computadora) return 'empate';
  if (
    (jugador === 'papel' && computadora === 'piedra') ||
    (jugador === 'tijera' && computadora === 'papel') ||
    (jugador === 'piedra' && computadora === 'tijera')
  ) return 'ganas';
  return 'pierdes';
}


function mostrarResultado(jugador) {
  const computadora = eleccionComputadora();
  const resultado = decidirGanador(jugador, computadora);


  tuEleccion.innerHTML = `<img src="${iconos[jugador]}" alt="${jugador}" />`;
  tuEleccion.style.background = colores[jugador];

  eleccionCasa.innerHTML = `<img src="${iconos[computadora]}" alt="${computadora}" />`;
  eleccionCasa.style.background = colores[computadora];

 
  if (resultado === 'ganas') {
    textoResultado.textContent = 'YOU WIN';
    puntos++;
  } else if (resultado === 'pierdes') {
    textoResultado.textContent = 'YOU LOSE';
    puntos--;
  } else {
    textoResultado.textContent = 'DRAW';
  }

  puntosEl.textContent = puntos;


  pantallaJuego.classList.add('oculto');
  pantallaResultado.classList.remove('oculto');
}


btnPapel.addEventListener('click', () => mostrarResultado('papel'));
btnTijera.addEventListener('click', () => mostrarResultado('tijera'));
btnPiedra.addEventListener('click', () => mostrarResultado('piedra'));


btnJugarDeNuevo.addEventListener('click', () => {
  pantallaResultado.classList.add('oculto');
  pantallaJuego.classList.remove('oculto');
});