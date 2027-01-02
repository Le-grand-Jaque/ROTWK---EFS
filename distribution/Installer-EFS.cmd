@echo off
setlocal
cd /d "%~dp0"
where node.exe >nul 2>nul || (echo Installer Node.js 22 ou plus recent depuis https://nodejs.org puis recommencer. & pause & exit /b 1)
powershell.exe -NoProfile -STA -Command "Add-Type -AssemblyName System.Windows.Forms; $d=New-Object Windows.Forms.FolderBrowserDialog; $d.Description='Choisir le dossier mod de la copie compatible Dagor contenant __dagor_apt.big'; $d.ShowNewFolderButton=$false; if($d.ShowDialog() -ne 'OK'){exit 1}; $a=[Windows.Forms.MessageBox]::Show('Ajouter la traduction ? Il faudra choisir frenchpatch201.big de ROTWK. Non conserve la langue actuelle.','Installation EFS','YesNoCancel'); if($a -eq 'Cancel'){exit 1}; $argsEfs=@('installer.mjs','install',$d.SelectedPath); if($a -eq 'Yes'){$f=New-Object Windows.Forms.OpenFileDialog; $f.Filter='Correctif FR|frenchpatch201.big'; if($f.ShowDialog() -ne 'OK'){exit 1}; $argsEfs+=$f.FileName}; & node.exe @argsEfs; exit $LASTEXITCODE"
if errorlevel 1 echo Installation annulee ou interrompue. Voir le message ci-dessus.
pause
