La búsqueda encuentra lo que ves, y el formato de transcripción está comprobado con Claude Code 2.1.333.

### Corregido

- **La búsqueda lee los mensajes, las respuestas y el razonamiento (thinking) tal como los muestra la lista**, no como código fuente Markdown: se encuentra una frase que atraviesa una **negrita** o un `code`; `**`, `#` y las direcciones de los enlaces, que la lista no muestra, ya no son resultados que Enter se saltaba sin avisar (en una sesión: `.*` — 116 encontrados, 27 inalcanzables → 69 encontrados, todos alcanzables). La primera búsqueda en un archivo renderiza el texto una vez (200 MB: +0.4 s, +80 MB); las búsquedas siguientes son más rápidas que antes.
- Un resultado dentro de una palabra partida por el formato (`` `npm`-package ``, `**5**/10`) se resalta y Enter llega a él; una frase que abarca varios párrafos se resalta como una sola frase.
- Un mensaje en cola o la tarea de un subagente ya no cuentan resultados en su línea de resumen oculta.
- La búsqueda sigue respondiendo ante un registro que tarda en renderizarse: la página recupera el control cada 30 ms, no cada 2 000 registros.
- El cuerpo JSON de un registro de servicio se muestra como JSON, sin pasar por Markdown (`"` aparecía como `&quot;` y `**` se convertía en negrita).

### Añadido

- Los tipos de registro de Claude Code 2.1.311–2.1.333 ya no aparecen como `? new record type`: `derived-from` (qué sesión continúa esta) es una línea de sistema, y `tools-used`, una línea de estado de la interfaz (UI state); los identificadores de cuenta (`session-owner`) y la contabilidad interna del flujo de datos de la CLI se ocultan y se cuentan en `ocultos N`.
