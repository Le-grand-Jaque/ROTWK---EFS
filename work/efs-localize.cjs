const fs=require('fs'),{big}=require('./efs.cjs'),assert=require('assert')
const base=Object.values(big(process.env.EFS_FRENCH_PATCH || '../../../../../../RotWK/lang/frenchpatch201.big'))[0]
const dir='outputs/Textes-EFS/';fs.mkdirSync(dir,{recursive:true})
const lower=s=>s.toLowerCase(),read=(buf)=>{
 let i=24,m=new Map(),num=()=>{let x=buf.readUInt32LE(i);i+=4;return x},take=n=>{let r=buf.subarray(i,i+n);i+=n;return r}
 for(let j=0;j<buf.readUInt32LE(8);j++){
 assert.equal(take(4).toString(),' LBL');assert.equal(num(),1)
 let key=take(num()).toString('latin1')
 assert.equal(take(4).toString(),' RTS')
 let text=take(num()*2).map(c=>255-c).toString('utf16le')
 m.set(lower(key),{key,text,source:'ROTWK FR'})
 }assert.equal(i,buf.length);return m
}
const fr=read(base)
function bank(n){
 let raw=Object.entries(big('lang/'+n+'.big')).find(([k])=>k.endsWith('.str'))[1]
 fs.writeFileSync(dir+n+'.str',raw)
 let lines=raw.toString('latin1').split(/\r?\n/),map=new Map(),key='',dups=0
 for(let l of lines){
 l=l.trim()
 if(!l||l.startsWith('//')||l.startsWith(';'))continue
 if(/^[\w.-]+:[^\s]+/.test(l)){key=l.split(/\s/)[0];continue}
 if(!key||!l.startsWith('"'))continue
 let text=l.slice(1).replace(/"\s*(?:END)?\s*$/i,'').replace(/\\n/g,'\n').replace(/\\"/g,'"')
 let k=lower(key)
 if(map.has(k))dups++
 if(!map.has(k)||!map.get(k).text.trim())map.set(k,{key,text,source:n})
 key=''
 }
 console.log(n,map.size,dups);return map
}
const en=bank('English'),patch=bank('englishpatch201'),dag=bank('englishstringsdagor')
let out=new Map(fr)
for(let source of [en,patch,dag])for(let [k,v] of source){
 if((!v.text.trim()&&out.has(k))||/^(?:missing:|<missing>)/i.test(v.text))continue
 if(fr.has(k)&&fr.get(k).text.trim()){
 if(!/^(?:controlbar|tooltip|description|object|upgrade|specialpower):/.test(k)||v.text===en.get(k)?.text)continue
 if(/^object:/.test(k)&&en.has(k))continue
 }
 out.set(k,v)
}
let refs=new Map()
for(let [file,b] of Object.entries(big('__dagor_data.big'))){
 if(!/\.(ini|inc)$/i.test(file))continue
 for(let line of b.toString('latin1').split('\n')){
 let m=line.match(/^\s*(DisplayName|RecruitText|ReviveText|Hotkey|TextLabel|Description|DescriptLabel|Tooltip(?:Name)?|ButtonName|DisplayNameStrategic)\s*=\s*([\w.-]+:[\w.\x80-\xff-]+)/i)
 if(m&&!refs.has(lower(m[2])))refs.set(lower(m[2]),[m[2],m[1],file])
 }
}
let csv=['Identifiant;Champ;Fichier;Source;Texte'],missing=[],gained=0
for(let [k,r] of refs){
 let v=out.get(k);if(!v)missing.push(r);else if(v.text.trim()&&!fr.get(k)?.text.trim())gained++
 csv.push([...r,v?.source||'Absent',v?.text||''].map(s=>'"'+s.replaceAll('"','""').replaceAll('\n','\\n')+'"').join(';'))
}
console.log({fr:fr.size,total:out.size,refs:refs.size,gained,missing:missing.length},missing.slice(0,4))
fs.writeFileSync(dir+'Inventaire.csv','\ufeff'+csv.join('\r\n'))
fs.writeFileSync(dir+'Absents.tsv','\ufeff'+missing.map(m=>m.join('\t')).join('\r\n'))
const num=n=>{let b=Buffer.alloc(4);b.writeUInt32LE(n);return b}
let header=Buffer.from(base.subarray(0,24));header.writeUInt32LE(out.size,8);header.writeUInt32LE(out.size,12)
let parts=[header]
for(let {key,text} of out.values())parts.push(Buffer.from(' LBL'),num(1),num(key.length),Buffer.from(key,'latin1'),Buffer.from(' RTS'),num(text.length),Buffer.from(text,'utf16le').map(c=>255-c))
let csf=Buffer.concat(parts),test=read(csf)
for(let [k,v] of out)assert.equal(test.get(k).text,v.text)
for(let k of ['object:lothlorienceleborn','object:lothloriengilgalad','controlbar:lothloriencelebornrecruit'])console.log(k,test.get(k).text,out.get(k).source)
let head=Buffer.alloc(39);head.write('BIG4');head.writeUInt32LE(head.length+csf.length,4);head.writeUInt32BE(1,8);head.writeUInt32BE(38,12);head.writeUInt32BE(39,16);head.writeUInt32BE(csf.length,20);head.write('lotr.csf',24);head.write('L253',33)
fs.writeFileSync(dir+'french.big',Buffer.concat([head,csf]))
