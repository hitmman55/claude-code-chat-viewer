**Mettez à jour si vous utilisez une version de Claude Code postérieure à 2.1.7x.** Cette version rattrape le format des transcriptions jusqu'à 2.1.310 (v0.1.0 avait été écrite pour 2.1.7x) : les balises qui encadrent les commandes, les injections de skills et les rapports de sous-agents n'apparaissent plus comme vos messages, les doublons issus de `--resume` ne gonflent plus les statistiques, et un enregistrement mal formé n'interrompt plus le fil.

### Ajouté

- **Tables de règles pour les types d'enregistrement** — les sous-types système, les pièces jointes (attachments) et les enregistrements d'état reçoivent chacun un court résumé. Un type que la visionneuse ne connaît pas reste affiché (le texte que la CLI a produit pour lui, sinon le JSON brut) et est compté dans la ligne de statistiques comme `? N nouveaux types d'enregistrement`, avec la liste au survol.
- **Filtre Hooks** (désactivé par défaut) — exécutions de hooks, erreurs, erreurs bloquantes et résumés des hooks d'arrêt (stop hooks).
- **⤢ Ouvrir en entier** — les entrées tronquées à l'affichage s'ouvrent en entier dans un panneau au-dessus du fil : texte brut / markdown / JSON brut de l'enregistrement, « Tout copier », « Enregistrer le fichier ».
- **Carte question → réponse** — un appel `AskUserQuestion` et la réponse de la personne dans une seule carte, conservée en mode lecture.
- **Rapports de sous-agents** — `SubagentHandback` et les rapports livrés à la session principale (`↩ report`, avec le nom de la tâche) ; les notifications de fin des sous-agents en arrière-plan affichent tokens · durée · appels d'outils ; les résultats synchrones d'`Agent` affichent les mêmes données, tirées de `toolUseResult`.
- **Compaction** — un séparateur avec la baisse du nombre de tokens ; le résumé est replié ; l'écho de `/compact` est masqué. Le mode lecture garde chaque séparateur et la commande `/compact` avec ses arguments.
- **Images** — les images base64 (png / jpeg / gif / webp) sont dessinées à l'ouverture de leur bloc, y compris les pages PDF lues par `Read` et les images jointes avec `@path`. Rien n'est téléchargé ; `📋` ne copie jamais de base64 (l'enregistrement brut, en mode JSON du panneau, le contient).
- **Vos mots dans un appel d'outil refusé** (« …the user said: … ») s'affichent comme votre message ; un `AskUserQuestion` arrivé à expiration l'indique, et la sélection est marquée comme brouillon non envoyé.
- **`<persisted-output>`** — les résultats trop volumineux pour la transcription affichent leur taille et le fichier où ils ont été enregistrés.
- CI : vérification de la syntaxe du script intégré et tests unitaires à chaque push sur `main`, à chaque pull request et avant chaque build de release (Node 22). Les notes de version sont tirées du journal des modifications (CHANGELOG).
- Libellés pour 18 outils de plus (34 au total) ; les enregistrements sensibles (prompt système, texte de `CLAUDE.md`, contexte de session, environnement) n'affichent que des décomptes dans leur résumé d'une ligne ; le markdown du panneau est désactivé au-delà de 30 000 caractères.

### Modifié

- **Les enregistrements utilisateur sont triés** — les balises qui encadrent les commandes, la sortie des commandes locales, la saisie et la sortie du shell `!`, les marqueurs d'interruption, les injections de skills et les rappels système ne s'affichent plus comme vos messages ; le texte réellement tapé après une balise reste, lui, votre message.
- **Qui l'a écrit** — les rapports de sous-agents, les messages d'autres sessions (`<cross-session-message>`) et la tâche qu'un modèle parent confie à un sous-agent ou à une bifurcation (fork) ne sont plus signés comme les vôtres ; les marques d'origine propres à la CLI sont utilisées quand elles existent.
- **Ligne de statistiques** — vos messages sont comptés selon les mêmes règles que le fil ; les réponses du modèle sont comptées par message API (une réponse écrite en plusieurs lignes compte une fois) ; la part des enregistrements de service est affichée ; les doublons après `--resume` / fork sont fusionnés (première position, contenu le plus récent) et leur nombre est affiché ; les journaux de requêtes API (CLI 2.1.300+, jusqu'à la moitié du fichier) sont ignorés avant l'analyse, avec leur nombre et leur taille ; un fichier ne contenant que des journaux API le signale.
- **Les enregistrements d'état** (titre de la session, nom de l'agent, mode de permissions), que la CLI réécrit à chaque tour, ne s'affichent que lorsque la valeur change.
- **File de messages** — un message tapé pendant que Claude travaille apparaît une seule fois, là où il est entré dans la conversation. Le texte qui n'existe que dans la file (anciennes CLI) s'affiche comme votre message ; le texte ramené dans le champ de saisie est marqué comme non envoyé.
- `demo.jsonl` enrichi d'enregistrements au nouveau format.

### Corrigé

- Un enregistrement mal formé n'interrompt plus l'affichage (en v0.1.0, il emportait le reste de son lot de 500 enregistrements et le bouton « Afficher plus »).
- `&` dans les liens markdown et le code était échappé deux fois (`&amp;`).
- Des valeurs de champ comme `constructor` ou `__proto__` ne font plus fuiter le texte d'une fonction dans les libellés.
- Une entrée pathologique (un mur de balises non fermées, des chaînes d'un mégaoctet là où un objet est attendu) ne fige plus la page.
- Changer de langue ne fait plus revenir le fichier ouvert précédemment après une erreur, un fichier vide ou un dossier déposé.
- Un horodatage invalide reste vide au lieu d'afficher « Invalid Date ».
