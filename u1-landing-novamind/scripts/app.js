/* =============================================
   NOVA MIND — app.js
   Convención: const sec[Nombre] para DOM refs
   Cada función lleva comentario de decisión
   ============================================= */

// ── Referencias al DOM (convención: sec[Nombre]) ──
// Token: 02230131061-2026A
const TOKEN_02230131061_2026A = '02230131061-2026A';

const secHero_02230131061_2026A = document.querySelector('#seccion-hero');
const secCaracteristicas_02230131061_2026A = document.querySelector('#seccion-caracteristicas');
const secFuncionamiento = document.querySelector('#seccion-funcionamiento');
const secPrecios = document.querySelector('#seccion-precios');
const secTestimonios = document.querySelector('#seccion-testimonios');
const secContacto = document.querySelector('#seccion-contacto');

// ── Funciones ──

/**
 * Qué hace: Inserta el año actual en el footer automáticamente.
 * Por qué así: Se usa new Date().getFullYear() para que siempre esté actualizado
 *   sin necesidad de editar el HTML manualmente cada año.
 * Alternativa descartada: Escribir el año directamente en el HTML. Se descartó
 *   porque requeriría actualización manual cada año.
 */
function generarAnioActual() {
	document.getElementById('anio-footer').textContent = new Date().getFullYear();
}

/**
 * Qué hace: Muestra un saludo dinámico en el hero según la hora del día
 *   (Buenos días 5-12, Buenas tardes 12-19, Buenas noches 19-5).
 * Por qué así: Se evalúa la hora local del usuario con new Date().getHours()
 *   y se asigna el texto correspondiente al rango horario.
 * Alternativa descartada: Usar la API Intl.DateTimeFormat con dayPeriod. Se descartó
 *   porque la compatibilidad no es universal y los rangos no coinciden con los pedidos.
 */
function mostrarSaludoDinamico() {
	const hora = new Date().getHours();
	let saludo;
	if (hora >= 5 && hora < 12) {
		saludo = '☀️ Buenos días';
	} else if (hora >= 12 && hora < 19) {
		saludo = '🌤️ Buenas tardes';
	} else {
		saludo = '🌙 Buenas noches';
	}
	document.getElementById('saludo').textContent = saludo;
}

/**
 * Qué hace: Alterna entre tema claro y oscuro añadiendo/quitando la clase 'dark'
 *   en el body y actualiza el icono del botón.
 * Por qué así: Se usa classList.toggle en body porque las variables CSS se redefinen
 *   en body.dark, evitando duplicar reglas de estilo.
 * Alternativa descartada: Usar un <link> alternativo para un CSS de tema oscuro.
 *   Se descartó porque duplicaría reglas y aumentaría el peso de la página.
 */
function alternarTema() {
	const btnTema = document.getElementById('btn-tema');
	btnTema.addEventListener('click', function () {
		document.body.classList.toggle('dark');
		btnTema.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
	});
}

/**
 * Qué hace: Observa qué sección está visible en el viewport y resalta
 *   el enlace correspondiente en la navegación.
 * Por qué así: Se usa IntersectionObserver porque es más eficiente que escuchar
 *   el evento scroll, ya que el navegador gestiona la detección internamente.
 * Alternativa descartada: Calcular posiciones con getBoundingClientRect en cada scroll.
 *   Se descartó por mayor consumo de recursos y complejidad de implementación.
 */
function inicializarScrollSpy() {
	const secciones = [secCaracteristicas_02230131061_2026A, secFuncionamiento, secPrecios, secTestimonios, secContacto];
	const enlaces = document.querySelectorAll('.nav-enlace');

	const observer = new IntersectionObserver(function (entries) {
		entries.forEach(function (entry) {
			if (entry.isIntersecting) {
				enlaces.forEach(function (enlace) {
					enlace.classList.remove('activo');
					if (enlace.getAttribute('href') === '#' + entry.target.id) {
						enlace.classList.add('activo');
					}
				});
			}
		});
	}, { rootMargin: '-30% 0px -60% 0px' });

	secciones.forEach(function (seccion) {
		observer.observe(seccion);
	});
}

/**
 * Qué hace: Filtra las tarjetas de características por categoría (core, integración,
 *   seguridad) y actualiza el contador de tarjetas visibles.
 * Por qué así: Se ocultan las tarjetas con una clase CSS 'oculta' (display:none)
 *   sin eliminarlas del DOM, cumpliendo el requerimiento.
 * Alternativa descartada: Reconstruir el HTML de las tarjetas con innerHTML en cada filtro.
 *   Se descartó porque eliminaría nodos del DOM y perdería event listeners.
 */
