const {chromium}=require('playwright');
(async()=>{const dir=process.argv[2];const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1024,height:1024}});
p.on('console',m=>console.log('console',m.text()));p.on('pageerror',e=>console.log('err',e.message));
const names=['01_doughnut','02_apple','03_controller','04_basketball','05_teddy_bear','06_strawberry','07_alarm_clock','08_blue_gem','09_sneaker','10_cupcake'];
for(let i=0;i<names.length;i++){await p.goto('file://'+dir+'/r2.html#'+names[i]+'.png');await p.reload();await p.waitForFunction(()=>document.title==='done',null,{timeout:20000});
await p.locator('#c').screenshot({path:dir+'/one/'+String(i+1).padStart(2,'0')+'.png'});}
await b.close();})();
