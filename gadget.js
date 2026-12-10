
'use strict';

const raiz = document.documentElement;

let texto = '0';
let fuente = 'defecto';

function cargarFuente() {
    const enlace = document.createElement('link');

    enlace.rel = 'stylesheet';
    enlace.href = 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap';

    document.head.append(enlace);
}

function aplicarCambios() {
    raiz.dataset.gadTexto = texto;
    raiz.dataset.gadFuente = fuente;
}

const contenedor = document.createElement('div');
contenedor.className = 'gad';

contenedor.innerHTML = `
<button class="gad-boton" id="gad-boton" type="button"
aria-label="Abrir opciones de accesibilidad"
aria-expanded="false" aria-controls="gad-panel">

<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
<circle cx="12" cy="4.5" r="2"></circle>
<path d="M5 8.5h14M12 8.5v6.5M12 15l-3.5 5.5M12 15l3.5 5.5"></path>
</svg>

<span class="gad-punto" id="gad-punto" hidden></span>
</button>

<div class="gad-panel" id="gad-panel" role="dialog"
aria-labelledby="gad-titulo" tabindex="-1" hidden>

<div class="gad-cabecera">
<h2 id="gad-titulo">Ajustes de accesibilidad</h2>

<button class="gad-cerrar" id="gad-cerrar"
type="button" aria-label="Cerrar ajustes de accesibilidad">
×
</button>
</div>

<div class="gad-cuerpo">

<fieldset class="gad-grupo">
<legend>Tamaño del texto</legend>

<div class="gad-segmentos gad-seg-4">
<label class="gad-opcion">
    <input type="radio" name="gad-texto" value="0">
    <span>A</span>
</label>

<label class="gad-opcion">
    <input type="radio" name="gad-texto" value="1">
    <span>A+</span>
</label>

<label class="gad-opcion">
    <input type="radio" name="gad-texto" value="2">
    <span>A++</span>
</label>

<label class="gad-opcion">
    <input type="radio" name="gad-texto" value="3">
    <span>A+++</span>
</label>
</div>
</fieldset>

<fieldset class="gad-grupo">
<legend>Tipografía</legend>

<div class="gad-segmentos gad-seg-3">
<label class="gad-opcion">
    <input type="radio" name="gad-fuente" value="defecto">
    <span>
        <b class="gad-aa">Aa</b>
        <small>Predeterminada</small>
    </span>
</label>

<label class="gad-opcion">
    <input type="radio" name="gad-fuente" value="atkinson">
    <span>
        <b class="gad-aa gad-f-atkinson">Aa</b>
        <small>Atkinson</small>
    </span>
</label>

<label class="gad-opcion">
    <input type="radio" name="gad-fuente" value="opendyslexic">
    <span>
        <b class="gad-aa gad-f-opendyslexic">Aa</b>
        <small>OpenDyslexic</small>
    </span>
</label>
</div>
</fieldset>

</div>

<div class="gad-pie">
<button class="gad-restablecer" id="gad-restablecer">
Restablecer todo
</button>
</div>
</div>
`;

document.body.append(contenedor);

const boton = document.getElementById('gad-boton');
const panel = document.getElementById('gad-panel');
const punto = document.getElementById('gad-punto');
const cerrar = document.getElementById('gad-cerrar');
const restablecer = document.getElementById('gad-restablecer');

function abrirPanel() {
    panel.hidden = false;
    contenedor.classList.add('gad-abierto');

    boton.setAttribute('aria-expanded', 'true');
    panel.focus();
}

function cerrarPanel() {
    panel.hidden = true;
    contenedor.classList.remove('gad-abierto');

    boton.setAttribute('aria-expanded', 'false');
    boton.focus();
}

boton.addEventListener('click', abrirPanel);
cerrar.addEventListener('click', cerrarPanel);

document.addEventListener('keydown', function (evento) {
    if (evento.key === 'Escape' && !panel.hidden) {
        cerrarPanel();
    }
});

function comprobarCambios() {
    if (texto !== '0' || fuente !== 'defecto') {
        punto.hidden = false;
    } else {
        punto.hidden = true;
    }
}

function actualizar() {
    aplicarCambios();
    comprobarCambios();
}

panel.addEventListener('change', function (evento) {

    const campo = evento.target;

    if (campo.name === 'gad-texto') {
        texto = campo.value;
    }

    if (campo.name === 'gad-fuente') {
        fuente = campo.value;
    }

    if (fuente === 'atkinson') {
        cargarFuente();
    }

    actualizar();
});

restablecer.addEventListener('click', function () {

    texto = '0';
    fuente = 'defecto';

    panel.querySelectorAll('input').forEach(function (campo) {

        if (campo.value === '0' || campo.value === 'defecto') {
            campo.checked = true;
        } else {
            campo.checked = false;
        }

    });

    actualizar();
});

aplicarCambios();
comprobarCambios();
