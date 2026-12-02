<p align="center">
  <a href="README.md">English</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.es.md">Español</a> ·
  <b>Français</b> ·
  <a href="README.zh-CN.md">中文</a> ·
  <a href="README.ar.md">العربية</a>
</p>

# Claude Code Transcript Viewer

Ouvrez une session Claude Code depuis `~/.claude/projects/` pour relire vos messages, les réponses et le raisonnement de Claude, les appels d’outils avec le détail des modifications et les rapports des sous-agents. Vous pouvez chercher dans le fil ou l’exporter en Markdown pour vos archives ou pour une autre IA, en remplaçant les clés et mots de passe détectés. La visionneuse tient dans un fichier HTML qui s’ouvre hors ligne depuis `file://`, sans installation ni serveur. Vos transcriptions restent sur votre ordinateur.

<p align="center">
  <a href="https://hitmman55.github.io/claude-code-transcript-viewer/">
    <img src="https://img.shields.io/badge/▶-DÉMO%20EN%20LIGNE-2ea043?style=for-the-badge" alt="Démo en ligne" />
  </a>
  <a href="https://github.com/hitmman55/claude-code-transcript-viewer/releases/latest">
    <img src="https://img.shields.io/badge/%E2%AC%87-T%C3%89L%C3%89CHARGER%20HTML-1f6feb?style=for-the-badge" alt="Télécharger le fichier HTML unique" />
  </a>
</p>

<p align="center">
  <img src="demo.gif" alt="Ouvrir l'exemple, chercher, mode lecture, un diff et la fenêtre d'export" width="900" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/license-Unlicense-blue" alt="Licence : Unlicense" />
  <img src="https://img.shields.io/badge/runtime%20deps-0-brightgreen" alt="Aucune dépendance à l’exécution" />
  <img src="https://img.shields.io/badge/offline-first-success" alt="Fonctionne hors ligne" />
  <img src="https://img.shields.io/badge/i18n-6%20languages-informational" alt="6 langues d'interface" />
</p>

