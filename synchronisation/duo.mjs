import fs from 'node:fs'
import path from 'node:path'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {gzipSync,gunzipSync} from 'node:zlib'
const hash=b=>createHash('sha256').update(b).digest('hex')
const ref='5451dcfb7ce2d94d5d703f562521c86729ee25fc872224befc5736ae2b44acd9'
function xor(a,b){let r=Buffer.alloc(b.length);for(let i=0;i<b.length;i++)r[i]=a[i]^b[i];return r}
function patch(a,b){
 if(hash(a)!==ref||b.toString('ascii',0,3)!=='BIG'||b.length<16||b.length>64*1024*1024)throw Error('Menu incompatible')
 let data=gzipSync(xor(a,b))
 if(data.length>8*1024*1024)throw Error('Menu trop différent, contrôle requis')
 return Buffer.concat([Buffer.from(hash(b)),data])
}
function restore(a,p){
 if(hash(a)!==ref)throw Error('Reconstruire le menu avec work/silver4.cjs')
 let b=xor(a,gunzipSync(p.subarray(64),{maxOutputLength:64*1024*1024}))
 if(hash(b)!==p.toString('ascii',0,64))throw Error('Patch invalide')
 return b
}
const [root,repo]=process.argv.slice(2)
if(!root||!repo||!path.isAbsolute(root)||!path.isAbsolute(repo))throw Error('Chemins absolus requis')
const atomic=(f,b)=>{const tmp=f+'.'+process.pid+'.tmp';fs.writeFileSync(tmp,b,{flag:'wx'});fs.renameSync(tmp,f)}
const blocked=msg=>{atomic('ALERTE.txt',msg);throw Error(msg)}
process.on('uncaughtException',e=>{atomic('ALERTE.txt',String(e.message).slice(0,2000));console.error(e.message);process.exitCode=1})
const base=fs.readFileSync('reference.big')
const url='https://github.com/Le-grand-Jaque/ROTWK-EFS.git'
const env={...process.env,GIT_TERMINAL_PROMPT:'0',GCM_INTERACTIVE:'Never',GIT_INDEX_FILE:path.resolve('auto.index')}
function git(args,input){return execFileSync('git',['-C',repo,...args],{env,input,encoding:'utf8',windowsHide:true}).trim()}
const files=new Map()
function read(rel){
 const f=path.join(root,rel)
 if(fs.realpathSync.native(f).toLowerCase()!==f.toLowerCase())throw Error('Lien refusé '+rel)
 const st=fs.statSync(f)
 if(!st.isFile()||st.size>64*1024*1024||Date.now()-st.mtimeMs<30000)throw Error('Fichier en cours ou trop grand '+rel)
 let b=fs.readFileSync(f)
 if(fs.statSync(f).mtimeMs!==st.mtimeMs||!b.length)throw Error('Réessayer '+rel)
 return b
}
function add(rel,b){
 if(/(?:gh[pousr]_|github_pat_|discord(?:app)?\.com\/api\/webhooks|BEGIN .*PRIVATE KEY|[\w-]{23,}\.[\w-]{6}\.[\w-]{25,}|(?:password|token|secret)\s*[:=])/i.test(b.toString('latin1')))throw Error('Vérifier '+rel)
 if(fs.readFileSync('excluded','utf8').includes(hash(b)))blocked('Image de base exclue : '+rel);files.set(rel,b)
}
const approved=['visuels/EFS-Demarrage-V5.png','visuels/EFS-Icone-V4.ico','visuels/EFS-Icone-V4.png','visuels/EFS-Menu-V7-Fond.png','visuels/EFS-Menu-V7.png','EotFS-V4.ico']
if(!fs.existsSync(path.join(root,'mod','__dagor_apt.big')))throw Error('Installation absente')
for(const n of approved){
 const b=read(n)
 if(b.readUInt32BE(0)!==(n.endsWith('.ico')?256:0x89504e47))throw Error('Format '+n)
 add(n,b)
}
const other=[]
for(const dir of ['mod','visuels']){
 for(const file of fs.readdirSync(path.join(root,dir),{recursive:true,withFileTypes:true})){
 if(!file.isFile())continue
 const abs=path.join(file.parentPath,file.name),n=path.relative(root,abs).replaceAll('\\','/')
 if(approved.includes(n)||['mod/_____efs_menu.big','mod/englishsplash.jpg'].includes(n)||/\.(log|dmp|dxvk-cache)$/i.test(n))continue
 if(/efs/i.test(n)||fs.statSync(abs).mtimeMs>fs.statSync('installed').mtimeMs)other.push(n)
 }
}
fs.writeFileSync('a-verifier.txt',other.join('\n'))
const splash=read('mod/englishsplash.jpg')
if(!splash.subarray(0,2).equals(Buffer.from([255,216])))throw Error('Format splash')
if(!fs.readFileSync('excluded').toString().includes(hash(splash)))add('mod/englishsplash.jpg',splash)
const menu='mod/_____efs_menu.big'
{
 let b=read(menu),p=patch(base,b)
 if(!restore(base,p).equals(b))throw Error('Delta')
 files.set(menu+'.patch',p)
}

