# Echoes of the First Song
Interface du mod EFS pour ROTWK. [Suivre le développement](https://github.com/Le-grand-Jaque/ROTWK-EFS/issues).

![Aperçu du menu](visuels/EFS-Menu-V7.png)

## Reconstruire le menu sous Windows
Depuis la racine du dépôt, avec Node.js et une installation locale compatible contenant __dagor_apt.big et apt/MainMenu.big, utiliser PowerShell.

~~~powershell
$env:EFS_MOD = 'D:\Jeux\EFS\mod'
node work/test5.cjs
$env:EFS_MOD = (Resolve-Path work).Path
node work/check5.cjs
~~~

Le fichier généré dans work/_____efs_menu.big reste local. La construction ne modifie pas le jeu. Sauvegarder le menu existant avant tout essai. Les archives de base, exécutables et musiques ne sont pas distribués ici.

## Contribuer
Décrire le changement dans une issue, créer une branche et joindre une capture à la pull request. Pour un bug, préciser la version, les étapes et le résultat attendu. Garder les journaux et dumps privés.
