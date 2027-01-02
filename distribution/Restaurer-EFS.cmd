@echo off
setlocal
cd /d "%~dp0"
powershell.exe -NoProfile -STA -Command "Add-Type -AssemblyName System.Windows.Forms; $d=New-Object Windows.Forms.FolderBrowserDialog; $d.Description='Choisir le dossier mod pour restaurer la derniere sauvegarde EFS'; $d.ShowNewFolderButton=$false; if($d.ShowDialog() -ne 'OK'){exit 1}; & node.exe installer.mjs restore $d.SelectedPath; exit $LASTEXITCODE"
if errorlevel 1 echo Restauration annulee ou interrompue.
pause
