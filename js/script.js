const tipoValidacion = document.getElementById("tipoValidacion");
const valorIngresado = document.getElementById("valorIngresado");
const expresionMostrada = document.getElementById("expresionMostrada");
const explicacion = document.getElementById("explicacion");
const resultado = document.getElementById("resultado");

const campoPersonalizado = document.getElementById("campoPersonalizado");
const patronPersonalizado = document.getElementById("patronPersonalizado");

const btnValidar = document.getElementById("btnValidar");
const btnLimpiar = document.getElementById("btnLimpiar");
const btnEjemploValido = document.getElementById("btnEjemploValido");
const btnEjemploInvalido = document.getElementById("btnEjemploInvalido");

const validaciones = {

    correo: {
        patron: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        explicacion: "Comprueba que exista un nombre de usuario, seguido del símbolo @, un dominio y una extensión. No permite espacios.",
        ejemploValido: "carnet@udb.edu.sv",
        ejemploInvalido: "estudiante.com"
    },

    telefono: {
        patron: /^[267]\d{3}-?\d{4}$/,
        explicacion: "Comprueba que el número tenga ocho dígitos, comience con 2, 6 o 7 y permita un guion opcional después de los primeros cuatro dígitos.",
        ejemploValido: "7890-1234",
        ejemploInvalido: "1234-5678-12"
    },

    dui: {
        patron: /^\d{8}-\d$/,
        explicacion: "Comprueba que el DUI tenga ocho dígitos, un guion obligatorio y un último dígito. Solamente valida el formato, no su autenticidad.",
        ejemploValido: "12345678-9",
        ejemploInvalido: "1234567-ABC"
    },

    contrasena: {
        patron: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%&*])\S{8,}$/,
        explicacion: "La contraseña debe contener al menos ocho caracteres, una letra mayúscula, una minúscula, un número y uno de los símbolos !@#$%&*. No permite espacios.",
        ejemploValido: "Demo2026!",
        ejemploInvalido: "demo123"
    },

    usuario: {
        patron: /^[a-zA-Z0-9_]{4,16}$/,
        explicacion: "Permite letras mayúsculas, minúsculas, números y guiones bajos. El nombre debe contener entre cuatro y dieciséis caracteres.",
        ejemploValido: "usuario_01",
        ejemploInvalido: "a@"
    }

};

function mostrarMensaje(mensaje, tipo) {
    resultado.textContent = mensaje;
    resultado.className = "resultado " + tipo;
}

function ocultarMensaje() {
    resultado.textContent = "";
    resultado.className = "resultado oculto";
}

function cambiarValidacion() {
    const tipo = tipoValidacion.value;
    valorIngresado.value = "";
    patronPersonalizado.value = "";
    ocultarMensaje();
    campoPersonalizado.classList.add("oculto");
    if (tipo === "") {
        expresionMostrada.textContent = "Selecciona una validación";
        explicacion.textContent =
            "Aquí se mostrará la explicación del patrón seleccionado.";

        valorIngresado.placeholder = "Ingresa un valor";
        return;
    }

    if (tipo === "personalizada") {
        campoPersonalizado.classList.remove("oculto");
        expresionMostrada.textContent = "Escribe tu propio patrón";
        explicacion.textContent =
            "Crea una expresión regular personalizada utilizando el constructor RegExp de JavaScript. Después ingresa un valor para comprobar si existe una coincidencia.";

        valorIngresado.placeholder = "Ingresa un valor de prueba";
        return;
    }

    const datos = validaciones[tipo];
    expresionMostrada.textContent = datos.patron.toString();
    explicacion.textContent = datos.explicacion;
    valorIngresado.placeholder = datos.ejemploValido;
}

function actualizarPatronPersonalizado() {
    const patron = patronPersonalizado.value;
    if (patron.trim() === "") {
        expresionMostrada.textContent = "Escribe tu propio patrón";
    } else {
        expresionMostrada.textContent = "/" + patron + "/";
    }
    ocultarMensaje();
}

function validarExpresion() {
    const tipo = tipoValidacion.value;
    const valor = valorIngresado.value;

    if (tipo === "") {

        mostrarMensaje(
            "⚠ Debes seleccionar un tipo de validación.",
            "advertencia"
        );
        tipoValidacion.focus();
        return;
    }

    let expresionRegular;

    if (tipo === "personalizada") {
        const patron = patronPersonalizado.value;
        if (patron.trim() === "") {
            mostrarMensaje(
                "⚠ Debes ingresar una expresión regular.",
                "advertencia"
            );
            patronPersonalizado.focus();
            return;
        }

        try {

            expresionRegular = new RegExp(patron);

        } catch (error) {

            mostrarMensaje(
                "✕ La expresión regular ingresada contiene errores de sintaxis.",
                "error"
            );
            return;
        }

    } else {
        expresionRegular = validaciones[tipo].patron;
    }

    if (valor.trim() === "") {

        mostrarMensaje(
            "⚠ Debes ingresar un valor para evaluar.",
            "advertencia"
        );

        valorIngresado.focus();
        return;
    }

    expresionMostrada.textContent = expresionRegular.toString();

    if (expresionRegular.test(valor)) {

        mostrarMensaje(
            "✓ Resultado: el valor ingresado cumple con la expresión regular. test() devolvió true.",
            "exito"
        );

    } else {
        mostrarMensaje(
            "✕ Resultado: el valor ingresado no cumple con la expresión regular. test() devolvió false.",
            "error"
        );

    }

}

function cargarEjemplo(esValido) {
    const tipo = tipoValidacion.value;

    if (tipo === "") {

        mostrarMensaje(
            "⚠ Selecciona un tipo de validación para cargar un ejemplo.",
            "advertencia"
        );
        return;
    }

    if (tipo === "personalizada") {

        mostrarMensaje(
            "⚠ Para una expresión personalizada debes ingresar tus propios valores de prueba.",
            "advertencia"
        );
        return;
    }

    if (esValido) {

        valorIngresado.value = validaciones[tipo].ejemploValido;

    } else {

        valorIngresado.value = validaciones[tipo].ejemploInvalido;

    }

    ocultarMensaje();
    valorIngresado.focus();

}

function limpiarCampos() {

    tipoValidacion.value = "";
    valorIngresado.value = "";
    patronPersonalizado.value = "";
    campoPersonalizado.classList.add("oculto");
    expresionMostrada.textContent = "Selecciona una validación";
    explicacion.textContent =
        "Aquí se mostrará la explicación del patrón seleccionado.";

    valorIngresado.placeholder = "Ingresa un valor";

    ocultarMensaje();
    tipoValidacion.focus();

}

tipoValidacion.addEventListener("change", cambiarValidacion);

patronPersonalizado.addEventListener(
    "input",
    actualizarPatronPersonalizado
);

btnValidar.addEventListener("click", validarExpresion);
btnLimpiar.addEventListener("click", limpiarCampos);
btnEjemploValido.addEventListener("click", function () {
    cargarEjemplo(true);
});

btnEjemploInvalido.addEventListener("click", function () {
    cargarEjemplo(false);
});

valorIngresado.addEventListener("input", ocultarMensaje);

valorIngresado.addEventListener("keydown", function (evento) {

    if (evento.key === "Enter") {
        validarExpresion();
    }
});
