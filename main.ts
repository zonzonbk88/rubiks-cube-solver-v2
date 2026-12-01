import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';import{join}from'node:path';
const q=s=>[...s].map(c=>parseInt(c,12)),dd=s=>{let r=[];for(let i=0;i<s.length;i+=2)r.push(+s.slice(i,i+2));return r};
const A=q("301245674120756315230467012356740263415701374526"),B=q("000000002001100212002100000000000120021000120021"),C=q("3012456789ab8123b56749a00923486715ab0123567489ab01a34597826b012b456a8937"),D=q("000000000000000000000000010001001100000000000000000000000000000100010011");
const V=[];for(let x=0;x<6;x++){let a=[0,1,2,3,4,5,6,7],b=[0,0,0,0,0,0,0,0],c=[0,1,2,3,4,5,6,7,8,9,10,11],e=[0,0,0,0,0,0,0,0,0,0,0,0];for(let y=0;y<3;y++){let f=[],g=[],h=[],j=[];for(let i=0;i<8;i++){let k=A[x*8+i];f[i]=a[k];g[i]=(b[k]+B[x*8+i])%3}for(let i=0;i<12;i++){let k=C[x*12+i];h[i]=c[k];j[i]=(e[k]+D[x*12+i])%2}a=f;b=g;c=h;e=j;V.push({cp:a.slice(),co:b.slice(),ep:c.slice(),eo:e.slice()})}}
function M(s,m){let v=V[m],a=[],b=[],c=[],e=[];for(let i=0;i<8;i++){let j=v.cp[i];a[i]=s.cp[j];b[i]=(s.co[j]+v.co[i])%3}for(let i=0;i<12;i++){let j=v.ep[i];c[i]=s.ep[j];e[i]=(s.eo[j]+v.eo[i])%2}return{cp:a,co:b,ep:c,eo:e}}
const cf=dd("080920061838003647024511292615274424335342351751"),ef=dd("051007190337014632162825304334522312214150394814"),K="URFUFLULBUBRDFRDLFDBLDRB",L="URUFULUBDRDFDLDBFRFLBLBR";
function P(s){let a=[],b=[],c=[],e=[];for(let i=0;i<8;i++){let o=0;for(;o<3;o++)if(s[cf[i*3+o]]==='U'||s[cf[i*3+o]]==='D')break;b[i]=o;let x=s[cf[i*3+(o+1)%3]],y=s[cf[i*3+(o+2)%3]];for(let j=0;j<8;j++)if(K[j*3+1]===x&&K[j*3+2]===y){a[i]=j;break}}for(let i=0;i<12;i++)for(let j=0;j<12;j++){if(s[ef[i*2]]===L[j*2]&&s[ef[i*2+1]]===L[j*2+1]){c[i]=j;e[i]=0;break}if(s[ef[i*2]]===L[j*2+1]&&s[ef[i*2+1]]===L[j*2]){c[i]=j;e[i]=1;break}}return{cp:a,co:b,ep:c,eo:e}}
function J(s){let a=[],b=[],c=[],e=[];for(let i=0;i<8;i++){a[s.cp[i]]=i;b[s.cp[i]]=(3-s.co[i])%3}for(let i=0;i<12;i++){c[s.ep[i]]=i;e[s.ep[i]]=s.eo[i]}return{cp:a,co:b,ep:c,eo:e}}
const N=[];for(let n=0;n<=12;n++){N[n]=[];for(let k=0;k<=4;k++)N[n][k]=k===0?1:n===0?0:N[n-1][k]+(N[n-1][k-1]||0)}
function w(c){let t=0;for(let i=0;i<7;i++)t=t*3+c[i];return t}
function v(o){let f=0;for(let i=0;i<11;i++)f=f*2+o[i];return f}
function l(p){let x=0,j=0;for(let i=0;i<12;i++)if(p[i]>=8){x+=i<j+1?0:N[i][j+1];j++}return x}
function k(p){let x=0;for(let i=0;i<p.length;i++){let c=0;for(let j=i+1;j<p.length;j++)if(p[j]<p[i])c++;x=x*(p.length-i)+c}return x}
function u(x,n){let a=[];for(let i=0;i<n;i++)a.push(i);let p=[],f=[1,1,2,6,24,120,720,5040,40320];for(let i=0;i<n;i++){let g=f[n-1-i],j=(x/g)|0;x-=j*g;p.push(a.splice(j,1)[0])}return p}
const Z=l([0,1,2,3,4,5,6,7,8,9,10,11]);
function T(z,r,o,m){let t=new Uint16Array(z*m.length);for(let c=0;c<z;c++){let s=r(c);for(let i=0;i<m.length;i++)t[c*m.length+i]=o(M(s,m[i]))}return t}
const H=[...Array(18).keys()],G=[0,1,2,9,10,11,4,7,13,16];
const t=T(2187,c=>{let o=[0,0,0,0,0,0,0,0],s=0;for(let i=6;i>=0;i--){o[i]=c%3;c=(c/3)|0;s+=o[i]}o[7]=(3-s%3)%3;return{cp:[0,1,2,3,4,5,6,7],co:o,ep:[0,1,2,3,4,5,6,7,8,9,10,11],eo:[0,0,0,0,0,0,0,0,0,0,0,0]}},s=>w(s.co),H),f=T(2048,c=>{let o=[0,0,0,0,0,0,0,0,0,0,0,0],s=0;for(let i=10;i>=0;i--){o[i]=c%2;c=(c/2)|0;s+=o[i]}o[11]=s%2;return{cp:[0,1,2,3,4,5,6,7],co:[0,0,0,0,0,0,0,0],ep:[0,1,2,3,4,5,6,7,8,9,10,11],eo:o}},s=>v(s.eo),H),s=T(495,c=>{let p=[];for(let j=3;j>=0;j--){let i=11;while(i>=0&&(i<j+1?0:N[i][j+1])>c)i--;c-=i<j+1?0:N[i][j+1];p.push(i)}p.reverse();let e=new Array(12),a=0,b=0;for(let i=0;i<12;i++)e[i]=p.includes(i)?8+a++:b++;return{cp:[0,1,2,3,4,5,6,7],co:[0,0,0,0,0,0,0,0],ep:e,eo:[0,0,0,0,0,0,0,0,0,0,0,0]}},s=>l(s.ep),H),c=T(40320,x=>({cp:u(x,8),co:[0,0,0,0,0,0,0,0],ep:[0,1,2,3,4,5,6,7,8,9,10,11],eo:[0,0,0,0,0,0,0,0,0,0,0,0]}),s=>k(s.cp),G),e=T(40320,x=>({cp:[0,1,2,3,4,5,6,7],co:[0,0,0,0,0,0,0,0],ep:[...u(x,8),8,9,10,11],eo:[0,0,0,0,0,0,0,0,0,0,0,0]}),s=>k(s.ep.slice(0,8)),G),y=T(24,x=>({cp:[0,1,2,3,4,5,6,7],co:[0,0,0,0,0,0,0,0],ep:[0,1,2,3,4,5,6,7,...u(x,4).map(v=>v+8)],eo:[0,0,0,0,0,0,0,0,0,0,0,0]}),s=>k(s.ep.slice(8).map(v=>v-8)),G);
function Y(a,b,c,d,m,e,f){let g=new Uint8Array(a*b).fill(255),h=new Int32Array(a*b),i=0,j=0,k=e*b+f;g[k]=0;h[j++]=k;let n=m.length;while(i<j){let o=h[i++],p=(o/b)|0,r=o-p*b,s=g[o]+1;for(let x=0;x<n;x++){let z=c[p*n+x]*b+d[r*n+x];if(g[z]===255){g[z]=s;h[j++]=z}}}return g}
const TA=Y(495,2187,s,t,H,Z,0),TB=Y(495,2048,s,f,H,Z,0),TC=Y(40320,24,c,y,G,0,0),TD=Y(40320,24,e,y,G,0,0);
const EA={a:1},EP={b:1};let n=0,b=0,p=0;const r1=new Int32Array(40),r2=new Int32Array(40);let g=null,h=99,R=null,W=false,S=null,F=false,X=false;const OP=f=>(f+3)%6;
function sy(s){let t=[];for(let m of s){let f=(m/3)|0,w=(m%3)+1;if(t.length&&t[t.length-1][0]===f){let u=(t[t.length-1][1]+w)%4;t.pop();if(u)t.push([f,u])}else t.push([f,w])}return t.map(([f,w])=>f*3+w-1)}
function iv(s){let o=[];for(let i=s.length-1;i>=0;i--){let m=s[i],p=m%3;o.push(m-p+(p===0?2:p===2?0:1))}return o}
function mb(s,r){return s.map(m=>r.indexOf('URFDLB'[(m/3)|0])*3+m%3)}
function rs(a,b){let s=[];for(let i=0;i<a;i++)s.push(r1[i]);for(let i=0;i<b;i++)s.push(r2[i]);s=sy(s);if(W)s=iv(s);s=mb(s,R);if(s.length<h){g=s;h=s.length}}
function D2(d,A,B,C,F,P){if(d===0)return A===0&&B===0&&C===0;if(Math.max(TC[A*24+C],TD[B*24+C])>d)return false;if(++n>b)throw EA;if(n>p)throw EP;for(let i=0;i<10;i++){let m=G[i],x=(m/3)|0;if(x===F)continue;if(F>=0&&x===OP(F)&&x<F)continue;r2[P]=m;if(D2(d-1,c[A*10+i],e[B*10+i],y[C*10+i],x,P+1))return true}return false}
function SP(s,a,m,o){let A=k(s.cp),B=k(s.ep.slice(0,8)),C=k(s.ep.slice(8).map(v=>v-8)),lb=Math.max(TC[A*24+C],TD[B*24+C]);p=n+o;try{for(let d=lb;d<=m;d++)if(D2(d,A,B,C,-1,0)){rs(a,d);return true}}catch(e){if(e!==EP)throw e}return false}
function D1(j,u,v,w,x,y){if(X)return;if(j===0){if(u===0&&v===0&&w===Z){let s=S;for(let i=0;i<y;i++)s=M(s,r1[i]);let o=h===99?26:h-y-1;if(o>=0&&SP(s,y,o,F?50000:200000)&&F)X=true}return}if(Math.max(TA[w*2187+u],TB[w*2048+v])>j)return;if(++n>b)throw EA;for(let m=0;m<18;m++){let g=(m/3)|0;if(g===x)continue;if(x>=0&&g===OP(x)&&g<x)continue;r1[y]=m;D1(j-1,t[u*18+m],f[v*18+m],s[w*18+m],g,y+1);if(X)return}}
function SV(s){S=s;let a=w(s.co),b=v(s.eo),c=l(s.ep),d=Math.max(TA[c*2187+a],TB[c*2048+b]);try{F=true;for(let e=d;e<=13&&g===null;e++){X=false;D1(e,a,b,c,-1,0)}if(g===null)return;F=false;X=false;for(let e=d;e<h&&e<=13;e++)D1(e,a,b,c,-1,0)}catch(e){if(e!==EA)throw e}}
const RT=["URFDLB","FRDBLU","RDFLUB"];
function PF(s,r){let o='';for(let c of s)o+=r['URFDLB'.indexOf(c)];return o}
function BP(r,cm,em){let p=new Array(54);for(let f=0;f<6;f++)p[f*9+4]='URFDLB'.indexOf(r[f])*9+4;for(let i=0;i<8;i++)for(let k=0;k<3;k++){let o=cf[i*3+k],g=r[(o/9)|0],z=cm[i];for(let j=0;j<3;j++)if('URFDLB'[(cf[z*3+j]/9)|0]===g)p[o]=cf[z*3+j]}for(let i=0;i<12;i++)for(let k=0;k<2;k++){let o=ef[i*2+k],g=r[(o/9)|0],z=em[i];for(let j=0;j<2;j++)if('URFDLB'[(ef[z*2+j]/9)|0]===g)p[o]=ef[z*2+j]}return p}
function RP(s,p){let o=new Array(54);for(let i=0;i<54;i++)o[p[i]]=s[i];return o.join('')}
function CS(s,r,p){return RP(PF(s,r),p)}
const P1=BP(RT[1],q("45107623"),q("8591b7a34620")),P2=BP(RT[2],q("40375126"),q("480b692a5137"));
function CT(s,B){n=0;g=null;h=99;let v=0;const CP=[1200000,800000,400000,300000,200000,100000];for(let r=0;r<3;r++){let o=RT[r],u=r===0?P(s):P(CS(s,o,r===1?P1:P2));for(let w of[false,true]){R=o;W=w;b=Math.min(B,n+CP[v]);SV(w?J(u):u);v++;if(h<=14)return g;if(n>=B)return g}}return g}
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',NM=['U','R','F','D','L','B'];
function mn(m){return NM[(m/3)|0]+['','2',"'"][m%3]}
for(let id of readdirSync(I).sort()){let f=readFileSync(join(I,id,'cube.txt'),'utf8').trim(),s=CT(f,3000000);mkdirSync(join(O,id),{recursive:true});writeFileSync(join(O,id,'solution.txt'),(s?s.map(mn).join(' '):'')+'\n')}