if(files.size!==8)blocked('Un fichier est absent ou exclu. Aucune suppression propagée.')
if(git(['remote','get-url','origin'])!==url)blocked('Origine inattendue')
const stamp=new Date().toISOString().replaceAll(':','-')
const dir='sauvegardes'
fs.mkdirSync(dir,{recursive:true})
const menuKey=menu+'.patch'
function unpack(n,b){
 if(n===menuKey){
  if(b.length>8388672)blocked('Correctif trop volumineux')
  b=restore(base,b)
  if(b.toString('ascii',0,4)!=='BIG4'||b.readUInt32LE(4)!==b.length||b.readUInt32BE(8)!==base.readUInt32BE(8))blocked('Menu incompatible')
  let i=16,j=16
  for(let k=0;k<base.readUInt32BE(8);k++){
   let z=b.indexOf(0,i+8),end=base.indexOf(0,j+8)
   if(z<0||!b.subarray(i+8,z).equals(base.subarray(j+8,end))||b.readUInt32BE(i)+b.readUInt32BE(i+4)>b.length)blocked('Entrée de menu incompatible')
   i=z+1;j=end+1
  }
 }else{
  const sig=n.endsWith('.png')?'89504e470d0a1a0a':n.endsWith('.ico')?'00000100':'ffd8ff'
  if(!b.subarray(0,sig.length/2).equals(Buffer.from(sig,'hex'))||b.length<32||fs.readFileSync('excluded','utf8').includes(hash(b)))blocked('Image refusée : '+n)
 }
 return b
}
const rel=n=>n===menuKey?menu:n
function save(n,b){
 const f=dir+'/'+hash(b)+path.extname(rel(n))
 if(!fs.existsSync(f))atomic(f,b)
 if(hash(fs.readFileSync(f))!==hash(b))blocked('Sauvegarde illisible')
 return f
}
const local=new Map(),snapshot={}
for(const [n,b] of files){
 const raw=unpack(n,b)
 local.set(n,raw);snapshot[rel(n)]=save(n,raw)
}
const manifest=JSON.stringify(snapshot,null,2)
if(!fs.existsSync('dernier.json')||fs.readFileSync('dernier.json','utf8')!==manifest){
 atomic(dir+'/'+stamp+'.json',manifest);atomic('dernier.json',manifest)
}
git(['fetch','--quiet','--no-tags',url,'refs/heads/main:refs/remotes/origin/main'])
const parent=git(['rev-parse','refs/remotes/origin/main'])
const old=fs.readFileSync('tree','utf8').trim()
if(!/^[a-f0-9]{40}$/.test(old))blocked('Base commune manquante')
function entries(tree){
 const result=new Map()
 for(const line of git(['ls-tree','-r',tree]).split('\n')){
  const m=line.match(/^100644 blob ([0-9a-f]{40})\t(.+)$/)
  if(!m||!files.has(m[2]))blocked('Fichier inattendu dans live. Vérification requise.')
  result.set(m[2],m[1])
 }
 if(result.size!==8)blocked('Suppression distante en attente. Aucun fichier supprimé.')
 return result
}
const before=entries(old),now=entries(parent+':live')
const upload=[],download=[],conflicts=[]
function blob(id){
 if(Number(git(['cat-file','-s',id]))>64*1024*1024)blocked('Objet trop grand')
 return execFileSync('git',['-C',repo,'cat-file','blob',id],{env,windowsHide:true,maxBuffer:65*1024*1024})
}
for(const [n,b] of files){
 const l=local.get(n),a=before.get(n),r=now.get(n)
 const same=git(['hash-object','--stdin'],b)===a
 if(r===a&&same)continue
 const remote=unpack(n,blob(r))
 if(remote.equals(l))continue
 const original=unpack(n,blob(a))
 const right=save(n,remote),left=save(n,l),common=save(n,original)
 const key=hash(Buffer.from([n,a,hash(l),r].join('|'))).slice(0,16)
 const choice='choix-'+key+'.txt'
 const decision=fs.existsSync(choice)?fs.readFileSync(choice,'utf8').trim():''
 if(original.equals(l)||decision==='GITHUB')download.push([n,remote])
 else if(original.equals(remote)||decision==='LOCAL')upload.push(n)
 else conflicts.push({fichier:rel(n),local:left,github:right,base:common,choix:choice})
}
if(conflicts.length){
 const msg=JSON.stringify(conflicts,null,2)
 atomic('CONFLITS.json',msg)
 if(!fs.existsSync(dir+'/conflit-'+hash(Buffer.from(msg))+'.json'))atomic(dir+'/conflit-'+hash(Buffer.from(msg))+'.json',msg)
 blocked('Conflit. Voir CONFLITS.json et GUIDE.md. Aucun transfert effectué.')
}
function checkGame(){
 if(process.platform==='win32'&&execFileSync('tasklist.exe',['/FI','IMAGENAME eq game.dat','/NH'],{encoding:'utf8',windowsHide:true}).toLowerCase().includes('game.dat'))blocked('Jeu ouvert. Installation reportée.')
}
if(download.length)checkGame()
for(const [n,raw] of local)if(!read(rel(n)).equals(raw))blocked('Fichier local modifié pendant le contrôle')
let next=parent
if(upload.length){
 git(['read-tree',parent])
 for(const n of upload)git(['update-index','--add','--cacheinfo','100644',git(['hash-object','-w','--stdin'],files.get(n)),'live/'+n])
 next=git(['commit-tree',git(['write-tree']),'-p',parent,'-m','EFS · '+upload.map(rel).join(', ')])
 git(['push',url,next+':refs/heads/main'])
}
if(download.length){
 if(git(['ls-remote',url,'refs/heads/main']).split(/\s/)[0]!==next)blocked('GitHub a changé, nouvel essai prévu')
 checkGame()
 for(const [n,data] of download){
  const dest=path.join(root,rel(n)),tmp=dest+'.efs-'+stamp+'.tmp',prev=tmp+'.ancien'
  fs.writeFileSync(tmp,data,{flag:'wx'})
  if(!fs.readFileSync(tmp).equals(data)||!read(rel(n)).equals(local.get(n)))blocked('Écriture concurrente')
  fs.renameSync(dest,prev)
  try{
   if(!fs.readFileSync(prev).equals(local.get(n)))blocked('Modification concurrente conservée')
   fs.copyFileSync(tmp,dest,fs.constants.COPYFILE_EXCL);if(!fs.readFileSync(dest).equals(data))blocked("Installation incomplète, copie conservée : "+prev)
  }catch(e){if(!fs.existsSync(dest))fs.renameSync(prev,dest);throw e}
  fs.unlinkSync(tmp)
  fs.renameSync(prev,path.resolve(dir,stamp+'-'+path.basename(dest)))
 }
}
const tree=git(['rev-parse',next+':live'])
git(['update-ref','refs/efs/commun',next])
atomic('tree',tree)
for(const f of ['CONFLITS.json','ALERTE.txt'])if(fs.existsSync(f))fs.renameSync(f,dir+'/'+stamp+'-'+f)
const status={date:stamp,commit:next,envois:upload.map(rel),receptions:download.map(([n])=>rel(n))}
atomic('statut.json',JSON.stringify(status,null,2))
console.log(JSON.stringify(status))


