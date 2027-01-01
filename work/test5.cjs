const fs=require('fs'),{big}=require('./efs.cjs'),{a,b,u,w}=require('./apt.cjs'),assert=require('assert')
const original=big('apt/MainMenu.big'),file=Buffer.alloc(b.length+32768);b.copy(file)
let cur=b.length
function write(o,...v){for(const x of v){file.writeUInt32LE(x>>>0,o);o+=4}}
function append(...v){let o=cur;write(o,...v);cur+=v.length*4;return o}
const movie=a['MainMenu.const'].readUInt32LE(20);assert.equal(movie,1272);assert.equal(u(movie+20),94)
const magic=u(movie+4),bitmap=append(7,magic,94),shape=append(1,magic,0,0,0x44800000,0x44400000,95)
const table=append(...w(896,94),bitmap,shape)
write(movie+20,96,table);write(movie+52,table)
const bg=append(3,6,2,95,0x3f800000,0,0,0x3f800000,0,0,0xffffffff,0,0,0,0xffffffff,0)
const list=w(9176,13);list.splice(4,0,bg);write(3408,list.length,append(...list))
const rem=w(9240,13);rem.unshift(append(4,2));write(3488,rem.length,append(...rem))

const atlas=Buffer.alloc(18+2048*2048*4),base=a['art\\Textures\\apt_MainMenu_1.tga']
const tex=fs.readFileSync('work/fond.tga')
tex.copy(atlas,0,0,18);atlas.writeUInt16LE(2048,14)
tex.copy(atlas,18,18,18+2048*1024*4)
for(let i=0;i<512;i++)base.copy(atlas,18+(1536+i)*8192,18+i*4096,18+(i+1)*4096)
const entries={'MainMenu.apt':file.subarray(0,cur),'MainMenu.const':a['MainMenu.const'],'MainMenu.dat':Buffer.from(original['MainMenu.dat'].toString().trimEnd()+'\r\n'),'MainMenu_geometry\\95.ru':Buffer.from('c\r\ns tc:255:255:255:255:46:2:0:0:1.333333:0:1024\r\nt 0:768:0:0:1024:0\r\nt 1024:0:1024:768:0:768\r\n'),'art\\Textures\\apt_MainMenu_1.tga':atlas}
function pack(e){
 const names=Object.keys(e),head=22+names.reduce((n,k)=>n+9+k.length,0),size=head+Object.values(e).reduce((n,x)=>n+x.length,0)
 let dst=Buffer.alloc(size),pos=16,off=head;dst.write('BIG4');dst.writeUInt32LE(size,4);dst.writeUInt32BE(names.length,8);dst.writeUInt32BE(head-1,12)
 for(let k of names){dst.writeUInt32BE(off,pos);dst.writeUInt32BE(e[k].length,pos+4);dst.write(k,pos+8);pos+=9+k.length;e[k].copy(dst,off);off+=e[k].length}
 dst.write('L253',pos);assert.equal(off,size);fs.writeFileSync('work/_____efs_menu.big',dst)
}

function fl(x){let t=Buffer.alloc(4);t.writeFloatLE(x);return t.readUInt32LE()}
function copyTex(name,width,height,top){
 let t=fs.readFileSync('work/'+name+'.tga');assert.equal(t[16],32);assert.equal(t[17],8)
 for(let i=0;i<height;i++)t.copy(atlas,18+(2048-top-height+i)*8192,18+i*width*4,18+(i+1)*width*4)
}
copyTex('v7',1586,75,512)
function quad(l,t,r,b,style){return ['s '+style,'t '+l+':'+b+':'+l+':'+t+':'+r+':'+t,'t '+r+':'+t+':'+r+':'+b+':'+l+':'+b].join('\r\n')+'\r\n'}
let chars=[...w(896,94),bitmap,shape]
function art(l,t,r,b,style){
 let id=chars.length;chars.push(append(1,magic,...[l,t,r,b].map(fl),id))
 entries['MainMenu_geometry\\'+id+'.ru']=Buffer.from('c\r\n'+quad(l,t,r,b,style));return id
}
let strip=art(0,0,1024,60,'tc:255:255:255:255:46:1.548828125:0:0:1.25:0:512')

function place(id,z,x,y,name=0){return append(3,name?38:6,z,id,fl(1),0,0,fl(1),fl(x),fl(y),0xffffffff,0,0,name,0xffffffff,0)}
for(let [o,x] of [[13316,101],[13188,267],[13252,596],[13124,925]]){
file.writeFloatLE(x,o+32);file.writeFloatLE(738,o+36);file.writeFloatLE(.93,o+16)
}
file.writeFloatLE(3000,13508+32)
function name(s){let p=cur;cur+=4*Math.ceil((s.length+1)/4);file.write(s,p);return p}
// Keep Credits below the dropdown catchers. Encyclopedia intentionally has no hover target.
let label=name(String.fromCharCode(36)+'Credits')
let init=append(0xa1,82428,0xa6,label,0)
let credit=append(...w(13124,16))
write(credit+8,12);write(credit+52,75504);write(credit+60,append(1,append(1,0,init)))
file.writeFloatLE(.91,credit+16);file.writeFloatLE(760,credit+32);file.writeFloatLE(738,credit+36)
list.splice(5,0,credit)
list.splice(10,0,place(strip,261,0,708))
rem.unshift(append(4,12),append(4,261))
// Fit the native dismissal regions to the stage after repositioning the menus.
for(let [o,x] of [[14572,267],[20684,596],[26796,101]]){
 let p=u(896+4*u(o+12)),lo=b.readFloatLE(p+12),hi=b.readFloatLE(p+20)
 let scale=1032/(.93*(hi-lo))
 file.writeFloatLE(scale,o+16);file.writeFloatLE((-4-x)/.93-lo*scale,o+32)
}



write(3408,list.length,append(...list));write(3488,rem.length,append(...rem))
let tab=append(...chars);write(movie+20,chars.length,tab);write(movie+52,tab)
entries['MainMenu.apt']=file.subarray(0,cur)

pack(entries)


