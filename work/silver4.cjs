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



const lib='EfsMithril'
const origLib=big('apt/MenuExport.big')
for(const [n,v] of Object.entries({...origLib,...a})){
 if(!/^(MenuExport_geometry|MenuExport\.dat|MenuExport\.const|art[\\/]Textures[\\/]apt_MenuExport_)/i.test(n))continue
 entries[n.replace(/MenuExport/i,lib).replaceAll('/','\\')]=v
}
for(let i=0;i<20;i++){
 let p=u(16+i*16),id=u(24+i*16)
 if([2,3,10,75,76].includes(id)){
 assert.equal(b.toString('ascii',p,p+10),'MenuExport')
 file.write(lib,p)
 }
}
const orig=a['MenuExport.apt'],ex=Buffer.alloc(orig.length+65536);orig.copy(ex)
let end=orig.length
function read(i){return ex.readUInt32LE(i)}
function put(i,...vals){for(let v of vals){ex.writeUInt32LE(v>>>0,i);i+=4}}
function add(...v){let p=end;put(end,...v);end+=4*v.length;return p}
function slot(id,i){let base=read(119588+id*4);assert(i<read(base+8));return read(base+12)+8*i}
function items(q){return Array.from({length:read(q)},(_,j)=>read(read(q+4)+j*4))}
function insert(q,...vs){let all=items(q).concat(vs);put(q,all.length,add(...all))}
const pulse=[255,245,230,212,195,181,170,162,155,150]
const tint=alpha=>((alpha<<24)|0xffffff)>>>0
function light(z,id,sx,sy,x,y,alpha){
 return add(3,14,z,id,fl(sx),0,0,fl(sy),fl(x),fl(y),tint(alpha),0,0,0,0xffffffff,0)
}
for(const [id,start] of [[318,19],[559,19],[330,9]]){
 let sub=id===330
 let max=read(read(119588+id*4)+8)
 for(let i=0;i<max;i++){
  for(let o of items(slot(id,i))){
   if(read(o)!=3)continue
   let flags=read(o+4),z=read(o+8),c=read(o+12)
   if(sub){
    if(c===320||c===329||z===3||z===1&&i>=19&&i<29)put(o+4,flags|8),put(o+40,0,0)
   }else if(z<17&&![303,558,555,557].includes(c)){
    put(o+4,flags|8);put(o+40,0,0)
   }
  }
 }
 let top=sub?7:21
 insert(slot(id,start),light(top,280,sub?.76:1,sub?.31:.58,sub?-37:-48,sub?-24:-39,sub?82:125),
 light(top+1,279,sub?.49:.56,sub?.36:.68,1,sub?-5:-7,sub?165:233))
 for(let i=1;i<10;i++)insert(slot(id,start+i),add(3,9,top+1,0xffffffff,fl(1),0,0,fl(1),0,0,tint(Math.round(pulse[i]*(sub?.7:1))),0,0,0,0xffffffff,0))
 for(let i of [0,start+10,start+20,...(sub?[]:[49,59,68])]){
  if(i<max)insert(slot(id,i),add(4,top),add(4,top+1))
 }
}
entries[lib+'.apt']=ex.subarray(0,end)
// The strip sits beneath the active button artwork.
let bar=list.find(o=>file.readUInt32LE(o)===3&&file.readUInt32LE(o+8)===261)
write(bar+8,6);write(rem.find(o=>file.readUInt32LE(o+4)===261)+4,6)
// Dedicated hover-only timeline, using the existing native button hit mesh.
let hit=w(u(896+18*4),16)
hit[9]=append(...w(20204,16));hit[10]=append(...w(20268,9));hit[12]=append(...w(20304,17))
hit[13]=2;hit[14]=append(1,append(0x8c,75496,6),274,append(0x8c,75576,6))
let info=chars.push(append(...hit))-1
let frame=(...os)=>[os.length,append(...os)],stop=()=>append(1,append(7))
let lights=[...frame(place(info,80,-11,-5)),...frame(stop())]
let beam=place(76,3,1,-7),cloud=place(75,2,-48,-39)
for(let [o,sx,sy,alpha] of [[beam,.52,.68,233],[cloud,1,.58,125]]){
 write(o+4,14);write(o+16,fl(sx));write(o+28,fl(sy));write(o+40,tint(alpha),0)
}
lights.push(...frame(append(2,75496,458752,2),cloud,beam))
for(let i=1;i<10;i++)lights.push(...frame(append(3,9,3,0xffffffff,fl(1),0,0,fl(1),0,0,tint(pulse[i]),0,0,0,0xffffffff,0),...(i===9?[stop()]:[])))
lights.push(...frame(append(2,75576,458752,12),append(4,2),append(4,3)),...frame(stop()))
let encyclopedia=chars.push(append(5,magic,lights.length/2,append(...lights),0))-1
list.splice(5,0,place(encyclopedia,11,432,738,name('EfsLibrary')))
rem.unshift(append(4,11))

