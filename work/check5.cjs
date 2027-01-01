const {big}=require('./efs.cjs'),assert=require('assert'),e=big('_____efs_menu.big'),b=e['MainMenu.apt'],u=i=>b.readUInt32LE(i),f=i=>b.readFloatLE(i),str=p=>b.toString('latin1',p,b.indexOf(0,p))
let items=Array.from({length:u(3408)},(_,i)=>u(u(3412)+4*i)).filter(p=>u(p)==3)
let credits=items.find(p=>u(p+8)==12)
assert.equal(str(u(credits+52)),'Credits')
assert.equal(str(u(u(u(u(credits+60)+4)+8)+12)),'$Credits')
assert.equal(str(u(73536)),'CreditsButton')
assert(!b.includes('EfsPage'));assert(!items.some(p=>u(p+8)==262))
for(let [o,parent] of [[14572,13188],[20684,13252],[26796,13316]]){
 let p=u(896+4*u(o+12)),bounds=[12,20].map(j=>f(parent+32)+f(parent+16)*(f(o+32)+f(o+16)*f(p+j)))
 console.log(str(u(parent+52)),bounds);assert(bounds[0]<0&&bounds[1]>1024)
}
console.log('Credits, absence de fiche et zones vérifiés')
