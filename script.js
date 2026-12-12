
// CUESTIONARIO - SECCION 1
function comprobarPregunta1() {
    const respuesta = document.querySelector(
        'input[name="pregunta1"]:checked'
    );

    const resultado = document.getElementById("resultado1");

    if (!respuesta) {
        resultado.textContent = "Por favor, selecciona una respuesta.";
        resultado.style.color = "#f0bd75";
        return;
    }

    if (respuesta.value === "b") {
        resultado.textContent = "¡Correcto! Los cortes de energía son una amenaza externa.";
        resultado.style.color = "#8ee6ae";
    } else {
        resultado.textContent = "No es correcto. Inténtalo nuevamente.";
        resultado.style.color = "#ff9292";
    }
}

// CUESTIONARIO - SECCION 2
function comprobarPregunta2() {
    const respuesta = document.querySelector(
        'input[name="pregunta2"]:checked'
    );

    const resultado = document.getElementById("resultado2");

    if (!respuesta) {
        resultado.textContent = "Por favor, selecciona una respuesta.";
        resultado.style.color = "#f0bd75";
        return;
    }

    if (respuesta.value === "a") {
        resultado.textContent = "¡Excelente! La creatividad y el diseño visual son tus fortalezas.";
        resultado.style.color = "#8ee6ae";
    } else {
        resultado.textContent = "Inténtalo nuevamente. ¡Tú puedes!";
        resultado.style.color = "#ff9292";
    }
}

// CUESTIONARIO - SECCION 3
function comprobarPregunta3() {
    const respuesta = document.querySelector(
        'input[name="pregunta3"]:checked'
    );

    const resultado = document.getElementById("resultado3");

    if (!respuesta) {
        resultado.textContent = "Por favor, selecciona una respuesta.";
        resultado.style.color = "#f0bd75";
        return;
    }

    if (respuesta.value === "b") {
        resultado.textContent = "¡Excelente! Kanban es la metodología más adaptable para tu proyecto.";
        resultado.style.color = "#8ee6ae";
    } else {
        resultado.textContent = "Inténtalo nuevamente. Recuerda cuál es la metodología que elegiste para tu proyecto.";
        resultado.style.color = "#ff9292";
    }
}

// CUESTIONARIO - SECCION 4
function comprobarPregunta4() {
    const respuesta = document.querySelector(
        'input[name="pregunta4"]:checked'
    );

    const resultado = document.getElementById("resultado4");

    if (!respuesta) {
        resultado.textContent = "Por favor, selecciona una respuesta.";
        resultado.style.color = "#f0bd75";
        return;
    }

    if (respuesta.value === "c") {
        resultado.textContent = "¡Excelente! Has seleccionado la respuesta correcta.";
        resultado.style.color = "#8ee6ae";
    } else {
        resultado.textContent = "Inténtalo nuevamente. ¡Tú puedes!";
        resultado.style.color = "#ff9292";
    }
}
