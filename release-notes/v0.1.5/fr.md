Deux petites corrections de ce qu'affiche le fil.

### Corrigé

- Une barre oblique inverse devant un guillemet ou un chevron en Markdown (`use \"q\"`, `\<b\>`) affiche le caractère, et non `&quot;` / `&lt;` ; la recherche n'y trouve plus l'entité. Un `\&lt;` saisi s'affiche `&lt;`, et non `&amp;lt;`. Sur les 3 016 transcriptions de l'auteur : 36 blocs s'affichent autrement, aucun ne garde d'entité parasite.
- L'en-tête d'un bloc replié contenant du Markdown (injections de contexte, résumés de compaction, notes de sous-agents) montre le début du texte tel que le bloc l'affiche, sans `**` ni accents graves : ce que montre l'en-tête est trouvé par la recherche.

### Ajouté

- Les notes de version dans les six langues de l'interface.
