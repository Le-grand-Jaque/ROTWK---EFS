# Architecture du mod

## Où intervenir

| Emplacement | Rôle |
|---|---|
| work/ | Sources et textures de construction. apt.cjs et efs.cjs lisent les ressources locales. silver4.cjs construit la référence Mithril. test5.cjs et check5.cjs concernent la version antérieure. |
| visuels/ | Visuels de développement. Modifier ce dossier ne déploie rien dans le jeu. |
| live/ | Cinq visuels, une icône, un écran de démarrage et le correctif du menu. Seule la branche main alimente les installations configurées. |
| synchronisation/ | Moteur duo.mjs, restauration delta.mjs et [guide de dépannage](synchronisation/GUIDE.md). Chaque PC utilise sa propre copie locale contrôlée. |
| outils/session.mjs | Contrôles de début et de fin de travail. Aucun envoi automatique depuis ce script. |
| Installation du jeu | Le dossier mod contient les archives locales. La variable EFS_MOD indique ce dossier au générateur. Le moteur de synchronisation reçoit le dossier parent. |

## Trois états à distinguer

Le clone contient le code. GitHub reçoit les commits publiés. Le jeu reçoit uniquement les fichiers autorisés de live lorsque la tâche locale fonctionne. Un changement distant de script ne met pas à jour la copie exécutée par Windows. Les fichiers installés absents de la sélection, notamment mod/lang/french.big, ne sont pas publiés. Le bot Mandos est indépendant.

La tâche du premier poste vérifie les huit fichiers toutes les trois minutes. Elle diffère les réceptions pendant une partie. Les conflits conservent les deux versions et leur base commune. Le dossier local de suivi contient statut.json, les alertes éventuelles et les sauvegardes. Ces éléments restent privés.

## Vérifier une modification

- **Documentation** — vérifier les liens relatifs, commandes et chemins. Exécuter git diff --check avant validation.
- **JavaScript** — lancer node --check sur chaque fichier modifié. Utiliser Node.js 22.14 ou plus récent pour le moteur. Le contrôle de syntaxe ne teste pas le comportement.
- **Menu** — suivre le [README](README.md) dans une copie isolée disposant des archives compatibles. Reconstruire la référence, appliquer le correctif vers un nouveau fichier et comparer les empreintes SHA-256 avec Get-FileHash. Un changement de référence nécessite le même générateur, le bon correctif et les mêmes contrôles sur chaque poste. Éviter les écrasements dans work.
- **Traduction** — vérifier les chemins locaux avant de lancer le générateur. Contrôler le fichier français produit et le rapport des entrées absentes. Ne pas publier outputs.
- **Synchronisation** — tester sur des copies isolées et un dépôt de test sans accès au dépôt réel. Vérifier deux modifications distinctes, un conflit, la restauration et un deuxième passage sans doublon. Ne jamais utiliser main comme terrain de test.

## Distribution

[Le kit Windows](distribution/README.md) est produit séparément de la synchronisation. Il reconstruit les archives du menu et du titre à partir de la base locale et des fichiers EFS. Le générateur de langue utilise EFS_FRENCH_PATCH pour le chemin absolu du correctif français. Les sorties et sauvegardes restent chez le joueur. Le workflow de publication ne lit aucun dossier du jeu.
