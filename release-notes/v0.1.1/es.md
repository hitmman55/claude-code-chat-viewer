**Actualiza si usas una versión de Claude Code posterior a 2.1.7x.** Esta versión se pone al día con el formato de transcripción hasta 2.1.310 (v0.1.0 se escribió para 2.1.7x): las etiquetas que envuelven los comandos, las inyecciones de skills y los informes de los subagentes ya no aparecen como mensajes tuyos, los duplicados de `--resume` ya no inflan las estadísticas y un registro mal formado ya no detiene la lista.

### Añadido

- **Tablas de reglas para los tipos de registro** — los subtipos de sistema, los adjuntos (attachments) y los registros de estado reciben cada uno un breve resumen. Un tipo que el visor no conoce se sigue mostrando (el texto que la CLI generó para él o, si no lo hay, el JSON en bruto) y se cuenta en la línea de estadísticas como `? N tipos de registro nuevos`, con la lista al pasar el ratón.
- **Filtro Hooks** (desactivado por defecto) — ejecuciones de hooks, errores, errores bloqueantes y resúmenes de los hooks de parada (stop hooks).
- **⤢ Abrir completo** — las entradas recortadas para mostrarse se abren enteras en un panel sobre la lista: texto plano / markdown / JSON original del registro, «Copiar todo», «Guardar archivo».
- **Tarjeta pregunta → respuesta** — una llamada a `AskUserQuestion` y la respuesta de la persona en una sola tarjeta, que se conserva en el modo lectura.
- **Informes de los subagentes** — `SubagentHandback` y los informes entregados a la sesión principal (`↩ report`, con el nombre de la tarea); los avisos de finalización de los subagentes en segundo plano muestran tokens · tiempo · llamadas a herramientas; los resultados síncronos de `Agent` muestran lo mismo a partir de `toolUseResult`.
- **Compactación** — un separador con la reducción de tokens; el resumen aparece plegado; el eco de `/compact` se oculta. El modo lectura conserva todos los separadores y el comando `/compact` con sus argumentos.
- **Imágenes** — las imágenes base64 (png / jpeg / gif / webp) se dibujan al abrir su bloque, incluidas las páginas de PDF leídas con `Read` y las imágenes adjuntadas con `@path`. No se descarga nada; `📋` nunca copia el base64 (el registro original en el modo JSON del panel sí lo incluye).
- **Tus palabras en una llamada a herramienta rechazada** («…the user said: …») se muestran como mensaje tuyo; un `AskUserQuestion` cuyo tiempo se agotó lo indica, y la selección se marca como borrador no enviado.
- **`<persisted-output>`** — los resultados demasiado grandes para la transcripción muestran su tamaño y el archivo donde se guardaron.
- CI: comprobación de sintaxis del script incrustado y pruebas unitarias en cada push a `main`, en cada pull request y antes de compilar una versión (Node 22). Las notas de la versión se toman del registro de cambios (CHANGELOG).
- Etiquetas para 18 herramientas más (34 en total); los registros sensibles (prompt de sistema, texto de `CLAUDE.md`, contexto de la sesión, entorno) solo muestran recuentos en su resumen de una línea; el markdown del panel se desactiva por encima de 30 000 caracteres.

### Cambiado

- **Los registros del usuario se clasifican** — las etiquetas que envuelven los comandos, la salida de comandos locales, la entrada y salida de shell con `!`, las marcas de interrupción, las inyecciones de skills y los recordatorios del sistema (system reminders) ya no se muestran como mensajes tuyos; el texto real que sigue a una de esas etiquetas, sí.
- **Quién lo escribió** — los informes de los subagentes, los mensajes de otras sesiones (`<cross-session-message>`) y la tarea que un modelo padre da a un subagente o a una bifurcación (fork) ya no se firman como tuyos; cuando existen, se usan las propias marcas de origen de la CLI.
- **Línea de estadísticas** — tus mensajes se cuentan con las mismas reglas que la lista; las respuestas del modelo se cuentan por mensaje de la API (una respuesta escrita en varias líneas cuenta una vez); se muestra la proporción de registros de servicio; los duplicados tras `--resume` / fork se fusionan (primera posición, contenido más reciente) y se muestra cuántos hay; el historial de peticiones a la API (CLI 2.1.300+, hasta la mitad del archivo) se omite antes del análisis, indicando cantidad y tamaño; un archivo que solo contiene historial de la API lo indica.
- **Los registros de estado** (título de la sesión, nombre del agente, modo de permisos), que la CLI reescribe en cada turno, solo se muestran cuando cambia el valor.
- **Cola de mensajes** — un mensaje escrito mientras Claude trabaja aparece una sola vez, donde llegó a la conversación. El texto que solo existe en la cola (versiones antiguas de la CLI) se muestra como mensaje tuyo; el texto devuelto al campo de entrada se marca como no enviado.
- `demo.jsonl` ampliado con registros del nuevo formato.

### Corregido

- Un registro mal formado ya no detiene el renderizado (en v0.1.0 se llevaba por delante el resto de su lote de 500 registros y el botón «Mostrar más»).
- `&` en los enlaces y el código de markdown se escapaba dos veces (`&amp;`).
- Valores de campo como `constructor` o `__proto__` ya no filtran texto de funciones a las etiquetas.
- Una entrada patológica (un muro de etiquetas sin cerrar, cadenas de megabytes donde se espera un objeto) ya no congela la página.
- Cambiar de idioma ya no vuelve a mostrar el archivo abierto anteriormente tras un error, un archivo vacío o una carpeta arrastrada.
- Una marca de tiempo (timestamp) no válida se deja vacía en lugar de «Invalid Date».
