Token: 02230131061-2026A
Producto asignado: Nova Mind
Empresa X
Tecnología que piensa, para que tú puedas crear.

Comportamiento libre implementado:
- Ilustración SVG del dashboard de Nova Mind creada en img/nova-mind-app.svg,
  representando la interfaz del producto con gráficas, lista de tareas y notificaciones,
  sin depender de imágenes externas ni librerías de íconos.
- Modal de confirmación de plan: al seleccionar un plan en la sección de precios aparece
  un overlay con el nombre del plan elegido y el periodo de facturación (mensual/anual),
  que se cierra haciendo clic en el botón o fuera del modal.

Observaciones relevantes:
- Todos los colores están definidos como variables CSS en :root; el modo oscuro solo
  redefine esas mismas variables en body.dark, sin duplicar ninguna regla de estilo.
- El token 02230131061-2026A aparece como prefijo en las variables JS:
  TOKEN_02230131061_2026A, secHero_02230131061_2026A y secCaracteristicas_02230131061_2026A.
- El precio anual se calcula dinámicamente en JS (precio mensual * 12 * 0.8 / 12)
  a partir del atributo data-mensual de cada tarjeta; no hay valores hardcodeados.
- El carrusel de testimonios reinicia su temporizador de 5 segundos cada vez que el
  usuario navega manualmente, evitando saltos abruptos al interactuar.
- La validación del formulario opera en dos momentos: al perder el foco (blur) para
  retroalimentación inmediata y al enviar (submit) para verificación final.
- El scroll spy usa IntersectionObserver en lugar del evento scroll para mayor
  eficiencia; el enlace activo se resalta automáticamente sin cálculos manuales de posición.
- El año del footer se genera con new Date().getFullYear(), por lo que se actualiza
  automáticamente sin modificar el HTML.
