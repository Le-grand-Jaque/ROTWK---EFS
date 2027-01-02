"""Build the Windows kit from an explicit list. Never walk the game folder."""
from pathlib import Path
import hashlib, re, sys, zipfile
root=Path(__file__).resolve().parents[1]
tag=sys.argv[1]
if not re.fullmatch(r'v[0-9]+\.[0-9]+\.[0-9]+',tag):
    raise SystemExit('Tag attendu : vX.Y.Z')
files={n:'distribution/'+n for n in ('installer.mjs','Installer-EFS.cmd','Restaurer-EFS.cmd')}
files.update({'LIRE-MOI.txt':'distribution/LIRE-MOI.md','delta.mjs':'synchronisation/delta.mjs','menu.patch':'live/mod/_____efs_menu.big.patch','englishsplash.jpg':'live/mod/englishsplash.jpg','EotFS-V4.ico':'live/EotFS-V4.ico'})
for name in ['efs.cjs','apt.cjs','silver4.cjs','efs-title.cjs','efs-localize.cjs','fond.tga','v7.tga','title.tga']:
    files['work/'+name]='work/'+name
out=root/'outputs'/'release'
out.mkdir(parents=True,exist_ok=True)
archive=out/'EFS-Windows.zip'
with zipfile.ZipFile(archive,'w') as z:
    for dest,src in files.items():
        p=root/src
        if p.is_symlink() or not p.resolve().is_relative_to(root) or not 0<p.stat().st_size<32*1024**2:
            raise SystemExit(src)
        data=p.read_bytes()
        if dest.endswith(('.mjs','.cjs','.cmd','.txt')):
            data=data.replace(b'\r\n',b'\n')
            if dest.endswith(('.cmd','.txt')): data=data.replace(b'\n',b'\r\n')
        if dest.endswith('.tga') and data[2]!=2: raise SystemExit(src)
        if dest=='menu.patch' and not re.fullmatch(b'[0-9a-f]{64}',data[:64]):raise SystemExit(src)
        if dest=='LIRE-MOI.txt':data=('Version '+tag+'\r\n').encode()+data
        z.writestr(zipfile.ZipInfo(dest),data,compress_type=zipfile.ZIP_DEFLATED)
with zipfile.ZipFile(archive) as z:
    if z.testzip() or set(z.namelist())!=set(files): raise SystemExit('ZIP invalide')
digest=hashlib.sha256(archive.read_bytes()).hexdigest()
(out/'SHA256SUMS.txt').write_bytes((digest+'  EFS-Windows.zip\n').encode())
print(archive.name,archive.stat().st_size,digest)
