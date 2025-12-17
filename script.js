/* PROYECTO WEB - URBAN KICKS
   Funcionalidades:
   1. Modo Oscuro
   2. Contador Inteligente con Calculadora de Precios
   3. Validación de Formulario
   4. FAQ Interactivo (BONUS)
*/

// --- 1. MODO OSCURO ---
const btnTema = document.getElementById('btn-tema');
btnTema.addEventListener('click', () => {
    document.body.classList.toggle('modo-oscuro');
    btnTema.textContent = document.body.classList.contains('modo-oscuro') ? '☀️' : '🌙';
});

// --- 2. CONTADOR Y CALCULADORA DE PRECIOS ---
function actualizarPedido(idProducto, idContador, cambio) {
    let card = document.getElementById(idProducto);
    let spanContador = document.getElementById(idContador);
    let spanTotal = document.getElementById('total-' + idProducto);

    let precioMenor = parseFloat(card.getAttribute('data-menor'));
    let precioMayor = parseFloat(card.getAttribute('data-mayor'));

    let cantidadActual = parseInt(spanContador.textContent);
    let nuevaCantidad = cantidadActual + cambio;

    if (nuevaCantidad >= 0) {
        spanContador.textContent = nuevaCantidad;

        // LÓGICA DE PRECIO (Si lleva 3 o más, aplica precio mayorista)
        let precioFinal = (nuevaCantidad >= 3) ? precioMayor : precioMenor;
        let total = nuevaCantidad * precioFinal;

        spanTotal.textContent = total.toFixed(2);

        if (nuevaCantidad >= 3) {
            spanTotal.style.color = "#2ecc71"; // Verde (Oferta)
            spanTotal.parentElement.style.fontWeight = "bold";
        } else {
            spanTotal.style.color = "inherit"; 
        }
    }
}

// --- 3. VALIDACIÓN FORMULARIO ---
const formulario = document.getElementById('formSuscripcion');
const mensajeFeedback = document.getElementById('mensaje-validacion');

formulario.addEventListener('submit', (e) => {
    e.preventDefault();
    let nombre = document.getElementById('nombre').value;
    let email = document.getElementById('email').value;
    
    if (nombre === '') {
        mensajeFeedback.textContent = "⚠ Faltó ingresar el nombre.";
        mensajeFeedback.style.color = "red";
    } else if (!email.includes('@')) {
        mensajeFeedback.textContent = "⚠ El correo debe tener un '@'.";
        mensajeFeedback.style.color = "red";
    } else {
        mensajeFeedback.textContent = "✅ ¡Cotización enviada para " + nombre + "!";
        mensajeFeedback.style.color = "#2ecc71";
        formulario.reset();
    }
});

// --- 4. FUNCIONALIDAD EXTRA: MOSTRAR/OCULTAR FAQ (BONUS) ---
function toggleRespuesta(idRespuesta) {
    let respuesta = document.getElementById(idRespuesta);
    respuesta.classList.toggle('mostrar-respuesta');
}