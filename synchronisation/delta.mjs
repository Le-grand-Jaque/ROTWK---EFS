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
const [base,delta,out]=process.argv.slice(2)
fs.writeFileSync(out,restore(fs.readFileSync(base),fs.readFileSync(delta)),{flag:'wx'})

