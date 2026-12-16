
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
    getAuth,
    signInAnonymously
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
    getDatabase,
    ref,
    push,
    query,
    orderByChild,
    onValue
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-database.js";


/* =========================
   CONFIGURACIÓN DE FIREBASE
========================= */

const firebaseConfig = {
    apiKey: "AIzaSyDa3cewy45Wcgkfn7vWLX6dMVwla2OBWLY",
    authDomain: "chatgabyyyo.firebaseapp.com",
    databaseURL: "https://chatgabyyyo-default-rtdb.firebaseio.com",
    projectId: "chatgabyyyo",
    storageBucket: "chatgabyyyo.firebasestorage.app",
    messagingSenderId: "882101296491",
    appId: "1:882101296491:web:02897718f98aed26cfc02e"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);


/* =========================
   ELEMENTOS DEL CHAT
========================= */

const estado = document.getElementById("chat-estado");
const nombreInput = document.getElementById("chat-nombre");
const guardarNombreBtn = document.getElementById("chat-guardar-nombre");
const mensajesContenedor = document.getElementById("chat-mensajes");
const formulario = document.getElementById("chat-formulario");
const textoInput = document.getElementById("chat-texto");
const enviarBtn = document.getElementById("chat-enviar");

let usuarioActual = null;
let escuchandoMensajes = false;


/* =========================
   NOMBRE PERSONALIZADO
========================= */

nombreInput.value = localStorage.getItem("chatNombre") || "";

guardarNombreBtn.addEventListener("click", () => {
    const nombre = nombreInput.value.trim();

    if (!nombre) {
        alert("Escribe el nombre que quieres utilizar.");
        return;
    }

    localStorage.setItem("chatNombre", nombre);
    nombreInput.value = nombre;

    estado.textContent = "Nombre guardado 💙";
});



// ==========================================
// MOSTRAR MENSAJE
// ==========================================

// Clave para guardar el recorrido en el navegador.
const CLAVE_HISTORIAL_MENSAJES = "gabyApp_historialMensajes";

// Historial y posición actual.
let recorridoMensajes = null;

// Mezclar una lista aleatoriamente.
function mezclarMensajes(lista) {
    const resultado = [...lista];

    for (let i = resultado.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [resultado[i], resultado[j]] =
            [resultado[j], resultado[i]];
    }

    return resultado;
}

// Guardar el recorrido.
function guardarRecorridoMensajes() {
    try {
        localStorage.setItem(
            CLAVE_HISTORIAL_MENSAJES,
            JSON.stringify(recorridoMensajes)
        );
    } catch (error) {
        console.warn("No se pudo guardar el historial de mensajes.");
    }
}

// Cargar el recorrido guardado.
function cargarRecorridoMensajes() {
    try {
        const guardado = localStorage.getItem(
            CLAVE_HISTORIAL_MENSAJES
        );

        return guardado ? JSON.parse(guardado) : null;

    } catch (error) {
        return null;
    }
}

// Obtener los mensajes disponibles.
function obtenerMensajesDisponibles() {
    const ahora = new Date();

    const hoy =
        ahora.getFullYear() + "-" +
        String(ahora.getMonth() + 1).padStart(2, "0") + "-" +
        String(ahora.getDate()).padStart(2, "0");

    // Los mensajes especiales de hoy tienen prioridad.
    const especialesDeHoy = mensajes
        .map((mensaje, indice) => ({ mensaje, indice }))
        .filter(({ mensaje }) =>
            mensaje.tipo === "especial" &&
            mensaje.fecha === hoy &&
            mensaje.titulo?.trim() &&
            mensaje.texto?.trim()
        );

    if (especialesDeHoy.length > 0) {
        return especialesDeHoy;
    }

    // Si no hay especiales, utilizar los normales.
    return mensajes
        .map((mensaje, indice) => ({ mensaje, indice }))
        .filter(({ mensaje }) =>
            (!mensaje.tipo || mensaje.tipo === "normal") &&
            mensaje.titulo?.trim() &&
            mensaje.texto?.trim()
        );
}

// Crear un recorrido nuevo.
function crearRecorridoMensajes(disponibles) {
    const orden = mezclarMensajes(
        disponibles.map(item => item.indice)
    );

    // Evitar que el primer mensaje del nuevo ciclo
    // sea igual al último del ciclo anterior.
    if (
        recorridoMensajes &&
        orden.length > 1 &&
        orden[0] === recorridoMensajes.orden[
            recorridoMensajes.posicion
        ]
    ) {
        [orden[0], orden[1]] = [orden[1], orden[0]];
    }

    recorridoMensajes = {
        fecha: new Date().toDateString(),
        firma: disponibles.map(item => item.indice).join(","),
        orden,
        posicion: 0
    };

    guardarRecorridoMensajes();
}

// Preparar o recuperar el recorrido.
function prepararRecorridoMensajes(disponibles) {
    const firmaActual = disponibles
        .map(item => item.indice)
        .join(",");

    const guardado = cargarRecorridoMensajes();

    const recorridoValido =
        guardado &&
        guardado.fecha === new Date().toDateString() &&
        guardado.firma === firmaActual &&
        Array.isArray(guardado.orden) &&
        guardado.orden.length === disponibles.length &&
        guardado.orden.every(indice =>
            disponibles.some(item => item.indice === indice)
        ) &&
        Number.isInteger(guardado.posicion) &&
        guardado.posicion >= 0 &&
        guardado.posicion < guardado.orden.length;

    if (recorridoValido) {
        recorridoMensajes = guardado;
    } else {
        recorridoMensajes = null;
        crearRecorridoMensajes(disponibles);
    }
}

