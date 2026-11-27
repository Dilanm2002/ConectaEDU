/* ---------- Acerca de (abierta con o sin sesión) ---------- */
const TEXTO_ACERCA = 'Proyecto académico estudiantil de la carrera de Ingeniería de Sistemas de Información de la Pontificia Universidad Católica del Ecuador (PUCE), asignatura Emprendimiento Tecnológico, desarrollado con metodología de aprendizaje-servicio y con el apoyo de la Coordinación de Aprendizaje-Servicio. No es un producto oficial de la PUCE. Profesor tutor: Ing. Francisco Rodríguez, MsC · frodriguez@puce.edu.ec';
const CORREO_EQUIPO = 'danhgc06@gmail.com';

function vistaAcerca() {
  const volver = APP.usuario ? inicioDelRol() : '/ingresar';
  const html =
    '<div class="acerca">' +
      '<div class="miga"><a href="#' + volver + '">' + (APP.usuario ? 'Inicio' : 'Volver al ingreso') + '</a> / Acerca de</div>' +
      '<h1>Acerca de ConectaEdu</h1>' +
      '<p><span class="etiqueta e-sim">Versión beta</span></p>' +
      '<div class="tarjeta"><p>' + esc(TEXTO_ACERCA) + '</p></div>' +
      '<div class="tarjeta"><h2>Contacto del equipo</h2>' +
        '<p>Escríbenos a <a href="mailto:' + CORREO_EQUIPO + '">' + CORREO_EQUIPO + '</a> para dudas, comentarios o para pedir que se borren tus datos.</p>' +
        '<p><a href="https://danielgonzalezceli.github.io/ConectaEDU/privacidad.html" target="_blank" rel="noopener">Política de privacidad</a> · ' +
        '<a href="https://danielgonzalezceli.github.io/ConectaEDU/terminos.html" target="_blank" rel="noopener">Términos de uso</a></p></div>' +
      '<div class="tarjeta"><h2>Equipo</h2><p>Juan Hoyos (Scrum Master) · Daniel González (backend) · Dilan Mena (backend) · Samantha Nuñez (frontend)</p>' +
        '<p>Código bajo licencia MIT: <a href="https://github.com/DanielGonzalezCeli/ConectaEDU" target="_blank" rel="noopener">repositorio en GitHub</a></p></div>' +
    '</div>';
  return APP.usuario ? { html } : { sinMarco: true, html: '<div class="acerca-suelta">' + html + '</div>' };
}
