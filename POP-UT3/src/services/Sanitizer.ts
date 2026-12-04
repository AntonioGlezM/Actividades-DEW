

export class Sanitizer {

    private static readonly secuencias: string[] = [
        '<script>',
        'javascript:',
        'onerror=',
        'onload=',
        '<',
        '>'
    ];

    private static readonly secuenciasSQL: string[] = [
        "' or '1'='1",
        "--",
        "; drop",
        "union select",
    ];

    static limpiarEntrada(texto: string): string {
        const limpio = texto.trim();
        const minusculas = limpio.toLowerCase();
        for (let i = 0; i < Sanitizer.secuencias.length; i++) {
            const secuencia = Sanitizer.secuencias[i];
            if (minusculas.includes(secuencia)) {
                throw new Error("Alerta de seguridad. Texto no permitido: " + secuencia);
            }
        }

        for (let i = 0; i < Sanitizer.secuenciasSQL.length; i++) {
            const secuencia = Sanitizer.secuenciasSQL[i];
            if (minusculas.includes(secuencia)) {
                throw new Error("Alerta de seguridad. Texto con secuencia SQL no permitida: " + secuencia);
            }
        }
        return limpio;
    }
}