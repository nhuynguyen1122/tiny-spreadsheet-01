import*as F from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|([<>][=>]?|[-+*/^&=<>%(),]))/y,isE=v=>v&&v[0]==='#',$V='#VALUE!',$N='#NUM!',$A='#N/A',$D='#DIV/0!',$R='#REF!',$M='#NAME?',$C='#CIRC!',fl=Math.floor;
const ps=s=>{const ts=[];let m,i=0;TOK.lastIndex=0;while(TOK.lastIndex<s.length&&(m=TOK.exec(s)))ts.push(m);
const op=v=>ts[i]&&ts[i][5]===v;
const bin=(nx,ops)=>()=>{let a=nx();while(ts[i]&&ops.includes(ts[i][5]))a=['b',ts[i++][5],a,nx()];return a};
const prim=()=>{const t=ts[i++];if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const p=t[3].replaceAll('$','').split(':'),a=[p[0].charCodeAt(0)-64,+p[0].slice(1)],b=p.length===1?a:[p[1].charCodeAt(0)-64,+p[1].slice(1)];return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(t[4]){const w=t[4].toUpperCase(),A=[];if(!op('('))return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['m',w];for(i++;!op(')');op(',')&&i++)A.push(cmp());i++;return['f',w,A]}
const e=cmp();i++;return e};
const un=()=>(op('-')||op('+')?['n',ts[i++][5],un()]:prim());
const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
const cmp=bin(bin(bin(bin(bin(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp()}
function wb(text){
const cl={},fo=[],S=[],get=(c,r)=>{const x=cl[r*32+c];if(!x)return null;if(!x.f||x.v!==undefined)return x.v;if(S.includes(x)){for(const y of S.slice(S.indexOf(x)))y.z=1;return $C}S.push(x);const v=ev(x.a);S.pop();x.v=x.z?$C:v===null?0:v===undefined?$V:v;return x.v};
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r,f:s[0]==='='};
if(x.f)x.a=ps(s.slice(1));else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cl[r*32+c]=x;if(x.f)fo.push([ref,c,r])}
const N=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(isE(v))return v;if(typeof v==='boolean')return v?1:0;const m=/^\s*([+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m===null?$V:m[5]==='%'?+m[1]/100:+m[1]},
T=v=>{if(isE(v))return v;if(typeof v==='string')return v;if(v===null)return'';if(typeof v==='boolean')return v?'TRUE':'FALSE';return''+ +v.toPrecision(15)},
B=v=>{if(typeof v==='boolean')return v;if(isE(v))return v;if(v===null)return false;if(typeof v==='number')return v!==0;v=v.toUpperCase();return v==='TRUE'?true:v==='FALSE'?false:$V},
fi=x=>isFinite(x)?x:$N,
rk=v=>typeof v==='number'?0:typeof v==='string'?1:2,
ord=(a,b)=>{if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':false;if(b===null)b=typeof a==='number'?0:typeof a==='string'?'':false;const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;if(ra===1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return a<b?-1:a>b?1:0},
rc=n=>n&&n[0]==='g'?n.slice(1):null,
cf=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o},
nums=A=>{const o=[];for(const a of A){const q=rc(a);if(q){for(const v of cf(q)){if(isE(v))return v;if(typeof v==='number')o.push(v)}}else{const v=N(ev(a));if(isE(v))return v;o.push(v)}}return o},
lk=(v,L,t)=>{let f=-1;for(let k=0;k<L.length;k++){const x=L[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f},
W=a=>{const v=N(ev(a));return isE(v)?v:Math.trunc(v)},
sm=x=>x.reduce((s,y)=>s+y,0),
ag=(A,k)=>{const x=nums(A);if(isE(x))return x;if(k===0)return fi(sm(x));if(k===1)return x.length?fi(sm(x)/x.length):$D;return x.length?(k===2?Math.min(...x):Math.max(...x)):0},
fmt=v=>isE(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v===null?'0':String(v),
sd=(A,l)=>{const t=T(ev(A[0]));if(isE(t))return t;const n=A.length===2?W(A[1]):1;if(isE(n))return n;if(n<0)return $V;return l?t.slice(0,n):n===0?'':t.slice(-n)},
pt=(A,k)=>{let n=N(ev(A[0]));if(isE(n))return n;n=fl(n);if(n<61||n>2958465)return $N;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const FN={
SUM:A=>ag(A,0),AVERAGE:A=>ag(A,1),MIN:A=>ag(A,2),MAX:A=>ag(A,3),
COUNT:A=>{let n=0;for(const a of A){const q=rc(a);if(q){for(const v of cf(q))if(typeof v==='number')n++;continue}const v=ev(a);if(typeof v==='number')n++;else{const z=N(v);if(!isE(z)&&v!==null)n++}}return n},
IF:A=>{const c=B(ev(A[0]));if(isE(c))return c;return c?ev(A[1]):A.length===3?ev(A[2]):false},
VLOOKUP:A=>{const v=ev(A[0]);if(isE(v))return v;if(v===null)return $A;const q=rc(A[1]);if(!q)return $V;const col=W(A[2]);if(isE(col))return col;const ap=A.length===4?B(ev(A[3])):true;if(isE(ap))return ap;if(col<1)return $V;if(col>q[2]-q[0]+1)return $R;const k=lk(v,cf([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?$A:get(q[0]+col-1,q[1]+k)},
INDEX:A=>{const q=rc(A[0]);if(!q)return $V;let row=W(A[1]);if(isE(row))return row;let col=1;if(A.length===3){col=W(A[2]);if(isE(col))return col}else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1)return $V;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return $R;return get(q[0]+col-1,q[1]+row-1)},
MATCH:A=>{const v=ev(A[0]);if(isE(v))return v;if(v===null)return $A;const q=rc(A[1]);if(!q)return $V;let t=1;if(A.length===3){t=W(A[2]);if(isE(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return $A;const k=lk(v,cf(q),t);return k<0?$A:k+1},
CONCAT:A=>{let s='';for(const a of A){const q=rc(a);for(const v of q?cf(q):[ev(a)]){const t=T(v);if(isE(t))return t;s+=t}}return s},
LEFT:A=>sd(A,1),RIGHT:A=>sd(A,0),
LEN:A=>{const t=T(ev(A[0]));return isE(t)?t:t.length},
DATE:A=>{const y=W(A[0]),m=W(A[1]),d=W(A[2]);if(isE(y))return y;if(isE(m))return m;if(isE(d))return d;if(y<1900||y>9999)return $N;const s=Date.UTC(y,m-1,d)/864e5+25569;return s<61||s>2958465?$N:s},
YEAR:A=>pt(A,0),MONTH:A=>pt(A,1),DAY:A=>pt(A,2)};
function bin(op,a,b){if(op==='&'){const s=T(a);if(isE(s))return s;const t=T(b);return isE(t)?t:s+t}
if('=<>'.includes(op[0])){if(isE(a))return a;if(isE(b))return b;const o=ord(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
const x=N(a);if(isE(x))return x;const y=N(b);if(isE(y))return y;
if(op==='+')return fi(x+y);if(op==='-')return fi(x-y);if(op==='*')return fi(x*y);
if(op==='/')return y===0?$D:fi(x/y);
if(x===0&&y===0)return $N;if(x===0&&y<0)return $D;const p=Math.pow(x,y);return p!==p?$N:fi(p)}
const ev=n=>{if(!n)return $V;switch(n[0]){case 'l':return n[1];case 'g':return n[1]===n[3]&&n[2]===n[4]?get(n[1],n[2]):$V;case 'm':return $M;
case 'n':{const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return isE(x)?x:-x||0}
case 'p':{const x=N(ev(n[1]));return isE(x)?x:x/100}
case 'f':{const f=FN[n[1]];return f===undefined?$M:f(n[2])}
case 'b':return bin(n[1],ev(n[2]),ev(n[3]))}}
return fo.map(([ref,c,r])=>`${ref}\t${fmt(get(c,r))}\n`).join('')}
for(const id of F.readdirSync(I)){F.mkdirSync(O+'/'+id,{recursive:true});F.writeFileSync(O+'/'+id+'/values.txt',wb(F.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
