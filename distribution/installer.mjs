import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
const pkg=path.dirname(fileURLToPath(import.meta.url))
const [mode,folder,lang]=process.argv.slice(2)
const menu='_____efs_menu.big',title='_____efs_title.big',splash='englishsplash.jpg',fr='lang/french.big'
const allowed=[menu,title,splash,fr]
const sha=f=>createHash('sha256').update(fs.readFileSync(f)).digest('hex')
const check=(x,msg)=>{if(!x)throw Error(msg)}
const file=(d,n)=>path.join(d,n)
const exists=fs.existsSync
const copy=(a,b)=>{fs.copyFileSync(a,b,fs.constants.COPYFILE_EXCL); check(sha(a)===sha(b),'Copie incomplète')}
function replace(src,dest){
 const t=dest+'.efs-'+crypto.randomUUID()+'.tmp'
 copy(src,t)
 fs.renameSync(t,dest)
}
function safe(f){
 if(exists(f))check(fs.lstatSync(f).isFile(),'Fichier non standard : '+f)
}
function apply(root,backup,items,restore=false){
 for(const [n,b] of Object.entries(items)){
  const dst=file(root,n)
  if(b.old)replace(file(backup,n),dst)
  else if(exists(dst)){
   check(sha(dst)===b.new,'Modification locale conservée : '+n)
   fs.unlinkSync(dst)
  }
 }
 console.log(restore?'Restauration terminée.':'Installation annulée et fichiers restaurés.')
}
function main(){
 check(Number(process.versions.node.split('.')[0])>=22,'Node.js 22 ou supérieur requis.')
 check(folder&&['install','restore'].includes(mode),'Dossier ou action manquant.')
 const root=fs.realpathSync(folder)
 const store=path.join(path.dirname(root),'Sauvegardes-EFS',path.basename(root))
 if(process.platform==='win32'){
  const list=execFileSync(path.join(process.env.SystemRoot,'System32','tasklist.exe'),['/FI','IMAGENAME eq game.dat','/NH'],{encoding:'utf8',windowsHide:true})
  check(!/game\.dat/i.test(list),'Ferme le jeu avant de continuer.')
 }
 check(!exists(file(root,'lang'))||fs.lstatSync(file(root,'lang')).isDirectory(),'Dossier de langue redirigé.')
 if(mode==='restore'){
  check(exists(store),'Aucune sauvegarde disponible.')
  const last=fs.readdirSync(store).filter(n=>/^\d{13}$/.test(n)&&exists(file(store,n+'/etat.json'))&&!exists(file(store,n+'/restaure'))).sort().at(-1)
  check(last,'Aucune sauvegarde disponible.')
  const dir=file(store,last),items=JSON.parse(fs.readFileSync(file(dir,'etat.json')))
  for(const [n,b] of Object.entries(items)){
   check(allowed.includes(n),'Chemin inattendu')
   const dst=file(root,n);safe(dst)
   if(b.old)check(sha(file(dir,n))===b.old,'Sauvegarde altérée : '+n)
   check(exists(dst)?[b.old,b.new].includes(sha(dst)):!b.old,'Fichier modifié depuis installation : '+n)
  }
  apply(root,dir,items,true);fs.writeFileSync(file(dir,'restaure'),'OK');return
 }
 const inputs=['__dagor_apt.big','apt/MainMenu.big','apt/MenuExport.big']
 if(lang)inputs.push('__dagor_data.big','lang/English.big','lang/englishpatch201.big','lang/englishstringsdagor.big')
 for(const n of inputs)check(exists(file(root,n)),'Base incompatible. Fichier absent : '+n)
 if(lang)check(path.basename(lang).toLowerCase()==='frenchpatch201.big'&&exists(lang),'Correctif français introuvable.')
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'efs-build-'))
 try{
  fs.mkdirSync(file(tmp,'work'))
  for(const n of ['fond.tga','v7.tga','title.tga'])copy(file(pkg,'work/'+n),file(tmp,'work/'+n))
  const run=(n,...args)=>execFileSync(process.execPath,[file(pkg,n),...args],{cwd:tmp,env:{...process.env,EFS_MOD:root,EFS_FRENCH_PATCH:lang||''},stdio:['ignore','ignore','inherit']})
  run('work/silver4.cjs')
  run('delta.mjs','work/'+menu,file(pkg,'menu.patch'),menu)
  run('work/efs-title.cjs')
  const sources={[menu]:file(tmp,menu),[title]:file(tmp,'work/'+title),[splash]:file(pkg,splash)}
  if(lang){run('work/efs-localize.cjs');sources[fr]=file(tmp,'outputs/Textes-EFS/french.big')}
  const items={}
  for(const [n,src] of Object.entries(sources)){
   const dst=file(root,n);safe(dst)
   const old=exists(dst)?sha(dst):null
   const value=sha(src)
   if(old!==value)items[n]={old,new:value}
  }
  if(!Object.keys(items).length){console.log('Version déjà installée.');return}
  const dir=file(store,String(Date.now()))
  fs.mkdirSync(file(dir,'lang'),{recursive:true})
  for(const [n,b] of Object.entries(items))if(b.old)copy(file(root,n),file(dir,n))
  fs.writeFileSync(file(dir,'etat.json'),JSON.stringify(items),{flag:'wx'})
  console.log('Sauvegarde : '+dir)
  const written={}
  try{
   for(const [n,b] of Object.entries(items)){
    const dst=file(root,n)
    check((exists(dst)?sha(dst):null)===b.old,'Modification concurrente : '+n)
    replace(sources[n],dst);written[n]=b
    check(sha(dst)===b.new,'Vérification impossible : '+n)
   }
  }catch(e){apply(root,dir,written);fs.writeFileSync(file(dir,'restaure'),'OK');throw e}
  console.log('Installation EFS terminée. '+Object.keys(items).join(', '))
 }finally{fs.rmSync(tmp,{recursive:true,force:true})}
}
try{main()}catch(e){console.error(e.message);process.exitCode=1}
