**La recherche arrive.** Trouvez des mots ou une expression dans la session ouverte et passez d'un résultat à l'autre ; les appels d'outils peuvent se replier en une ligne par série ; les résultats d'Edit/Write se lisent comme des diffs. S'y ajoute une série de corrections de robustesse, issues d'un audit de la visionneuse à la lumière des erreurs d'outils similaires : un champ ou un bloc inattendu ne casse plus le fichier, et rien de ce que la visionneuse masque n'échappe au décompte.

### Ajouté

- **Recherche dans la session** — `/`, des mots ou `"a phrase"`, Enter / Shift+Enter (hors du champ, aussi `n` / `N`), Esc efface, « seulement les miens » ; pour un résultat situé au-delà des lots chargés, le fil est affiché jusqu'à lui.
- **Diffs** — le résultat d'un `Edit` / `Write` s'affiche sous forme de diff coloré, tiré du correctif (patch) que Claude Code stocke avec lui (`+N −M` dans l'en-tête).
- **Cartes de tâches** — `TaskCreate` / `TaskUpdate` se lisent comme `#7 → completed · sujet`, le sujet étant repris de la dernière création d'une tâche portant ce numéro.
- **Commande de reprise** — `📋 claude --resume`, à côté de la ligne de statistiques, copie `cd '<project dir>' && claude --resume <session id>` ; absente pour les transcriptions de sous-agents et pour les chemins ou identifiants qu'un shell pourrait mal interpréter.
- **Totaux de jetons** dans la ligne de statistiques — chaque message API compté une seule fois.
- Les pièces jointes `already_read_file` (un fichier relu, inchangé) reçoivent un résumé d'une ligne au lieu d'être signalées dans `? N nouveaux types d'enregistrement`.
- **Le basculement de modèle** (fallback) au sein d'une réponse (`claude-fable-5 → claude-opus-4-8`) s'affiche comme une ligne système (filtre Système / méta) ; auparavant, il était perdu.
- Une référence d'outil dans un résultat (après `ToolSearch`) se lit `🔎 tool loaded: WebFetch` au lieu du JSON brut.
- La ligne de statistiques compte les lignes illisibles, et `? N nouveaux types d'enregistrement` liste aussi les blocs de contenu que cette version ne connaît pas (`content:<type>`).
- **Séries d'appels d'outils** — filtre Outils désactivé, chaque série d'appels d'outils entre deux messages tient sur une ligne : le nombre d'appels et les outils utilisés.
- **`masqués N`** dans la ligne de statistiques — les enregistrements masqués exprès (répétitions d'une valeur, éléments de file déjà livrés, rappels vides) sont comptés, et leurs types s'affichent au survol.
- README : « Ce qui la distingue », et comment lire les transcriptions quand Claude Code tourne sur un serveur (lecteur monté ou copie).

### Corrigé

- Changer la langue de l'interface ne fait plus perdre les enregistrements chargés avec « Afficher plus », les blocs ouverts ni la position de défilement.
- Un fichier dont la lecture se termine après l'ouverture d'un fichier plus récent ne remplace plus ce dernier ; l'ancienne lecture est arrêtée.
- Un seul champ que le navigateur ne sait pas convertir en texte (`{"toString": 1}` est du JSON valide) n'interrompt plus tout le fichier avec « Erreur de lecture ».
- Un bloc défectueux dans une réponse de Claude ne transforme plus toute la réponse en carte d'erreur ; les blocs d'un type inconnu, ainsi que le contenu utilisateur d'une forme inattendue, s'affichent en JSON (filtre État UI) au lieu de disparaître.
- Tronquer un long texte ne coupe plus un emoji en deux.
- « Enregistrer le fichier » conserve les lettres non latines dans le nom du fichier (il transformait `сессия.jsonl` en `_.txt`).
- Les messages d'état comme « Lecture… » suivent le changement de langue.
- Changer de langue avec de nombreux lots chargés ne fige plus la page pendant le traitement de tout le fichier : les lots jusqu'à l'entrée à l'écran sont dessinés immédiatement, le reste en arrière-plan (200 Mo, tout chargé : 5.8 s → 1.7 s en lisant au premier quart du fil).
- Le texte que la CLI marque comme saisi par une personne (`promptSource`) est le message de la personne, même s'il ressemble à un marqueur de la CLI, par ex. un `[Request interrupted by user]` collé.
- Les liens d'une transcription ne laissent plus le navigateur résoudre leurs noms d'hôte à l'avance (la prérésolution DNS, ou DNS prefetch, est désactivée).

### Modifié

- README, limitations connues : la taille mesurée au lieu de « ~100 Mo » — 200 Mo s'ouvrent en ~3 s ; lire un tel fichier jusqu'au bout coûte ~40 s et ~1 Go.
