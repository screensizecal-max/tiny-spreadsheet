import{mkdirSync as a,readdirSync as d,readFileSync as r,writeFileSync as w}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const V0={e:'#VALUE!'},D0={e:'#DIV/0!'},RF={e:'#REF!'},NM={e:'#NAME?'},NA={e:'#N/A'},NU={e:'#NUM!'},CI={e:'#CIRC!'};
const e=v=>v&&v.e,H=x=>isFinite(x)?x:NU,n=v=>typeof v=='number',s=v=>typeof v=='string',b=v=>typeof v=='boolean';
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d{1,3}(?::\$?[A-Z]\$?\d{1,3})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(x){let t=[],m,i=0;R.lastIndex=0;while(R.lastIndex<x.length&&(m=R.exec(x)))t.push(m);const o=v=>t[i]?.[5]==v,g=(a,p)=>()=>{let b=a();while(t[i]&&p.includes(t[i][5]))b=['b',t[i++][5],b,a()];return b};
const q=()=>{let y=t[i++];if(y[1])return['l',+y[1]];if(y[2])return['l',y[2].slice(1,-1).replaceAll('""','"')];
if(y[3]){let[a,c=a]=y[3].replaceAll('$','').split(':').map(y=>[y.charCodeAt(0)-64,+y.slice(1)]);return['g',{c1:Math.min(a[0],c[0]),r1:Math.min(a[1],c[1]),c2:Math.max(a[0],c[0]),r2:Math.max(a[1],c[1])},a==c]}
if(y[4]){let w=y[4].toUpperCase(),a=[];if(!o('('))return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['m',w];for(i++;!o(')');o(',')&&i++)a.push(w2());i++;return['f',w,a]}let v=w2();i++;return v};
const u=()=>(o('-')||o('+')?['n',t[i++][5],u()]:q()),pc=()=>{let a=u();for(;o('%');i++)a=['p',a];return a},w2=g(g(g(g(g(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return w2()}
function W(text){const M=new Map(),ord=[];
for(const L of text.split('\n')){if(!L)continue;let[r,s]=L.split('\t'),c=r.charCodeAt(0)&31,w=+r.slice(1),x={};
if(s[0]=='='){x.a=P(s.slice(1));ord.push(r)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M.set(w*32+c,x)}
const Y=new Set(),G=(c,r)=>{let x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(Y.has(x))return CI;return x.u??(x.u=ev(x.a)??0)};
for(const x of M.values())if(x.a){let s=new Set();(function w(n){if(n[0]=='g'){let q=n[1];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++){let y=M.get(r*32+c);if(y&&y.a)s.add(y)}}
else if(n[0]=='b'){w(n[2]);w(n[3])}else if(n[0]=='n')w(n[2]);else if(n[0]=='p')w(n[1]);else if(n[0]=='f')n[2].forEach(w)})(x.a);x.d=[...s]}
let Ts=0;for(const x of M.values())if(x.a){Ts++;x.m=Ts;let st=[...x.d],hit=0;
while(st.length){let y=st.pop();if(y==x){hit=1;break}if(y.m!=Ts){y.m=Ts;st.push(...y.d)}}
if(hit)Y.add(x)}
const NR=/^ *([+-]?(?:\d*\.?\d+|\d+\.)(?:[eE][+-]?\d+)?) *(%?) *$/;
const N=v=>n(v)?v:v==null?0:e(v)?v:b(v)?(v?1:0):((m=>m?m[1]/(m[2]?1e2:1):V0)(NR.exec(v))),T=v=>s(v)?v:v==null?'':e(v)?v:b(v)?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15),B=v=>b(v)?v:e(v)?v:v==null?false:n(v)?v!=0:((u=>({TRUE:true,FALSE:false})[u]??V0)(v.toUpperCase())),K=v=>n(v)?0:s(v)?1:2;
const O=(a,b)=>{if(a==null||b==null){if(a==b)return 0;if(a==null)a=n(b)?0:s(b)?'':false;else b=n(a)?0:s(a)?'':false}
let x=K(a),y=K(b);if(x!=y)return x<y?-1:1;
if(x==1){let q=a.toLowerCase(),w=b.toLowerCase();return q<w?-1:q>w?1:0}
return a<b?-1:a>b?1:0};
const Q=q=>q[0]=='g'?q[1]:null,C=q=>{let o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(G(c,r));return o};
const U=a=>{let o=[];for(let z of a){let q=Q(z);if(q){for(let v of C(q)){if(e(v))return v;if(n(v))o.push(v)}}else{let v=N(ev(z));if(e(v))return v;o.push(v)}}return o};
const Lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||e(x)||K(x)!=K(v))continue;let o=O(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const J=v=>e(v)?v:Math.trunc(v),Sd=(a,l)=>{if(a.length-1&&a.length-2)return V0;let t=T(ev(a[0]));if(e(t))return t;let z=a[1]?J(N(ev(a[1]))):1;if(e(z))return z;if(z<0)return V0;return l?t.slice(0,z):z==0?'':t.slice(-z)};
const Dp=(a,k)=>{if(a.length-1)return V0;let z=N(ev(a[0]));if(e(z))return z;z=Math.floor(z);if(z<61||z>2958465)return NU;let d=new Date((z-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const Fs={
SUM:a=>{let x=U(a);return e(x)?x:H(x.reduce((s,y)=>s+y,0))},
AVERAGE:a=>{let x=U(a);if(e(x))return x;if(!x.length)return D0;return H(x.reduce((s,y)=>s+y,0)/x.length)},
MIN:a=>{let x=U(a);return e(x)?x:x.length?Math.min(...x):0},
MAX:a=>{let x=U(a);return e(x)?x:x.length?Math.max(...x):0},
COUNT:a=>{let z=0;for(let x of a){let q=Q(x);if(q){for(let v of C(q))if(n(v))z++}else{let v=ev(x);if(n(v))z++;else if(b(v))z++;else if(s(v)&&!e(N(v)))z++}}return z},
IF:a=>{if(a.length-2&&a.length-3)return V0;let c=B(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length-3&&a.length-4)return V0;let v=ev(a[0]);if(e(v))return v;if(v==null)return NA;let q=Q(a[1]);if(!q)return V0;let c=J(N(ev(a[2])));if(e(c))return c;let p=a.length==4?B(ev(a[3])):true;if(e(p))return p;if(c<1)return V0;if(c>q.c2-q.c1+1)return RF;let k=Lk(v,C({...q,c2:q.c1}),p?1:0);return k<0?NA:G(q.c1+c-1,q.r1+k)},
INDEX:a=>{if(a.length-2&&a.length-3)return V0;let q=Q(a[0]);if(!q)return V0;let r=J(N(ev(a[1])));if(e(r))return r;let c=1;if(a.length==3){c=J(N(ev(a[2])));if(e(c))return c}else if(q.r1==q.r2&&q.c2>q.c1){c=r;r=1}if(r<1||c<1)return V0;if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return RF;return G(q.c1+c-1,q.r1+r-1)},
MATCH:a=>{if(a.length-2&&a.length-3)return V0;let v=ev(a[0]);if(e(v))return v;if(v==null)return NA;let q=Q(a[1]);if(!q)return V0;let t=1;if(a.length==3){t=J(N(ev(a[2])));if(e(t))return t;t=Math.sign(t)}if(q.r1!=q.r2&&q.c1!=q.c2)return NA;let k=Lk(v,C(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(let x of a){let q=Q(x);for(let v of q?C(q):[ev(x)]){let t=T(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>Sd(a,1),RIGHT:a=>Sd(a,0),LEN:a=>{if(a.length-1)return V0;let t=T(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{if(a.length-3)return V0;let p=[];for(let x of a){let z=J(N(ev(x)));if(e(z))return z;p.push(z)}if(p[0]<1900||p[0]>9999)return NU;let z=Math.floor(Date.UTC(p[0],p[1]-1,p[2])/864e5)+25569;return z<61||z>2958465?NU:z},
YEAR:a=>Dp(a,0),MONTH:a=>Dp(a,1),DAY:a=>Dp(a,2)};
function ev(z){let k=z[0];if(k=='l')return z[1];
if(k=='g')return z[2]?G(z[1].c1,z[1].r1):V0;if(k=='m')return NM;
if(k=='n'){if(z[1]=='+')return ev(z[2]);let x=N(ev(z[2]));return e(x)?x:-x||0}
if(k=='p'){let x=N(ev(z[1]));return e(x)?x:x/100}
if(k=='f'){let f=Fs[z[1]];return f?f(z[2]):NM}
let a=ev(z[2]),c=ev(z[3]),o=z[1];if(o=='&'){let q=T(a);if(e(q))return q;let w=T(c);return e(w)?w:q+w}
if('<=>'.includes(o[0])){if(e(a))return a;if(e(c))return c;let d=O(a,c);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}
let x=N(a);if(e(x))return x;let y=N(c);if(e(y))return y;
if(o=='+')return H(x+y);if(o=='-')return H(x-y);if(o=='*')return H(x*y);if(o=='/')return y==0?D0:H(x/y);
if(x==0&&y==0)return NU;if(x==0&&y<0)return D0;let p=Math.pow(x,y);return isNaN(p)?NU:H(p)}
const Yv=v=>e(v)?v.e:b(v)?(v?'TRUE':'FALSE'):s(v)?JSON.stringify(v):''+(v??0);return ord.map(x=>x+'\t'+Yv(G(x.charCodeAt(0)&31,+x.slice(1)))+'\n').join('')}
for(const id of d(I).sort()){let p=O+'/'+id;a(p,{recursive:true});w(p+'/values.txt',W(r(I+'/'+id+'/workbook.txt','utf8')))}
