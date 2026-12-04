
import { Cinturon } from "../Enums/Cinturon";
import { Estado } from "../Enums/Estado";

export class Registro {
    public readonly id: number;
    private _nombre: string = '';
    private _fechaNacimiento: Date = new Date();
    private _peso: number = 0;
    private cinturon: Cinturon;
    private estado: Estado;

    constructor(id: number, nombre: string, fechaNacimiento: Date, peso: number, cinturon: Cinturon, estado: Estado) {
        this.id = id;
        this.setNombre(nombre);
        this.setFechaNacimiento(fechaNacimiento);
        this.setPeso(peso);
        this.cinturon = cinturon;
        this.estado = estado;
    }

    getNombre(): string {
        return this._nombre;
    }

    setNombre(nombre: string): void {
        const nombreSinEspacios = nombre.trim();
        
        if (nombreSinEspacios.length < 3 || nombreSinEspacios.length > 40) {
            throw new Error("El nombre tiene que tener entre 3 y 40 caracteres");
        }
        this._nombre = nombreSinEspacios;
    }

    getFechaNacimiento(): Date {
        return this._fechaNacimiento;
    }

    setFechaNacimiento(fechaNacimiento: Date): void {
        if (Number.isNaN(fechaNacimiento.getTime())) {
            throw new Error("La fecha no es válida");
        }
        if (fechaNacimiento > new Date()) {
            throw new Error("La fecha de nacimiento no puede ser superior a la fecha actual");
        }
        this._fechaNacimiento = fechaNacimiento;
    }

    getPeso(): number {
        return this._peso;
    }

    setPeso(peso: number): void {
        if (Number.isNaN(peso)) {
            throw new Error("El peso tiene que ser un número válido");
        }

        if (peso < 20 || peso > 200) {
            throw new Error("El peso tiene que estar entre 20 y 200 kg");
        }
        this._peso = peso;
    }

    getCinturon(): Cinturon {
        return this.cinturon;
    }

    setCinturon(cinturon: Cinturon): void {
        this.cinturon = cinturon;
    }

    getEstado(): Estado {
        return this.estado;
    }

    setEstado(estado: Estado): void {
        this.estado = estado;
    }
}