function inicializarFiltroCaracteristicas() {
	const contenedorFiltros = document.getElementById('filtros-caracteristicas');
	const tarjetas = document.querySelectorAll('#tarjetas-caracteristicas .tarjeta');
	const contador = document.getElementById('contador-tarjetas');
	const totalTarjetas = tarjetas.length;

	contenedorFiltros.addEventListener('click', function (e) {
		if (!e.target.classList.contains('filtro-btn')) return;

		contenedorFiltros.querySelector('.activo').classList.remove('activo');
		e.target.classList.add('activo');

		const filtro = e.target.dataset.filtro;
		let visibles = 0;

		tarjetas.forEach(function (tarjeta) {
			var mostrar = filtro === 'todas' || tarjeta.dataset.categoria === filtro;
			tarjeta.classList.toggle('oculta', !mostrar);
			if (mostrar) visibles++;
		});

		contador.textContent = visibles;
	});
}

/**
 * Qué hace: Maneja el acordeón de los pasos en "Cómo funciona". Al hacer clic
 *   en el número o título de un paso, se expande su detalle y se cierra cualquier otro.
 * Por qué así: Se usa la clase 'activo' y max-height en CSS para la animación de
 *   expansión, porque permite transiciones suaves sin JavaScript adicional.
 * Alternativa descartada: Usar el elemento <details> nativo de HTML. Se descartó
 *   porque no permite controlar que solo uno esté abierto a la vez fácilmente.
 */
function inicializarPasos() {
	var pasos = document.querySelectorAll('.paso');

	pasos.forEach(function (paso) {
		var numero = paso.querySelector('.paso-numero');
		var titulo = paso.querySelector('.paso-titulo');

		function togglePaso() {
			var estaActivo = paso.classList.contains('activo');

			pasos.forEach(function (p) {
				p.classList.remove('activo');
			});

			if (!estaActivo) {
				paso.classList.add('activo');
			}
		}

		numero.addEventListener('click', togglePaso);
		titulo.addEventListener('click', togglePaso);
	});
}

/**
 * Qué hace: Controla el interruptor de periodo de precios (mensual/anual) y calcula
 *   el precio anual con 20% de descuento. También maneja la selección de planes.
 * Por qué así: Se lee el precio mensual del atributo data-mensual y se calcula
 *   el descuento con JavaScript para mantener una sola fuente de verdad en el HTML.
 * Alternativa descartada: Tener dos conjuntos de precios hardcodeados en el HTML.
 *   Se descartó porque duplicaría datos y complicaría el mantenimiento.
 */
function inicializarPrecios() {
	var togglePeriodo = document.getElementById('toggle-periodo');
	var preciosValor = document.querySelectorAll('.precio-valor');
	var labelMensual = document.getElementById('label-mensual');
	var labelAnual = document.getElementById('label-anual');
	var modalPlan = document.getElementById('modal-plan');
	var modalMensaje = document.getElementById('modal-plan-mensaje');
	var modalCerrar = document.getElementById('modal-plan-cerrar');
	var botonesPlanes = document.querySelectorAll('.btn-plan');

	togglePeriodo.addEventListener('change', function () {
		var esAnual = togglePeriodo.checked;

		labelMensual.classList.toggle('label-activo', !esAnual);
		labelAnual.classList.toggle('label-activo', esAnual);

		preciosValor.forEach(function (el) {
			var mensual = parseFloat(el.dataset.mensual);
			if (esAnual) {
				var anual = Math.round(mensual * 12 * 0.8);
				var precioMesAnual = (anual / 12).toFixed(2);
				el.textContent = mensual === 0 ? '0' : precioMesAnual;
			} else {
				el.textContent = mensual;
			}
		});
	});

	labelMensual.classList.add('label-activo');

	botonesPlanes.forEach(function (btn) {
		btn.addEventListener('click', function () {
			var nombrePlan = btn.dataset.plan;
			var esAnual = togglePeriodo.checked;
			var periodo = esAnual ? 'anual' : 'mensual';
			modalMensaje.textContent = '¡Has seleccionado el plan ' + nombrePlan + ' con facturación ' + periodo + '! Gracias por elegir Nova Mind.';
			modalPlan.classList.add('visible');
		});
	});

	modalCerrar.addEventListener('click', function () {
		modalPlan.classList.remove('visible');
	});

	modalPlan.addEventListener('click', function (e) {
		if (e.target === modalPlan) {
			modalPlan.classList.remove('visible');
		}
	});
}

/**
 * Qué hace: Controla el carrusel de testimonios: navegación manual con botones
 *   anterior/siguiente, indicadores de posición y avance automático cada 5 segundos.
 * Por qué así: Se usa transform:translateX sobre la pista del carrusel para crear
 *   transiciones fluidas entre testimonios sin manipular el DOM.
 * Alternativa descartada: Mostrar/ocultar testimonios con display:none. Se descartó
 *   porque no permite transiciones de deslizamiento suaves entre elementos.
 */
