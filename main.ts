import f from'fs';
const V={e:'#VALUE!'},N={e:'#N/A'},R={e:'#REF!'},M={e:'#NAME?'},U={e:'#NUM!'},D={e:'#DIV/0!'},G={e:'#CIRC!'},th=v=>{throw v};
const fn=x=>isFinite(x)?x:U,nb=v=>typeof v=='number',bl=v=>typeof v=='boolean',st=v=>typeof v=='string';
const tn=v=>nb(v)?v:v===null?0:v?.e?th(v):bl(v)?v?1:0:(m=>m&&!isNaN(+m[1])?m[3]?m[1]/100:+m[1]:th(V))(/^\s*([+-]?[\d.]+([eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v));
const tt=v=>st(v)?v:v===null?'':v?.e?th(v):bl(v)?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const tb=v=>bl(v)?v:v?.e?th(v):v===null?false:nb(v)?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??th(V);
const rk=v=>v===+v?0:st(v)?1:2;
const od=(a,b)=>{if(a?.e)throw a;if(b?.e)throw b;if(a===null)a=[0,'',false][rk(b)];if(b===null)b=[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)],O=['=<<>><=>=','&','+-','*/','^'];
const ps=s=>{const T=[];let i=0;TR.lastIndex=0;while(/\S/.test(s.slice(TR.lastIndex))){const m=TR.exec(s);if(!m)throw 0;T.push(m)}
const is=v=>T[i]&&T[i][5]==v,ex=v=>{if(!is(v))throw 0;i++};
const lv=d=>{const n=()=>d>3?un():lv(d+1);let a=n();while(O[d].includes(T[i]?.[5])){a=[5,T[i++][5],a,n()]}return a};
const pr=()=>{const t=T[i++];if(!t)throw 0;if(t[1]!==undefined)return[0,+t[1]];
if(t[2]!==undefined)return[0,t[2].slice(1,-1).replace(/""/g,'"')];
if(t[3]!==undefined){const[x,y]=t[3].replace(/\$/g,'').split(':');const a=cc(x),b=y?cc(y):a;return[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(t[4]!==undefined){const w=t[4].toUpperCase();if(is('(')){i++;const A=[];if(!is(')'))do{A.push(lv(0))}while(is(',')&&(i++,1));ex(')');return[4,w,A]}if(w=='TRUE'||w=='FALSE')return[0,w=='TRUE'];return[3,w]}
if(t[5]=='('){const e=lv(0);return ex(')'),e}throw 0};
const un=()=>{let a=is('-')||is('+')?[6,T[i++][5],un()]:pr();while(is('%')){i++;a=[7,a]}return a};
const A=lv(0);if(T[i])throw 0;return A};
let at,F;
const cv=(c,r)=>{const x=at[r<<5|c];if(!x)return null;if(!x.z)return x.v;if(x.f){x.g=1;return G}if(x.v===undefined){x.f=1;try{x.v=ev(x.a)??0}catch(e){x.v=e}x.f=0;if(x.g)x.v=G}return x.v};
const rc=n=>n[0]==2?n:null;
const cs=q=>{const o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(cv(c,r));return o};
const lk=(v,L,t)=>{let f=-1;for(const[k,x]of L.entries()){if(x===null||x?.e||rk(x)!=rk(v))continue;const o=od(x,v);if(!t){if(!o)return k}else if(t>0?o<1:o>-1)f=k;else break}return f};
const gi=a=>Math.trunc(tn(ev(a)));
const sd=(A,L)=>{const t=tt(ev(A[0])),n=gi(A[1]||[0,1]);if(n<0)throw V;return L?t.slice(0,n):n?t.slice(-n):''};
const pt=(A,k)=>{let n=Math.floor(tn(ev(A[0])));if(n<61||n>2958465)throw U;const t=new Date((n-25569)*864e5);return+t.toISOString().slice(0,10).split('-')[k]};
const bn=(o,a,b)=>{if(o=='&')return tt(a)+tt(b);if(O[0].includes(o))return eval('od(a,b)'+(o=='<>'?'!=':o=='='?'==':o)+'0');const x=tn(a),y=tn(b),p=eval('x'+(o=='^'?'**':o)+'y');return o=='/'&&y==0?th(D):o=='^'&&x==0?(y==0?U:y<0?D:fn(p)):isNaN(p)?U:fn(p)};
const EH=[n=>n[1],()=>0,n=>(n[1]-n[3]|n[2]-n[4])?th(V):cv(n[1],n[2]),()=>th(M),n=>{const g=FN[n[1]];if(!g?.[2])throw M;if(n[2].length<g[0]|n[2].length>g[1])throw V;return g[2](n[2])},n=>bn(n[1],ev(n[2]),ev(n[3])),n=>n[1]=='+'?ev(n[2]):-tn(ev(n[2]))||0,n=>tn(ev(n[1]))/100];
const ev=n=>EH[n[0]](n);
const lu=A=>{const v=ev(A[0]);if(v?.e)throw v;const q=rc(A[1]);return v===null?th(N):!q?th(V):[v,q]};
const ag=(A,k)=>{const o=[];for(const a of A){const q=rc(a);if(q){for(const v of cs(q)){if(v?.e)throw v;if(nb(v))o.push(v)}}else o.push(tn(ev(a)))}let s=k>1?(o[0]||0):0;for(const v of o)s=k<2?s+v:k==2?v<s?v:s:v>s?v:s;return k==1?(o.length?fn(s/o.length):D):k?s:fn(s)};
const FN={SUM:[0,,A=>ag(A,0)],AVERAGE:[0,,A=>ag(A,1)],MIN:[0,,A=>ag(A,2)],MAX:[0,,A=>ag(A,3)],COUNT:[0,,A=>{let n=0;for(const a of A){const q=rc(a);if(q){for(const v of cs(q))n+=nb(v);continue}let v;try{v=ev(a)}catch{v=null}if(nb(v)||bl(v))n++;else if(st(v))try{tn(v);n++}catch{}}return n}],IF:[2,3,A=>{const c=tb(ev(A[0]));return c?ev(A[1]):A[2]?ev(A[2]):false}],VLOOKUP:[3,4,A=>{const[v,q]=lu(A),c=gi(A[2]);const p=tb(ev(A[3]||[0,1]));if(c<1)throw V;if(c>q[3]-q[1]+1)throw R;const k=lk(v,cs([2,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?N:cv(q[1]+c-1,q[2]+k)}],INDEX:[2,3,A=>{const q=rc(A[0]);if(!q)throw V;let r=gi(A[1]),c=gi(A[2]||[0,1]);if(!A[2]&&q[2]==q[4]&&q[3]>q[1])c=r,r=1;if(r<1||c<1)throw V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)throw R;return cv(q[1]+c-1,q[2]+r-1)}],MATCH:[2,3,A=>{const[v,q]=lu(A);let t=gi(A[2]||[0,1]);t=Math.sign(t);if(q[2]!=q[4]&&q[1]!=q[3])throw N;const k=lk(v,cs(q),t);return k<0?N:k+1}],CONCAT:[0,,A=>{let s='';for(const a of A){const q=rc(a);for(const v of q?cs(q):[ev(a)])s+=tt(v)}return s}],LEFT:[1,2,A=>sd(A,1)],RIGHT:[1,2,A=>sd(A,0)],LEN:[1,1,A=>tt(ev(A[0])).length],DATE:[3,3,A=>{const[y,m,d]=A.map(gi);if(y<1900||y>9999)throw U;const s=Date.UTC(y,m-1,d)/864e5+25569;return isNaN(s)||s<61||s>2958465?U:s}],YEAR:[1,1,A=>pt(A,0)],MONTH:[1,1,A=>pt(A,1)],DAY:[1,1,A=>pt(A,2)]};
const{MAKEFUN_INPUT_DIR:A='/input',MAKEFUN_OUTPUT_DIR:B='/output'}=process.env;
for(const d of f.readdirSync(A)){at={};F=[];f.mkdirSync(B+'/'+d,{recursive:true});const t=f.readFileSync(A+'/'+d+'/workbook.txt','utf8');for(const line of t.split('\n'))if(line){const[q,s]=line.split('\t'),[c,r]=cc(q),z=s[0]=='=';const x={c,r,z,q};if(z)x.a=ps(s.slice(1));else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;at[r<<5|c]=x;if(z)F.push(x)}f.writeFileSync(B+'/'+d+'/values.txt',F.map(x=>x.q+'\t'+((v=>v?.e?v.e:bl(v)?v?'TRUE':'FALSE':st(v)?JSON.stringify(v):''+v)(cv(x.c,x.r)))+'\n').join(''))}
