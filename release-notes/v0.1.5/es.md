Dos pequeñas correcciones de lo que muestra la lista.

### Corregido

- Una barra invertida antes de una comilla o un corchete angular en Markdown (`use \"q\"`, `\<b\>`) muestra el carácter, no `&quot;` / `&lt;`; la búsqueda ya no encuentra ahí la entidad. Un `\&lt;` escrito se muestra como `&lt;`, no como `&amp;lt;`. En las 3 016 transcripciones del autor: 36 bloques se ven distinto y en ninguno queda una entidad sobrante.
- El encabezado de un bloque plegado con Markdown (inyecciones de contexto, resúmenes de compactación, notas de subagentes) muestra el comienzo del texto tal como lo dibuja el bloque, sin `**` ni comillas invertidas, de modo que lo que se ve en el encabezado se encuentra con la búsqueda.

### Añadido

- Las notas de la versión, en los seis idiomas de la interfaz.
