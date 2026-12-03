// ==================================================
// DATOS
// ==================================================
const cinturones = ['Blanco', 'Azul', 'Púrpura', 'Marrón', 'Negro'];

// Los grados dependen del cinturón: es lo que hace al select de Grado un select anidado
const gradosPorCinturon = {
  'Blanco': ['Sin grado', '1 franja', '2 franjas', '3 franjas', '4 franjas'],
  'Azul': ['Sin grado', '1er grado', '2º grado', '3er grado', '4º grado'],
  'Púrpura': ['Sin grado', '1er grado', '2º grado', '3er grado', '4º grado'],
  'Marrón': ['Sin grado', '1er grado', '2º grado', '3er grado', '4º grado'],
  'Negro': ['1er Dan', '2º Dan', '3er Dan', '4º Dan', '5º Dan', '6º Dan']
};

const categoriasPeso = ['Gallo', 'Pluma', 'Ligero', 'Medio', 'Pesado', 'Absoluto'];

const EDAD_MAYORIA = 18; // por debajo de esta edad se es menor

// ==================================================
// SEGURIDAD: evitar inyecciones JS y SQL
// ==================================================
// Si el texto contiene alguno de estos fragmentos, se rechaza el campo
const controlInyeccion = [
  '<', '>',                  // etiquetas HTML/JS, como <script>
  "'", ';', '--',            // comillas, punto y coma y comentarios SQL
  'drop table', 'delete from',
  'insert into', 'select * from',
  ' or 1=1'
];

function contieneInyeccion(texto) {
  const textoMinusculas = texto.toLowerCase(); // así no importan las mayúsculas
  for (let i = 0; i < controlInyeccion.length; i++) {
    if (textoMinusculas.includes(controlInyeccion[i])) {
      return true;
    }
  }
  return false;
}

// ==================================================
// CATEGORÍA DE EDAD
// ==================================================
function categoriaPorEdad(edad) {
  if (edad < 12) {
    return 'Infantil';
  } else if (edad < EDAD_MAYORIA) {
    return 'Juvenil';
  } else if (edad < 30) {
    return 'Adulto';
  } else {
    return 'Máster';
  }
}

// ==================================================
// CLASE RegistroInscritos
// ==================================================
// Guarda en una lista los luchadores inscritos en el torneo
class RegistroInscritos {
  constructor() {
    this.inscritos = [];
  }

  agregarInscrito(nombre, edad, categoria, cinturon, grado, peso, academia, tutor) {
    this.inscritos.push({
      nombre: nombre,
      edad: edad,
      categoria: categoria,
      cinturon: cinturon,
      grado: grado,
      peso: peso,
      academia: academia,
      tutor: tutor
    });
  }
}

// ==================================================
// CLASE FormularioInscripcion
// ==================================================
// Encapsula la creación del formulario dinámico y la escucha del submit
class FormularioInscripcion {
  constructor(contenedor, registroInscritos) {
    this.contenedor = contenedor;
    this.registroInscritos = registroInscritos; // objeto donde se guardan las inscripciones
  }

  // Rellena el select de grados según el cinturón elegido
  actualizarGrados(gradoSelect, cinturon) {
    const grados = gradosPorCinturon[cinturon];
    gradoSelect.replaceChildren();
    for (let i = 0; i < grados.length; i++) {
      const opcion = document.createElement('option');
      opcion.value = grados[i];
      opcion.textContent = grados[i];
      gradoSelect.appendChild(opcion);
    }
  }

