
class Cl_juego {
    constructor(r) { this._resultado = r; }
    get resultado() { return this._resultado; }
}

class Cl_equipo {
    constructor() {
        this._acGanados = 0;
        this._contJuegos = 0;
    }
    procesarJuego(j) {
        this._contJuegos++;
        if (j.resultado === 1) this._acGanados++;
    }
    porcentajeGanados() {
        if (this._contJuegos === 0) return 0;
        return (this._acGanados / this._contJuegos) * 100;
    }
}

const equipo = new Cl_equipo();
const datos = [1, 1, 0, 1, 0, 1];

datos.forEach(res => {
    let juego = new Cl_juego(res);
    equipo.procesarJuego(juego);
});

document.getElementById("salida").innerHTML = 
    `Se ganó el ${equipo.porcentajeGanados().toFixed(2)}% de los juegos`;