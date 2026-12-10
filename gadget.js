
'use strict';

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
<p class="gad-vacio">
    Aquí aparecerán los ajustes de texto, tipografía y color.
</p>
</div>
</div>
`;

document.body.append(contenedor);

const boton = document.getElementById('gad-boton');
const panel = document.getElementById('gad-panel');
const cerrar = document.getElementById('gad-cerrar');

function abrirPanel() {
    contenedor.classList.add('gad-abierto');
    panel.hidden = false;

    boton.setAttribute('aria-expanded', 'true');

    // Pasamos el foco al panel
    panel.focus();
}

function cerrarPanel() {
    contenedor.classList.remove('gad-abierto');
    panel.hidden = true;

    boton.setAttribute('aria-expanded', 'false');

    // Devolvemos el foco al botón
    boton.focus();
}

boton.addEventListener('click', abrirPanel);
cerrar.addEventListener('click', cerrarPanel);

document.addEventListener('keydown', function (evento) {
    if (evento.key === 'Escape' && !panel.hidden) {
        cerrarPanel();
    }
});
