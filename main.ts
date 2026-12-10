f=require('fs'),i=f.readdirSync('/input')[0],s=(f.readFileSync('/input/'+i)+'').replace(/\d+\n|(.)\1*/g,(m,c)=>m.length+c||''),
f.writeFileSync(`/output/${i.slice(0,-2)}out`,s)