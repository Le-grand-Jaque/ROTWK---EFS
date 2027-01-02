import {execFileSync} from 'node:child_process'
import {existsSync, readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {join} from 'node:path'

const cwd=fileURLToPath(new URL('../',import.meta.url))
const run=(file,args)=>execFileSync(file,args,{cwd,encoding:'utf8',env:{...process.env,GIT_TERMINAL_PROMPT:'0',GCM_INTERACTIVE:'Never'},stdio:['ignore','pipe','inherit']}).trim()
const git=(...args)=>run('git',args)
const check=(condition,message)=>{if(!condition)throw Error(message)}
function main(){
 const phase=process.argv[2]
 check(['debut','fin'].includes(phase),'Utiliser debut ou fin')
 const branch=git('branch','--show-current')
 const start=git('rev-parse','HEAD')
 const changes=git('status','--porcelain')
 console.log(branch||'HEAD détachée',start,changes||'Dossier propre')
 for(const key of ['MERGE_HEAD','CHERRY_PICK_HEAD','REVERT_HEAD','rebase-merge','rebase-apply','sequencer','BISECT_START']){
  check(!existsSync(git('rev-parse','--path-format=absolute','--git-path',key)),'Opération Git en cours : '+key)
 }
 check(branch,'Choisir une branche avant de continuer')
 for(const args of [['get-url','origin'],['get-url','--push','--all','origin']]){
  check(/^(https:\/\/github\.com\/|git@github\.com:)Le-grand-Jaque\/ROTWK-EFS(\.git)?$/i.test(git('remote',...args)),'Vérifier le dépôt origin')
 }
 git('fetch','--no-tags','origin','refs/heads/main:refs/remotes/origin/main')
 const remote=git('rev-parse','origin/main')
 console.log('Derniers commits de main\n'+git('log','-4','--oneline',remote))
 if(start!==remote)console.log('Écarts avec main\n'+git('diff','--stat',start,remote))
 if(process.env.EFS_SYNC_DIR){
  const dir=process.env.EFS_SYNC_DIR
  for(const name of ['ALERTE.txt','CONFLITS.json'])check(!existsSync(join(dir,name)),'Examiner '+name+' avant de poursuivre')
  const status=JSON.parse(readFileSync(join(dir,'statut.json'),'utf8'))
  console.log('Dernière synchronisation du jeu',status.date,status.commit)
 }else console.log('État du jeu non vérifié par ce script (EFS_SYNC_DIR absent)')
 if(phase==='debut'){
  if(changes){console.log('Travail local à préserver. Aucune mise à jour automatique.');process.exitCode=2;return}
  if(branch==='main'&&start!==remote){
   const base=git('merge-base',start,remote)
   check(base===start,'Commits locaux ou divergence. Examiner avant intégration.')
   check(!git('status','--porcelain')&&git('rev-parse','HEAD')===start&&git('branch','--show-current')==='main','Le dossier a changé')
   git('merge','--ff-only',remote)
   console.log('Mise à jour effectuée. Relire AGENTS.md.')
  }else if(branch!=='main')console.log('Branche de travail conservée. Comparer à origin/main.')
 }else{
  git('diff','--check')
  git('diff','--cached','--check')
  for(const name of ['AGENTS.md','ARCHITECTURE.md','ROADMAP.md','TODO.md','CHANGELOG.md'])check(readFileSync(join(cwd,name),'utf8').trim(),name+' vide')
  for(const file of git('ls-files','*.cjs','*.mjs').split('\n').filter(Boolean))run(process.execPath,['--check',file])
  check(!git('status','--porcelain'),'Modifications locales restantes. Vérifier leur propriétaire.')
  const server=git('ls-remote','--heads','origin','refs/heads/'+branch).split(/\s/)[0]
  check(server===git('rev-parse','HEAD'),'La branche distante ne correspond pas au commit local')
  console.log('Dossier propre et commit vérifié sur GitHub :',branch,server)
 }
}
try{main()}catch(e){console.error('Contrôle interrompu — '+e.message);process.exitCode=1}
