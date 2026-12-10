f=require('fs'),p='/input/',[n]=f.readdirSync(p);f.writeFileSync('/output/'+n.slice(0,-2)+'out',`${f.readFileSync(p+n)}`.replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
