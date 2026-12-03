import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const EC=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'],E=i=>{throw{e:i}},ie=v=>v&&typeof v=='object',fn=x=>Number.isFinite(x)?x:E(5),D=[0,'',false];
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function N(v){if(ie(v))throw v;if(typeof v=='number')return v;if(typeof v!='string')return v===null?0:v?1:0;let m=NR.exec(v);return m?+m[1]/(m[2]=='%'?100:1):E(1);}
function Tx(v){if(ie(v))throw v;if(typeof v=='string')return v;if(v===null)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+ +v.toPrecision(15);}
function Bl(v){if(ie(v))throw v;if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return v!==0;let u=v.toUpperCase();return u=='TRUE'?1:u=='FALSE'?0:E(1);}
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
function cp(a,b){if(ie(a))throw a;if(ie(b))throw b;if(a===null)a=D[rk(b)];if(b===null)b=D[rk(a)];let r=rk(a),s=rk(b);if(r!=s)return r<s?-1:1;if(r==1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;}
let S,J,RF;
const sp=()=>{while(S[J]==' ')J++;};
function rf(){let m=/^\$?([A-Za-z])\$?([1-9]\d{0,2})/.exec(S.slice(J));return m?[m[1].toUpperCase().charCodeAt(0)-64,+m[2],m[0].length]:0;}
const PO={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function pe(m){let a=un();for(;;){sp();let p=PO[S.slice(J,J+2)]?S.slice(J,J+2):S[J],o=PO[p];if(!o||o<m)break;J+=p.length;a=[p,a,pe(o+1)];}return a;}
function un(){sp();let t=S[J];if(t=='-'||t=='+'){J++;return['u',t,un()];}let a=pr();for(;;){sp();if(S[J]!='%')break;J++;a=['%',a];}return a;}
function pr(){sp();let c=S[J];
if(c=='"'){let m=/^"((?:[^"]|"")*)"/.exec(S.slice(J));J+=m[0].length;return['s',m[1].replaceAll('""','"')];}
if(c>='0'&&c<='9'){let m=/^\d+(?:\.\d+)?/.exec(S.slice(J));J+=m[0].length;return['n',+m[0]];}
if(/[$A-Za-z_]/.test(c)){let m=rf();if(m){J+=m[2];sp();if(S[J]==':'){J++;sp();let z=rf();J+=z[2];let a=[m[0],z[0]].sort((x,y)=>x-y),b=[m[1],z[1]].sort((x,y)=>x-y);for(let r=b[0];r<=b[1];r++)for(let k=a[0];k<=a[1];k++)RF.push((r-1)*26+k-1);return['R',a[0],b[0],a[1],b[1]];}RF.push((m[1]-1)*26+m[0]-1);return['R',m[0],m[1],m[0],m[1]];}let W=/^[A-Za-z_][A-Za-z0-9_.]*/.exec(S.slice(J))[0].toUpperCase();J+=W.length;if(W=='TRUE')return['b',true];if(W=='FALSE')return['b',false];sp();if(S[J]=='('){J++;let a=[];sp();if(S[J]!=')'){a.push(pe(1));sp();while(S[J]==','){J++;a.push(pe(1));sp();}}J++;return['f',W,a];}return['N'];}
J++;let x=pe(1);sp();J++;return x;}
let C,V,CI;
function vl(k){let c=C[k],v;if(c===undefined)return null;if(typeof c!='object')return c;if((v=V[k])!==undefined)return v;try{v=CI[k]?E(6):ev(c.a);}catch(e){v=e;}return V[k]=v===null?0:v;}
function cl(g){let o=[];for(let r=g[2];r<=g[4];r++)for(let c=g[1];c<=g[3];c++)o.push(vl((r-1)*26+c-1));return o;}
function lk(v,l,t){let f=-1;for(let i=0;i<l.length;i++){let x=l[i];if(ie(x)||typeof x!=typeof v)continue;let o=cp(x,v);if(t==0){if(!o)return i;}else if(t*o<=0)f=i;else break;}return f;}
function VQ(a){let v=ev(a[0]);if(ie(v))throw v;if(v===null)E(4);let q=a[1];if(q[0]!='R')E(1);return[v,q];}
function EA(a,f,s){for(let g of a){if(g[0]=='R')for(let v of cl(g))f(v,1);else{let v;try{v=ev(g);}catch(e){if(s)continue;throw e;}f(v,0);}}}
function nm(a){let o=[];EA(a,(v,r)=>{if(r){if(ie(v))throw v;if(typeof v=='number')o.push(v);}else o.push(N(v));});return o;}
const CK=(a,l,h)=>{if(a.length<l||a.length>h)E(1);},W=(a,i)=>Math.trunc(N(ev(a[i])));
function ev(n){let k=n[0];if(k=='n'||k=='s'||k=='b')return n[1];if(k=='R'){if(n[1]!=n[3]||n[2]!=n[4])E(1);let v=vl((n[2]-1)*26+n[1]-1);if(ie(v))throw v;return v;}if(k=='N')E(3);if(k=='u'){let v=ev(n[2]);return n[1]=='+'?v:(x=>x==0?0:-x)(N(v));}if(k=='%')return N(ev(n[1]))/100;if(k=='f')return fc(n[1],n[2]);let a=ev(n[1]),b=ev(n[2]);if(k=='&')return Tx(a)+Tx(b);let c=cp(a,b);if(PO[k]==1)return[c==0,c!=0,c<0,c>0,c<=0,c>=0][['=','<>','<','>','<=','>='].indexOf(k)];let x=N(a),y=N(b);return k=='+'?fn(x+y):k=='-'?fn(x-y):k=='*'?fn(x*y):k=='/'?y==0?E(0):fn(x/y):x==0&&y<=0?E(y==0?5:0):(p=>Number.isNaN(p)?E(5):fn(p))(Math.pow(x,y));}
function fc(f,a){
if(f=='SUM'||f=='AVERAGE'||f=='MIN'||f=='MAX'){let x=nm(a),s=0;for(let v of x)s+=v;return f=='SUM'?fn(s):f=='AVERAGE'?x.length?fn(s/x.length):E(0):f=='MIN'?x.length?Math.min(...x):0:x.length?Math.max(...x):0;}
if(f=='COUNT'){let n=0;EA(a,(v,r)=>{n+=typeof v=='number'?1:!r&&(typeof v=='boolean'||typeof v=='string'&&NR.test(v))?1:0;},1);return n;}
if(f=='IF'){CK(a,2,3);return Bl(ev(a[0]))?ev(a[1]):a.length==3?ev(a[2]):false;}
if(f=='VLOOKUP'){CK(a,3,4);let[v,q]=VQ(a),col=W(a,2),ap=a.length==4?Bl(ev(a[3])):true;if(col<1)E(1);if(col>q[3]-q[1]+1)E(2);let k=lk(v,cl(['R',q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)E(4);return vl((q[2]+k-1)*26+q[1]+col-2);}
if(f=='INDEX'){CK(a,2,3);let q=a[0];if(q[0]!='R')E(1);let row=W(a,1),col=1;if(a.length==3)col=W(a,2);else if(q[2]==q[4]&&q[3]>q[1]){col=row;row=1;}if(row<1||col<1)E(1);if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)E(2);return vl((q[2]+row-2)*26+q[1]+col-2);}
if(f=='MATCH'){CK(a,2,3);let[v,q]=VQ(a),t=1;if(a.length==3)t=Math.sign(W(a,2));if(q[2]!=q[4]&&q[1]!=q[3])E(4);let k=lk(v,cl(q),t);return k<0?E(4):k+1;}
if(f=='CONCAT'){let s='';EA(a,v=>{s+=Tx(v);});return s;}
if(f=='LEFT'||f=='RIGHT'){CK(a,1,2);let t=Tx(ev(a[0])),n=a.length==2?W(a,1):1;if(n<0)E(1);return f=='LEFT'?t.slice(0,n):n==0?'':t.slice(-n);}
if(f=='LEN'){CK(a,1,1);return Tx(ev(a[0])).length;}
if(f=='DATE'){CK(a,3,3);let y=W(a,0),m=W(a,1),d=W(a,2);if(y<1900||y>9999)E(5);let mo=y*12+m-1,yy=Math.floor(mo/12),mm=mo-yy*12+1,s=Math.round((Date.UTC(yy,mm-1,1)-Date.UTC(1899,11,30))/864e5)+d-1;if(!(s>=61)||s>2958465)E(5);return s;}
if(f=='YEAR'||f=='MONTH'||f=='DAY'){CK(a,1,1);let n=Math.floor(N(ev(a[0])));if(n<61||n>2958465)E(5);let d=new Date(Date.UTC(1899,11,30)+n*864e5);return f=='YEAR'?d.getUTCFullYear():f=='MONTH'?d.getUTCMonth()+1:d.getUTCDate();}
E(3);}
for(let id of readdirSync(I).sort()){
C=[];V=[];CI={};
let F=[];
for(let ln of readFileSync(`${I}/${id}/workbook.txt`,'utf8').split('\n')){
if(!ln)continue;
let t=ln.indexOf('\t'),ref=ln.slice(0,t),ct=ln.slice(t+1),k=(+ref.slice(1)-1)*26+ref.charCodeAt(0)-65;
if(ct[0]=='='){S=ct.slice(1);J=0;RF=[];C[k]={a:pe(1),r:RF,s:ref};F.push(k);}else C[k]=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;}
function ds(n,t,s){if(!C[n]||typeof C[n]!='object')return 0;for(let x of C[n].r){if(x===t)return 1;if(!s.has(x)){s.add(x);if(ds(x,t,s))return 1;}}return 0;}
for(let n of F)if(ds(n,n,new Set([n])))CI[n]=1;
let out='';
for(let k of F){let v=vl(k);out+=C[k].s+'\t'+(typeof v=='number'?String(v||0):typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):EC[v.e])+'\n';}
mkdirSync(`${O}/${id}`,{recursive:true});
writeFileSync(`${O}/${id}/values.txt`,out);}
