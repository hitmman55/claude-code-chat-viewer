### 📥 Télécharger

Récupérez **`claude-code-chat-viewer-v0.1.0.html`** dans les ressources (assets) ci-dessous. Un seul fichier. Double-cliquez pour l'ouvrir dans n'importe quel navigateur récent. Sans installation, sans étape de build, sans serveur, sans CDN — fonctionne hors ligne dès la première ouverture.

### Contenu

Une seule dépendance intégrée :

- [marked](https://github.com/markedjs/marked) v12 — markdown → HTML (~35 Ko)

C'est tout. Tout le reste est du HTML / CSS / JS natif (vanilla). Poids total du fichier : ~76 Ko.

### Fonctionnalités

- 🖱️ **Glisser-déposer** de n'importe quel fichier `.jsonl` sur la page
- 📖 **Mode lecture** — masque le bruit des outils, ne garde que les messages de l'utilisateur et de l'assistant
- 📋 Bouton **Copier par message** dans chaque entrée
- 🔧 **Noms d'outils conviviaux** — `📝 Edit file`, `🖥️ Shell`, `📖 Read file`…
- 🎨 **Thème clair/sombre automatique** selon votre système, avec choix manuel possible
- 🌐 **Six langues d'interface** — English, Русский, Español, Français, 中文, العربية (RTL pour l'arabe)
- 🔒 **Zéro requête réseau** — images Markdown neutralisées, liens externes ouverts uniquement au clic
- ⚡ **Rendu virtualisé** — gère des transcriptions de 10 000+ enregistrements
- 🎁 Bouton **Essayer avec l'exemple** directement dans l'écran vide, si vous n'avez pas de JSONL sous la main

### Confidentialité

La visionneuse ne fait aucune requête réseau automatique. Vos transcriptions restent sur votre machine. Les images Markdown des transcriptions sont affichées comme du texte inerte (jamais téléchargées). Les liens externes utilisent `rel="noopener noreferrer nofollow"` et ne s'ouvrent que sur un clic.

### Où trouver vos transcriptions

```
~/.claude/projects/<project-slug>/<session-uuid>.jsonl
```

où `<project-slug>` est votre répertoire de travail dont chaque caractère autre qu'une lettre ou un chiffre est remplacé par `-`.

Documentation complète : [README](https://github.com/hitmman55/claude-code-chat-viewer#claude-code-chat-viewer) · Démo en ligne : <https://hitmman55.github.io/claude-code-chat-viewer/>
