/* ---------- Inicio de sesión (simulado) ---------- */
let rolIngreso = 'docente';
let pruebaIngreso = 'prueba1';

function vistaIngreso() {
  const opciones = DATOS.usuariosPrueba.filter(u => u.rol === rolIngreso);
  if (!opciones.some(u => u.id === pruebaIngreso)) pruebaIngreso = opciones[0].id;
  const cuenta = DATOS.usuariosPrueba.find(u => u.id === pruebaIngreso);
  return {
    sinMarco: true,
    html:
      '<div class="ingreso">' +
        '<section class="hero">' +
          '<div class="logo"><span class="marca">C</span>ConectaEdu</div>' +
          '<p><span class="etiqueta e-sim">Versión beta</span></p><h1>Califica con tu rúbrica.<br>Convierte tu material en un tutor.</h1>' +
          '<p>Un asistente para docentes universitarios que califican solos. Tú decides cada nota y ves cómo aprenden tus estudiantes.</p>' +
          '<div class="ventaja"><div class="icono">' + icono('tarea') + '</div><div><b>Tu rúbrica, tu decisión final</b><span>Nota sugerida por criterio, con justificación y nivel de confianza. Ninguna nota se publica sin tu aprobación.</span></div></div>' +
          '<div class="ventaja"><div class="icono">' + icono('chat') + '</div><div><b>Un tutor que no da la respuesta</b><span>Responde solo con el material que subes y guía con preguntas y pistas.</span></div></div>' +
          '<div class="ventaja"><div class="icono">' + icono('grafico') + '</div><div><b>Ves lo que pasa</b><span>Qué intentan tus estudiantes, dónde se atascan y cuántas veces pidieron la respuesta.</span></div></div>' +
        '</section>' +
        '<section class="formulario"><div class="caja">' +
          '<h2>Iniciar sesión</h2><p class="nota">Elige cómo quieres entrar a la demostración.</p>' +
          '<div class="segmento">' +
            '<button data-rol="docente" class="' + (rolIngreso === 'docente' ? 'activa' : '') + '">' + icono('birrete') + 'Soy docente</button>' +
            '<button data-rol="estudiante" class="' + (rolIngreso === 'estudiante' ? 'activa' : '') + '">' + icono('usuario') + 'Soy estudiante</button>' +
          '</div>' +
          '<form id="form-ingreso">' +
            '<div class="campo"><label for="usuario-prueba">Usuario de prueba</label><select id="usuario-prueba">' +
              opciones.map(u => '<option value="' + u.id + '"' + (u.id === pruebaIngreso ? ' selected' : '') + '>' + u.id + ' · ' + esc(u.nombre) + ' · ' + esc(u.detalle) + '</option>').join('') +
            '</select><span class="ayuda">Datos inventados, ya cargados. No escribas datos reales.</span></div>' +
            '<div class="campo"><label for="correo">Correo</label><input type="email" id="correo" value="' + cuenta.correo + '" autocomplete="off" readonly></div>' +
            '<div class="campo"><label for="clave">Contraseña</label><input type="password" id="clave" value="demostracion"></div>' +
            '<button class="btn grande" type="submit">Ingresar ' + icono('flecha') + '</button>' +
          '</form>' +
          '<div class="info-sim" style="margin-top:18px">' + icono('candado') + '<span>Versión beta: inicio de sesión simulado con usuarios de prueba. No se verifica ninguna contraseña y no se guarda nada fuera de esta pestaña.</span></div>' +
          '<p class="nota" style="margin-top:14px"><a href="#/acerca">Acerca de ConectaEdu</a> · Contacto: danhgc06@gmail.com</p>' +
        '</div></section>' +
      '</div>',
    enlazar(raiz) {
      raiz.querySelectorAll('.segmento button').forEach(b => b.addEventListener('click', () => { rolIngreso = b.dataset.rol; render(); }));
      raiz.querySelector('#usuario-prueba').addEventListener('change', e => { pruebaIngreso = e.target.value; render(); });
      raiz.querySelector('#form-ingreso').addEventListener('submit', e => {
        e.preventDefault();
        const u = DATOS.usuariosPrueba.find(x => x.id === pruebaIngreso);
        APP.usuario = { rol: u.rol, nombre: u.nombre, correo: u.correo };
        ir(rolIngreso === 'docente' ? '/docente' : '/estudiante');
      });
    }
  };
}
