# Echoes of the First Song

![Menu EFS](visuels/EFS-Menu-V7.png)

## Travailler à deux

- **Dans le jeu sur le PC configuré** — enregistrer normalement. Toutes les trois minutes, la tâche vérifie les cinq visuels EFS, l’icône, l’écran de démarrage et le menu. Le dossier [live](live) reçoit les changements. Le menu y est stocké sous forme de correctif.
- **Dans le code** — ouvrir le dépôt ROTWK-EFS dans GitHub Desktop. Faire Fetch origin, puis Pull si proposé. Modifier les sources, vérifier Changes, puis Commit et Push origin. La tâche ne publie pas les scripts ni de nouveaux fichiers.
- **En cas de conflit** — consulter le [guide](synchronisation/GUIDE.md). Les réceptions attendent la fermeture du jeu.

## Reconstruire sans écraser le jeu

Avec Node.js et les archives locales compatibles, depuis la racine du dépôt sous PowerShell, adapter le chemin puis lancer les commandes.

~~~powershell
$env:EFS_MOD = 'D:\Jeux\EFS\mod'
node work/silver4.cjs
node synchronisation/delta.mjs work/_____efs_menu.big live/mod/_____efs_menu.big.patch work/menu-actuel.big
~~~

Conserver silver4.cjs comme référence Mithril. Le correctif refuse de remplacer un résultat existant. L’ancien générateur test5.cjs reste disponible pour la version précédente.

Pour reconstruire la traduction avec les ressources locales compatibles et le correctif français installé au même emplacement que sur le PC de développement, lancer **node work/efs-localize.cjs**. Le résultat est dans outputs/Textes-EFS/french.big. Les fichiers de langue et archives du jeu restent locaux.
