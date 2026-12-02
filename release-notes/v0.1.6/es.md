Exportar una sesión a Markdown, para guardarla o pasársela a otra IA.

### Añadido

- **Exportar a Markdown.** El botón ⬇ Exportar junto a `claude --resume` abre un diálogo con las mismas casillas de filtro que el feed: empiezan como están en el feed y se pueden cambiar sin tocarlo. El diálogo muestra cuántos registros van al archivo de cuántos, un número aproximado de tokens y el tamaño del archivo; «Descargar .md» guarda un archivo `.md` y «Copiar» pone el mismo texto en el portapapeles. El texto sale completo, sin el recorte del feed; las llamadas a herramientas, los resultados y el razonamiento van plegados en bloques `<details>`; la cabecera indica el proyecto, la rama de git, las fechas y el comando para reanudar. Nada sale de tu equipo.
- **Claves y contraseñas.** Las cadenas que parecen claves — `sk-…`, `ghp_…`, `AKIA…`, `xox…-`, claves privadas, JWT, `Bearer …`, `password=` o `token=` con un valor largo — se listan con una muestra enmascarada y se reemplazan por defecto, tanto en el archivo como en el portapapeles. Es una heurística: lee el archivo antes de compartirlo.
- Un registro que no se puede exportar se convierte en una línea de aviso y se cuenta en la cabecera del archivo: nada se pierde en silencio.

### Cambiado

- La búsqueda y la exportación leen los registros con el mismo código, así que el archivo contiene lo que encuentra la búsqueda.
