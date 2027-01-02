# Claude — développement de ROTWK-EFS

Commence par lire [AGENTS.md](AGENTS.md) et applique-le à chaque tâche. Réponds en français. Si les droits ou les outils manquent, dis ce qui est resté local. Ne présume jamais que le deuxième poste est configuré comme le premier.

## Trois dossiers à distinguer

- **Clone Git** — ouvre le dossier qui contient ce fichier et outils/session.mjs. C’est ici que tu modifies les sources, crées ta branche et prépares la demande de relecture.
- **Jeu** — le dossier mod contient __dagor_apt.big et les ressources privées du joueur. N’y initialise pas Git. Pour essayer une version, utilise une copie de la base compatible, hors de la synchronisation active.
- **Synchronisation facultative** — [guide](synchronisation/GUIDE.md). Une tâche configurée séparément échange seulement huit fichiers de live/ avec main. Le correctif du menu y est versionné. Les scripts, le titre et le fichier français généré ne sont pas déployés par cette tâche. Ne travaille pas sur une installation surveillée pour tester une branche.

## Démarrage et transmission

1. Vérifie la branche et les modifications locales. Depuis la racine du clone, lance **node outils/session.mjs debut** puis relis AGENTS.md après toute mise à jour. Ne force pas de fusion. Consulte [TODO](TODO.md), [le journal](CHANGELOG.md), [la feuille de route](ROADMAP.md) et [l’architecture](ARCHITECTURE.md).
2. Conserve les changements existants. Sur une base propre, utilise une branche par tâche, par exemple fix/menu-survol. En cas de conflit, garde les deux versions et demande une décision lorsque le résultat est ambigu.
3. Pour le menu, work/silver4.cjs construit la référence, puis synchronisation/delta.mjs applique live/mod/_____efs_menu.big.patch. Ne modifie pas la référence seule. Pour le titre, work/efs-title.cjs emballe work/title.tga. Pour la langue, work/efs-localize.cjs lit les ressources du joueur avec EFS_MOD et EFS_FRENCH_PATCH. Ne publie jamais les fichiers extraits ou les archives BIG.
4. Teste le résultat et renseigne les documents concernés. Vérifie le diff avant d’indexer des chemins précis. Publie seulement si autorisé, puis vérifie **node outils/session.mjs fin**. Indique la branche, le lien du commit, les contrôles réellement passés et les limites. Un push sur une branche ne modifie pas le jeu.

## Versions installables

Pour jouer, [télécharge le ZIP Windows](https://github.com/Le-grand-Jaque/ROTWK-EFS/releases/latest/download/EFS-Windows.zip). Le ZIP ne remplace pas un clone de développement. Pour tester une version candidate, lis [le protocole de publication](distribution/README.md). Ne crée jamais de tag de version ni de Release sans demande explicite du responsable. Une fusion sur main ne valide pas une version.

Mandos est un projet privé séparé. Aucun identifiant, dossier personnel, profil ou journal de production ne doit rejoindre ce dépôt public.
