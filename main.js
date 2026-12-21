document.addEventListener('DOMContentLoaded', () => {
  iniciarTema();
  iniciarNavegacionActiva();
  iniciarFormulario();
});

// Cambia entre tema claro y oscuro, y recuerda la elección.
function iniciarTema() {
  const boton = document.getElementById('btn-tema');
  if (!boton) return;

  try {
    if (localStorage.getItem('tema') === 'oscuro') {
      document.body.classList.add('oscuro');
    }
  } catch (e) { /* el almacenamiento puede estar bloqueado */ }

  boton.addEventListener('click', () => {
    const esOscuro = document.body.classList.toggle('oscuro');
    try {
      localStorage.setItem('tema', esOscuro ? 'oscuro' : 'claro');
    } catch (e) { /* ignorar */ }
  });
}

// Marca como activo el enlace de la sección que el usuario está viendo.
function iniciarNavegacionActiva() {
  const enlaces = document.querySelectorAll('nav a[href^="#"]');
  const secciones = [...enlaces]
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if (!secciones.length || !('IntersectionObserver' in window)) return;

  const observador = new IntersectionObserver(entradas => {
    entradas.forEach(entrada => {
      if (!entrada.isIntersecting) return;
      enlaces.forEach(a =>
        a.classList.toggle('activo', a.getAttribute('href') === '#' + entrada.target.id)
      );
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  secciones.forEach(s => observador.observe(s));
}

// Valida el formulario de contacto antes de aceptarlo.
function iniciarFormulario() {
  const form = document.getElementById('form-contacto');
  if (!form) return;

  const mensaje = document.getElementById('mensaje-form');
  const campos = {
    nombre: form.elements['nombre'],
    correo: form.elements['correo'],
    mensaje: form.elements['mensaje']
  };

  form.addEventListener('submit', e => {
    e.preventDefault();
    const errores = [];
    Object.values(campos).forEach(c => c.classList.remove('campo-invalido'));

    if (campos.nombre.value.trim().length < 2) {
      errores.push('nombre');
      campos.nombre.classList.add('campo-invalido');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(campos.correo.value.trim())) {
      errores.push('correo');
      campos.correo.classList.add('campo-invalido');
    }
    if (campos.mensaje.value.trim().length < 10) {
      errores.push('mensaje');
      campos.mensaje.classList.add('campo-invalido');
    }

    if (errores.length) {
      mensaje.textContent = 'Revisa los campos: ' + errores.join(', ') + '.';
      mensaje.className = 'error';
      return;
    }

    // Aquí iría el envío real (por ejemplo, fetch a un servidor).
    mensaje.textContent = '¡Gracias! Tu mensaje está listo para enviarse.';
    mensaje.className = 'exito';
    form.reset();
  });
}
