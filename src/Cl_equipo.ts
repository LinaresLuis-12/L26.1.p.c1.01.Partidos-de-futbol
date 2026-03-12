class Cl_juego {
    private _resultado: number;

    constructor(r: number) {
        this._resultado = r;
    }

    set resultado(r: number) {
        this._resultado = r;
    }

    get resultado(): number {
        return this._resultado;
    }
}

class Cl_equipo {
    private _acGanados: number;
    private _contJuegos: number;

    constructor() {
        this._acGanados = 0;
        this._contJuegos = 0;
    }

    procesarJuego(j: Cl_juego): void {
        this._contJuegos++;
        if (j.resultado === 1) {
            this._acGanados++;
        }
    }

    porcentajeGanados(): number {
        if (this._contJuegos === 0) return 0;
        return (this._acGanados / this._contJuegos) * 100;
    }
}

export { Cl_juego, Cl_equipo };