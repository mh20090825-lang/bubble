// node render/render_real.js  -> renders real/NNN.jpg (accounts 2 & 3 "natural photo" test) and s2/aX_K.jpg (per-account slide 2)
// Usage: node render/render_real.js [real|s2|all] [START END]
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'..');
const caps=fs.readFileSync(ROOT+'/captions.txt','utf8').split('\n').map(s=>s.trim()).filter(Boolean);
const bg=n=>n==='base'?'../base.png':`../bg/v${n}.png`;
const acct=n=>((n>=61&&n<=90)||(n>=151&&n<=180))?2:((n>=31&&n<=60)||(n>=121&&n<=150))?3:1;
// Account 2: white TikTok-style box text, A3: plain outlined text lower on the photo. Different texture photos per account.
const BG={2:['base','02','04','06','08','10'],3:['01','03','05','07','09','base']};
function realJob(n){const a=acct(n),list=BG[a];let s=n*2654435761>>>0;const r=()=>(s=(s*1664525+1013904223)>>>0)/4294967296;
  return {bg:bg(list[n%list.length]),rot:Math.floor(r()*4),flip:r()<0.5,zoom:1.15+r()*0.35,ox:(r()-0.5)*120,oy:(r()-0.5)*120,
    sat:a===2?0.8:0.7,con:0.95,bri:a===2?1.0:0.97,grain:a===2?16:22,seed:n,caption:caps[n-1],box:a===2,size:a===2?56:60,ty:a===2?300:700};}
const S2={
 a1:{lines:[["Pause: soft pop",null],["Like: double pop",null],["Comment: weird pop","alien"],["Follow: LOUD POP","boom"]],bgs:['01','03','09'],sat:1,grain:0},
 a2:{lines:[["Stop here: tiny pop",null],["Save: squeaky pop",null],["Share: big pop",null],["Follow: MEGA POP","boom"]],bgs:['02','06','10'],sat:0.85,grain:14},
 a3:{lines:[["Freeze: quiet pop",null],["Like: triple pop",null],["Comment: crunchy pop","alien"],["Follow: GIANT POP","boom"]],bgs:['05','07','base'],sat:0.75,grain:20}};
(async()=>{const mode=process.argv[2]||'all',st=+process.argv[3]||1,en=+process.argv[4]||180;
 const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1024,height:1024}});
 p.on('pageerror',e=>console.log('err',e.message));await p.goto('file://'+ROOT+'/render/real.html');
 const save=(f,d)=>{fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,Buffer.from(d.split(',')[1],'base64'));console.log('wrote',path.relative(ROOT,f));};
 if(mode!=='s2')for(let n=st;n<=en;n++){if(acct(n)===1)continue;save(`${ROOT}/real/${String(n).padStart(3,'0')}.jpg`,await p.evaluate(j=>draw(j),realJob(n)));}
 if(mode!=='real')for(const [k,v] of Object.entries(S2))for(let i=0;i<v.bgs.length;i++){
   save(`${ROOT}/s2/${k}_${i+1}.jpg`,await p.evaluate(j=>draw(j),{bg:bg(v.bgs[i]),rot:i,zoom:1.1,sat:v.sat,grain:v.grain,seed:i+7,lines:v.lines,boom:'../one/src/boom.png',alien:'../one/src/alien.png',size:72}));}
 await b.close();})();
