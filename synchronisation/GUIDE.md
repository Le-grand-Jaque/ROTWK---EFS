# Synchronisation à deux — ROTWK-EFS

Le dossier live de main représente les huit fichiers de l’installation EFS suivis par les deux développeurs. Le reste du dépôt reste géré avec GitHub Desktop. Les branches de travail ne sont jamais déployées automatiquement. Utiliser une branche et une pull request pour les scripts, les sources et toute modification qui nécessite une relecture. Ne pas modifier le même visuel à la fois dans live et dans le jeu.

## Pour Nicolas, depuis GitHub Desktop

Cloner le dépôt par HTTPS. Faire Fetch origin puis Pull avant de travailler. Modifier dans live les visuels, icônes ou l’écran de démarrage, garder leur format et leur nom. Valider sur une branche, envoyer et fusionner dans main après vérification. La synchronisation récupère les changements de main. Pour le menu, utiliser le correctif décrit dans le README de ce dossier. Ne jamais déposer une archive BIG dans le dépôt.

## Pour utiliser le même moteur sur un second PC Windows

Prérequis : Git authentifié, identité Git configurée, Node.js 22.14 ou plus récent, installation locale compatible et huit fichiers déjà présents. Faire une sauvegarde indépendante. Le script peut publier sur le dépôt public et installer les changements distants. Le relire et conserver la copie locale hors du dépôt. Un seul processus par installation.

1. Partir de la révision origin/main et de son installation correspondante, avant de commencer les modifications. Préparer un dossier de synchronisation hors du jeu et du clone. Y copier duo.mjs et GUIDE.md. Placer dans ce dossier le menu reconstruit avec node work/silver4.cjs sous le nom reference.big. Ne pas y mettre le menu modifié.
2. Ouvrir PowerShell dans ce dossier vide de tout état précédent. Adapter les deux chemins. La racine du jeu contient mod, visuels et EotFS-V4.ico. Les images du jeu de base sont exclues par empreinte. Examiner les huit fichiers avant tout premier envoi.

~~~powershell
$jeu = 'D:\EFS'
$repo = 'D:\GitHub\ROTWK-EFS'
if (Test-Path tree) { throw 'Configuration existante' }
git -C $repo rev-parse origin/main:live | Set-Content tree -Encoding ascii -NoNewline
New-Item installed -ItemType File
New-Item excluded -ItemType File
Get-ChildItem "$jeu\mod" -File -Recurse | Where-Object { $_.Extension -match '^\.(png|jpe?g|ico|bup)$' -and $_.Name -ne 'englishsplash.jpg' } | Get-FileHash | ForEach-Object { $_.Hash.ToLowerInvariant() } | Add-Content excluded -Encoding ascii
node duo.mjs $jeu $repo
~~~

3. Le dernier appel lance un passage. Pour l’automatiser, utiliser le Planificateur de tâches avec le dossier de synchronisation comme répertoire de travail, la session de l’utilisateur et une seule instance. Ne jamais lancer une copie directement depuis une branche partagée.

## Vérifier et résoudre un conflit

Dans le dossier de synchronisation, statut.json indique le dernier succès. ALERTE.txt indique une anomalie. La réception attend que game.dat soit fermé. Les fichiers de moins de 30 secondes sont reportés. Les suppressions, chemins inconnus dans live et menus incompatibles bloquent la synchronisation. Les nouveaux fichiers du jeu signalés dans a-verifier.txt restent locaux.

En cas de conflit, ouvrir CONFLITS.json. Les champs local, github et base pointent vers trois copies en clair dans sauvegardes. Le menu y est déjà reconstruit. Comparer les versions. Pour chaque conflit, créer dans le dossier de synchronisation le fichier nommé par le champ choix, contenant uniquement LOCAL pour publier la version du PC ou GITHUB pour installer celle du dépôt. Enregistrer en texte UTF-8. Le prochain passage applique le choix uniquement aux versions indiquées. Pour combiner deux modifications, conserver la version distante, puis réintégrer manuellement les changements locaux depuis la sauvegarde. Aucun choix automatique entre deux versions différentes.

## Restaurer

Suspendre la tâche et fermer le jeu. Dans sauvegardes, ouvrir le manifeste JSON daté précédant le changement. Il associe chaque chemin à sa copie nommée par empreinte SHA-256. Copier le fichier correspondant à son emplacement d’origine après avoir mis de côté la version courante. Vérifier avant de réactiver la tâche, car la restauration pourra être publiée. Les copies identiques sont mutualisées. Aucun effacement automatique des sauvegardes. Contrôler périodiquement l’espace disponible.

