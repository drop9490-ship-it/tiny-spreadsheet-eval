import fs from"node:fs"
const E=e=>({e}),F=Math.floor,VE=E("#VALUE!"),NE=E("#N/A"),RE=E("#REF!"),UE=E("#NUM!"),DE=E("#DIV/0!"),CE=E("#CIRC!"),ME=E("#NAME?"),T=e=>{throw e},G=r=>{try{return cv(r)}catch{}},BL=v=>typeof v=="number"?0:typeof v=="string"?"":!1,RK=v=>typeof v=="number"?0:typeof v=="string"?1:2,AR=(g,a,b)=>{if(g.length<a||g.length>b)throw VE},CS=a=>co(a)||T(VE)
const tn=v=>{if(typeof v=="number")return v;if(typeof v=="boolean")return v?1:0;if(v===undefined)return 0;let s=v.trim(),p=s.at(-1)=="%";if(p)s=s.slice(0,-1).trim();return/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s)?Number(s)/(p?100:1):T(VE)}
const tt=v=>typeof v=="string"?v:v===undefined?"":typeof v=="boolean"?v?"TRUE":"FALSE":""+ +v.toPrecision(15)
const tb=v=>{if(typeof v=="boolean")return v;if(typeof v=="number")return v!==0;if(v===undefined)return!1;let s=v.toLowerCase();return s=="true"?!0:s=="false"?!1:T(VE)}
const ti=v=>Math.trunc(tn(v))
function cmp(a,b){if(a===undefined)a=BL(b);if(b===undefined)b=BL(a);let x=RK(a),y=RK(b);if(x!=y)return x<y?-1:1;if(typeof a=="number")return a<b?-1:a>b?1:0;if(typeof a=="string"){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return a==b?0:a?1:-1}
function lk(v,w,t){let b=-1;for(let i=0;i<w.length;i++){let x=w[i];if(x==null||typeof x!==typeof v)continue;let c=cmp(x,v);if(!c&&!t)return i;if(t){if(t*c>0)break;b=i}}return b}
let s,p,cells,memo,cyc,rs
const sk=()=>{while(s[p]==" ")p++}
const OPS=[["<>",0],["<=",0],[">=",0],["=",0],["<",0],[">",0],["&",1],["+",2],["-",2],["*",3],["/",3],["^",4]]
function P(l){let a=Pu();for(;;){sk();let o=OPS.find(o=>s.startsWith(o[0],p));if(!o||o[1]<l)break;p+=o[0].length;a=[6,o[0],a,P(o[1]+1)]}return a}
function Pu(){sk();let c=s[p];if(c=="-"||c=="+"){p++;return[8,c,Pu()]}let a=Pp();for(sk();s[p]=="%";sk()){p++;a=[8,"%",a]}return a}
function RR(){let m=s.slice(p).match(/^\$?([A-Za-z]+)\$?(\d*)/);p+=m[0].length;return m}
function Pp(){sk();let c=s[p];if(c=="("){p++;let a=P(0);p+=s[p]==")";return a}if(c=='"'){p++;let e=s.indexOf('"',p),t=s.slice(p,e);p=e+1;return[1,t]}let m=s.slice(p).match(/^\d+\.?\d*|^\.\d+/);if(m){p+=m[0].length;return[0,+m[0]]}m=RR();let n=m[1].toUpperCase(),d=m[2];if(s[p]=="("){p++;let g=[];sk();if(s[p]!=")"){for(;;){g.push(P(0));sk();if(s[p]!=",")break;p++}}p+=s[p]==")";return[7,n,g]}if(n.length==1&&d){let r=n+ +d;sk();if(s[p]==":"){p++;sk();let q=RR(),r2=q[1].toUpperCase()+ +q[2];co([5,r,r2]).forEach(x=>rs.add(x));return[5,r,r2]}rs.add(r);return[4,r]}if((n=="TRUE"||n=="FALSE")&&!d)return[2,n=="TRUE"];return[3]}
function co(a){if(a[0]==4){let o=[a[1]];return o.r=o.c=1,o}if(a[0]==5){let x=a[1],y=a[2],c1=x.charCodeAt(),c2=y.charCodeAt(),r1=+x.slice(1),r2=+y.slice(1),o=[],A=r1<r2?r1:r2,B=r1<r2?r2:r1,C=c1<c2?c1:c2,D=c1<c2?c2:c1;for(let r=A;r<=B;r++)for(let c=C;c<=D;c++)o.push(String.fromCharCode(c)+r);return o.r=B-A+1,o.c=D-C+1,o}return null}
function cv(r){let c=cells.get(r);if(!c)return;if(!("a"in c))return c.v;if(cyc.has(r))throw CE;let v;if(memo.has(r))v=memo.get(r);else{try{v=ev(c.a)}catch(e){v=e}memo.set(r,v)}if(v&&v.e)throw v;return v}
function ev(n){switch(n[0]){case 0:case 1:case 2:return n[1];case 3:throw ME;case 4:return cv(n[1]);case 5:throw VE;case 8:{let v=ev(n[2]);return n[1]=="+"?v:n[1]=="-"?-tn(v)||0:tn(v)/100}case 6:return bi(n);case 7:return fn(n)}}
function bi(n){let o=n[1],l=ev(n[2]),r=ev(n[3]);if(o=="&")return tt(l)+tt(r);if("=<>".includes(o[0])){let c=cmp(l,r);return{"=":c==0,"<>":c!=0,"<":c<0,">":c>0,"<=":c<=0,">=":c>=0}[o]}let a=tn(l),b=tn(r),x=o=="+"?a+b:o=="-"?a-b:o=="*"?a*b:o=="/"?b?a/b:T(DE):!a&&!b?T(UE):!a&&b<0?T(DE):a**b;return!isFinite(x)?T(UE):x}
function fn(n){let m=n[1],g=n[2]
if(["SUM","AVERAGE","MIN","MAX"].includes(m)){AR(g,1,999);let t=0,k=0,q=1/0,w=-1/0;for(let a of g){let cs=co(a);if(cs){for(let r of cs){let v=cv(r);if(typeof v=="number"){t+=v;k++;q=v<q?v:q;w=v>w?v:w}}}else{let x=tn(ev(a));t+=x;k++;q=x<q?x:q;w=x>w?x:w}}if(!isFinite(t))throw UE;if(m=="SUM")return t||0;if(m=="AVERAGE")return k?t/k:T(DE);if(m=="MIN")return k?q:0;return k?w:0}
if(m=="COUNT"){AR(g,1,999);let k=0;for(let a of g){let cs=co(a);if(cs){for(let r of cs){try{if(typeof cv(r)=="number")k++}catch{}}}else{try{let v=ev(a);if(typeof v=="string"){tn(v);k++}else if(v!==undefined)k++}catch{}}}return k}
if(m=="IF"){AR(g,2,3);let b=tb(ev(g[0]));return b?ev(g[1]):g.length>2?ev(g[2]):!1}
if(m=="VLOOKUP"){AR(g,3,4);let v=ev(g[0]);if(v==null)throw NE;let cs=CS(g[1]),cl=ti(ev(g[2])),ap=g.length>3?tb(ev(g[3])):!0;if(cl<1)throw VE;if(cl>cs.c)throw RE;let ix=lk(v,cs.filter((_,i)=>!(i%cs.c)).map(G),ap?1:0);if(ix<0)throw NE;return cv(cs[ix*cs.c+cl-1])}
if(m=="INDEX"){AR(g,2,3);let cs=CS(g[0]),rw,cl;if(g.length==2){let x=ti(ev(g[1]));if(cs.r==1&&cs.c>1)rw=1,cl=x;else rw=x,cl=1}else{rw=ti(ev(g[1]));cl=ti(ev(g[2]))}if(rw<1||cl<1)throw VE;if(rw>cs.r||cl>cs.c)throw RE;return cv(cs[(rw-1)*cs.c+cl-1])}
if(m=="MATCH"){AR(g,2,3);let v=ev(g[0]);if(v==null)throw NE;let cs=CS(g[1]),t=1;if(g.length>2){let x=ti(ev(g[2]));t=Math.sign(x)}if(cs.r>1&&cs.c>1)throw NE;let ix=lk(v,cs.map(G),t);return ix<0?T(NE):ix+1}
if(m=="CONCAT"){AR(g,1,999);let o="";for(let a of g){let cs=co(a);if(cs){for(let r of cs)o+=tt(cv(r))}else o+=tt(ev(a))}return o}
if(m=="LEFT"||m=="RIGHT"){AR(g,1,2);let t=tt(ev(g[0])),q=1;if(g.length>1)q=ti(ev(g[1]));if(q<0)throw VE;return m=="LEFT"?t.slice(0,q):t.slice(-q||1/0)}
if(m=="LEN"){AR(g,1,1);return tt(ev(g[0])).length}
if(m=="DATE"){AR(g,3,3);let y=ti(ev(g[0])),mo=ti(ev(g[1])),d=ti(ev(g[2]));if(y<1900||y>9999)throw UE;let x=F(Date.UTC(y,mo-1,1)/864e5)+d-1+25569;if(x<61||x>2958465)throw UE;return x}
if(m=="YEAR"||m=="MONTH"||m=="DAY"){AR(g,1,1);let x=F(tn(ev(g[0])));if(x<61||x>2958465)throw UE;let dt=new Date((x-25569)*864e5);return m=="YEAR"?dt.getUTCFullYear():m=="MONTH"?dt.getUTCMonth()+1:dt.getUTCDate()}
throw ME}
const fmt=v=>v==null?"0":typeof v=="number"?""+v:typeof v=="string"?JSON.stringify(v):typeof v=="boolean"?v?"TRUE":"FALSE":v.e
const I=process.env.MAKEFUN_INPUT_DIR||"/input",O=process.env.MAKEFUN_OUTPUT_DIR||"/output"
for(let id of fs.readdirSync(I).sort()){let L=fs.readFileSync(I+"/"+id+"/workbook.txt","utf8").split("\n");cells=new Map;memo=new Map;cyc=new Set;let ord=[];for(let l of L){if(!l)continue;let[r,c]=l.split("\t");ord.push(r);let o=c[0]=="="?{f:c.slice(1)}:c[0]=="'"?{v:c.slice(1)}:c=="TRUE"?{v:!0}:c=="FALSE"?{v:!1}:/^-?\d*\.?\d+$/.test(c)?{v:+c}:{v:c};cells.set(r,o)}let rm=new Map;for(let[r,c]of cells)if("f"in c){s=c.f;p=0;rs=new Set;c.a=P(0);rm.set(r,rs)}for(let r of rm.keys()){let st=[...rm.get(r)],seen=new Set;for(let x;st.length;){x=st.pop();if(x==r){cyc.add(r);break}if(!seen.has(x)&&rm.has(x)){seen.add(x);st.push(...rm.get(x))}}}let out=[];for(let r of ord){let c=cells.get(r);if("f"in c){let v;try{v=cv(r)}catch(e){v=e}out.push(r+"\t"+fmt(v))}}fs.mkdirSync(O+"/"+id,{recursive:!0});fs.writeFileSync(O+"/"+id+"/values.txt",out.join("\n")+(out[0]?"\n":""))}
