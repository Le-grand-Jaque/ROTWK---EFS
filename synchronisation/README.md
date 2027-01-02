# Copie du mod installé
Le dossier live est synchronisé dans les deux sens avec le jeu. Voir le [guide de collaboration et de restauration](GUIDE.md) avant toute modification. Les visuels et scripts hors de live sont les sources de développement.

## Reconstituer le menu
Avec les fichiers de base locaux et Node.js, suivre le README du dépôt actuel (work/silver4.cjs) pour reconstruire le menu de référence. Depuis la racine de la version courante, lancer la commande suivante en adaptant le premier chemin.

~~~console
node synchronisation/delta.mjs chemin/vers/_____efs_menu.big live/mod/_____efs_menu.big.patch menu-reconstruit.big
~~~

La commande vérifie les empreintes des deux versions et refuse d’écraser un fichier. L’absence du correctif indique que le menu était absent au dernier relevé. Les autres fichiers de live suivent les chemins de l’installation. Sauvegarder ses fichiers avant tout essai.