// Mostrar el mensaje actual.
function renderizarMensaje() {
    if (!recorridoMensajes) return;

    const indice = recorridoMensajes.orden[
        recorridoMensajes.posicion
    ];

    const mensaje = mensajes[indice];

    if (!mensaje) return;

    document.getElementById("modal-icon").textContent = "💙";

    document.getElementById("modal-title").textContent =
        mensaje.titulo;

    document.getElementById("modal-body").innerHTML = `

        <p>${mensaje.texto}</p>

        <br>

        <button
            class="content-option"
            onclick="mostrarMensaje()"
        >
            💙 Dime otra cosa
        </button>

    `;

    guardarRecorridoMensajes();
}

// Avanzar al siguiente mensaje.
function mostrarMensaje() {
    const disponibles = obtenerMensajesDisponibles();

    if (disponibles.length === 0) return;

    if (!recorridoMensajes) {
        prepararRecorridoMensajes(disponibles);
        renderizarMensaje();
        return;
    }

    const firmaActual = disponibles
        .map(item => item.indice)
        .join(",");

    if (
        recorridoMensajes.firma !== firmaActual ||
        recorridoMensajes.fecha !== new Date().toDateString()
    ) {
        prepararRecorridoMensajes(disponibles);
        renderizarMensaje();
        return;
    }

    // Si todavía quedan mensajes en el recorrido,
    // recuperar el siguiente que ya estaba preparado.
    if (
        recorridoMensajes.posicion <
        recorridoMensajes.orden.length - 1
    ) {
        recorridoMensajes.posicion++;
    } else {
        // Si ya aparecieron todos, comenzar otro ciclo.
        crearRecorridoMensajes(disponibles);
    }

    renderizarMensaje();
}

// Regresar al mensaje anterior.
function mensajeAnterior() {
    if (!recorridoMensajes) return;

    if (recorridoMensajes.posicion > 0) {
        recorridoMensajes.posicion--;
        renderizarMensaje();
    }
}

// Detectar deslizamientos.
function activarDeslizamientoMensajes() {
    const zona = document.getElementById("modal-body");

    if (!zona || zona.dataset.deslizamientoActivo) return;

    zona.dataset.deslizamientoActivo = "true";

    let inicioX = 0;
    let inicioY = 0;

    zona.addEventListener("touchstart", evento => {
        inicioX = evento.changedTouches[0].screenX;
        inicioY = evento.changedTouches[0].screenY;
    }, { passive: true });

    zona.addEventListener("touchend", evento => {
        // No activar el gesto al tocar un botón.
        if (evento.target.closest("button")) return;

        const finalX = evento.changedTouches[0].screenX;
        const finalY = evento.changedTouches[0].screenY;

        const diferenciaX = finalX - inicioX;
        const diferenciaY = finalY - inicioY;

        // Ignorar movimientos pequeños o verticales.
        if (
            Math.abs(diferenciaX) < 50 ||
            Math.abs(diferenciaX) < Math.abs(diferenciaY)
        ) {
            return;
        }

        if (diferenciaX < 0) {
            mostrarMensaje();
        } else {
            mensajeAnterior();
        }

    }, { passive: true });
}

// Activar los gestos una sola vez.
activarDeslizamientoMensajes();



/* =========================
   ESCUCHAR EL HISTORIAL
========================= */

function escucharMensajes() {
    if (escuchandoMensajes) return;

    escuchandoMensajes = true;

    const mensajesRef = query(
        ref(database, "messages"),
        orderByChild("timestamp")
    );

    onValue(
        mensajesRef,
        (snapshot) => {
            mostrarMensajes(snapshot.val());
            estado.textContent = "Chat conectado 💙";
        },
        (error) => {
            console.error("Error leyendo los mensajes:", error);
            estado.textContent =
                "No se pudieron cargar los mensajes. Revisa las reglas de Firebase.";
        }
    );
}


/* =========================
   ENVIAR MENSAJES
========================= */

formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    if (!usuarioActual) {
        estado.textContent = "Espera a que se conecte el chat.";
        return;
    }

    const nombre = localStorage.getItem("chatNombre") || "";
    const texto = textoInput.value.trim();

    if (!nombre) {
        estado.textContent = "Primero guarda tu nombre o apodo.";
        nombreInput.focus();
        return;
    }

    if (!texto || texto.length > 2000) return;

    enviarBtn.disabled = true;

    try {
        await push(ref(database, "messages"), {
            text: texto,
            sender: nombre,
            uid: usuarioActual.uid,
            timestamp: Date.now()
        });

        textoInput.value = "";
        textoInput.focus();
        estado.textContent = "Mensaje enviado 💙";

    } catch (error) {
        console.error("Error enviando el mensaje:", error);
        estado.textContent =
            "No se pudo enviar. Revisa la conexión y las reglas de Firebase.";
    } finally {
        enviarBtn.disabled = false;
    }
});


/* =========================
   CONECTAR EL CHAT
========================= */

async function prepararChat() {
    try {
        estado.textContent = "Conectando con Firebase...";

        const resultado = await signInAnonymously(auth);
        usuarioActual = resultado.user;

        console.log("Sesión iniciada:", usuarioActual.uid);

        escucharMensajes();

    } catch (error) {
        console.error("Error al conectar con Firebase:", error);
        console.error("Código:", error.code);

        estado.textContent =
            "No se pudo conectar. Revisa Firebase Authentication y la consola.";
    }
}

prepararChat();
