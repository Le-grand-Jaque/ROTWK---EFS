# Valider une version Windows

Le signal de publication est un **nouveau tag vX.Y.Z** sur un commit validé et intégré dans main. Un simple push de développement ne crée aucune Release. Seules les personnes autorisées par le responsable doivent créer ces tags. Le workflow vérifie le format et l’appartenance à main, sans effectuer de validation humaine à votre place.

1. Depuis un clone propre, examiner les changements. Vérifier la [notice du joueur](LIRE-MOI.md) et les [notes](NOTES.md). Garder VERSION_TAG dans le lien, le workflow y substitue le tag. Utiliser Python 3.10+ et Node.js 22+.
2. Préparer le kit local avec **python distribution/package.py v0.1.1** en remplaçant le numéro par la version envisagée. Le ZIP et sa somme SHA-256 sont dans outputs/release/. Le manifeste dans package.py énumère chaque fichier autorisé. Un nouvel élément du mod exige une modification explicite du manifeste, de l’installateur et des contrôles.
3. Vérifier le contenu du ZIP, puis l’extraire hors du jeu. Tester sur une copie compatible, jeu fermé. Vérifier l’installation avec puis sans français, le refus d’une base absente, la réinstallation et la restauration. Comparer les empreintes avec Get-FileHash. Contrôler aussi les boutons, le chargement et les textes en jeu. Noter les tests manquants.
4. Après validation explicite du commit, depuis main propre et à jour, utiliser un numéro inédit. Exemple à adapter.

~~~powershell
git tag -a v0.1.1 -m "EFS 0.1.1 validée"
git push origin refs/tags/v0.1.1
~~~

5. Suivre [Publier EFS](https://github.com/Le-grand-Jaque/ROTWK-EFS/actions/workflows/release.yml). GitHub Actions vérifie les scripts et prépare le ZIP par liste fermée sur un serveur sans jeu. Il crée un brouillon, envoie les deux pièces puis publie. Les contrôles côté GitHub ne remplacent pas le test sur le poste du joueur.
6. Télécharger le ZIP publié et comparer son SHA-256 avec SHA256SUMS.txt. En cas d’échec, examiner les journaux et tout brouillon avant une relance. Ne jamais déplacer un tag publié. Corriger le code sous un nouveau numéro.

Les sauvegardes se trouvent dans Sauvegardes-EFS à côté du dossier mod. Ne pas publier ces fichiers ni utiliser une copie surveillée par la synchronisation pour tester.
