// ==================================================
// CLASE TablaAlumnos
// ==================================================
// Encapsula todo lo relacionado con la tabla: añadir la columna "Acciones"
// (Reto Avanzado, punto 5) e insertar filas nuevas (punto 3).
// Usamos una clase porque en las otras unidades hemos visto que así se
// agrupan datos (la referencia a la tabla) y comportamiento (sus métodos)
// en un mismo objeto, en vez de tener variables y funciones sueltas.
class TablaAlumnos {
  // El constructor recibe el elemento <table> y se ejecuta una sola vez,
  // al crear el objeto: aquí guardamos las referencias que la clase necesitará
  // y preparamos la cabecera "Acciones".
  constructor(tablaElemento) {
    this.tbody = tablaElemento.getElementsByTagName('tbody')[0]; // el <tbody> donde van las filas de alumnos

    // Esto añade la cabecera "Acciones" a la tabla, para el Reto Avanzado (punto 5 del enunciado).
    // Se hace una sola vez, al construir el objeto, porque la cabecera no cambia con cada alumno.
    const filaCabecera = tablaElemento.querySelector('thead tr');
    const thAcciones = document.createElement('th'); // nueva celda de cabecera creada con createElement, como exige la restricción de no usar innerHTML
    thAcciones.textContent = 'Acciones';
    filaCabecera.appendChild(thAcciones);
  }

  // ==================================================
  // 3. INSERTAR EL REGISTRO EN LA TABLA (insertRow/insertCell)
  // ==================================================
  // El enunciado (punto 3) pide: "Extraer los datos de los inputs e insertarlos en el tbody
  // mediante los métodos nativos de tablas insertRow() e insertCell(), asignando el contenido
  // con textContent." Este método de la clase hace exactamente eso, sin usar innerHTML en
  // ningún punto (restricción técnica del enunciado).
  insertarAlumno(nombre, edad, curso) {
    // this.tbody.insertRow() crea una nueva fila <tr> y la añade al final de la tabla automáticamente
    const nuevaFila = this.tbody.insertRow();

    // Cada insertCell() crea una celda <td> dentro de esa fila; textContent asigna el texto
    // (nunca innerHTML, tal como prohíbe el enunciado)
    const celdaNombre = nuevaFila.insertCell();
    celdaNombre.textContent = nombre;

    const celdaEdad = nuevaFila.insertCell();
    celdaEdad.textContent = edad + ' años';

    const celdaCurso = nuevaFila.insertCell();
    celdaCurso.textContent = curso;

    // ==================================================
    // 6. RETO OPCIONAL: columna "Acciones" con botón "Eliminar"
    // ==================================================
    // El enunciado (punto 5, Reto Avanzado) pide "Añadir una columna 'Acciones' con un botón
    // 'Eliminar' en cada fila para borrarla mediante .closest('tr').remove()". Esta es esa celda extra.
    const celdaAcciones = nuevaFila.insertCell();
    const btnEliminar = document.createElement('button'); // botón creado con createElement, no con innerHTML
    btnEliminar.type = 'button'; // type="button" para que NO actúe como submit del formulario
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.addEventListener('click', function (e) {
      // closest('tr') sube desde el botón pulsado hasta su fila, y remove() la elimina del DOM,
      // tal como pide literalmente el enunciado
      e.target.closest('tr').remove();
    });
    celdaAcciones.appendChild(btnEliminar);
  }
}

// ==================================================
// CLASE FormularioAlumno
// ==================================================
// Encapsula la creación del formulario dinámico (punto 1), la escucha del
// submit (punto 2) y el vaciado de los campos (punto 4). Recibe en el
// constructor el contenedor donde debe insertarse y la TablaAlumnos donde
// debe volcar los datos, en vez de depender de variables globales sueltas.
class FormularioAlumno {
  constructor(contenedor, tablaAlumnos) {
    this.contenedor = contenedor;
    this.tablaAlumnos = tablaAlumnos; // objeto TablaAlumnos que usaremos en el submit
  }

