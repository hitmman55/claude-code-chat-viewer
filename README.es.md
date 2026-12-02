<p align="center">
  <a href="README.md">English</a> ·
  <a href="README.ru.md">Русский</a> ·
  <b>Español</b> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.zh-CN.md">中文</a> ·
  <a href="README.ar.md">العربية</a>
</p>

# Claude Code Transcript Viewer

Abre una sesión de Claude Code guardada en `~/.claude/projects/` para leer y buscar tus mensajes, las respuestas y el razonamiento de Claude, las llamadas a herramientas con los cambios que hicieron y los informes de los subagentes. Puedes guardarla en Markdown para archivarla o pasársela a otra IA con las claves y contraseñas detectadas ya sustituidas. El visor cabe en un archivo HTML. Funciona sin conexión desde `file://`, sin instalar nada ni levantar un servidor. Las transcripciones se quedan en tu equipo.

<p align="center">
  <a href="https://hitmman55.github.io/claude-code-transcript-viewer/">
    <img src="https://img.shields.io/badge/▶-PRUÉBALO%20ONLINE-2ea043?style=for-the-badge" alt="Pruébalo online" />
  </a>
  <a href="https://github.com/hitmman55/claude-code-transcript-viewer/releases/latest">
    <img src="https://img.shields.io/badge/%E2%AC%87-DESCARGAR%20HTML-1f6feb?style=for-the-badge" alt="Descargar el archivo HTML único" />
  </a>
</p>

<p align="center">
  <img src="demo.gif" alt="Abrir el ejemplo, buscar, modo lectura, un diff y la ventana de exportación" width="900" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/license-Unlicense-blue" alt="Licencia: Unlicense" />
  <img src="https://img.shields.io/badge/runtime%20deps-0-brightgreen" alt="Sin dependencias en tiempo de ejecución" />
  <img src="https://img.shields.io/badge/offline-first-success" alt="Funciona sin conexión" />
  <img src="https://img.shields.io/badge/i18n-6%20languages-informational" alt="6 idiomas de interfaz" />
</p>

