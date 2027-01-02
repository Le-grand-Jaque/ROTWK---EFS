# Echoes of the First Song

**[Tu rejoins l’équipe ? Commence par le tutoriel des développeurs](Tuto-developpeurs-EFS.md)**

De l’installation de GitHub Desktop à ta première demande de relecture, avec un guide de dépannage.

![Menu EFS](visuels/EFS-Menu-V7.png)

## Reprendre avec une IA

Ouvrir ce dépôt à sa racine dans l’assistant. Les outils compatibles lisent [AGENTS.md](AGENTS.md). Sinon, donner cette consigne au début de la conversation.

> Lis AGENTS.md et applique le protocole de début et de fin à cette tâche.

Le contrôle de début se lance avec **node outils/session.mjs debut**. Le contrôle de fin se lance après publication avec **node outils/session.mjs fin**. Il vérifie le commit distant. Fermer une conversation ne déclenche aucune commande.

[Prochaines tâches](TODO.md) · [Journal](CHANGELOG.md) · [Feuille de route](ROADMAP.md) · [Architecture](ARCHITECTURE.md)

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
