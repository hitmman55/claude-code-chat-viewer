La recherche trouve ce que vous voyez, et le format des transcriptions est vérifié sur Claude Code 2.1.333.

### Corrigé

- **La recherche lit les messages, les réponses et la réflexion (thinking) tels que le fil les affiche**, et non comme source Markdown : une expression qui traverse du **gras** ou du `code` est trouvée ; `**`, `#` et les adresses des liens, que le fil n'affiche pas, ne sont plus des résultats qu'Enter sautait sans rien dire (sur une session : `.*` — 116 trouvés, 27 inaccessibles → 69 trouvés, tous accessibles). La première recherche dans un fichier effectue une fois le rendu du texte (200 Mo : +0.4 s, +80 Mo) ; les recherches suivantes sont plus rapides qu'avant.
- Un résultat situé dans un mot coupé par la mise en forme (`` `npm`-package ``, `**5**/10`) est surligné et atteint par Enter ; une expression qui s'étend sur plusieurs paragraphes est surlignée comme une seule expression.
- Un message en file d'attente ou une tâche de sous-agent ne compte plus de résultats dans sa ligne de résumé masquée.
- La recherche reste réactive sur un enregistrement long à afficher : la page reprend la main toutes les 30 ms, et non tous les 2 000 enregistrements.
- Le corps JSON d'un enregistrement de service s'affiche en JSON, sans passer par Markdown (`"` s'affichait `&quot;`, `**` passait en gras).

### Ajouté

- Les types d'enregistrement de Claude Code 2.1.311–2.1.333 ne sont plus signalés dans `? N nouveaux types d'enregistrement` : `derived-from` (la session que celle-ci prolonge) est une ligne système, `tools-used` une ligne d'état de l'interface ; les identifiants de compte (`session-owner`) et la comptabilité interne des flux de données de la CLI sont masqués et comptés dans `masqués N`.
