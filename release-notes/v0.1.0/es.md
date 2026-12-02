### 📥 Descargar

Descarga **`claude-code-chat-viewer-v0.1.0.html`** de los recursos (assets) de abajo. Un solo archivo. Ábrelo con doble clic en cualquier navegador moderno. Sin instalación, sin compilación, sin servidor, sin CDN: funciona sin conexión desde la primera apertura.

### Qué contiene

Una sola dependencia empaquetada:

- [marked](https://github.com/markedjs/marked) v12 — markdown → HTML (~35 KB)

Nada más. Todo lo demás es HTML / CSS / JS puro (vanilla). Peso total del archivo: ~76 KB.

### Características

- 🖱️ **Arrastrar y soltar** cualquier archivo `.jsonl` sobre la página
- 📖 **Modo lectura** — oculta el ruido de las herramientas y deja solo los mensajes del usuario y del asistente
- 📋 Botón **Copiar por mensaje** en cada entrada
- 🔧 **Nombres amigables para herramientas** — `📝 Edit file`, `🖥️ Shell`, `📖 Read file`…
- 🎨 **Tema claro/oscuro automático** según tu sistema operativo, con opción de elegirlo a mano
- 🌐 **Seis idiomas de interfaz** — English, Русский, Español, Français, 中文, العربية (RTL para el árabe)
- 🔒 **Cero peticiones de red** — imágenes Markdown neutralizadas, enlaces externos abiertos solo al hacer clic
- ⚡ **Renderizado virtualizado** — maneja transcripciones de 10 000+ registros
- 🎁 Botón **Probar con ejemplo** en la propia pantalla inicial, por si no tienes un JSONL a mano

### Privacidad

El visor no hace ninguna petición de red automática. Tus transcripciones se quedan en tu equipo. Las imágenes Markdown de las transcripciones se muestran como texto inerte (nunca se descargan). Los enlaces externos usan `rel="noopener noreferrer nofollow"` y solo se abren con un clic.

### Dónde están tus transcripciones

```
~/.claude/projects/<project-slug>/<session-uuid>.jsonl
```

donde `<project-slug>` es tu directorio de trabajo con cada carácter que no sea letra ni dígito sustituido por `-`.

Documentación completa: [README](https://github.com/hitmman55/claude-code-chat-viewer#claude-code-chat-viewer) · Demo en línea: <https://hitmman55.github.io/claude-code-chat-viewer/>