function inicializarCarrusel() {
	var pista = document.getElementById('carrusel-pista');
	var testimonios = pista.querySelectorAll('.testimonio');
	var indicadores = document.querySelectorAll('.indicador');
	var btnAnterior = document.getElementById('btn-anterior');
	var btnSiguiente = document.getElementById('btn-siguiente');
	var total = testimonios.length;
	var indiceActual = 0;
	var temporizador;

	function irA(indice) {
		indiceActual = (indice + total) % total;
		pista.style.transform = 'translateX(-' + (indiceActual * 100) + '%)';

		indicadores.forEach(function (ind, i) {
			ind.classList.toggle('activo', i === indiceActual);
		});
	}

	function avanzar() {
		irA(indiceActual + 1);
	}

	function reiniciarTemporizador() {
		clearInterval(temporizador);
		temporizador = setInterval(avanzar, 5000);
	}

	btnSiguiente.addEventListener('click', function () {
		irA(indiceActual + 1);
		reiniciarTemporizador();
	});

	btnAnterior.addEventListener('click', function () {
		irA(indiceActual - 1);
		reiniciarTemporizador();
	});

	indicadores.forEach(function (ind) {
		ind.addEventListener('click', function () {
			irA(parseInt(ind.dataset.indice));
			reiniciarTemporizador();
		});
	});

	reiniciarTemporizador();
}

/**
 * Qué hace: Valida el formulario de contacto campo por campo: al perder el foco
 *   y al intentar enviar. Muestra errores específicos bajo cada campo.
 * Por qué así: Se valida en el evento 'blur' para retroalimentación inmediata y en
 *   'submit' para verificación final. Los errores se limpian al corregir el valor.
 * Alternativa descartada: Usar la validación nativa del navegador con required y pattern.
 *   Se descartó porque no permite personalizar los mensajes de error ni su ubicación.
 */
function inicializarFormulario() {
	var formulario = document.getElementById('formulario-contacto');
	var campoNombre = document.getElementById('campo-nombre');
	var campoCorreo = document.getElementById('campo-correo');
	var campoAsunto = document.getElementById('campo-asunto');
	var campoMensaje = document.getElementById('campo-mensaje');
	var confirmacion = document.getElementById('confirmacion-envio');

	var reglas = {
		nombre: {
			input: campoNombre,
			error: document.getElementById('error-nombre'),
			validar: function (v) {
				return v.trim() !== '' ? '' : 'El nombre no puede estar vacío.';
			}
		},
		correo: {
			input: campoCorreo,
			error: document.getElementById('error-correo'),
			validar: function (v) {
				return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Ingresa un correo con formato válido.';
			}
		},
		asunto: {
			input: campoAsunto,
			error: document.getElementById('error-asunto'),
			validar: function (v) {
				return v.trim().length >= 5 ? '' : 'El asunto debe tener al menos 5 caracteres.';
			}
		},
		mensaje: {
			input: campoMensaje,
			error: document.getElementById('error-mensaje'),
			validar: function (v) {
				return v.trim().length >= 20 ? '' : 'El mensaje debe tener al menos 20 caracteres.';
			}
		}
	};

	function validarCampo(nombre) {
		var regla = reglas[nombre];
		var error = regla.validar(regla.input.value);
		regla.error.textContent = error;
		return error === '';
	}

	Object.keys(reglas).forEach(function (nombre) {
		reglas[nombre].input.addEventListener('blur', function () {
			validarCampo(nombre);
		});
		reglas[nombre].input.addEventListener('input', function () {
			if (reglas[nombre].error.textContent !== '') {
				validarCampo(nombre);
			}
		});
	});

	formulario.addEventListener('submit', function (e) {
		e.preventDefault();

		var todosValidos = Object.keys(reglas).every(function (nombre) {
			return validarCampo(nombre);
		});

		if (!todosValidos) return;

		var nombreUsuario = campoNombre.value.trim();
		confirmacion.textContent = '¡Gracias por tu mensaje, ' + nombreUsuario + '! Nos pondremos en contacto contigo pronto.';
		confirmacion.classList.add('visible');
		formulario.reset();

		Object.keys(reglas).forEach(function (nombre) {
			reglas[nombre].error.textContent = '';
		});

		setTimeout(function () {
			confirmacion.classList.remove('visible');
		}, 6000);
	});
}

/**
 * Qué hace: Habilita el scroll suave hacia el inicio de la página al hacer clic
 *   en el botón "Volver al inicio" del footer.
 * Por qué así: Se usa window.scrollTo con behavior:'smooth' porque es nativo del
 *   navegador y no requiere librerías externas para la animación.
 * Alternativa descartada: Usar un enlace <a href="#seccion-hero">. Se descartó
 *   porque el botón no es un enlace semántico y scrollTo ofrece más control.
 */
function inicializarVolverInicio() {
	document.getElementById('btn-volver-inicio').addEventListener('click', function () {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	});
}

// ── Inicialización ──

generarAnioActual();
mostrarSaludoDinamico();
alternarTema();
inicializarScrollSpy();
inicializarFiltroCaracteristicas();
inicializarPasos();
inicializarPrecios();
inicializarCarrusel();
inicializarFormulario();
inicializarVolverInicio();
