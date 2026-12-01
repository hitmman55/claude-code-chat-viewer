**Llega la búsqueda.** Busca palabras o una frase en la sesión abierta y recorre los resultados uno a uno; las llamadas a herramientas pueden plegarse en una línea por serie; los resultados de Edit/Write se leen como diffs. Además, una tanda de correcciones de robustez surgidas al revisar el visor frente a los errores de herramientas similares: un campo o bloque extraño ya no rompe el archivo, y nada de lo que el visor oculta queda sin contar.

### Añadido

- **Buscar en la sesión** — `/`, palabras o `"a phrase"`, Enter / Shift+Enter (fuera del campo, también `n` / `N`), Esc borra, «solo míos»; si un resultado está más allá de los lotes cargados, la lista se renderiza hasta llegar a él.
- **Diffs** — el resultado de un `Edit` / `Write` se muestra como un diff en color, tomado del parche que Claude Code guarda con él (`+N −M` en la cabecera).
- **Tarjetas de tareas** — `TaskCreate` / `TaskUpdate` se leen como `#7 → completed · asunto`; el asunto se toma de la última creación de una tarea con ese número.
- **Comando para reanudar** — `📋 claude --resume`, junto a la línea de estadísticas, copia `cd '<project dir>' && claude --resume <session id>`; no aparece en las transcripciones de subagentes ni con rutas o ids que una shell podría malinterpretar.
- **Totales de tokens** en la línea de estadísticas — cada mensaje de la API se cuenta una sola vez.
- Los adjuntos (attachments) `already_read_file` (un archivo leído de nuevo, sin cambios) reciben un resumen de una línea en lugar de `? new record type`.
- **El paso a un modelo de respaldo (fallback)** dentro de una respuesta (`claude-fable-5 → claude-opus-4-8`) se muestra como una línea de sistema (filtro «Sistema / meta»); antes se descartaba.
- Una referencia a una herramienta en un resultado (tras `ToolSearch`) se lee como `🔎 tool loaded: WebFetch` en lugar de JSON en bruto.
- La línea de estadísticas cuenta las líneas dañadas, y `? N tipos de registro nuevos` también enumera los bloques de contenido que esta versión no conoce (`content:<type>`).
- **Series de llamadas a herramientas** — con el filtro «Herramientas» desactivado, cada serie de llamadas a herramientas entre mensajes ocupa una sola línea: el número de llamadas y las herramientas usadas.
- **`ocultos N`** en la línea de estadísticas — se cuentan los registros ocultos a propósito (repeticiones de un valor, elementos de la cola ya entregados, recordatorios vacíos), con sus tipos al pasar el ratón.
- README: «En qué se diferencia» y cómo leer las transcripciones cuando Claude Code se ejecuta en un servidor (unidad montada o copia).

### Corregido

- Cambiar el idioma de la interfaz ya no descarta los registros cargados con «Mostrar más», los bloques abiertos ni la posición de desplazamiento.
- Un archivo que termina de leerse después de que se abriera otro más reciente ya no lo sustituye; la lectura anterior se detiene.
- Un solo campo que el navegador no puede convertir en texto (`{"toString": 1}` es JSON válido) ya no detiene todo el archivo con «Error de lectura».
- Un bloque dañado en una respuesta de Claude ya no convierte toda la respuesta en una tarjeta de error; los bloques de tipo desconocido y el contenido del usuario con una forma inesperada se muestran como JSON (filtro «Estado UI») en lugar de desaparecer.
- Al recortar un texto largo ya no se parte un emoji por la mitad.
- «Guardar archivo» conserva las letras no latinas en el nombre del archivo (antes convertía `сессия.jsonl` en `_.txt`).
- Los avisos como «Leyendo…» siguen el cambio de idioma.
- Cambiar de idioma con muchos lotes cargados ya no congela la página durante todo el archivo: los lotes hasta la entrada que está en pantalla se dibujan de inmediato y el resto en segundo plano (200 MB, todo cargado: 5.8 s → 1.7 s con la lectura en el primer cuarto).
- El texto que la CLI marca como escrito por una persona (`promptSource`) es un mensaje de la persona aunque parezca una marca de la CLI, p. ej. un `[Request interrupted by user]` pegado.
- Los enlaces de una transcripción ya no permiten que el navegador resuelva sus nombres de host por adelantado (la precarga de DNS —DNS prefetch— está desactivada).

### Cambiado

- README, limitaciones conocidas: el tamaño medido en lugar de «~100 MB» — 200 MB se abren en ~3 s; leerlos hasta el final cuesta ~40 s y ~1 GB.
