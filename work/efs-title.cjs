const fs=require('node:fs'),assert=require('node:assert/strict')
const dir='work/', t=fs.readFileSync(dir+'title.tga'), key='art\\compiledtextures\\lo\\load_w_Dagor.tga'
console.log(t.subarray(0,18))
assert.equal(t[2],2);assert.equal(t[16],32);assert.equal(t[17],8)
assert.equal(t.readUInt16LE(12),1536);assert.equal(t.readUInt16LE(14),1536)
assert.equal(t[21],0);assert.equal(t[21+384*6144],255)
const h=31+key.length,b=Buffer.alloc(h+t.length)
b.write('BIG4');b.writeUInt32LE(b.length,4);b.writeUInt32BE(1,8);b.writeUInt32BE(h-1,12);b.writeUInt32BE(h,16);b.writeUInt32BE(t.length,20);b.write(key,24);b.write('L253',h-6);t.copy(b,h)
fs.writeFileSync(dir+'_____efs_title.big',b)
