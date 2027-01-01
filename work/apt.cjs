const {big}=require('./efs.cjs'),a=big('__dagor_apt.big'),b=a['MainMenu.apt'],u=o=>b.readUInt32LE(o),f=o=>+b.readFloatLE(o).toFixed(3),arr=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)),w=(o,n)=>arr(n,i=>u(o+4*i)),str=o=>o?b.toString('latin1',o,b.indexOf(0,o)):''
module.exports={a,b,u,f,arr,w,str}
