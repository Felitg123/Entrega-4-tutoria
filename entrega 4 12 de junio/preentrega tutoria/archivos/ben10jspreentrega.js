// =====================================================
// ZONA 1 - ELEMENTOS DEL HTML
// =====================================================

// Obtener la ruleta
const ruleta = document.getElementById("ruleta");

// Obtener el botón GIRAR
const botonGirar = document.getElementById("boton-girar");

// Obtener la lista de resultados
const listaResultados = document.getElementById("lista-resultados");


// =====================================================
// ZONA 2 - DATOS DE LA RULETA
// =====================================================

// Array con los números disponibles
let numeros = [];

// Cargar números del 1 al 100
for (let i = 1; i <= 100; i++) {
    numeros.push(i);
}

// Copia original para reiniciar
const numerosOriginales = [...numeros];

// Guarda la rotación acumulada
let rotacion = 0;

// Índice que será eliminado al próximo giro
let indicePendiente = null;

// Último número ganador
let ultimoGanador = null;

// Colores de las porciones
const colores = [
    "#87CEEB", // celeste
    "#FFFFFF", // blanco
    "#FF0000", // rojo
    "#FF8C00", // naranja
    "#008000", // verde
    "#FFFF00", // amarillo
    "#8A2BE2", // violeta
    "#800020"  // bordó
];


// =====================================================
// ZONA 3 - DIBUJAR RULETA
// =====================================================

function dibujarRuleta() {

    // Borrar contenido anterior
    ruleta.innerHTML = "";

    // Cantidad de números restantes
    const total = numeros.length;

    // Crear gradiente circular
    let gradiente = "conic-gradient(";

    // Crear todas las porciones
    for (let i = 0; i < total; i++) {

        // Ángulo inicial de la porción
        const inicio = (i / total) * 360;

        // Ángulo final de la porción
        const final = ((i + 1) / total) * 360;

        // Elegir color
        const color = colores[i % colores.length];

        // Agregar porción al gradiente
        gradiente += `
            ${color}
            ${inicio}deg
            ${final}deg
        `;

        // Agregar coma excepto en la última
        if (i < total - 1) {
            gradiente += ",";
        }
    }

    // Cerrar gradiente
    gradiente += ")";

    // Aplicar fondo
    ruleta.style.background = gradiente;

    // Distancia de los números al centro
    const radio = 220;

    // Ángulo ocupado por cada sector
    const anguloSector = 360 / total;

    // Crear los números
    for (let i = 0; i < total; i++) {

        const numero = document.createElement("span");

        // Texto del número
        numero.textContent = numeros[i];

        // Posicionamiento
        numero.style.position = "absolute";
        numero.style.left = "50%";
        numero.style.top = "50%";

        // Tamaño de caja
        numero.style.width = "18px";
        numero.style.textAlign = "center";

        // Tipografía
        numero.style.fontSize = "9px";
        numero.style.fontWeight = "bold";
        numero.style.color="black";

        // Calcular centro de la porción
        const angulo =(i * anguloSector) +(anguloSector / 2);

        // Posicionar número
        numero.style.transform = `
            rotate(${angulo}deg)
            translate(${radio}px)
            rotate(-${angulo}deg)
        `;

        // Ajustes finos
        numero.style.marginLeft = "-9px";
        numero.style.marginTop = "-4px";

        // Agregar a la ruleta
        ruleta.appendChild(numero);
    }
}


// =====================================================
// ZONA 4 - GIRAR RULETA
// =====================================================

function girar() {

    // Si existe un ganador pendiente,
    // eliminarlo antes de comenzar el nuevo giro
    if (indicePendiente !== null) {

        numeros.splice(indicePendiente, 1);

        dibujarRuleta();

        indicePendiente = null;
    }

    // Verificar si quedan números
    if (numeros.length === 0) {

        alert("No quedan números disponibles");

        return;
    }

    // Elegir un sector aleatorio
    const indiceGanador =Math.floor(Math.random() * numeros.length);

    // Tamaño de cada sector
    const anguloSector =360 / numeros.length;

    // Centro del sector ganador
    const anguloFlecha = 180;
    // Centro exacto del sector elegido
    const centroSector =(indiceGanador + 0.5) * anguloSector;
    // Vueltas completas
    const vueltas = 360 * 8;
    // Rotación necesaria para que
    // el centro del sector coincida
    // exactamente con la flecha
    const offsetRuleta = 90;
    const destino =vueltas + anguloFlecha - centroSector -offsetRuleta;
    // Acumular rotación
    rotacion += destino;

    // Animación
    ruleta.style.transition ="transform 6s ease-out";

    // Girar
    ruleta.style.transform =`rotate(${rotacion}deg)`;
    setTimeout(() => {

    // Rotación final normalizada
    const anguloFinal =
        ((rotacion % 360) + 360) % 360;

    // Flecha ubicada a la izquierda
    const anguloFlecha = 180;

    // Ángulo exacto que observa la flecha
    const anguloSeleccionado =
        (anguloFlecha - anguloFinal + 360) % 360;

    // Convertir ángulo a sector
    const indiceSeleccionado =
        Math.floor(
            (
                anguloSeleccionado +
                (anguloSector / 2)
            ) / anguloSector
        ) % numeros.length;

    // Número ganador
    const ganador =
        numeros[indiceSeleccionado];

    // Guardar para eliminar en el próximo giro
    indicePendiente =
        indiceSeleccionado;

    ultimoGanador =
        ganador;

    // Mostrar resultado
    const li =
        document.createElement("li");

    li.textContent =
        ganador;

    listaResultados.appendChild(li);

}, 6000);

} // ← cierre correcto de la función girar
// =====================================================
// ZONA 5 - ATAJOS DE TECLADO
// =====================================================

document.addEventListener("keydown", (event) => {

    // =====================
    // M = Mezclar
    // =====================

    if (event.key.toLowerCase() === "m") {

        for (
            let i = numeros.length - 1;
            i > 0;
            i--
        ) {

            const j =
                Math.floor(
                    Math.random() * (i + 1)
                );

            [numeros[i], numeros[j]] =
            [numeros[j], numeros[i]];
        }

        dibujarRuleta();
    }

    // =====================
    // O = Ordenar
    // =====================

    if (event.key.toLowerCase() === "o") {

        numeros.sort(
            (a, b) => a - b
        );

        dibujarRuleta();
    }

    // =====================
    // R = Reiniciar
    // =====================

    if (event.key.toLowerCase() === "r") {

        // Restaurar números
        numeros = [...numerosOriginales];

        // Reiniciar variables
        rotacion = 0;
        indicePendiente = null;
        ultimoGanador = null;

        // Vaciar resultados
        listaResultados.innerHTML = "";

        // Quitar animación
        ruleta.style.transition = "none";

        // Volver a 0 grados
        ruleta.style.transform =
            "rotate(0deg)";

        // Redibujar
        dibujarRuleta();

        // Forzar refresco
        void ruleta.offsetWidth;

        // Restaurar animación
        ruleta.style.transition =
            "transform 6s ease-out";
    }
});


// =====================================================
// ZONA 6 - INICIALIZACIÓN
// =====================================================

// Dibujar la ruleta al cargar
dibujarRuleta();

// Asociar botón girar
botonGirar.addEventListener(
    "click",
    girar
);