  crear() {
    const formulario = document.createElement('form');
    formulario.noValidate = true; // los avisos los gestionamos nosotros

    // --- Campo Nombre ---
    const nombreLabel = document.createElement('label');
    nombreLabel.textContent = 'Nombre completo:';
    nombreLabel.setAttribute('for', 'nombre');
    const nombreInput = document.createElement('input');
    nombreInput.type = 'text';
    nombreInput.id = 'nombre';
    nombreInput.required = true;
    const errorNombre = document.createElement('p');
    errorNombre.id = 'errorNombre';

    // --- Campo Edad ---
    const edadLabel = document.createElement('label');
    edadLabel.textContent = 'Edad:';
    edadLabel.setAttribute('for', 'edad');
    const edadInput = document.createElement('input');
    edadInput.type = 'number';
    edadInput.id = 'edad';
    edadInput.min = '6';
    edadInput.max = '90';
    edadInput.required = true;
    const errorEdad = document.createElement('p');
    errorEdad.id = 'errorEdad';

    // --- Zona del tutor legal: solo aparece si la persona es menor ---
    const tutorContenedor = document.createElement('div');
    const tutorLabel = document.createElement('label');
    tutorLabel.textContent = 'Nombre del tutor legal:';
    tutorLabel.setAttribute('for', 'tutor');
    const tutorInput = document.createElement('input');
    tutorInput.type = 'text';
    tutorInput.id = 'tutor';
    tutorInput.required = true;
    const errorTutor = document.createElement('p');
    errorTutor.id = 'errorTutor';
    const autorizacionLabel = document.createElement('label');
    autorizacionLabel.textContent = 'Mi tutor legal autoriza mi participación:';
    autorizacionLabel.setAttribute('for', 'autorizacion');
    const autorizacionCheck = document.createElement('input');
    autorizacionCheck.type = 'checkbox';
    autorizacionCheck.id = 'autorizacion';
    autorizacionCheck.required = true;
    const errorAutorizacion = document.createElement('p');
    errorAutorizacion.id = 'errorAutorizacion';

    // --- Campo Cinturón ---
    const cinturonLabel = document.createElement('label');
    cinturonLabel.textContent = 'Cinturón:';
    cinturonLabel.setAttribute('for', 'cinturon');
    const cinturonSelect = document.createElement('select');
    cinturonSelect.id = 'cinturon';
    for (let i = 0; i < cinturones.length; i++) {
      const opcion = document.createElement('option');
      opcion.value = cinturones[i];
      opcion.textContent = cinturones[i];
      cinturonSelect.appendChild(opcion);
    }
    const errorCinturon = document.createElement('p');
    errorCinturon.id = 'errorCinturon';

    // --- Campo Grado (select anidado: depende del cinturón) ---
    const gradoLabel = document.createElement('label');
    gradoLabel.textContent = 'Grado:';
    gradoLabel.setAttribute('for', 'grado');
    const gradoSelect = document.createElement('select');
    gradoSelect.id = 'grado';
    this.actualizarGrados(gradoSelect, cinturones[0]);

    // --- Campo Categoría de peso ---
    const pesoLabel = document.createElement('label');
    pesoLabel.textContent = 'Categoría de peso:';
    pesoLabel.setAttribute('for', 'peso');
    const pesoSelect = document.createElement('select');
    pesoSelect.id = 'peso';
    for (let i = 0; i < categoriasPeso.length; i++) {
      const opcion = document.createElement('option');
      opcion.value = categoriasPeso[i];
      opcion.textContent = categoriasPeso[i];
      pesoSelect.appendChild(opcion);
    }

    // --- Campo Academia ---
    const academiaLabel = document.createElement('label');
    academiaLabel.textContent = 'Academia:';
    academiaLabel.setAttribute('for', 'academia');
    const academiaInput = document.createElement('input');
    academiaInput.type = 'text';
    academiaInput.id = 'academia';
    academiaInput.required = true;
    const errorAcademia = document.createElement('p');
    errorAcademia.id = 'errorAcademia';

    // --- Botón submit ---
    const submitButton = document.createElement('button');
    submitButton.type = 'submit';
    submitButton.textContent = 'Inscribirme en el torneo';
    const mensajeInscripcion = document.createElement('p');
    mensajeInscripcion.id = 'mensajeInscripcion';

    formulario.append(
      nombreLabel, nombreInput, errorNombre,
      edadLabel, edadInput, errorEdad,
      tutorContenedor,
      cinturonLabel, cinturonSelect, errorCinturon,
      gradoLabel, gradoSelect,
      pesoLabel, pesoSelect,
      academiaLabel, academiaInput, errorAcademia,
      submitButton,
      mensajeInscripcion
    );

    // Vaciamos el contenedor e insertamos el formulario nuevo
    this.contenedor.replaceChildren(formulario);
    nombreInput.focus();

    // Al cambiar el cinturón, se recalculan los grados
    cinturonSelect.addEventListener('change', () => { this.actualizarGrados(gradoSelect, cinturonSelect.value); });

    // Al cambiar la edad, el bloque del tutor aparece (menor) o desaparece (mayor)
    edadInput.addEventListener('change', function () {
      const edad = parseInt(edadInput.value, 10);
      if (edad < EDAD_MAYORIA) {
        tutorContenedor.replaceChildren(
          tutorLabel, tutorInput, errorTutor,
          autorizacionLabel, autorizacionCheck, errorAutorizacion
        );
      } else {
        tutorContenedor.replaceChildren();
      }
    });

    // --- Envío del formulario ---
    formulario.addEventListener('submit', (e) => {
      e.preventDefault();

      // Limpiamos los avisos de la vez anterior
      mensajeInscripcion.textContent = '';
      errorNombre.textContent = '';
      errorEdad.textContent = '';
      errorTutor.textContent = '';
      errorAutorizacion.textContent = '';
      errorCinturon.textContent = '';
      errorAcademia.textContent = '';
      nombreInput.setCustomValidity('');
      tutorInput.setCustomValidity('');
      autorizacionCheck.setCustomValidity('');
      cinturonSelect.setCustomValidity('');
      academiaInput.setCustomValidity('');

      const nombre = nombreInput.value.trim();
      const edad = parseInt(edadInput.value, 10);
      const tutor = tutorInput.value.trim();
      const academia = academiaInput.value.trim();
      const esMenor = edad < EDAD_MAYORIA;

      // Control de inyecciones: marcamos el campo como no válido
      if (contieneInyeccion(nombre)) {
        nombreInput.setCustomValidity('No se permiten caracteres de código (HTML/SQL) en el nombre.');
      }
      if (esMenor && contieneInyeccion(tutor)) {
        tutorInput.setCustomValidity('No se permiten caracteres de código (HTML/SQL) en el nombre del tutor.');
      }
      if (contieneInyeccion(academia)) {
        academiaInput.setCustomValidity('No se permiten caracteres de código (HTML/SQL) en la academia.');
      }

      if (esMenor && !autorizacionCheck.checked) {
        autorizacionCheck.setCustomValidity('Hace falta la autorización del tutor legal.');
      }

      // Regla de edad: un menor no puede competir con cinturón marrón ni negro
      if (esMenor && (cinturonSelect.value === 'Marrón' || cinturonSelect.value === 'Negro')) {
        cinturonSelect.setCustomValidity('Un menor no puede competir con cinturón marrón ni negro.');
      }

      // checkValidity() revisa a la vez los required, el rango de edad y los setCustomValidity()
      if (!formulario.checkValidity()) {
        errorNombre.textContent = nombreInput.validationMessage;
        errorEdad.textContent = edadInput.validationMessage;
        errorTutor.textContent = tutorInput.validationMessage;
        errorAutorizacion.textContent = autorizacionCheck.validationMessage;
        errorCinturon.textContent = cinturonSelect.validationMessage;
        errorAcademia.textContent = academiaInput.validationMessage;
        return;
      }

      // Si es mayor de edad no hay tutor
      let tutorFinal = '—';
      if (esMenor) {
        tutorFinal = tutor;
      }

      this.registroInscritos.agregarInscrito(nombre, edad, categoriaPorEdad(edad), cinturonSelect.value, gradoSelect.value, pesoSelect.value, academia, tutorFinal);
      mensajeInscripcion.textContent = '¡Inscripción completada, ' + nombre + '! Nos vemos en el torneo.';

      formulario.reset();
      tutorContenedor.replaceChildren(); // el reset no dispara "change"
      this.actualizarGrados(gradoSelect, cinturones[0]);
      nombreInput.focus();
    });
  }
}

// ==================================================
// PUESTA EN MARCHA
// ==================================================
const registroInscritos = new RegistroInscritos();
const formularioInscripcion = new FormularioInscripcion(
  document.getElementById('form-container'),
  registroInscritos
);

// El formulario aparece al pulsar el botón REGISTRARSE
document.getElementById('addAlumnoBtn').addEventListener('click', function () {
  formularioInscripcion.crear();
});

// El botón "Luchadores inscritos" (verInscritosBtn) todavía no tiene función
