
export class UIManager {
    private static instance: UIManager;

    private constructor() {
        // Constructor privado para evitar instanciación directa
    }

    public static getInstance(): UIManager {
        if (!UIManager.instance) {
            UIManager.instance = new UIManager();
        }
        return UIManager.instance;
    }

    public mostrarMensaje(mensaje: string): void {
        alert(mensaje);
    }
}