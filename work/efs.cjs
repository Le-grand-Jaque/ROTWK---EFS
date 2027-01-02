const fs=require('fs'),p=require('path'),d=process.env.EFS_MOD || 'mod'
function big(f){let b=fs.readFileSync(p.resolve(d,f)),a={},i=16;for(let j=0;j<b.readUInt32BE(8);j++){let o=b.readUInt32BE(i),l=b.readUInt32BE(i+4),z=b.indexOf(0,i+8),n=b.toString('latin1',i+8,z);i=z+1;a[n]=b.subarray(o,o+l)}return a}
module.exports={big,d}