write(3408,list.length,append(...list));write(3488,rem.length,append(...rem))
let tab=append(...chars);write(movie+20,chars.length,tab);write(movie+52,tab)
entries['MainMenu.apt']=file.subarray(0,cur)

let path='MainMenu_geometry\\96.ru'
let mesh='c\r\n'
function tile(x,y,r,b,offset=0,t=512){
 mesh+=quad(x/1.548828125,y/1.25,r/1.548828125,b/1.25,'tc:255:255:255:255:46:1.548828125:0:0:1.25:'+offset+':'+t)
}
tile(0,0,20,75);tile(278,0,1586,75)
tile(20,0,150,8,785);tile(150,0,278,8,765);tile(20,59,150,75,785);tile(150,59,278,75,765)
tile(20,8,90,59,785);tile(218,8,278,59,765)
// Continue the unlit damask through the centre. Reuse the icon and letters as textured spans.
for(let x=90;x<218;x+=32)tile(x,8,x+32,59,835-x)
const artTex=fs.readFileSync('work/v7.tga')
let spans=''
for(let y=12;y<59;y++){
 const icon=y<40,lo=icon?131:112,hi=icon?180:199
 let start=-1,last=-1
 for(let x=lo;x<=hi+3;x++){
  const addr=18+4*((74-y)*1586+x)
  if(x<hi&&artTex[addr+1]>=(y<16?105:78)){if(start<0)start=x;last=x}
  if(start>=0&&x>last+2){
   spans+=quad((start-.4)/1.548828125,y/1.25,(last+1.4)/1.548828125,(y+1)/1.25,'tc:255:255:255:255:46:1.548828125:0:0:1.25:0:512').split('\r\n').slice(1).join('\r\n')
   start=-1
  }
 }
}
mesh+='s tc:255:255:255:255:46:1.548828125:0:0:1.25:0:512\r\n'+spans
console.log('glyph triangles',spans.split('\n').length-1)

entries[path]=Buffer.from(mesh)

const geo=(id,mesh)=>entries[lib+'_geometry\\'+id+'.ru']=Buffer.from('c\r\n'+mesh)
function ring(cx,cy,w,h,r){
 let points=[]
 for(let i=0;i<4;i++)for(let j=0;j<=4;j++){
  const t=(i+j/4)*Math.PI/2
  points.push([cx+(i===0||i===3?1:-1)*(w-r)+r*Math.cos(t),cy+(i<2?1:-1)*(h-r)+r*Math.sin(t)].map(v=>+v.toFixed(2)))
 }
 return points
}
function band(a,b,alpha){
 let m='s s:198:230:255:'+alpha+'\r\n'
 for(let i=0;i<a.length;i++){
  const j=(i+1)%a.length
  m+='t '+[...a[i],...a[j],...b[j]].join(':')+'\r\nt '+[...a[i],...b[j],...b[i]].join(':')+'\r\n'
 }
 return m
}
let halo='',prev=ring(172,54,151,43,13)
for(let [n,opacity] of [[2,42],[4,225],[6,112],[9,70],[12,44],[16,34],[22,23],[30,15],[41,11]]){
 let next=ring(172,54,151-n,43-n,Math.max(1,13-n/2))
 halo+=band(prev,next,opacity);prev=next
}
geo(278,halo)
function mist(x,y){
 let m=''
 for(let i=0;i<9;i++){
 let w=x*(1-i*.1),h=y*(1-i*.1)
 m+=quad(-w,-h,w,h,'s:204:232:255:'+(3+i))
 }
 return m
}
geo(181,mist(71,32));geo(239,mist(110,9))
geo(321,quad(4,-2,148,-1,'s:198:218:235:178')+'s s:232:244:255:235\r\nt 72:-1.5:76:-4:80:-1.5\r\nt 80:-1.5:76:1:72:-1.5\r\n')
for(let i=0;i<40;i++)for(let o of items(slot(330,i))){
 if(read(o)!=3)continue
 if(read(o+8)==11&&i<29)put(o+40,0xffffffff,0)
 if(read(o+8)==5)put(o+40,0xffffffff,0)
}

pack(entries)





