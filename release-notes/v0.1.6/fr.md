Exporter une session en Markdown, pour la garder ou la confier à une autre IA.

### Ajouté

- **Export en Markdown.** Le bouton ⬇ Exporter à côté de `claude --resume` ouvre une fenêtre avec les mêmes cases de filtre que le fil : elles démarrent comme dans le fil et se changent sans toucher au fil. La fenêtre indique combien d’enregistrements partent dans le fichier sur combien, un nombre approximatif de tokens et la taille du fichier ; « Télécharger .md » enregistre un fichier `.md`, « Copier » met le même texte dans le presse-papiers. Le texte part en entier, sans la troncature du fil ; appels d’outils, résultats et réflexion sont repliés dans des blocs `<details>` ; l’en-tête donne le projet, la branche git, les dates et la commande de reprise. Rien ne quitte votre machine.
- **Clés et mots de passe.** Les chaînes qui ressemblent à des clés — `sk-…`, `ghp_…`, `AKIA…`, `xox…-`, clés privées, JWT, `Bearer …`, `password=` ou `token=` avec une longue valeur — sont listées avec un extrait masqué et remplacées par défaut, dans le fichier comme dans le presse-papiers. C’est une heuristique : relisez le fichier avant de le partager.
- Un enregistrement impossible à exporter devient une ligne d’avertissement et est compté dans l’en-tête du fichier : rien ne disparaît en silence.

### Modifié

- La recherche et l’export lisent les enregistrements avec le même code : le fichier contient ce que trouve la recherche.
