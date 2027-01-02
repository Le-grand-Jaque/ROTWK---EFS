# Rejoindre Echoes of the First Song

Bienvenue dans l’équipe EFS ! Ce guide t’accompagne jusqu’à ta première contribution sur [ROTWK-EFS](https://github.com/Le-grand-Jaque/ROTWK-EFS). On utilise GitHub Desktop sous Windows. Tu peux commencer par une correction de documentation sans installer le jeu.

**Le réflexe à prendre** — récupère les dernières modifications, travaille sur ta branche, teste, puis envoie ta branche pour relecture. Le dossier du jeu et celui de GitHub sont séparés.

## 1. Préparer ton poste une seule fois

- Crée ton compte GitHub et transmets ton identifiant au responsable du projet. Accepte l’invitation au dépôt pour pouvoir y publier une branche. L’accès au [tableau privé](https://github.com/users/Le-grand-Jaque/projects/1) est accordé séparément.
- Installe [GitHub Desktop](https://desktop.github.com/), [Git pour Windows](https://git-scm.com/download/win) et [Node.js](https://nodejs.org/) en version LTS 22.14 ou plus récente. Connecte GitHub Desktop au compte invité.
- Pour tester le mod en jeu, demande à l’équipe quelle installation de ROTWK et quelles ressources sont compatibles. Le dépôt public ne contient pas le jeu complet.

Dans GitHub Desktop, ouvre **File → Clone repository → URL**. Colle cette adresse.

~~~text
https://github.com/Le-grand-Jaque/ROTWK-EFS.git
~~~

Choisis un dossier vide, par exemple D:\GitHub\ROTWK-EFS, en dehors du jeu et des sauvegardes. Clique sur **Clone**. Si tu as déjà le bon dossier sur ton PC, utilise plutôt **File → Add local repository** pour éviter un doublon.

**Vérification** — en haut à gauche, tu dois lire **ROTWK-EFS**. Dans **Repository → Show in Explorer**, tu dois voir README.md, AGENTS.md, work et outils. Si tu vois surtout les exécutables du jeu ou des centaines de fichiers à envoyer, arrête-toi et vérifie le dossier sélectionné.

## 2. Commencer une session

1. Ouvre **Changes**. Si tu retrouves un travail inachevé, note la branche et reprends-le avant de changer de branche. Évite **Discard changes**, qui abandonne les modifications locales.
2. Si le dossier est propre, sélectionne **Current branch → main**. Clique sur **Fetch origin**, puis **Pull origin** si proposé. Fetch vérifie ce qui a changé sur GitHub. Pull récupère ces changements sur ton PC.
3. Lis les [dernières modifications](https://github.com/Le-grand-Jaque/ROTWK-EFS/blob/main/CHANGELOG.md) et les [tâches](https://github.com/Le-grand-Jaque/ROTWK-EFS/blob/main/TODO.md). Préviens l’équipe de la tâche choisie, surtout si tu touches à une image ou au menu.
4. Dans **Current branch → New branch**, crée une branche depuis main. Donne-lui un nom court, par exemple docs/preciser-installation. Pour reprendre une branche existante, sélectionne-la au lieu de la recréer.

### Si tu travailles avec une IA

Ouvre dans l’IA le dossier du dépôt identifié à l’étape 1. Tu peux copier ce message en remplaçant la dernière ligne.

> Lis AGENTS.md et applique le protocole de début et de fin de session. Vérifie la branche et les changements locaux avant de modifier les fichiers. En fin de tâche, indique les tests effectués, ce qui est publié et ce qui reste local. Demande-moi avant toute publication que je n’ai pas autorisée.
>
> Ma tâche du jour est de préciser les prérequis d’installation dans le README.

Si ton IA a déjà lancé le contrôle de début, inutile de le répéter. Pour le faire toi-même, ouvre PowerShell dans le dossier contenant README.md et lance cette commande.

~~~powershell
node outils/session.mjs debut
~~~

Le contrôle peut mettre à jour une branche main propre. Il conserve une branche de travail existante. S’il signale des modifications locales, vérifie leur origine avant de poursuivre.

## 3. Faire ta première modification

Exemple — une étape du README manque de précision. Ouvre README.md dans ton éditeur, corrige cette étape et enregistre. Dans **Changes**, clique sur README.md. Vérifie que le texte ajouté apparaît en vert et que les lignes retirées correspondent à ta correction.

| Si tu veux modifier… | Où travailler | Comment vérifier |
|---|---|---|
| Le guide ou les consignes | Les fichiers .md à la racine | Relire le rendu et ouvrir les liens |
| Le menu Mithril | Les sources dans work/ | Suivre la [reconstruction du menu](https://github.com/Le-grand-Jaque/ROTWK-EFS#reconstruire-sans-écraser-le-jeu) dans une copie isolée |
| La traduction française | work/efs-localize.cjs | Vérifier les chemins locaux, reconstruire et contrôler les textes manquants |
| Les visuels de développement | visuels/ | Comparer les dimensions et le rendu avant et après |

Avant de remplacer un fichier installé, ferme le jeu et garde une copie de l’original hors du dépôt. Pour un script, vérifie aussi la syntaxe, par exemple avec **node --check work/silver4.cjs**. Cette commande ne teste pas le rendu en jeu.

Le [plan technique](https://github.com/Le-grand-Jaque/ROTWK-EFS/blob/main/ARCHITECTURE.md) explique le rôle des dossiers. Pour une évolution durable, note dans le journal ce qui a changé et ce que tu as testé. Mets à jour la tâche si son état évolue.

## 4. Envoyer ton travail pour relecture

| Étape | Action dans GitHub Desktop | Résultat |
|---|---|---|
| 1. Choisir | Dans **Changes**, coche uniquement les fichiers liés à ta tâche. | Tu sais exactement ce que tu vas envoyer. |
| 2. Enregistrer | Dans **Summary**, écris par exemple « Préciser les prérequis d’installation ». Clique sur **Commit to …** après avoir vérifié le nom de ta branche. | Une version est enregistrée sur ton PC. |
| 3. Envoyer | Clique sur **Publish branch** au premier envoi de ta branche, puis **Push origin** pour les suivants. | Tes commits sont sur GitHub, sur ta branche. |
| 4. Proposer | Clique sur **Create Pull Request** ou ouvre [les demandes de relecture](https://github.com/Le-grand-Jaque/ROTWK-EFS/pulls) puis **New pull request**. Choisis main comme destination et ta branche comme source. | L’équipe peut relire avant l’intégration. |

**Attention** — si tu vois « Commit to main » alors que tu pensais travailler sur ta branche, vérifie **Current branch** avant de cliquer. Ne publie jamais d’archives du jeu, de textes extraits, de sauvegardes, de journaux, de jetons d’accès ou de données personnelles. Le dépôt est public.

Dans ta demande de relecture, réponds à ces trois questions.

- Qu’est-ce qui change pour le joueur ou le développeur ?
- Comment as-tu vérifié le résultat ? Pour un changement visuel, joins une capture avant et après.
- Que reste-t-il à vérifier ? Si tu n’as pas pu lancer le jeu, indique-le.

Après l’envoi, vérifie le résultat dans PowerShell depuis le dépôt.

~~~powershell
node outils/session.mjs fin
~~~

Le message **« Dossier propre et commit vérifié sur GitHub »** confirme que le dernier commit de ta branche est en ligne. L’intégration dans main et l’installation en jeu sont deux étapes distinctes. Si on te demande une correction, garde la même branche et refais Commit puis Push. La demande existante se met à jour.

## 5. Comprendre la synchronisation du jeu

**Pour débuter, GitHub Desktop suffit.** L’automatisation du jeu demande une configuration séparée sur chaque PC. Cloner le dépôt ne l’active pas.

Sur un poste configuré, la tâche vérifie toutes les trois minutes huit fichiers suivis dans live/ — cinq visuels, une icône, l’écran de démarrage et le correctif du menu. Elle échange avec main et attend la fermeture du jeu avant d’installer un changement distant.

Une modification dans le jeu sur un poste configuré peut donc partir directement sur main. Pour expérimenter, utilise une copie de test hors du dossier surveillé. Les scripts, les nouveaux fichiers et la traduction française générée restent en dehors de cette synchronisation. Consulte le [guide de synchronisation et de restauration](https://github.com/Le-grand-Jaque/ROTWK-EFS/blob/main/synchronisation/GUIDE.md) avec l’équipe avant de l’activer.

## 6. Si tu bloques

| Ce que tu vois | Ce que tu peux faire |
|---|---|
| **No local changes** | Vérifie la branche et le dossier ouvert. Si tu as déjà fait un commit, regarde si **Push origin** ou **Publish branch** est proposé. |
| **Fetch origin** à la place de **Push origin** | Clique sur Fetch, puis vérifie **History** et la branche sur GitHub. Il peut simplement ne rester aucun commit à envoyer. |
| Un fichier modifié n’apparaît pas | Vérifie que tu l’as enregistré dans le clone. Les fichiers du jeu et les fichiers ignorés peuvent ne pas apparaître. Ne force pas leur ajout. |
| **Permission denied** ou envoi refusé | Vérifie le compte connecté, l’invitation et la branche. Si quelqu’un a envoyé du travail entre-temps, récupère les informations avec Fetch. Ne force pas le push. |
| Conflit Git ou alerte du moteur de synchronisation | Conserve les deux versions. Note le fichier, la branche et le message exact. Demande une relecture avant de choisir une version, surtout pour une image ou le menu. |

**Avant de quitter**, partage le lien de ta demande de relecture avec l’équipe, indique ce que tu as testé et précise la prochaine étape. Si tu dois t’arrêter avant l’envoi, note le nom de la branche et ce qui reste uniquement sur ton PC.
