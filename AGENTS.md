# Echoes of the First Song — consignes de travail

Appliquer ce protocole au début de chaque session de développement, puis à la fin de chaque tâche, avant de rendre la main. Ne pas attendre la fermeture de la conversation. Pour une simple question, répondre sans modifier le projet. Respecter les consignes de l’utilisateur et les autorisations du poste.

## Avant de modifier quoi que ce soit

1. Depuis la racine du clone, lancer `node outils/session.mjs debut`. Si le dossier de synchronisation local est connu, définir EFS_SYNC_DIR pour ce processus. Le contrôle récupère main et avance uniquement une branche main propre et en retard, sans fusion de travaux divergents. Il laisse les branches de travail en place.
2. Relire ce fichier après mise à jour, puis [les tâches](TODO.md), les dernières entrées du [journal](CHANGELOG.md), [la feuille de route](ROADMAP.md) et [l’architecture](ARCHITECTURE.md). Examiner les derniers commits et les différences utiles à la demande. Éviter un inventaire complet du jeu. Si accessible, vérifier aussi les tâches assignées sur le tableau privé ROTWK-EFS.
3. Noter le commit de départ, la branche, les fichiers déjà modifiés ou non suivis et les changements déjà indexés. Examiner git diff et git diff --cached. Distinguer les travaux de chacun. Si GitHub est inaccessible, signaler le mode hors ligne. Ne jamais prétendre avoir récupéré les changements.
4. Si la tâche touche au jeu, vérifier statut.json, ALERTE.txt, CONFLITS.json et a-verifier.txt dans le dossier local de synchronisation, si disponible. Un contrôle Git réussi ne prouve pas que le jeu est à jour. Signaler toute opération Git en cours, divergence ou conflit. Avancer sur les parties indépendantes sans toucher aux fichiers en litige.
5. Annoncer brièvement les nouveautés pertinentes et le travail prévu. Pour un développement à deux, préférer une branche courte par tâche depuis origin/main à jour. Garder la branche demandée si l’utilisateur en impose une. Ne jamais déplacer le travail non validé de quelqu’un d’autre.

## Pendant le travail

- Sauvegarder hors du dépôt les fichiers locaux à remplacer et vérifier les copies. Ne jamais effacer les changements existants, forcer un push, réinitialiser le dossier, choisir un côté d’un conflit ou écraser une sauvegarde sans accord explicite.
- Séparer sources, fichiers installés et résultats générés selon [ARCHITECTURE.md](ARCHITECTURE.md). Ne jamais exécuter automatiquement du code nouvellement téléchargé sans l’examiner. Ne pas installer dans le jeu pendant une partie.
- Le dépôt est public. Exclure archives du jeu, textes extraits, identifiants, secrets, données de membres, sauvegardes, dumps, journaux et chemins personnels. Mandos reste dans son dépôt privé. Ne jamais utiliser git add . ou git add -A.

## Avant de rendre la main

1. Tester les fichiers concernés selon [ARCHITECTURE.md](ARCHITECTURE.md). Relire le diff et vérifier les fichiers non suivis. Si un test échoue, corriger ou signaler précisément la limite. Aucun déploiement non vérifié.
2. Pour un changement durable, ajouter dans [CHANGELOG.md](CHANGELOG.md) la date, le résultat, les contrôles réellement faits et les limites. Actualiser [TODO.md](TODO.md) avec le prochain geste utile, le responsable s’il est connu et les blocages. Mettre à jour la feuille de route ou l’architecture seulement si elles changent. Éviter les commits de journal vides.
3. Si la publication est autorisée, indexer uniquement les chemins de la tâche avec git add -- suivi des chemins explicites. Contrôler git diff --cached --stat, git diff --cached et git diff --cached --check. Si des changements étrangers partagent un fichier ou l’index, les isoler sans les perdre ou suspendre le commit. Faire un commit descriptif en français.
4. Récupérer à nouveau origin. Si la branche cible a avancé, comparer les changements et résoudre uniquement les écarts non ambigus. Publier sur la branche prévue avec un push normal lorsque le périmètre et les droits le permettent. Ne jamais forcer ni fusionner une demande de tirage sans autorisation. En absence de droits, conserver le travail et expliquer exactement ce qui reste local.
5. Lancer `node outils/session.mjs fin` après publication. Ce contrôle ne crée aucun commit et ne pousse rien. En cas de travail local préexistant, vérifier séparément le commit distant par git ls-remote. Répondre en français avec le résultat, les tests, le lien du commit si publié, la branche et la prochaine action. Distinguer publication sur branche, intégration dans main et installation réelle sur chaque PC.