Compatible con el formato de transcripción hasta Claude Code 2.1.333 · [Comparación con otras herramientas](#alternativas)

## Por qué

Claude Code guarda cada sesión en `~/.claude/projects/<project>/<session-uuid>.jsonl`. Cada línea contiene un registro, por ejemplo un mensaje tuyo, una respuesta del modelo, un bloque de razonamiento, una llamada a una herramienta (tool_use), su resultado (tool_result) o un adjunto. Seguir una conversación en ese formato cuesta. Los comandos integrados `/resume` y `/export` permiten retomarla o exportarla, pero no examinar una sesión antigua con todas sus llamadas a herramientas y sus registros internos.

Al abrir el `.jsonl`, verás las entradas en orden y un color para cada rol. Puedes filtrar la lista y desplegar o plegar el razonamiento, las llamadas a herramientas y sus resultados.

## En qué se diferencia

- Basta con abrir el HTML. No requiere instalación, no abre puertos ni arranca un servidor y no hace peticiones de red automáticas.
- El visor identifica los informes de subagentes, las compactaciones del contexto, los mensajes en cola, las llamadas rechazadas y las imágenes. Si Claude Code incorpora un tipo de registro desconocido, aparece un aviso en las estadísticas. Puedes leer el registro con el filtro «Estado UI».
- El texto que envuelve los comandos, la salida de los hooks y los avisos automáticos se muestran por separado y quedan fuera del recuento de tus mensajes.
- La interfaz está en seis idiomas, con escritura de derecha a izquierda para el árabe. Los mensajes conservan su escritura original.

## Alternativas

Estas herramientas leen los mismos archivos. La comparación recoge lo que indicaban sus README y su documentación en diciembre de 2026.

|  | Instalación | Cómo funciona | Todas las sesiones y búsqueda entre ellas | Actualización en vivo | Exportación | Oculta secretos al exportar | Idiomas de la interfaz |
|---|---|---|---|---|---|---|---|
| **Este visor** | ninguna | una página en el navegador, también desde `file://` | no: una sesión a la vez | no | Markdown | sí, por patrones (activado por defecto) | 6, árabe de derecha a izquierda |
| [claude-code-log](https://github.com/daaain/claude-code-log) | `uvx` (Python) | línea de comandos e interfaz de terminal → archivos HTML y Markdown; servidor local para buscar | sí | sí | HTML, Markdown, JSON | no indicado | no indicado |
| [claude-history](https://github.com/raine/claude-history) | script de instalación, Homebrew, cargo | interfaz de terminal | sí, difusa y semántica | opcional: un servicio en segundo plano reindexa cada 5–20 minutos | archivo, portapapeles | no indicado | no indicado |
| [Omnilogue](https://github.com/jhlee0409/omnilogue) | aplicación de escritorio | aplicación; servidor local opcional | sí, también para otros asistentes | sí | HTML, JSON | no indicado | 5 |
| [claude-code-transcripts](https://github.com/simonw/claude-code-transcripts) | `uvx` (Python) | línea de comandos → páginas HTML, Gist | lista de sesiones, archivo de todas | no indicado | HTML, Gist | no indicado | no indicado |
| `claude --resume`, `/export` | integrado | dentro de Claude Code | selector de sesiones de todos los proyectos | — | texto plano | no indicado | — |

Con claude-code-log, claude-history y Omnilogue puedes consultar todas las sesiones y buscar en ellas a la vez. Omnilogue y claude-code-log también se actualizan en tiempo real. Omnilogue y claude-history admiten otros asistentes de programación, y claude-code-log ofrece esa opción de forma experimental. Para retomar una sesión puedes usar `--resume`, claude-history, Omnilogue o la interfaz de terminal de claude-code-log.

Este visor resulta práctico en equipos donde no puedes o no quieres instalar nada. Basta un archivo o un enlace que puedes abrir en cualquier ordenador. Puedes repasar una sesión registro por registro, con cada tipo identificado, consultar también los tipos desconocidos y pasar la sesión a otra IA en Markdown con las claves detectadas ya sustituidas.

## Qué muestra

- **user** (azul) — mensajes reales del usuario
- **assistant** (verde) — respuestas de texto de Claude
- **thinking** (morado) — razonamiento extendido, plegado por defecto
- **tool_use** (ámbar) — llamadas a herramientas con vista previa de argumentos
- **tool_result** (cian / rojo para errores) — respuestas de herramientas
- **meta / task-note** (amarillo) identifica el texto añadido por el sistema y los avisos `<task-notification>` de los subagentes.
- **pregunta → respuesta** — una llamada a `AskUserQuestion` y la respuesta de la persona en una sola tarjeta
- El informe final de un subagente (`↩ report`) lleva el nombre de su tarea. Si se ejecutó en segundo plano, al terminar verás los tokens, el tiempo empleado y el número de llamadas a herramientas.
- **hooks** — ejecuciones y errores de hooks (filtro propio, desactivado por defecto)
- **compactación** — un separador que indica cuántos tokens se liberaron; el resumen de la compactación aparece plegado
- **imágenes** — capturas y páginas de PDF guardadas en la transcripción; se muestran al desplegar su bloque
- Los registros internos **system / attachment / ui-state** están ocultos por defecto. Los valores que la CLI escribe en cada turno, como el título de la sesión o el modo de permisos, solo aparecen cuando cambian.

Cada entrada ocupa una fila con una barra de color a la izquierda. La conversación se lee como un registro, sin burbujas de chat.

<p align="center">
  <img src="screenshot.png" alt="Captura de pantalla" width="900" />
</p>

## Cómo abrirlo

- Lo más sencillo es descargar el HTML de la [última versión](https://github.com/hitmman55/claude-code-transcript-viewer/releases/latest) y abrirlo con un doble clic. El archivo funciona sin conexión cada vez que lo necesites.
- Si quieres modificar el código, clona el repositorio. Necesitas `index.html` junto con la carpeta `lib/`.
- También puedes abrir <https://hitmman55.github.io/claude-code-transcript-viewer/> en el navegador sin descargar el archivo por separado.

Selecciona una transcripción `.jsonl` o arrástrala a la página. En la versión en línea puedes empezar con «Probar con ejemplo».

Las transcripciones de Claude Code están en:

```
~/.claude/projects/<project-slug>/<session-uuid>.jsonl
```

Claude Code obtiene `<project-slug>` a partir de la ruta de tu directorio de trabajo. Sustituye por `-` cada carácter que no sea una letra o un dígito. Por ejemplo, `/home/user/my_proj` se convierte en `-home-user-my-proj`.

### Claude Code se ejecuta en un servidor

Si Claude Code se ejecuta en un servidor Linux y lees las sesiones en un Mac o un portátil con Windows, el navegador necesita acceso a esos archivos. Tienes dos opciones.

- Monta el servidor como una unidad con un cliente SFTP. Puedes usar RaiDrive o SSHFS-Win en Windows, Mountain Duck en Mac y Windows, o `sshfs` en Mac y Linux. Abre la transcripción desde esa unidad como harías con un archivo local.
- Copia las transcripciones. En Mac o Linux, ejecuta `rsync -a user@host:~/.claude/projects/ ~/claude-projects/`. En las siguientes copias solo se transfieren los cambios. En Windows, usa `scp -r user@host:~/.claude/projects/<project-slug> .` o el panel de archivos de un cliente SSH como Termius o WinSCP. Puedes leer la copia sin conexión.

## Características

### Cómo cargar un archivo

- Selecciona un `.jsonl` con el selector de archivos del navegador.
- Arrastra un archivo a cualquier punto de la página. Un borde discontinuo marca dónde soltarlo. El visor avisa si arrastras una carpeta e ignora otros elementos que no sean archivos.
- Al abrir el visor en línea, «Probar con ejemplo» carga el archivo `demo.jsonl` que viene incluido y muestra los principales tipos de entrada.

### Comodidad de lectura

Activa «Modo lectura» en la cabecera para repasar o compartir la conversación. Verás tus mensajes (incluido `/compact` con sus argumentos), las respuestas de texto de Claude, las tarjetas de preguntas y respuestas, los informes de subagentes y los separadores de compactación. Quedan ocultos el razonamiento, las llamadas a herramientas y los registros internos.

Pulsa `/` para buscar en la sesión. Puedes escribir las palabras en cualquier orden o entrecomillar una frase exacta (`"a phrase"`), sea cual sea el sistema de escritura. Enter lleva a la coincidencia siguiente y Shift+Enter a la anterior. Fuera del campo puedes usar `n` y `N`. Si hace falta, el visor carga las entradas hasta llegar a la coincidencia. Esc borra la búsqueda. Marca «solo míos» para buscar en tus mensajes. La búsqueda respeta los filtros y los límites de lo que ves en pantalla, hasta 20 000 caracteres por mensaje o 5 000 por registro interno, como el resultado de una herramienta.

El filtro «Herramientas» muestra cada llamada. Si lo desmarcas, las llamadas consecutivas entre dos mensajes se resumen en una línea como `🔧 6 · Read ×3 · Bash ×2 · Grep`. En modo lectura también se oculta esa línea.

El botón `📋` de cada entrada copia el texto visible al portapapeles. La marca `✓` confirma la copia durante 1,2 s. El visor usa `navigator.clipboard.writeText` y recurre a `document.execCommand` si lo necesita al abrirse desde `file://`.

Las estadísticas cuentan tus mensajes y las respuestas de Claude con el mismo criterio que la lista. La salida de las herramientas, el texto que envuelve los comandos y las notificaciones quedan fuera del recuento de tus mensajes. El visor unifica los duplicados tras `--resume` y omite los registros de peticiones a la API (CLI 2.1.300+). El total `tokens ↑entrada ↓salida` cuenta cada mensaje de la API una vez. La entrada incluye las lecturas y escrituras en caché. Los subagentes tienen sus propias transcripciones.

También se cuentan las líneas dañadas y los registros que el visor oculta deliberadamente. Pasa el puntero por `ocultos N` para ver de qué tipos son. Se omiten valores repetidos como el título, mensajes de la cola ya entregados, recordatorios vacíos, el eco de `/compact` y registros internos sin contenido que leer. El indicador `? N tipos de registro nuevos` avisa de tipos de registro y bloques de contenido desconocidos. Pasa el puntero para ver la lista o activa «Estado UI» para consultar los registros en JSON.

- Junto a las estadísticas, `📋 claude --resume` copia el comando `cd '<project dir>' && claude --resume <session id>`, listo para pegar. El botón se oculta en las transcripciones de subagentes y cuando la ruta o el identificador contienen caracteres que el intérprete de comandos podría interpretar mal.
- Los resultados de `Edit` y `Write` muestran los cambios en color a partir del parche que Claude Code guardó con el resultado. La cabecera indica `+N −M`.
- Las tarjetas de `TaskCreate` y `TaskUpdate` tienen el formato `#7 → completed · asunto`. La numeración puede reiniciarse dentro de una sesión, así que el asunto corresponde a la última tarea creada con ese número.
- Las herramientas conocidas tienen nombres e iconos como `📖 Read file`, `🖥️ Shell` y `📝 Edit file`. Para las desconocidas y las de MCP se usa `🔧 {raw_name}`.
- El tema sigue el ajuste `prefers-color-scheme` del sistema. Con el botón del sol o la luna puedes elegir otro tema y conservarlo entre sesiones.
- En la cabecera puedes elegir English, Русский, Español, Français, 中文 o العربية. La interfaz en árabe se lee de derecha a izquierda. El visor recuerda el idioma. Al cambiarlo se conservan las entradas cargadas, los bloques abiertos y la entrada que estaba en la parte superior de la pantalla.

### Exportar a Markdown

Con una sesión abierta, pulsa «⬇ Exportar» junto a `📋 claude --resume`. El cuadro muestra las mismas seis casillas y etiquetas que la lista, además de «Modo lectura». Al principio se respeta tu selección actual. Los cambios que hagas en el cuadro solo afectan a la exportación.

El archivo empieza con el proyecto, la rama, las fechas, el identificador de sesión y el comando para reanudarla. La cabecera indica los tipos incluidos, «registros: N de M», lo que se omitió durante la lectura y los registros que no se pudieron exportar. A continuación viene la conversación con el texto completo, incluso el que aparecía recortado en pantalla. Tus mensajes y las respuestas de Claude conservan el formato Markdown. El razonamiento, las llamadas y los resultados van en bloques plegables `<details>`. La salida de las herramientas y el JSON van en bloques de código. De las imágenes solo se guarda el texto descriptivo. Las etiquetas siguen el idioma de la interfaz. Si activas el filtro correspondiente, los tipos desconocidos se exportan como JSON sin procesar.

«Registros a exportar: N de M» va seguido del número aproximado de tokens y del tamaño del archivo. El visor cuenta los posibles secretos a partir de formatos de clave conocidos y expresiones como `token=` o `password=` seguidas de un valor largo. Pulsa «mostrar» para ver la lista con los valores enmascarados. «Sustituirlos por [oculto]» está marcado por defecto tanto para «Descargar .md» como para «Copiar». Revisa el archivo antes de compartirlo. La detección puede marcar texto inofensivo o dejar pasar un secreto de formato poco habitual.

El archivo se genera en el navegador sin enviar datos. «Descargar .md» lo guarda en tu equipo, incluso desde `file://`. «Copiar» lo deja en el portapapeles.

### Rendimiento y seguridad

- El visor lee cada `.jsonl` por partes con `file.stream()` y `TextDecoderStream`, sin cargar todo el texto en una sola cadena.
- Con `content-visibility: auto` en cada registro, el navegador puede omitir el cálculo de la disposición y el dibujado de las entradas que quedan fuera de la pantalla. Así puede manejar miles de registros.
- Las entradas se muestran en lotes de 500. El botón «Mostrar N más (M restantes)» carga el lote siguiente.
- Las seis casillas («Pensamiento», «Herramientas», «Resultados», «Sistema / meta», «Hooks» y «Estado UI») cambian una clase CSS en el contenedor por cada filtro. La lista no se vuelve a generar.
- Para evitar XSS, el visor escapa el HTML de cada bloque antes de interpretar el Markdown. El HTML original nunca llega al DOM, por lo que no hace falta sanearlo en tiempo de ejecución. Las imágenes de Markdown se muestran como texto y no se descargan. Solo se permiten enlaces `http(s)` y se abren con `rel="noopener noreferrer nofollow"`.
- Se muestran hasta 20 000 caracteres de un mensaje y 5 000 de un bloque interno. El botón `📋` copia solo la parte visible para evitar copiar megabytes de texto con un clic. Puedes consultar el texto íntegro cuando lo necesites con `⤢`.
- El botón `⤢` («Abrir completo») de una entrada recortada abre un panel sobre la lista sin cambiar su altura. Puedes consultar el texto plano, el Markdown o el JSON original, y usar «Copiar todo» o «Guardar archivo».
- El visor también admite un archivo `.json` con un objeto o un array JSON y lo interpreta como una lista de registros.

## Requisitos del navegador

- Chrome / Edge 85+
- Firefox 105+
- Safari 15.4+

`content-visibility: auto` (Firefox 125+, Safari 18+) solo acelera el desplazamiento en archivos grandes; sin él todo funciona, solo que más lento.

## Dependencias

El repositorio incluye su única dependencia en `lib/`.

- [marked](https://github.com/markedjs/marked) convierte Markdown en HTML (unos 35 KB).

Puedes abrir la copia del repositorio sin conexión. No se usa ninguna CDN ni hacen falta comprobaciones de Subresource Integrity.

## Qué hay de personal en una transcripción

Antes de compartir un archivo `.jsonl` o una captura del visor, revisa qué datos pueden quedar a la vista.

- Todos los mensajes, el razonamiento y las salidas de las herramientas, incluidos el contenido de los archivos y la salida de los comandos. Pueden contener claves, tokens o contraseñas.
- Cada registro repite las rutas absolutas, tu nombre de usuario, el directorio de trabajo y la rama de Git.
- El correo de tu cuenta, las instrucciones completas del sistema y el texto de tus archivos `CLAUDE.md`. Los filtros «Sistema / meta» y «Estado UI» ocultan estos registros por defecto. Su resumen de una línea muestra solo los recuentos. Al desplegar un registro se ve su contenido.
- Capturas de pantalla y páginas de documentos PDF leídos durante la sesión.
- El historial completo de peticiones a la API (líneas `api-request*`, CLI 2.1.300+) puede ocupar hasta la mitad del archivo. El visor lo omite al leerlo, pero sigue en el archivo que compartes.

Claude Code guarda las salidas demasiado grandes aparte, en `<session>/tool-results/`, junto a la transcripción. El visor solo muestra la ruta y un fragmento de unos 2 KB.

## Privacidad

Las transcripciones se procesan en tu navegador y se quedan en tu equipo. El visor no hace peticiones de red automáticas ni usa CDN, servicios de analítica o fuentes remotas. En lugar de descargar imágenes enlazadas desde Markdown, muestra su URL como texto. Las imágenes en base64 se leen del propio archivo. Los enlaces externos (solo `http(s)`) se abren en otra pestaña únicamente si haces clic, con `rel="noopener noreferrer nofollow"`.

## Limitaciones conocidas

- El visor lee el archivo por partes y mantiene los registros en memoria. En Chromium, abrir un archivo de 200 MB (30 000 registros) llevó unos 3 s y consumió unos 170 MB de memoria, sin contar el historial de peticiones a la API que se omite durante la lectura. Cargar todos los lotes (12 000 entradas) llevó unos 40 s y consumió alrededor de 1 GB de memoria del navegador. Cada lote tardó más en dibujarse que el anterior. Aún no se limita el dibujo a la parte visible ni se admiten archivos de varios GB.
- Solo se exporta a Markdown y siempre se toma la sesión entera con los filtros elegidos. No puedes seleccionar un tramo de la conversación. Los informes de los subagentes aparecen en su sitio, pero el archivo no incluye sus transcripciones completas. Para guardar una entrada, ábrela con `⤢` y pulsa «Guardar archivo».
- Los bloques de código prescinden del resaltado de sintaxis para mantener al mínimo las dependencias.
- Si editas un mensaje y vuelves a enviarlo, verás ambas versiones. Las ramas de la conversación aún no se muestran como un árbol.
- Las etiquetas de los registros internos conservan el nombre del tipo, por ejemplo `hook_success`. Así no hace falta traducir cada tipo nuevo.

## Desarrollo

Todo el código del visor está en el HTML y puedes editarlo directamente. Los estilos están en `<style>`, la lógica en `<script>` y las traducciones en el objeto `I18N` al principio del script.

Comprobar la sintaxis y ejecutar las pruebas sin navegador (no hay nada que instalar):

```bash
node scripts/check-syntax.mjs  # syntax of the inline script
node --test test/*.test.mjs    # unit tests
```

Las secciones `triage` y `rules` clasifican los registros y definen las reglas para mostrar cada tipo. Funcionan sin el DOM. Las pruebas extraen de `index.html` el código de cada sección delimitado por `// ===== <name> =====` y `// ===== end <name> =====` y lo ejecutan en Node. Para admitir un tipo nuevo suele bastar con añadir una entrada a la tabla de reglas.

Al subir una etiqueta `v*`, `.github/workflows/release.yml` prepara la versión. Las notas empiezan con el apartado correspondiente de `CHANGELOG.md` y siguen con las traducciones. Cada archivo `release-notes/v<version>/<lang>.md` (`ru`, `es`, `fr`, `zh` y `ar`) recoge los mismos puntos y utiliza los rótulos que aparecen en la interfaz de ese idioma. Se añade el pie común de `release-notes/footer/<lang>.md`. Si falta una traducción, falla la publicación. Ejecuta `node --test test/*.test.mjs` antes de crear la etiqueta para detectar traducciones pendientes de la última versión del CHANGELOG. El flujo de publicación pasa esas mismas pruebas después de subir la etiqueta.

## Licencia

[Unlicense](LICENSE). El proyecto es de dominio público. Puedes usarlo como quieras sin indicar la autoría.