Prend en charge le format des transcriptions jusqu'à Claude Code 2.1.333 · [Comparaison avec d'autres outils](#alternatives)

## Pourquoi

Claude Code enregistre chaque session dans `~/.claude/projects/<project>/<session-uuid>.jsonl`. Chaque ligne correspond à un enregistrement, par exemple un message, une réponse du modèle, un bloc de réflexion, un appel d’outil (tool_use), son résultat (tool_result) ou une pièce jointe. Difficile de suivre une conversation dans le fichier brut. Les commandes intégrées `/resume` et `/export` permettent de la reprendre ou de l’exporter, mais pas d’examiner une ancienne session avec ses appels d’outils et ses enregistrements internes.

La visionneuse présente le contenu du `.jsonl` sous forme de fil, avec une couleur par rôle. Vous pouvez filtrer les entrées et déplier les blocs de réflexion, les appels d’outils et leurs résultats.

## Ce qui la distingue

- Il suffit d’ouvrir le fichier HTML. Rien à installer, aucun serveur à lancer. La page n’ouvre aucun port et n’envoie aucune requête réseau automatique.
- Le fil distingue rapports de sous-agents, compactages du contexte, messages en attente, appels d’outils refusés et images. Si une version de Claude Code introduit un type inconnu, la ligne de statistiques le signale. L’enregistrement reste consultable avec le filtre « État UI ».
- Le texte qui encadre les commandes, les sorties des hooks et les notifications automatiques sont présentés séparément et ne comptent pas parmi vos messages.
- L’interface existe en six langues et s’affiche de droite à gauche en arabe. Les messages conservent leur écriture d’origine.

## Alternatives

Ces outils lisent les mêmes fichiers. Le tableau reprend les indications de leurs README et de leur documentation en décembre 2026.

|  | Installation | Fonctionnement | Toutes les sessions, recherche dans toutes | Mise à jour en direct | Export | Masque les secrets à l'export | Langues de l'interface |
|---|---|---|---|---|---|---|---|
| **Cette visionneuse** | aucune | une page dans le navigateur, aussi depuis `file://` | non : une session à la fois | non | Markdown | oui, par motifs (activé par défaut) | 6, arabe de droite à gauche |
| [claude-code-log](https://github.com/daaain/claude-code-log) | `uvx` (Python) | ligne de commande et interface en terminal → fichiers HTML et Markdown ; serveur local pour la recherche | oui | oui | HTML, Markdown, JSON | non indiqué | non indiqué |
| [claude-history](https://github.com/raine/claude-history) | script d'installation, Homebrew, cargo | interface en terminal | oui, floue et sémantique | en option : un service d'arrière-plan réindexe toutes les 5 à 20 minutes | fichier, presse-papiers | non indiqué | non indiqué |
| [Omnilogue](https://github.com/jhlee0409/omnilogue) | application de bureau | application ; serveur local en option | oui, aussi pour d'autres assistants | oui | HTML, JSON | non indiqué | 5 |
| [claude-code-transcripts](https://github.com/simonw/claude-code-transcripts) | `uvx` (Python) | ligne de commande → pages HTML, Gist | liste des sessions, archive de toutes | non indiqué | HTML, Gist | non indiqué | non indiqué |
| `claude --resume`, `/export` | intégré | dans Claude Code | choix de session dans tous les projets | — | texte brut | non indiqué | — |

Pour parcourir toutes vos sessions et y faire une recherche, vous pouvez utiliser claude-code-log, claude-history ou Omnilogue. Omnilogue et claude-code-log proposent aussi des mises à jour en direct. Omnilogue et claude-history prennent en charge d’autres assistants de programmation. Cette prise en charge reste expérimentale dans claude-code-log. Pour reprendre une session, utilisez `--resume`, claude-history, Omnilogue ou l’interface de claude-code-log dans le terminal.

Cette visionneuse convient aux machines sur lesquelles vous ne pouvez ou ne souhaitez rien installer. Un fichier ou un lien suffit sur n’importe quel ordinateur. Vous pouvez examiner une session en détail, avec des libellés pour chaque type d’enregistrement et un accès aux types inconnus, ou la transmettre à une autre IA en Markdown après remplacement des clés détectées.

## Ce qui est affiché

- **user** (bleu) — messages réels de l'utilisateur
- **assistant** (vert) — réponses textuelles de Claude
- **thinking** (violet) contient le raisonnement détaillé du modèle, replié par défaut.
- **tool_use** (ambre) — appels d'outils avec aperçu des arguments
- **tool_result** (cyan / rouge pour les erreurs) — réponses des outils
- **meta / task-note** (jaune) regroupe le texte ajouté par le système et les avis `<task-notification>` des sous-agents.
- **question → réponse** — un appel `AskUserQuestion` et la réponse de la personne dans une seule carte
- Le rapport final d’un sous-agent (`↩ report`) porte le nom de sa tâche. Si le sous-agent travaillait en arrière-plan, vous voyez à la fin le nombre de jetons, la durée et le nombre d’appels d’outils.
- **hooks** — exécutions et erreurs de hooks (filtre dédié, désactivé par défaut)
- Un séparateur indique le nombre de jetons économisés lors du compactage du contexte. Le résumé est replié.
- **images** — captures d'écran et pages PDF stockées dans la transcription, affichées à l'ouverture de leur bloc
- Les enregistrements internes **system / attachment / ui-state** sont masqués par défaut. Les valeurs réécrites à chaque tour par la CLI, comme le titre de la session ou le mode d’autorisation, ne s’affichent que lorsqu’elles changent.

Chaque entrée occupe une ligne, avec une barre de couleur sur la gauche. Le fil se présente comme un journal, sans bulles de discussion.

<p align="center">
  <img src="screenshot.png" alt="Capture d'écran" width="900" />
</p>

## Comment ouvrir

- Le plus simple est de télécharger le fichier HTML de la [dernière version](https://github.com/hitmman55/claude-code-transcript-viewer/releases/latest) et de l’ouvrir d’un double-clic. Il reste utilisable hors ligne.
- Pour modifier le code, clonez le dépôt. Il vous faut `index.html` et le dossier `lib/`.
- Vous pouvez aussi ouvrir <https://hitmman55.github.io/claude-code-transcript-viewer/> sans télécharger le fichier au préalable.

Sélectionnez une transcription `.jsonl` ou déposez-la sur la page. Pour découvrir le fonctionnement de la version en ligne, cliquez sur « Essayer avec l'exemple ».

Les transcriptions de Claude Code se trouvent dans :

```
~/.claude/projects/<project-slug>/<session-uuid>.jsonl
```

Pour former `<project-slug>`, Claude Code reprend le chemin du répertoire de travail et remplace chaque caractère autre qu’une lettre ou un chiffre par `-`. Ainsi, `/home/user/my_proj` devient `-home-user-my-proj`.

### Claude Code tourne sur un serveur

Si Claude Code tourne sur un serveur Linux et que vous consultez les sessions sur un Mac ou un portable Windows, le navigateur doit pouvoir accéder aux fichiers. Deux solutions s’offrent à vous.

- Montez le répertoire distant comme un disque avec un client SFTP tel que RaiDrive ou SSHFS-Win sous Windows, Mountain Duck sur Mac ou Windows, ou `sshfs` sur Mac ou Linux. Ouvrez ensuite la transcription comme un fichier local.
- Copiez les transcriptions. Sur Mac ou Linux, lancez `rsync -a user@host:~/.claude/projects/ ~/claude-projects/`. Les exécutions suivantes ne transfèrent que les changements. Sous Windows, utilisez `scp -r user@host:~/.claude/projects/<project-slug> .` ou le volet de fichiers d’un client SSH comme Termius ou WinSCP. La copie reste lisible sans connexion.

## Fonctionnalités

### Comment charger un fichier

- Sélectionnez un fichier `.jsonl` dans la boîte de dialogue du navigateur.
- Déposez un fichier n’importe où sur la page. Un contour en pointillé délimite la zone de dépôt. Les dossiers et les éléments autres que des fichiers sont refusés.
- Sur la page en ligne, avant l’ouverture d’une session, « Essayer avec l'exemple » charge le fichier `demo.jsonl` fourni avec la visionneuse. Il illustre les principaux types d’entrées.

### Confort de lecture

Activez « Mode lecture » dans l’en-tête pour parcourir ou partager la conversation. Vous y retrouverez vos messages (y compris `/compact` et ses arguments), les réponses écrites de Claude, les cartes de questions et réponses, les rapports des sous-agents et les séparateurs de compactage. Le raisonnement, les appels d’outils et les enregistrements internes sont masqués.

Appuyez sur `/` pour placer le curseur dans le champ de recherche. Saisissez les mots dans l’ordre que vous voulez, ou une expression exacte entre guillemets (`"a phrase"`), quelle que soit l’écriture. Enter passe au résultat suivant, Shift+Enter au précédent. Hors du champ, utilisez `n` et `N`. Le fil se charge jusqu’au résultat si nécessaire. Esc efface la recherche. Cochez « seulement les miens » pour chercher dans vos propres messages. La recherche respecte les filtres et se limite au texte affiché, soit 20 000 caractères par message ou 5 000 par bloc interne, par exemple un résultat d’outil.

Le filtre « Outils » affiche chaque appel. Décochez-le pour résumer les appels successifs entre deux messages sur une ligne, par exemple `🔧 6 · Read ×3 · Bash ×2 · Grep`. Le mode lecture masque aussi cette ligne.

Le bouton `📋` de chaque entrée copie le texte affiché dans le presse-papiers. La coche `✓` confirme la copie pendant 1,2 s. La visionneuse utilise `navigator.clipboard.writeText` ou, si nécessaire depuis `file://`, `document.execCommand`.

Les statistiques comptent vos messages et les réponses de Claude selon les mêmes règles que le fil. Les sorties d’outils, le texte qui encadre les commandes et les notifications sont exclus du décompte de vos messages. Les doublons après `--resume` sont fusionnés et les journaux de requêtes API sont ignorés (CLI 2.1.300+). Le total `jetons ↑entrée ↓sortie` compte chaque message de l’API une seule fois. L’entrée comprend les lectures et écritures en cache. Les sous-agents ont leur propre transcription.

La visionneuse compte également les lignes illisibles et les enregistrements masqués à dessein. Survolez `masqués N` pour en voir les catégories. Il peut s’agir d’une valeur répétée comme le titre, de messages de la file d’attente déjà remis, de rappels vides, de l’écho de `/compact` ou d’enregistrements internes sans contenu à lire. Survolez `? N nouveaux types d'enregistrement` pour voir la liste des types d’enregistrements et de blocs de contenu inconnus de cette version. Le filtre « État UI » permet de les lire en JSON.

- À côté des statistiques, `📋 claude --resume` copie la commande `cd '<project dir>' && claude --resume <session id>`, prête à coller. Le bouton est masqué pour les transcriptions de sous-agents et lorsque le chemin ou l’identifiant contient des caractères que l’interpréteur de commandes pourrait mal interpréter.
- Les résultats de `Edit` et `Write` présentent les modifications en couleur à partir du patch conservé par Claude Code avec le résultat. L’en-tête indique `+N −M`.
- Les cartes de `TaskCreate` et `TaskUpdate` suivent le format `#7 → completed · sujet`. La numérotation peut recommencer au cours d’une session. Le sujet est donc celui de la dernière tâche créée sous ce numéro.
- Les outils connus portent une icône et un nom, par exemple `📖 Read file`, `🖥️ Shell` ou `📝 Edit file`. Les outils inconnus et ceux de MCP s’affichent sous la forme `🔧 {raw_name}`.
- Par défaut, le thème suit le réglage système `prefers-color-scheme`. Cliquez sur le soleil ou la lune pour choisir un thème et le conserver d’une session à l’autre.
- Le menu en haut de page propose English, Русский, Español, Français, 中文 et العربية. En arabe, l’interface se lit de droite à gauche. Le choix de langue est mémorisé. Si vous en changez, les entrées chargées, les blocs dépliés et l’entrée en haut de l’écran restent en place.

### Exporter en Markdown

Quand une session est ouverte, cliquez sur « ⬇ Exporter » à côté de `📋 claude --resume`. La fenêtre reprend les six cases du fil avec les mêmes libellés et la même sélection, ainsi que « Mode lecture ». Les réglages que vous y modifiez s’appliquent uniquement à l’export.

Le fichier commence par le projet, la branche, les dates, l’identifiant de session et la commande de reprise. L’en-tête indique les types inclus, le décompte « enregistrements : N sur M », les omissions à la lecture et les enregistrements dont l’export a échoué. Vient ensuite la conversation en texte intégral, même pour les entrées tronquées à l’écran. Vos messages et les réponses de Claude conservent leur mise en forme Markdown. Les blocs `<details>` permettent de déplier le raisonnement, les appels d’outils et leurs résultats. Les sorties d’outils et le JSON figurent dans des blocs de code. Seule la légende des images est conservée. Les libellés suivent la langue de l’interface. Les types inconnus figurent en JSON brut si leur filtre est actif.

À la suite de « Enregistrements à exporter : N sur M » figurent le nombre estimé de jetons et la taille du fichier. La visionneuse compte les passages susceptibles de contenir une clé ou un mot de passe, d’après des formats de clés connus ou une valeur longue après `token=` ou `password=`. Cliquez sur « afficher » pour en consulter la liste, valeurs masquées. « Les remplacer par [masqué] » est coché par défaut pour « Télécharger .md » comme pour « Copier ». Relisez le fichier avant de le partager. Ces règles peuvent signaler du texte anodin ou laisser passer un secret de format inhabituel.

Le navigateur prépare le fichier localement. « Télécharger .md » l’enregistre sur votre machine, y compris depuis `file://`. « Copier » place son contenu dans le presse-papiers.

### Performance et sécurité

- La visionneuse lit le `.jsonl` au fil de l’eau avec `file.stream()` et `TextDecoderStream`, sans charger tout le texte dans une seule chaîne.
- Chaque enregistrement utilise `content-visibility: auto`. Pour un fil de plusieurs milliers d’entrées, le navigateur peut ignorer le calcul de mise en page et l’affichage des entrées hors écran.
- Le fil affiche les entrées par lots de 500. Le bouton « Afficher N de plus (M restants) » charge le lot suivant.
- Les six cases (« Réflexion », « Outils », « Résultats », « Système / méta », « Hooks » et « État UI ») modifient chacune une classe CSS du conteneur. Le fil n’a pas à être reconstruit.
- Pour éviter les injections XSS, la visionneuse échappe le HTML de chaque bloc de texte avant d’interpréter le Markdown. Le HTML brut de la transcription n’atteint jamais le DOM. Aucun nettoyage du DOM n’est donc nécessaire à l’exécution. Les images Markdown s’affichent sous forme de texte et ne sont jamais téléchargées. Seuls les liens `http(s)` sont autorisés et ils s’ouvrent avec `rel="noopener noreferrer nofollow"`.
- Le fil affiche jusqu’à 20 000 caractères par message et 5 000 par bloc interne. Le bouton `📋` copie uniquement la partie visible pour éviter de remplir le presse-papiers de plusieurs mégaoctets en un clic. Le texte intégral est accessible à la demande avec `⤢`.
- Pour une entrée tronquée, le bouton `⤢` (« Ouvrir en entier ») ouvre un panneau par-dessus le fil sans en modifier la hauteur. Vous pouvez y consulter le texte brut, le Markdown ou le JSON d’origine, puis utiliser « Tout copier » ou « Enregistrer le fichier ».
- Si un fichier `.json` contient un tableau ou un objet JSON ordinaire, la visionneuse le lit comme une liste d’enregistrements.

## Prérequis navigateur

- Chrome / Edge 85+
- Firefox 105+
- Safari 15.4+

`content-visibility: auto` (Firefox 125+, Safari 18+) ne fait qu'accélérer le défilement des gros fichiers ; sans lui, tout fonctionne, simplement plus lentement.

## Dépendances

La seule dépendance est fournie dans le dossier `lib/` du dépôt.

- [marked](https://github.com/markedjs/marked) convertit le Markdown en HTML (environ 35 Ko).

Le dépôt cloné fonctionne hors ligne. Il n’y a ni CDN ni vérification Subresource Integrity à prévoir.

## Ce qu'une transcription contient de personnel

Avant de partager un fichier `.jsonl` ou une capture d’écran de la visionneuse, vérifiez les données qu’on peut y lire.

- Tous les messages, les blocs de réflexion et les sorties d’outils, y compris le contenu des fichiers et la sortie des commandes. Ils peuvent contenir des clés, des jetons d’accès ou des mots de passe.
- Chaque enregistrement reprend les chemins absolus, votre nom d’utilisateur, le répertoire de travail et la branche Git.
- L’adresse e-mail de votre compte, les instructions système complètes et le contenu de vos fichiers `CLAUDE.md`. Les filtres « Système / méta » et « État UI » masquent ces enregistrements par défaut. Le résumé sur une ligne affiche uniquement des décomptes. Déplier un enregistrement en révèle le contenu.
- Les captures d’écran et les pages des PDF lus pendant la session.
- Les journaux complets des requêtes API (lignes `api-request*`, CLI 2.1.300+) peuvent occuper jusqu’à la moitié du fichier. La visionneuse les ignore à la lecture, mais ils figurent dans le fichier que vous partagez.

Claude Code conserve les sorties trop volumineuses à part, dans `<session>/tool-results/`, à côté de la transcription. La visionneuse en montre uniquement le chemin et un aperçu d’environ 2 Ko.

## Vie privée

Vos transcriptions restent sur votre machine. Tout se passe dans le navigateur, sans requête réseau automatique, CDN, outil de mesure d’audience ni police distante. Le fil affiche l’URL des images Markdown sous forme de texte sans les télécharger. Les images encodées en base64 sont lues directement dans le fichier. Les liens externes (`http(s)` uniquement) s’ouvrent dans un nouvel onglet lorsque vous cliquez dessus, avec `rel="noopener noreferrer nofollow"`.

## Limitations connues

- La lecture se fait en continu, mais les enregistrements restent en mémoire. Sous Chromium, un fichier de 200 Mo (30 000 enregistrements) s’est ouvert en environ 3 s pour une occupation mémoire d’environ 170 Mo, hors journaux de requêtes API ignorés à la lecture. Charger tous les lots (12 000 entrées) a pris environ 40 s et occupé environ 1 Go de mémoire dans le navigateur. Chaque lot a pris plus de temps à afficher que le précédent. Le rendu limité aux entrées visibles et la prise en charge des fichiers de plusieurs Go ne sont pas encore disponibles.
- Le seul format d’export est le Markdown. L’export porte sur toute la session selon les filtres choisis. On ne peut pas sélectionner un passage de la conversation. Les rapports des sous-agents restent à leur place dans le fil, sans leur transcription complète. Pour enregistrer une seule entrée, ouvrez-la avec `⤢` et cliquez sur « Enregistrer le fichier ».
- Les blocs de code se passent de coloration syntaxique pour limiter les dépendances.
- Un message modifié puis renvoyé apparaît deux fois. Les branches de la conversation ne sont pas encore représentées sous forme d’arbre.
- Les enregistrements internes portent leur nom de type d’origine, par exemple `hook_success`. Les nouveaux types peuvent ainsi s’afficher sans traduction.

## Développement

Tout le code de la visionneuse se modifie directement dans le fichier HTML. Les styles se trouvent dans `<style>`, la logique dans `<script>` et les traductions dans l’objet `I18N` au début du script.

Vérifier la syntaxe et lancer les tests sans navigateur (rien à installer) :

```bash
node scripts/check-syntax.mjs  # syntax of the inline script
node --test test/*.test.mjs    # unit tests
```

Les sections `triage` et `rules` classent les enregistrements et définissent les règles d’affichage de chaque type. Elles fonctionnent sans le DOM. Les tests extraient de `index.html` chaque section comprise entre `// ===== <name> =====` et `// ===== end <name> =====` pour l’exécuter sous Node. Pour prendre en charge un nouveau type, il suffit généralement d’ajouter une entrée dans une table de règles.

L’envoi d’un tag `v*` déclenche la préparation de la version par `.github/workflows/release.yml`. Les notes reprennent la section correspondante de `CHANGELOG.md`, suivie de ses traductions. Chaque fichier `release-notes/v<version>/<lang>.md` (`ru`, `es`, `fr`, `zh` et `ar`) reprend les mêmes points, avec les libellés de l’interface dans la langue concernée. Le pied de page commun vient de `release-notes/footer/<lang>.md`. Une traduction manquante fait échouer la publication. Lancez `node --test test/*.test.mjs` avant de créer le tag pour repérer les traductions manquantes de la dernière version du CHANGELOG. Le processus de publication ne lance ces tests qu’après l’envoi du tag.

## Licence

Le projet est dans le domaine public sous [Unlicense](LICENSE). Vous pouvez l’utiliser librement sans mentionner les auteurs.