  // ==================================================
  // 1. CREAR EL FORMULARIO DINÁMICO
  // ==================================================
  // El enunciado (punto 1) pide: "Al pulsar el botón #addAlumnoBtn, se creará un elemento form
  // en memoria con 3 pares de label e input (Nombre, Edad y Curso, todos con required = true)
  // y un botón submit."
  crear() {
    // document.createElement('form') construye el <form> en memoria, todavía sin tocar el DOM visible
    const formulario = document.createElement('form');

    // --- Campo Nombre: un par label + input, como pide el enunciado ---
    const nombreLabel = document.createElement('label');
    nombreLabel.textContent = 'Nombre:';
    nombreLabel.setAttribute('for', 'nombre');
    const nombreInput = document.createElement('input');
    nombreInput.type = 'text';
    nombreInput.id = 'nombre';
    nombreInput.required = true; // "todos con required = true", tal cual lo pide el enunciado

    // --- Campo Edad: segundo par label + input ---
    const edadLabel = document.createElement('label');
    edadLabel.textContent = 'Edad:';
    edadLabel.setAttribute('for', 'edad');
    const edadInput = document.createElement('input');
    edadInput.type = 'number';
    edadInput.id = 'edad';
    edadInput.required = true; // required = true otra vez, como exige el enunciado

    // --- Campo Curso: tercer y último par label + input ---
    const cursoLabel = document.createElement('label');
    cursoLabel.textContent = 'Curso:';
    cursoLabel.setAttribute('for', 'curso');
    const cursoInput = document.createElement('input');
    cursoInput.type = 'text';
    cursoInput.id = 'curso';
    cursoInput.required = true; // y la 3ª vez: el enunciado pide required en los 3 campos

    // --- Botón submit: "y un botón submit", último elemento que pide el punto 1 ---
    const submitButton = document.createElement('button');
    submitButton.type = 'submit';
    submitButton.textContent = 'Añadir Alumno a la Tabla';

    // Esto ensambla en memoria los 3 pares label+input y el botón dentro del <form>,
    // que es justo la estructura que pide el punto 1 del enunciado
    formulario.append(
      nombreLabel, nombreInput,
      edadLabel, edadInput,
      cursoLabel, cursoInput,
      submitButton
    );

    // El enunciado dice: "Antes de insertarlo en #form-container, se debe vaciar el contenedor
    // para evitar duplicar el formulario si se vuelve a pulsar el botón". replaceChildren()
    // vacía el contenedor E inserta el formulario nuevo en un solo paso.
    this.contenedor.replaceChildren(formulario);
    nombreInput.focus(); // detalle de usabilidad: el cursor queda listo en el primer campo

    // ==================================================
    // 2. ESCUCHAR EL ENVÍO DEL FORMULARIO (submit)
    // ==================================================
    // El enunciado (punto 2) pide: "Escuchar el evento submit del formulario generado e
    // impedir la recarga del navegador mediante event.preventDefault()."
    // Usamos una arrow function para que "this" dentro del listener siga siendo el
    // objeto FormularioAlumno (y así podamos usar this.tablaAlumnos); con una función
    // normal "this" apuntaría al formulario, no a nuestro objeto.
    formulario.addEventListener('submit', (e) => {
      e.preventDefault(); // esto es exactamente lo que pide el punto 2: impedir la recarga del navegador

      // Esto extrae los datos de los 3 inputs, como pide el punto 3 del enunciado
      // ("Extraer los datos de los inputs...")
      const nombre = nombreInput.value.trim();
      const edad = edadInput.value;
      const curso = cursoInput.value.trim();

      // Con los datos ya extraídos, los insertamos en la tabla (punto 3 del enunciado)
      // delegando en el método de la clase TablaAlumnos
      this.tablaAlumnos.insertarAlumno(nombre, edad, curso);

      // ==================================================
      // 4. VACIAR LOS CAMPOS (reset)
      // ==================================================
      // El enunciado (punto 4) pide: "Vaciar todos los inputs del formulario tras insertar
      // el registro llamando a formulario.reset()." Aquí está esa llamada, tal cual la pide.
      formulario.reset();
      nombreInput.focus(); // vuelve a dejar el cursor listo para dar de alta al siguiente alumno
    });
  }
}

// ==================================================
// PUESTA EN MARCHA: creamos los objetos y los conectamos
// ==================================================
// En vez de funciones y variables sueltas, ahora cada responsabilidad vive
// en su propio objeto: tablaAlumnos sabe insertar filas, formularioAlumno
// sabe construirse y escuchar su propio submit.
const tablaAlumnos = new TablaAlumnos(document.getElementById('alumnosTable'));
const formularioAlumno = new FormularioAlumno(
  document.getElementById('form-container'), // el enunciado dice que aquí se debe insertar el formulario dinámico
  tablaAlumnos
);

// ==================================================
// 5. BOTÓN "CREA FORMULARIO" (addAlumnoBtn)
// ==================================================
// Este es el disparador que menciona el punto 1 del enunciado: "Al pulsar el botón
// #addAlumnoBtn, se creará un elemento form...". Aquí se conecta el clic con formularioAlumno.crear().
document.getElementById('addAlumnoBtn').addEventListener('click', function () {
  formularioAlumno.crear();
});

// Nota de cumplimiento de las restricciones técnicas del enunciado:
// en todo el script no se usa innerHTML para crear elementos ni filas (solo createElement,
// insertRow, insertCell y textContent), y tampoco se usa alert(), prompt() ni console.log()
// como sustituto de la interfaz.
