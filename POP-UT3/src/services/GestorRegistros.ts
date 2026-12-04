import { Registro } from "../models/Registro";
import { Cinturon } from "../Enums/Cinturon";
import { Estado } from "../Enums/Estado";

export class GestorRegistros {
    private registros: Registro[] = [];
    private nextId: number = 1;

    registrarLuchador(nombre: string, fechaNacimiento: Date, peso: number, cinturon: Cinturon, estado: Estado): Registro {
        const registro = new Registro(this.nextId, nombre, fechaNacimiento, peso, cinturon, estado);
        this.registros.push(registro);
        this.nextId++;
        return registro;
    }

    buscarLuchador(id: number): Registro | null {
        for (let i = 0; i < this.registros.length; i++) {
            if (this.registros[i].id === id) {
                return this.registros[i];
            }
        }
        return null;
    }

    verInscritos(): Registro[] {
        return this.registros;
    }

    borrarInscripcion(id: number): boolean {
        const restantes: Registro[] = [];
        for (let i = 0; i < this.registros.length; i++) {
            if (this.registros[i].id !== id) {
                restantes.push(this.registros[i]);
            }
        }
        if (restantes.length < this.registros.length) {
            this.registros = restantes;
            return true;
        }
        return false;
    }

    cambiarEstado(id: number): Registro | null {
        const registro = this.buscarLuchador(id);
        if (registro) {
            switch (registro.getEstado()) {
                case Estado.Pendiente:
                    registro.setEstado(Estado.Pagado);
                    break;
                case Estado.Pagado:
                    registro.setEstado(Estado.Cancelado);
                    break;
                case Estado.Cancelado:
                    registro.setEstado(Estado.Pendiente);
                    break;
            }
            return registro;
        }
        return null;
    }

    buscarPorNombre(nombre: string): Registro[] {
        const resultados: Registro[] = [];
        for (let i = 0; i < this.registros.length; i++) {
            if (this.registros[i].getNombre().toLowerCase().includes(nombre.toLowerCase())) {
                resultados.push(this.registros[i]);
            }
        }
        return resultados;
    }

    luchadoresPorCinturon(cinturon: Cinturon): Registro[] {
        const resultados: Registro[] = [];
        for (let i = 0; i < this.registros.length; i++) {
            if (this.registros[i].getCinturon() === cinturon) {
                resultados.push(this.registros[i]);
            }
        }
        return resultados;
    }

    repartoPorCinturon(): number[] {
  const blancos = this.luchadoresPorCinturon(Cinturon.Blanco).length;
  const azules = this.luchadoresPorCinturon(Cinturon.Azul).length;
  const morados = this.luchadoresPorCinturon(Cinturon.Morado).length;
  const marrones = this.luchadoresPorCinturon(Cinturon.Marron).length;
  const negros = this.luchadoresPorCinturon(Cinturon.Negro).length;
  return [blancos, azules, morados, marrones, negros];
}
}