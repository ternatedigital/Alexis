
const W=1080,H=2388,TAU=Math.PI*2,B='#3df59a',V='#d5e2dc',T='#ffc14d',T_='#17a86a',R_='#ff3b4e',TX='#e3ece8',MU='#6f827a',F='"DejaVu Sans Mono","Noto Sans Mono CJK JP",monospace';
let x;const cv=document.getElementById('c'),CX0=cv.getContext('2d');x=CX0;let s=11;const R=()=>(s=(s*16807)%2147483647)/2147483647;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const spr=col=>{const c=mk(128,128),g=c.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'#fff');r.addColorStop(.1,col);r.addColorStop(.3,col+'44');r.addColorStop(1,col+'00');g.fillStyle=r;g.fillRect(0,0,128,128);return c};
const SP={};for(const c of[B,V,T,R_])SP[c]=spr(c);
const dot=(a,b,r,c,al=1)=>{x.globalAlpha=al;x.drawImage(SP[c],a-r,b-r,2*r,2*r);x.globalAlpha=1};
const txt=(t,a,b,z,c,al='left',w=400,f=F)=>{x.font=`${w} ${z}px ${f}`;x.textAlign=al;x.fillStyle=c;x.fillText(t,a,b)};
const rr=(a,b,w,h,r)=>{x.beginPath();x.roundRect(a,b,w,h,r)};
const GX=540,T0=.14;let GY=528,GR=404,L0=0,FL=0,FY=204;const FX=40,FW=1000,FH=570,LT=80,LB=-58;
const v3=([lo,la])=>{lo*=Math.PI/180;la*=Math.PI/180;return[Math.cos(la)*Math.sin(lo),Math.sin(la),Math.cos(la)*Math.cos(lo)]};
const pr=(v,r=1)=>{if(FL)return{x:FX+(Math.atan2(v[0],v[2])/TAU+.5)*FW,y:FY+(LT-Math.asin(v[1])*180/Math.PI)/(LT-LB)*FH,vis:true,z:1};const c=Math.cos(L0),n=Math.sin(L0),X=v[0]*c-v[2]*n,Z=v[2]*c+v[0]*n,Y=v[1]*Math.cos(T0)-Z*Math.sin(T0),z=v[1]*Math.sin(T0)+Z*Math.cos(T0);const a=X*r,b=Y*r;return{x:GX+a*GR,y:GY-b*GR,vis:z>0||a*a+b*b>1.003,z:z}};
const CT={NYC:[-74,41],LAX:[-118,34],SAO:[-47,-23],LON:[0,51.500],FRA:[9,50],JNB:[28,-26],DXB:[55,25],BOM:[73,19],SGP:[104,1.300],JKT:[107,-6],TYO:[140,36],SYD:[151,-34],DJJ:[140.700,-2.500],LOS:[3.400,6.500],SEL:[127,37.500]};
for(const k in CT)CT[k]=v3(CT[k]);
const ATK=[['NYC','LON',B],['SGP','JKT',R_],['TYO','LAX',V],['FRA','JKT',R_],['SAO','NYC',T],['LAX','TYO',B],['LON','JNB',V],['DXB','FRA',R_],['BOM','SGP',B],['SYD','JKT',T],['JKT','TYO',B],['LOS','LON',T],['NYC','SAO',R_],['SEL','SYD',V],['FRA','DXB',B],['TYO','DJJ',R_],['LAX','NYC',B],['JNB','BOM',V],['JKT','DJJ',T],['NYC','FRA',R_]].map(([a,b,c],i)=>{const p=CT[a],q=CT[b],w=Math.acos(p[0]*q[0]+p[1]*q[1]+p[2]*q[2]);return{p,q,c,w,ph:(i*.618)%1}});
const bz=(o,t)=>{if(FL){const p=pr(o.p),q=pr(o.q),d=Math.hypot(p.x-q.x,p.y-q.y),mx=(p.x+q.x)/2,my=Math.max(FY-10,(p.y+q.y)/2-d*.42),k=1-t;return{x:k*k*p.x+2*k*t*mx+t*t*q.x,y:k*k*p.y+2*k*t*my+t*t*q.y,vis:true,z:1}}const a=Math.sin((1-t)*o.w)/Math.sin(o.w),b=Math.sin(t*o.w)/Math.sin(o.w);return pr([0,1,2].map(i=>a*o.p[i]+b*o.q[i]),1+Math.sin(Math.PI*t)*(.05+.13*o.w))};
// bola dunia
const GS=1100,gc=mk(GS,GS),gl=gc.getContext('webgl',{preserveDrawingBuffer:true,premultipliedAlpha:true});let U={};
async function initGlobe(a,b){const im=await Promise.all([a,b].map(u=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.src=u})));
 const sh=(t,c)=>{const o=gl.createShader(t);gl.shaderSource(o,c);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o},p=gl.createProgram();
 gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
 gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`precision highp float;uniform sampler2D A,B;uniform float L,CL,M;
 const float R=${GR/GS*2};const float PI=3.14159265;const vec3 S=vec3(-.76,.40,.22);
 vec2 uv(vec3 n,float l){float t=${T0};float Y=n.y*cos(t)+n.z*sin(t),Z=n.z*cos(t)-n.y*sin(t);return vec2((atan(n.x,Z)+l)/(2.*PI)+.5,.5-asin(clamp(Y,-1.,1.))/PI);}
 vec3 tA(vec2 q){return texture2D(A,vec2(fract(q.x),q.y)).rgb;}vec3 tB(vec2 q){return texture2D(B,vec2(fract(q.x),q.y)).rgb;}
 void main(){if(M>.5){vec2 f=vec2(gl_FragCoord.x/${FW}.,1.-gl_FragCoord.y/${FH}.);if(f.x>1.||f.y<0.){gl_FragColor=vec4(0.);return;}
 float la=radians(mix(${LT}.,${LB}.,f.y)),lo=(f.x-.5)*2.*PI;vec2 q=vec2(f.x,.5-la/PI),qc=q+vec2(CL/(2.*PI),0.);vec3 a=pow(tA(q),vec3(1.7)),m=tB(q);float cl=tB(qc).g*.7;m.r=max(0.,m.r-.09)/.91;
 vec3 n=vec3(cos(la)*sin(lo),sin(la),cos(la)*cos(lo)),S2=normalize(vec3(sin(L),-.25,cos(L)));float nl=dot(n,S2),day=smoothstep(-.12,.35,nl);
 vec3 dy=mix(a*(max(nl,0.)*1.9+.06),vec3(.75,.8,.85)*max(nl,0.),cl*.75);vec3 ng=a*vec3(.16,.26,.32)*.7+vec3(.001,.005,.008)+m.b*vec3(.008,.018,.017)+cl*vec3(.006,.012,.014)+vec3(1.,.66,.30)*pow(m.r,1.2)*2.2*(1.-cl*.6);
 vec3 c=mix(ng,dy,day);c=pow(1.-exp(-c*1.35),vec3(1./2.1));gl_FragColor=vec4(c,1.);return;}
 vec2 p=(gl_FragCoord.xy/${GS}.*2.-1.)/R;float r=length(p);vec3 s=normalize(S);
 vec3 d2=vec3(p/max(r,.001),0.);float lit=smoothstep(-.75,.75,dot(d2,s));
 float hal=exp(-max(r-1.,0.)*15.)*(.10+.75*lit)+exp(-max(r-1.,0.)*55.)*(.12+.6*lit);vec3 atm=vec3(.22,.62,.95)*hal*smoothstep(1.31,1.12,r);
 vec3 c=vec3(0.);float al=0.;
 if(r<1.004){vec3 n=vec3(p,sqrt(max(0.,1.-r*r)));vec2 q=uv(n,L);vec3 a=pow(tA(q),vec3(1.7)),m=tB(q);vec2 qc=uv(n,CL);m.r=max(0.,m.r-.09)/.91;float cl=tB(qc).g,sd=tB(uv(normalize(n+s*.014),CL)).g;
  float nl=dot(n,s),day=smoothstep(-.10,.32,nl),df=max(nl,0.);
  vec3 g=a*(1.-.55*sd*(1.-cl));float land=m.b;vec3 h=normalize(s+vec3(0.,0.,1.));float sp=pow(max(dot(n,h),0.),90.)*(1.-land)*.22+pow(max(dot(n,h),0.),14.)*(1.-land)*.025;
  vec3 dy=g*(df*2.6+.03)+sp*vec3(1.,.92,.78);dy=mix(dy,vec3(1.,1.,1.02)*(df*1.15+.01),cl*.9);
  vec3 tw=vec3(1.,.42,.16)*exp(-pow((nl-.05)/.06,2.))*.012*(cl*1.5+.5);
  vec3 ng=a*vec3(.16,.24,.34)*.55+vec3(.002,.007,.014)+land*vec3(.006,.013,.014)+cl*vec3(.010,.017,.024);
  vec3 ct=vec3(1.,.66,.30)*pow(m.r,1.25)*2.1*(1.-cl*.65);
  c=mix(ng+ct,dy,day)+tw;float f=pow(1.-n.z,3.2);c+=vec3(.20,.55,1.)*f*(.10+.85*smoothstep(-.3,.6,nl));
  c=1.-exp(-c*1.55);c=pow(c,vec3(1./2.1));al=smoothstep(1.002,.998,r);}
 vec3 o=mix(atm,c,al);gl_FragColor=vec4(o,max(al,max(o.r,max(o.g,o.b))));}`));
 gl.linkProgram(p);gl.useProgram(p);const bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(p,'a'),2,gl.FLOAT,false,0,0);
 im.forEach((i,k)=>{gl.activeTexture(gl.TEXTURE0+k);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,i);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.uniform1i(gl.getUniformLocation(p,k?'B':'A'),k)});
 U={L:gl.getUniformLocation(p,'L'),C:gl.getUniformLocation(p,'CL'),M:gl.getUniformLocation(p,'M')};gl.viewport(0,0,GS,GS)}
// gelombang halus area ikon
const WV=Array.from({length:15},(_,i)=>({y:1609+i*46,c:[B,V,B][i%3],ph:R(),n:1+i%2}));
const wy=(w,i,px)=>{const c=(a,l)=>Math.max(0,Math.min(l,px-a)),k=i%5*19;return w.y-20+(i%10<5?c(250+k,70)-c(700+k,46):-c(330-k,46)+c(760-k,70))};
function win(a,b,w,h,t){x.fillStyle='#050908f2';x.fillRect(a,b,w,h);if(t){x.fillStyle='#0d1613';x.fillRect(a,b,w,50);x.fillStyle=B;x.fillRect(a+22,b+17,5,17);txt(t,a+40,b+33,20,'#a9bbb3','left',700)}
 x.strokeStyle='#1d2f28';x.lineWidth=2;x.strokeRect(a,b,w,h);x.strokeStyle=B;x.lineWidth=3;for(const[p,q,i,j]of[[a,b,1,1],[a+w,b,-1,1],[a,b+h,1,-1],[a+w,b+h,-1,-1]]){x.beginPath();x.moveTo(p+i*22,q);x.lineTo(p,q);x.lineTo(p,q+j*22);x.stroke()}}
const LOG=[['BLOK','203.0.113.24','ddos'],['PINDAI','198.51.100.7','port 22'],['BLOK','192.0.2.118','malware'],['AMAN','10.0.0.1','tls 1.3'],['BLOK','203.0.113.91','phishing'],['AMAN','10.0.0.12','ssh kunci'],['PINDAI','198.51.100.40','port 443'],['BLOK','192.0.2.66','bot'],['AMAN','10.0.0.5','vpn aktif'],['BLOK','198.51.100.23','brute']];
const Y2=940,H2=262,Y3=824,H3=100;
const ST=(()=>{let g=x.createLinearGradient(0,0,500,H);g.addColorStop(0,'#070b0a');g.addColorStop(.5,'#040706');g.addColorStop(1,'#020403');x.fillStyle=g;x.fillRect(0,0,W,H);
 for(const[a,b,r,c]of[[540,846,1000,'#0a2430'],[540,2000,900,'#0a2118']]){g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,c+'70');g.addColorStop(1,c+'00');x.fillStyle=g;x.fillRect(0,0,W,H)}
 x.save();x.beginPath();x.rect(0,1560,W,828);x.clip();WV.forEach((w,i)=>{x.strokeStyle=w.c;x.globalAlpha=.09;x.lineWidth=2;x.beginPath();for(let p=0;p<=W;p+=6)x.lineTo(p,wy(w,i,p));x.stroke()});x.restore();x.globalAlpha=1;
 x.fillStyle='#3df59a0b';for(let p=0;p<W;p+=54)x.fillRect(p,0,1,H);for(let p=0;p<H;p+=54)x.fillRect(0,p,W,1);for(let i=0;i<260;i++){x.globalAlpha=.15+R()*.6;x.fillStyle=R()<.2?'#ffe0bf':'#dbeaff';x.beginPath();x.arc(R()*W,R()*1500,.6+R()*1.100,0,TAU);x.fill()}x.globalAlpha=1;
 const id=x.getImageData(0,0,W,H),d=id.data;for(let i=0;i<d.length;i+=4){const n=(R()-.5)*3.500;d[i]+=n;d[i+1]+=n;d[i+2]+=n}x.putImageData(id,0,0);
 const c=mk(W,H);c.getContext('2d').drawImage(cv,0,0);return c})();
const Y4=1224,H4=330,A_='#ffc14d',GY_='#8fa39a';
const SC=[{c:'nmap -sV 10.0.0.0/29',o:[[['PORT     HOST        LAYANAN      STATUS',GY_]],[['22/tcp   10.0.0.1    ssh          ',TX],['aman',B]],[['443/tcp  10.0.0.2    https        ',TX],['aman',B]],[['445/tcp  10.0.0.4    smb          ',TX],['ditutup',R_]],[['8080/tcp 10.0.0.5    http-proxy   ',TX],['periksa',A_]],[['[+] ',B],['4 host dipindai, 1 perlu diperiksa',TX]]]},
{c:'./audit.sh --firewall --vpn',o:[[['[*] ',GY_],['memuat aturan firewall ...... ',TX],['ok',B]],[['[*] ',GY_],['memeriksa kunci ssh ......... ',TX],['ok',B]],[['[*] ',GY_],['terowongan vpn wg0 .......... ',TX],['aktif',B]],[['[!] ',A_],['port 445 terbuka ............ ',TX],['ditutup',A_]],[['[-] ',R_],['203.0.113.24 ................ ',TX],['diblokir',R_]],[['[+] ',B],['audit selesai, sistem aman',TX]]]}];
function term(u){const S=19,cw=S*.602,lx=62,y0=Y4+72,lh=26.500,k=Math.floor(u*2)%2,q=(u*2)%1,sc=SC[k],fo=q>.96?(1-q)/.04:1;x.save();x.globalAlpha=fo;
 const seg=(a,X,y)=>a.forEach(([t,c,w])=>{txt(t,X,y,S,c,'left',w||400);X+=t.length*cw}),pm=y=>seg([['┌──(',T_],['root@alexis',B,700],[')-[',T_],['~/ops',TX,700],[']',T_]],lx,y);
 pm(y0);seg([['└─',T_],['# ',B,700]],lx,y0+lh);const n=Math.floor(Math.min(1,q/.2)*sc.c.length);txt(sc.c.slice(0,n),lx+4*cw,y0+lh,S,'#ffffff','left',700);let cy=y0+lh,cx=lx+(4+n)*cw;
 sc.o.forEach((l,i)=>{if(q>.25+i*.06)seg(l,lx,y0+lh*(i+2))});if(q>.64){cy=y0+lh*8;seg([['└─',T_],['# ',B,700]],lx,cy);cx=lx+4*cw}
 if(q<.24||q>.64)if(q<.2||Math.floor(u*24)%2==0){x.fillStyle=B;x.fillRect(cx+2,cy-16,11,20)}x.restore();
 // panel monitor
 txt('MONITOR',720,y0,18,B,'left',700);txt('cpu / inti',1018,y0,17,MU,'right');
 for(let i=0;i<6;i++){const v=Math.max(.06,Math.min(.97,.46+.3*Math.sin(TAU*(u*(2+i%3)+i*.21))+.16*Math.sin(TAU*(u*(5+i%2)+i*.4)))),y=y0+28+i*24,m=Math.round(v*18);txt(String(i),720,y+1,17,MU);for(let j=0;j<18;j++){x.fillStyle=j<m?(j>14?R_:j>11?A_:B):'#14241e';x.fillRect(742+j*12,y-11,8,12)}txt(Math.round(v*100)+'%',1018,y+1,17,TX,'right')}
 const X0=Math.floor(u*20),hx=(a,b)=>((Math.imul(a*7919+b*104729+13,2654435761)>>>16)&255).toString(16).padStart(2,'0');for(let r=0;r<2;r++){const w=(X0+r)%20;txt((0x3f0+w*16).toString(16).padStart(4,'0'),720,y0+184+r*25,17,T_);txt(Array.from({length:8},(_,i)=>hx(w,i)).join(' '),776,y0+184+r*25,17,'#9fb8ad')}}
const HUD=[0,1].map(fl=>{x.clearRect(0,0,W,H);
 x.fillStyle=B;x.fillRect(40,120,4,36);txt('CYBER WAR',54,135,18,'#dbe8e2','left',700);txt(fl?'PETA DATAR':'GLOBE 3D',54,155,14,'#8fa39a');txt('CYMOL',1040,135,16,R_,'right',700);
 [['DDoS',B],['Malware',R_],['Phishing',V],['Intrusi','#ffc14d']].forEach(([t,c],i)=>{x.fillStyle=c;x.beginPath();x.arc(fl?340+i%2*220:46,fl?856+(i>>1)*32:188+i*24,4,0,TAU);x.fill();txt(t,fl?354+i%2*220:58,fl?861+(i>>1)*32:193+i*24,15,'#a9bbb3')});
 // cincin bidik
 if(fl){x.fillStyle='#8fe8c014';for(let i=1;i<12;i++)x.fillRect(FX+i*FW/12,FY,1,FH);for(let i=60;i>-58;i-=30)x.fillRect(FX,FY+(LT-i)/(LT-LB)*FH,FW,1);x.strokeStyle='#24382f';x.lineWidth=2;x.strokeRect(FX,FY,FW,FH);x.strokeStyle=B;x.lineWidth=3;for(const[p,q,i,j]of[[FX,FY,1,1],[FX+FW,FY,-1,1],[FX,FY+FH,1,-1],[FX+FW,FY+FH,-1,-1]]){x.beginPath();x.moveTo(p+i*20,q);x.lineTo(p,q);x.lineTo(p,q+j*20);x.stroke()}}
 x.strokeStyle='#3df59a30';x.lineWidth=2;for(let i=0;i<4&&!fl;i++){x.beginPath();x.arc(GX,GY,GR+34,i*TAU/4+.5,i*TAU/4+1.070);x.stroke()}
 for(let i=0;i<0;i++){}for(let i=9;i<4;i++){x.beginPath();x.arc(GX,GY,GR+34,i*TAU/4+.5,i*TAU/4+1.070);x.stroke()}
 for(let i=0;i<180&&!fl;i++){const a=i/180*TAU,q=((a%(TAU/4))+TAU/4)%(TAU/4);if(q<.5||q>1.070)continue;const l=i%5?6:13;x.beginPath();x.moveTo(GX+Math.cos(a)*(GR+40),GY+Math.sin(a)*(GR+40));x.lineTo(GX+Math.cos(a)*(GR+40+l),GY+Math.sin(a)*(GR+40+l));x.stroke()}
 win(40,Y2,560,H2,'LOG SERANGAN');win(624,Y2,416,H2,'OPERATOR');
 txt('root',652,Y2+172,24,B,'left',700);txt('@',710,Y2+172,24,MU);txt('alexis',726,Y2+172,24,V,'left',700);
 [['akses','root'],['status','aktif']].forEach(([a,b],i)=>{txt(a,652,Y2+204+i*32,21,B);txt(b,752,Y2+204+i*32,21,TX)});
 [B,V,T,R_].forEach((c,i)=>{x.fillStyle=c;if(i<0)x.fill()});
 win(40,Y4,1000,H4,'');x.fillStyle='#0d1613';x.fillRect(42,Y4+2,996,42);
 [R_,'#ffc14d',B].forEach((c,i)=>{x.fillStyle=c;x.fillRect(66+i*24,Y4+17,12,12)});txt('root@alexis: ~/ops',540,Y4+30,19,'#a9bbb3','center',700);txt('zsh  120x32',1016,Y4+30,17,MU,'right');
 x.fillStyle='#1d2f28';x.fillRect(698,Y4+44,2,H4-78);x.fillStyle='#123a28';x.fillRect(42,Y4+H4-34,996,32);x.fillStyle=B;x.fillRect(42,Y4+H4-34,104,32);txt('ALEXIS',94,Y4+H4-11,18,'#03110a','center',700);
 txt('1:recon*',166,Y4+H4-11,18,'#eafff4','left',700);txt('2:monitor',276,Y4+H4-11,18,'#8fc9ab');txt('3:log',396,Y4+H4-11,18,'#8fc9ab');txt('vpn aktif  tls 1.3  cymol',1022,Y4+H4-11,18,'#c9f5dd','right');
 const c=mk(W,H);c.getContext('2d').drawImage(cv,0,0);x.clearRect(0,0,W,H);return c});
const per=(a,b,w,h,d)=>{const P=2*(w+h);d=(d%P+P)%P;return d<w?[a+d,b]:d<w+h?[a+w,b+d-w]:d<2*w+h?[a+w-(d-w-h),b+h]:[a,b+h-(d-2*w-h)]};
const per_=0;function run(a,b,w,h,u,c1){const P=2*(w+h),n=u<0?-1:1;for(const o of[0,.5]){const hd=(u+o)*P;x.lineCap='butt';x.strokeStyle=c1;for(let i=0;i<30;i++){const p=per(a,b,w,h,hd-n*i*9),q=per(a,b,w,h,hd-n*(i+1)*9);for(const[l,al]of[[10,.14],[3,1]]){x.globalAlpha=al*(1-i/30)**1.500;x.lineWidth=l;x.beginPath();x.moveTo(...p);x.lineTo(...q);x.stroke()}}dot(...per(a,b,w,h,hd),18,c1)}x.globalAlpha=1}
const PX={A:['01110','10001','11111','10001','10001'],L:['10000','10000','10000','10000','11111'],E:['11111','10000','11110','10000','11111'],X:['10001','01010','00100','01010','10001'],I:['11111','00100','00100','00100','11111'],S:['01111','10000','01110','00001','11110']};
// huruf khusus ALEXIS: bersudut, terpotong, bergaris pindai
const HF=[[44,'M5.5 60V17L17 5.500H38.500V60M17 37H33'],[42,'M5.500 0V43L17 54.500H42'],[44,'M44 5.500H17L5.500 17V43L17 54.500H44M17 30H36'],[46,'M4 0L42 60M42 0L29 20.500M17 39.500L4 60'],[11,'M5.500 0V14M5.500 20V60'],[44,'M44 5.500H16L5.500 16V21L14 30H30L38.500 39V44L28 54.500H0']].map(([w,d])=>[w,new Path2D(d)]),HW=HF.reduce((a,h)=>a+h[0]+15,-15),HB=mk(Math.ceil(HW*2)+40,160);
function banner(u){const k=364/HW,bx=650,by=Y2+60,gl=[.18,.55,.83].some(t=>u>t&&u<t+.018),b=HB.getContext('2d'),gam=(g,st,dx,dy,lw)=>{g.save();g.translate(dx,dy);g.strokeStyle=st;g.lineWidth=lw;g.lineJoin='miter';g.lineCap='butt';for(const[w,p]of HF){g.stroke(p);g.translate(w+15,0)}g.restore()};
 // isi huruf di kanvas bantu supaya garis pindai bisa dilubangi
 b.setTransform(2,0,0,2,20,16);b.globalCompositeOperation='source-over';b.clearRect(-10,-8,HW+20,80);const g=b.createLinearGradient(0,0,0,60);g.addColorStop(0,'#f4fffa');g.addColorStop(.48,'#c8f7df');g.addColorStop(.5,'#3df59a');g.addColorStop(1,'#1fae6b');gam(b,g,0,0,11);
 b.globalCompositeOperation='source-atop';const p=((u*2)%1)*(HW+160)-80,q=b.createLinearGradient(p-36,0,p+36,18);q.addColorStop(0,'#ffffff00');q.addColorStop(.5,'#ffffff');q.addColorStop(1,'#ffffff00');b.fillStyle=q;b.fillRect(0,0,HW,60);
 b.globalCompositeOperation='destination-out';b.fillStyle='#000';for(let y=3;y<60;y+=5)b.fillRect(-4,y,HW+8,1);b.save();b.transform(1,0,-.5,1,0,0);b.fillRect(HW*.31,-4,3,70);b.fillRect(HW*.93,-4,3,70);b.restore();
 x.save();x.translate(bx,by);x.scale(k,k);x.globalAlpha=.55;gam(x,'#0f5a38',3,3,11);x.globalAlpha=1;if(gl){x.globalAlpha=.8;gam(x,R_,-6,-1,8);gam(x,B,6,1,8);x.globalAlpha=1}
 x.shadowColor='#3df59a';x.shadowBlur=16;if(gl)for(let i=0;i<4;i++)x.drawImage(HB,0,16+i*30,HB.width,30,-10+[4,-7,6,-3][i],i*15,HB.width/2,15);else x.drawImage(HB,-10,-8,HB.width/2,80);x.shadowBlur=0;x.restore();
 // garis ukur bawah huruf
 x.fillStyle='#1c5a3d';x.fillRect(bx,Y2+140,364,2);x.fillStyle=B;x.fillRect(bx,Y2+139,58,4);x.fillRect(bx+((u*3)%1)*330,Y2+139,34,4)}
const cpu=v=>.45+.18*Math.sin(TAU*v*2)+.12*Math.sin(TAU*v*5+1)+.07*Math.sin(TAU*v*11+2),mem=v=>.36+.1*Math.sin(TAU*v*3+2)+.06*Math.sin(TAU*v*4);
const CMD=[['sudo pacman -Syu','memperbarui sistem'],['nmap -sn localnet','memindai jaringan']];
function comet(P,u,c,w,al){const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const T=L[L.length-1],at=d=>{d=(d%T+T)%T;let i=1;while(L[i]<d)i++;const t=(d-L[i-1])/(L[i]-L[i-1]);return[P[i-1][0]+(P[i][0]-P[i-1][0])*t,P[i-1][1]+(P[i][1]-P[i-1][1])*t]};
 x.strokeStyle=c;x.lineWidth=w;x.lineCap='butt';for(let i=0;i<30;i++){x.globalAlpha=al*(1-i/30)**2;x.beginPath();x.moveTo(...at(u*T-i*T/110));x.lineTo(...at(u*T-(i+1)*T/110));x.stroke()}x.globalAlpha=1;dot(...at(u*T),w*5,c,al)}
// lambang asli ALEXIS: burung hantu geometris
function owl(cx,cy,r,al,u){const k=r/100,m=a=>a.map(([p,q])=>[cx+p*k,cy+q*k]),hx=R=>m(Array.from({length:7},(_,i)=>[R*Math.sin(i*TAU/6),-R*Math.cos(i*TAU/6)])),big=r>100;
 const face=m([[-60,-46],[-22,-26],[0,-6],[22,-26],[60,-46],[54,14],[30,44],[0,66],[-30,44],[-54,14],[-60,-46]]),st=(P,w,c,a)=>{x.strokeStyle=c;x.globalAlpha=a*al;x.lineWidth=w;x.lineJoin='miter';x.lineCap='butt';x.beginPath();P.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));if(P.length>3)x.closePath();x.stroke();x.globalAlpha=1};
 const w=Math.max(2.200,3.200*k*(big?.45:1));if(!big){for(const P of[hx(100),face])st(P,w*3.500,B,.14)}
 st(hx(100),w,B,.95);st(hx(90),w*.4,B,.5);st(face,w,'#eef7f3',.95);
 for(const g of[-1,1]){for(const[R,lw,c]of[[16,1,B],[9,.5,B]]){x.globalAlpha=al;x.strokeStyle=c;x.lineWidth=w*lw;x.beginPath();x.arc(cx+g*26*k,cy+3*k,R*k,0,TAU);x.stroke()}x.fillStyle=B;x.beginPath();x.arc(cx+g*26*k,cy+3*k,4.500*k,0,TAU);x.fill();x.globalAlpha=1;st(m([[g*44,26],[g*30,34],[g*12,48]]),w*.6,B,.8)}
 st(m([[0,14],[8,26],[0,42],[-8,26],[0,14]]),w*.8,'#eef7f3',.95);
 x.save();x.globalCompositeOperation='lighter';comet(hx(100),u*2,B,w,big?.8:1);comet(hx(100),u*2+.5,V,w*.8,big?.6:.9);x.restore()}
// matrix seluruh layar
const MG='ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾗﾘﾜﾝ0123456789<>/*+=$#',MC=Array.from({length:40},(_,i)=>{const a=[];for(let d=0;d<2;d++)a.push({ph:(R()*.3+d*.5+i*.381)%1,len:14+Math.floor(R()*16)});return{x:14+i*27,n:1+Math.floor(R()*2),z:R()<.3?1:R()<.6?.62:.36,ch:Array.from({length:92},()=>Math.floor(R()*MG.length)),a}});
const GA=['#2fd488','#e9fff5'].map(c=>{const k=mk(30*MG.length,32),g=k.getContext('2d');g.font=`22px ${F}`;g.textAlign='center';g.fillStyle=c;[...MG].forEach((m,i)=>g.fillText(m,i*30+15,24));return k});
function matrix(u){const N=90;for(const c of MC)for(const d of c.a){const h=((u*c.n+d.ph)%1)*(N+30),b=Math.floor(h);for(let k=0;k<d.len;k++){const r=b-k;if(r<0||r>=N)continue;const g=(c.ch[r]+(k==0||(r*7+c.x)%11==0?Math.floor(u*60):0))%MG.length;x.globalAlpha=c.z*(k?.74*(1-k/d.len)**1.300:.95);x.drawImage(GA[k?0:1],g*30,0,30,32,c.x-15,r*27-14,30,32)}}x.globalAlpha=1}
// lintasan antar ikon, titik = pusat ikon pada kisi 4 kolom
const IC=[1674,1920,2208].flatMap(y=>[150,410,670,930].map(a=>[a,y])),IA=[[0,5,B],[3,6,R_],[8,1,V],[2,0,T],[11,2,B],[9,7,R_],[5,10,T],[6,8,B],[7,4,V],[2,9,R_],[10,3,B],[4,11,T]].map(([a,b,c],i)=>{const p=IC[a],q=IC[b],dx=q[0]-p[0],dy=q[1]-p[1],d=Math.hypot(dx,dy),g=i%2?1:-1;return{p,q,c,b,ph:i/12,m:[(p[0]+q[0])/2-dy/d*g*d*.28,Math.max(1604,Math.min(2360,(p[1]+q[1])/2+dx/d*g*Math.min(150,d*.3)))]}});
function icoArc(u){IC.forEach(([a,b],i)=>{const h=77;x.strokeStyle=B;x.globalAlpha=.16;x.lineWidth=2;x.strokeRect(a-h,b-h,2*h,2*h);x.globalAlpha=1;run(a-h,b-h,2*h,2*h,(i%2?-1:1)*(u*2)+i*.13,[B,V,T,B][i%4])});
 const at=(o,t)=>[0,1].map(i=>(1-t)**2*o.p[i]+2*t*(1-t)*o.m[i]+t*t*o.q[i]);
 for(const o of IA)for(const sh of[0,.5]){const t=((u+o.ph*.5+sh)%1)/.36;if(t>1)continue;const hd=Math.min(1,t/.6),tl=Math.max(0,(t-.32)/.6);x.strokeStyle=o.c;x.lineCap='butt';
  for(let i=0;i<30&&tl<1;i++){const p=at(o,Math.min(1,tl+(hd-tl)*i/30)),q=at(o,Math.min(1,tl+(hd-tl)*(i+1)/30));for(const[w,al]of[[12,.12],[3.400,1]]){x.globalAlpha=al*(.1+.9*i/30)*(t>.85?(1-t)/.15:1);x.lineWidth=w;x.beginPath();x.moveTo(...p);x.lineTo(...q);x.stroke()}}x.globalAlpha=1;
  if(t<.6)dot(...at(o,hd),24,o.c);else{const e=(t-.6)/.4;for(const z of[1,.6]){const h=68+42*e*z;x.globalAlpha=(1-e)*.9;x.lineWidth=3.500;x.strokeRect(o.q[0]-h,o.q[1]-h,2*h,2*h)}x.globalAlpha=1}}}
// laba-laba digital: tubuh segi enam, delapan kaki bersendi
const LG=[[36,108],[68,100],[108,100],[146,112]].flatMap(([d,r],i)=>[1,-1].map(g=>({a:g*d*Math.PI/180,r,g,f:i<2?1:-1,ph:((i+(g>0?0:1))%2)*.5})));
let SZ=.8;const kaki=(x0,y0,h,l)=>[x0+Math.cos(h+l.a)*l.r*SZ,y0+Math.sin(h+l.a)*l.r*SZ];
// gelombang saat laba-laba menyentuh sesuatu
const gel=(X,Y,e,c,r,w=3)=>{if(e<0||e>=1)return;x.save();x.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const q=e*1.35-i*.17;if(q<=0||q>=1)continue;const s=1-(1-q)**2;x.strokeStyle=i==1?V:c;for(const[l,a]of[[w*3.500,.14],[w,.95]]){x.globalAlpha=a*(1-q);x.lineWidth=l;x.beginPath();x.arc(X,Y,Math.max(1,r*s),0,TAU);x.stroke()}}x.restore();x.globalAlpha=1};
const SAS=()=>[...IC.map(([a,b],i)=>({x:a,y:b,r:100,R:180,c:B,ikon:i})),{x:540,y:FL?489:GY,r:150,R:300,c:B},{x:832,y:Y2+92,r:130,R:260,c:B},{x:962,y:Y2+196,r:80,R:170,c:B},{x:300,y:Y2+140,r:130,R:260,c:R_},{x:360,y:Y4+170,r:150,R:290,c:B},{x:860,y:Y4+150,r:120,R:230,c:T},{x:105,y:138,r:90,R:180,c:B},{x:980,y:138,r:90,R:180,c:R_},{x:135,y:Y3+50,r:90,R:180,c:R_},{x:944,y:Y3+50,r:90,R:180,c:B}];
const EV={};const peristiwa=()=>EV[FL]||(EV[FL]=SAS().flatMap(o=>{const l=[];let d0=1;for(let i=0;i<=1200;i++){const p=jalur(i/1200),d=Math.hypot(p[0]-o.x,p[1]-o.y)<o.r;if(d&&!d0)l.push({...o,v:i/1200});d0=d}return l}));
function spider(X,Y,h,ft,t,z=SZ){x.save();x.lineJoin='round';const c=Math.cos(h),n=Math.sin(h),W2=(a,b)=>[X+(a*c-b*n)*z,Y+(a*n+b*c)*z];
 const sh=x.createRadialGradient(X,Y,0,X,Y,150*z);sh.addColorStop(0,'#000000b0');sh.addColorStop(1,'#00000000');x.fillStyle=sh;x.fillRect(X-150*z,Y-150*z,300*z,300*z);
 LG.forEach((l,i)=>{const hp=W2(16+Math.cos(l.a)*13,Math.sin(l.a)*15),f=ft[i],dx=f[0]-hp[0],dy=f[1]-hp[1],d=Math.max(1,Math.hypot(dx,dy)),L=66*z,b=Math.sqrt(Math.max(60,L*L-d*d/4)),s2=l.g*l.f,k=[(hp[0]+f[0])/2-dy/d*b*s2*.8,(hp[1]+f[1])/2+dx/d*b*s2*.8];
  const seg=(w,col,al)=>{x.globalAlpha=al;x.strokeStyle=col;x.lineWidth=w*z;x.lineCap='round';x.beginPath();x.moveTo(...hp);x.lineTo(...k);x.lineTo(...f);x.stroke()};
  seg(13,B,.16);seg(7.500,'#0b1713',1);seg(3,'#dff5ea',.95);x.globalAlpha=1;
  x.fillStyle='#07100d';x.strokeStyle=B;x.lineWidth=2.400*z;x.beginPath();x.arc(...k,5.500*z,0,TAU);x.fill();x.stroke();
  // pulsa data mengalir ke ujung kaki
  const q=(t*3+i*.27)%1,p=q<.5?[hp[0]+(k[0]-hp[0])*q*2,hp[1]+(k[1]-hp[1])*q*2]:[k[0]+(f[0]-k[0])*(q*2-1),k[1]+(f[1]-k[1])*(q*2-1)];dot(...p,10*z,B);dot(f[0],f[1],(f[2]?9:15)*z,f[2]?V:B,.9)});
 const hex=(cx,rx,ry,fill,col,w)=>{x.beginPath();for(let i=0;i<6;i++)x.lineTo(...W2(cx+Math.cos(i*TAU/6)*rx,Math.sin(i*TAU/6)*ry));x.closePath();x.shadowColor=B;x.shadowBlur=18*z;x.fillStyle=fill;x.fill();x.strokeStyle=col;x.lineWidth=w*z;x.stroke();x.shadowBlur=0};
 hex(-32,40,29,'#06120d',B,3.200);hex(16,24,19,'#0a1a14','#e9fff5',3);
 x.strokeStyle=B;x.lineWidth=2*z;for(const[r,al]of[[.68,.8],[.36,1]]){x.globalAlpha=al;x.beginPath();for(let i=0;i<6;i++)x.lineTo(...W2(-32+Math.cos(i*TAU/6)*40*r,Math.sin(i*TAU/6)*29*r));x.closePath();x.stroke()}
 x.globalAlpha=.7;for(let i=0;i<6;i++){x.beginPath();x.moveTo(...W2(-32+Math.cos(i*TAU/6)*14,Math.sin(i*TAU/6)*10));x.lineTo(...W2(-32+Math.cos(i*TAU/6)*40,Math.sin(i*TAU/6)*29));x.stroke()}x.globalAlpha=1;
 dot(...W2(-32,0),(22+5*Math.sin(t*TAU*4))*z,R_);for(const g of[-1,1]){dot(...W2(31,g*7),13*z,R_);dot(...W2(24,g*13),8*z,B);x.strokeStyle='#e9fff5';x.lineWidth=3*z;x.beginPath();x.moveTo(...W2(37,g*6));x.lineTo(...W2(48,g*8));x.lineTo(...W2(53,g*3));x.stroke()}x.restore()}
const jalur=v=>{const a=TAU*(v-.45);return[540+395*Math.cos(a)-35*Math.cos(3*a),1240+930*Math.sin(a)+60*Math.sin(3*a)]},arahJ=v=>{const p=jalur(v-.002),q=jalur(v+.002);return Math.atan2(q[1]-p[1],q[0]-p[0])};
function spiderLoop(v){const N=44,[X,Y]=jalur(v);for(let i=1;i<26;i++){const p=jalur(v-i*.0035);x.globalAlpha=.5*(1-i/26);x.fillStyle=B;x.fillRect(p[0]-2,p[1]-2,4,4)}x.globalAlpha=1;
 for(const o of peristiwa())gel(o.x,o.y,((v-o.v+1)%1)*20/1.500,o.c,o.R,5);
 LG.forEach(l=>{const c=v*N+l.ph,k=Math.floor(c),w=(k+.35-l.ph)/N;gel(...kaki(...jalur(w),arahJ(w),l),(c-k)/.95,B,46,2)});
 spider(X,Y,arahJ(v),LG.map(l=>{const c=v*N+l.ph,k=Math.floor(c),f=c-k,at=m=>{const w=(m+.35-l.ph)/N;return kaki(...jalur(w),arahJ(w),l)};if(f<.62)return at(k);const e=(f-.62)/.38,s=e*e*(3-2*e),p=at(k),q=at(k+1);return[p[0]+(q[0]-p[0])*s,p[1]+(q[1]-p[1])*s,1]}),v*20%1)}
let OTO=1;
function bumi(ug){ L0=(114*Math.PI/180)-(ug-.37)*TAU;gl.uniform1f(U.M,FL);gl.uniform1f(U.L,FL?L0-1.300:L0);gl.uniform1f(U.C,FL?ug*TAU:L0+.5);gl.viewport(0,0,GS,GS);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3);gl.finish();}
function perang(u,jam=1){ // serangan 3D
 for(const k in CT){const q=pr(CT[k],1.002);if(q.z>.05)dot(q.x,q.y,15,B,.75*Math.min(1,q.z*4))}
 for(const o of ATK)for(const sh of[0,.5]){const t=((u+o.ph*.5+sh)%1)/.42;if(t>1)continue;const hd=Math.min(1,t/.62),tl=Math.max(0,(t-.34)/.62);x.lineCap='butt';x.strokeStyle=o.c;
  for(let i=0;i<34&&tl<1;i++){const p=bz(o,Math.min(1,tl+(hd-tl)*i/34)),q=bz(o,Math.min(1,tl+(hd-tl)*(i+1)/34));if(!p.vis||!q.vis)continue;for(const[w,al]of[[11,.12],[3.200,1]]){x.globalAlpha=al*(.12+.88*i/34)*(t>.85?(1-t)/.15:1);x.lineWidth=w;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}x.globalAlpha=1;
  if(t<.62){const h=bz(o,hd);if(h.vis)dot(h.x,h.y,24,o.c)}else{const e=(t-.62)/.38,c=pr(o.q,1.002);if(c.z<.05)continue;dot(c.x,c.y,44,o.c,1-e);
   x.lineWidth=3;const an=Math.atan2(c.y-GY,c.x-GX);for(const z of[1,.55]){x.globalAlpha=(1-e)*.95;x.beginPath();x.ellipse(c.x,c.y,(6+52*e*z)*Math.max(.15,c.z),6+52*e*z,an,0,TAU);x.stroke()}x.globalAlpha=1}}
 x.globalCompositeOperation='source-over';for(const k of['NYC','LON','SAO','JNB','DXB','TYO','JKT','SYD','BOM']){const q=pr(CT[k],1.002);if(q.z<.25||jam&&((q.x-540)/230)**2+((q.y-(FL?489:GY))/95)**2<1)continue;x.globalAlpha=Math.min(1,(q.z-.25)*5);x.lineWidth=5;x.strokeStyle='#000a';x.font=`700 16px ${F}`;x.textAlign='left';x.strokeText(k,q.x+12,q.y+6);txt(k,q.x+12,q.y+6,16,'#f2faf6','left',700)}x.globalAlpha=1;x.globalCompositeOperation='lighter';
}
function frame(u,ug=u){x.globalAlpha=1;x.globalCompositeOperation='source-over';x.drawImage(ST,0,0);matrix(u);
 bumi(ug);
 owl(540,1944,270,.20,u);
 if(FL)x.drawImage(gc,0,GS-FH,FW,FH,FX,FY,FW,FH);else{const q=GS*GR/404;x.drawImage(gc,GX-q/2,GY-q/2,q,q)}
 x.drawImage(HUD[FL],0,0);if(!FL){const d=((L0*180/Math.PI+540)%360+360)%360-180;txt('BUJUR '+String(Math.round(Math.abs(d))).padStart(3,'0')+(d<0?'°B':'°T'),1040,156,14,'#8fa39a','right')}owl(970,Y2+201,49,1,u);
 banner(u);
 // log
 x.save();x.beginPath();x.rect(42,Y2+54,556,H2-60);x.clip();const LN=LOG.length,so=u*LN;for(let i=0;i<8;i++){const L=LOG[(Math.floor(so)+i)%LN],yy=Y2+82+(i-so%1)*33-8,c=L[0]=='BLOK'?R_:L[0]=='AMAN'?B:'#ffc14d';x.fillStyle=c+'26';x.fillRect(62,yy-19,88,26);txt(L[0],106,yy,18,c,'center',700);txt(L[1],166,yy,20,TX);txt(L[2],576,yy,20,MU,'right')}x.restore();
 term(u);
 // bagan
 const line=(f,c,n)=>{const p=[];for(let i=0;i<=110;i++)p.push([40+i*190/110,Y3+92-84*f(i/110*.45+u*n)]);const g=x.createLinearGradient(0,Y3+20,0,Y3+100);g.addColorStop(0,c+'44');g.addColorStop(1,c+'00');x.fillStyle=g;x.beginPath();x.moveTo(40,Y3+92);p.forEach(q=>x.lineTo(...q));x.lineTo(230,Y3+92);x.fill();x.strokeStyle=c;x.lineWidth=2.500;x.lineJoin='round';x.beginPath();p.forEach(q=>x.lineTo(...q));x.stroke();dot(...p[110],16,c)};
 line(mem,'#ff3b4e',2);line(cpu,B,1);
 for(let i=0;i<13;i++){const v=.5+.3*Math.sin(TAU*(u*5+i*.09))+.18*Math.sin(TAU*(u*8+i*.23)),m=Math.max(1,Math.round(v*9));for(let j=0;j<9;j++){x.fillStyle=j<m?(j>7?R_:B):'#13221c';x.fillRect(848+i*15,Y3+92-j*9,11,6)}}
 x.globalAlpha=1;x.globalCompositeOperation='lighter';
 perang(u);
 run(40,Y4,1000,H4,u*.5+.1,B);run(40,Y2,560,H2,-u+.2,B,B);run(624,Y2,416,H2,u+.4,V,B);
 icoArc(u);x.globalCompositeOperation='source-over';{const cy=FL?489:GY;x.save();x.translate(540,cy);x.scale(1,.46);const g=x.createRadialGradient(0,0,0,0,0,270);g.addColorStop(0,'#020806c8');g.addColorStop(.6,'#02080690');g.addColorStop(1,'#02080600');x.fillStyle=g;x.fillRect(-330,-330,660,660);x.restore()}if(OTO)spiderLoop(ug)}
const GL={phone:'M6 3h3l2 5-2.5 1.8a11 11 0 0 0 5.700 5.700L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z',
msg:'M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12h5',chat:'M12 4a8 8 0 1 1-4 15l-4 1 1-4A8 8 0 0 1 12 4zM8.500 12h.01M12 12h.01M15.500 12h.01',
user:'M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4 20c1-4 4-5 8-5s7 1 8 5',users:'M9 5a3.500 3.500 0 1 1 0 7 3.500 3.500 0 0 1 0-7zM2.500 19c.5-3.500 3-4.500 6.500-4.500s6 1 6.500 4.500M16 5.500a3 3 0 0 1 0 6M18 14.800c2 .6 3.200 2 3.500 4.200',
cam:'M3 8h4l2-3h6l2 3h4v11H3zM12 10a3.500 3.500 0 1 1 0 7 3.500 3.500 0 0 1 0-7z',img:'M4 4h16v16H4zM4 17l5-5 4 4 3-3 4 4M15.500 8h.01',
gear:'M12 8.500a3.500 3.500 0 1 1 0 7 3.500 3.500 0 0 1 0-7zM12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200',
clock:'M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16zM12 8v4l3 2',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M8 14h3M14 14h2M8 17h3',calc:'M5 3h14v18H5zM8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01',
folder:'M3 6h6l2 2h10v11H3zM3 11h18',music:'M9 17V6l10-2v11M6.500 14.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5zM16.500 12.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5z',
film:'M3 5h18v14H3zM7 5v14M17 5v14M3 12h4M17 12h4',vert:'M7 3h10v18H7zM10.500 9l4 3-4 3z',playc:'M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16zM10 8.500l5.500 3.500-5.500 3.500z',
globe:'M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16zM4 12h16M12 4c3 3 3 13 0 16M12 4c-3 3-3 13 0 16',search:'M10.500 4a6.500 6.500 0 1 1 0 13 6.500 6.500 0 0 1 0-13zM15.500 15.500L21 21',
bag:'M5 8h14l1 12H4zM9 8V7a3 3 0 0 1 6 0v1',cart:'M3 4h3l2 11h10l2-8H7M9.500 19h.01M16.500 19h.01',tag:'M4 4h8l8 8-8 8-8-8zM8 8h.01',grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM17 14v6M14 17h6',
mail:'M3 6h18v12H3zM3 7l9 7 9-7',pin:'M12 21c-4-5-6-8-6-11a6 6 0 0 1 12 0c0 3-2 6-6 11zM12 8a2 2 0 1 1 0 4 2 2 0 0 1 0-4z',send:'M3 11l18-7-6 16-4-6zM11 14l10-10',
heart:'M4 4h16v16H4zM12 16.500c-7-4-3.500-8.500 0-5.500 3.500-3 7 1.500 0 5.500z',hash:'M9 4L7 20M17 4l-2 16M4 9h16M4 15h16',moto:'M6 14a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM18 14a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM9 17h6l-1-10h3M4 11h6l2 3',
car:'M3 16v-4l3-6h12l3 6v4zM3 12h18M7 16v3M17 16v3',wallet:'M3 6h16v3M3 6v13h18V9H5M16 14h2',bank:'M3 9l9-5 9 5zM5 9v9M10 9v9M14 9v9M19 9v9M3 20h18',game:'M7 7h10a5 5 0 0 1 4 6c-.5 5-3 5-5 2H8c-2 3-4.500 3-5-2a5 5 0 0 1 4-6zM8 9.500v3M6.500 11h3M16 11h.01',
note:'M5 3h10l4 4v14H5zM8 10h8M8 14h8M8 18h4',cloud:'M7 18a4 4 0 0 1 0-8 5 5 0 0 1 10-1 4.500 4.500 0 0 1 0 9z',weather:'M8 19a3.500 3.500 0 0 1 0-7 4.500 4.500 0 0 1 9 0 3.500 3.500 0 0 1 0 7zM12 2v2M5 5l1.500 1.500M19 5l-1.500 1.500',
mic:'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4',brush:'M20 4l-9 9M11 13c-4-1-4 4-7 6 4 2 9 0 7-6z',torch:'M8 3h8v4l-2 3v11h-4V10L8 7zM12 13v2',compass:'M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16zM15.500 8.500l-2 5-5 2 2-5z',
shield:'M12 3l8 3c0 7-2 12-8 15-6-3-8-8-8-15zM8.500 12l2.500 2.500 4.500-5',term:'M3 5h18v14H3zM7 10l3 2.500L7 15M12 15h5',cut:'M7 5a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5zM7 14a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5zM9 9l11 8M9 15l11-8',
vcam:'M3 7h12v10H3zM15 11l6-3v8l-6-3z',radio:'M4 9h16v11H4zM6 9l11-5M9 12a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5zM15 13h2M15 16h2',lang:'M4 6h9M8.500 4v2M11 6c-1 4-4 7-7 8M6 9c1 2 3 4 5 5M12 20l4-9 4 9M13.500 17h5',spark:'M12 3c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9z',book:'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14',tv:'M3 5h18v12H3zM8 21h8M12 17v4'};
{let d='';for(let i=0;i<8;i++)[[-15,6.2],[-10,8.8],[10,8.8],[15,6.2]].forEach(([o,r],j)=>{const a=(i*45+o)*Math.PI/180;d+=(i+j?'L':'M')+(12+r*Math.cos(a)).toFixed(2)+' '+(12+r*Math.sin(a)).toFixed(2)});GL.gear=d+'zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z'}
// ===== layar kunci: laba-laba memburu dan menangkap serangan
const KN=5,KY=1190,KR=430,DIAM=.3,PK=1.700;
const titikT=()=>Array.from({length:KN},(_,k)=>{const a=(-62+k*144)*Math.PI/180;return[540+Math.cos(a)*(FL?345:285),KY+Math.sin(a)*(FL?185:285)]});
const lintas=w=>{const P=titikT();w=((w%KN)+KN)%KN;const i=Math.floor(w),t=w-i,g=j=>P[(i+j+KN)%KN],[a,b,c,d]=[g(-1),g(0),g(1),g(2)];return[0,1].map(n=>.5*(2*b[n]+(c[n]-a[n])*t+(2*a[n]-5*b[n]+4*c[n]-d[n])*t*t+(3*b[n]-a[n]-3*c[n]+d[n])*t*t*t))};
const arahK=w=>{const p=lintas(w-.02),q=lintas(w+.02);return Math.atan2(q[1]-p[1],q[0]-p[0])};
const maju=q=>q<DIAM?0:((q-DIAM)/(1-DIAM))**PK,balik=f=>f<=0?DIAM:DIAM+(1-DIAM)*f**(1/PK);
const mulut=w=>{const p=lintas(w),h=arahK(w);return[p[0]+Math.cos(h)*62,p[1]+Math.sin(h)*62]};
const luru=(k,t)=>{const C=mulut(k+1),a=Math.atan2(C[1]-KY,C[0]-540)+2.500,rx=FL?490:KR,ry=FL?270:KR,S=[540+Math.cos(a)*rx,KY+Math.sin(a)*ry],M=[(S[0]+C[0])/2+Math.cos(a+1.300)*260,(S[1]+C[1])/2+Math.sin(a+1.300)*(FL?180:260)];return[0,1].map(i=>(1-t)**2*S[i]+2*t*(1-t)*M[i]+t*t*C[i])};
function jaring(X,Y,r,al,put){x.save();x.translate(X,Y);x.rotate(put);x.strokeStyle='#e9fff5';x.globalAlpha=al;x.lineWidth=2.200;for(let i=0;i<8;i++){const a=i*TAU/8;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a)*r,Math.sin(a)*r);x.stroke()}for(const f of[.3,.55,.8,1]){x.beginPath();for(let i=0;i<=8;i++){const a=i*TAU/8,b=a-TAU/16;if(i)x.quadraticCurveTo(Math.cos(b)*r*f*.8,Math.sin(b)*r*f*.8,Math.cos(a)*r*f,Math.sin(a)*r*f);else x.moveTo(r*f,0)}x.stroke()}x.restore()}
function pemburu(v){const g=v*KN,k=Math.floor(g),q=g-k,w=k+maju(q),[X,Y]=lintas(w),h=arahK(w),NS=10,dt=20/KN;SZ=1;
 x.globalCompositeOperation='lighter';
 // buruan: serangan merah yang sedang lari
 const pt=(q-.06)/.94,C=mulut(k),H=mulut(w);
 if(pt>0){const c=[R_,T,R_,V,T][k%5],n=44;x.strokeStyle=c;x.lineCap='butt';for(let i=0;i<n;i++){const a=pt-i*.0095,b=a-.0095;if(b<0)break;const p=luru(k,a),r=luru(k,b);for(const[l,al]of[[18,.13],[5,1]]){x.globalAlpha=al*(1-i/n)**1.300;x.lineWidth=l;x.beginPath();x.moveTo(...p);x.lineTo(...r);x.stroke()}}
  const p=luru(k,pt);dot(...p,44,c);
  // kunci sasaran
  const z=30+26*Math.max(0,1-pt*3),d=Math.hypot(p[0]-H[0],p[1]-H[1]);x.save();x.translate(...p);x.rotate(v*TAU*KN);x.strokeStyle=c;x.lineWidth=3;x.globalAlpha=Math.min(1,pt*8);for(let i=0;i<4;i++){x.rotate(TAU/4);x.beginPath();x.moveTo(z,z-14);x.lineTo(z,z);x.lineTo(z-14,z);x.stroke()}x.restore();
  if(q>DIAM){x.globalAlpha=.5;x.strokeStyle=B;x.lineWidth=2;x.setLineDash([10,12]);x.lineDashOffset=-v*4000;x.beginPath();x.moveTo(...H);x.lineTo(...p);x.stroke();x.setLineDash([])}
  // tembakan jaring
  if(q>.84){const e=(q-.84)/.16,s=Math.min(1,e*1.900),dx=p[0]-H[0],dy=p[1]-H[1];x.strokeStyle='#e9fff5';for(const o of[-1,0,1]){x.globalAlpha=.9;x.lineWidth=2.400;x.beginPath();x.moveTo(...H);x.quadraticCurveTo(H[0]+dx*s*.5-dy*.16*o,H[1]+dy*s*.5+dx*.16*o,H[0]+dx*s,H[1]+dy*s);x.stroke()}if(s>=1)jaring(p[0],p[1],20+34*(e-.52)/.48,.95,v*30)}}
 // tertangkap: gelombang, bungkus, hancur
 const e=q/DIAM;if(e<1){const kk=(k+KN-1)%KN,c=[R_,T,R_,V,T][kk];jaring(C[0],C[1],54*(1-e*.55),1-e**3,k+e*5);dot(C[0],C[1],46*(1-e*.7),c,1-e);
  for(let i=0;i<16;i++){const a=i*TAU/16+k,r=40+190*(1-(1-e)**2);x.globalAlpha=(1-e)*.9;x.strokeStyle=i%2?c:B;x.lineWidth=3;x.beginPath();x.moveTo(C[0]+Math.cos(a)*r*.75,C[1]+Math.sin(a)*r*.75);x.lineTo(C[0]+Math.cos(a)*r,C[1]+Math.sin(a)*r);x.stroke()}x.globalAlpha=1}
 x.globalCompositeOperation='source-over';if(e<1.300){gel(C[0],C[1],e/1.300,B,330,6)}
 const ft=LG.map(l=>{const c=w*NS+l.ph,m=Math.floor(c),f=c-m,at=n=>{const z=(n+.35-l.ph)/NS;return kaki(...lintas(z),arahK(z),l)};
  const mw=(m-l.ph)/NS,mk2=Math.floor(mw+1e-9),lahir=mk2+balik(mw-mk2),umur=(g-lahir)*dt;if(umur<.75)gel(...at(m),umur/.75,B,52,2);
  if(f<.62)return at(m);const e2=(f-.62)/.38,s2=e2*e2*(3-2*e2),p=at(m),r=at(m+1);return[p[0]+(r[0]-p[0])*s2,p[1]+(r[1]-p[1])*s2,1]});
 spider(X,Y,h,ft,v*KN*1%1);SZ=.8;
 if(e<1){const n=e<.12?e/.12:e>.8?(1-e)/.2:1,tx=Math.max(170,Math.min(910,C[0])),ty=C[1]-96;x.globalAlpha=n;x.fillStyle='#03110ae6';x.fillRect(tx-118,ty-27,236,40);x.strokeStyle=B;x.lineWidth=2;x.strokeRect(tx-118,ty-27,236,40);txt('TERTANGKAP',tx,ty+2,24,B,'center',700);x.globalAlpha=1}
 return k===0&&q<.001?0:k+0}
function frameKunci(u,ug=u){const y0=GY,r0=GR,f0=FY;GY=KY;GR=KR;FY=KY-FH/2;x.globalAlpha=1;x.globalCompositeOperation='source-over';x.drawImage(ST,0,0);matrix(u);bumi(ug);
 if(FL)x.drawImage(gc,0,GS-FH,FW,FH,FX,FY,FW,FH);else{const q=GS*GR/404;x.drawImage(gc,GX-q/2,GY-q/2,q,q)}
 x.strokeStyle='#3df59a30';x.lineWidth=2;if(FL){x.strokeStyle='#24483a';x.strokeRect(FX,FY,FW,FH);x.strokeStyle=B;x.lineWidth=3;for(const[p,q,i,j]of[[FX,FY,1,1],[FX+FW,FY,-1,1],[FX,FY+FH,1,-1],[FX+FW,FY+FH,-1,-1]]){x.beginPath();x.moveTo(p+i*24,q);x.lineTo(p,q);x.lineTo(p,q+j*24);x.stroke()}}
 else for(let i=0;i<4;i++){const a=i*TAU/4+u*TAU;x.strokeStyle='#3df59a66';x.beginPath();x.arc(GX,GY,GR+32,a,a+.9);x.stroke();x.strokeStyle='#3df59a30';x.beginPath();x.arc(GX,GY,GR+46,-a,-a+.6);x.stroke()}
 x.globalCompositeOperation='lighter';perang(u,0);x.globalCompositeOperation='source-over';
 x.fillStyle=B;x.fillRect(60,FL?838:640,4,36);txt('CYBER WAR',76,FL?853:655,20,'#dbe8e2','left',700);txt('PERBURUAN AKTIF',76,FL?876:678,15,'#8fa39a');txt('CYMOL',1020,FL?853:655,18,R_,'right',700);
 GY=y0;GR=r0;FY=f0;pemburu(ug);
 // nama dan penghitung
 x.save();const s=1.350;x.translate(540-(650+182)*s,1790-(Y2+60)*s);x.scale(s,s);banner(u);x.restore();
 const n=Math.floor(ug*KN)+1;txt('SERANGAN DITANGKAP',294,1962,22,'#a9bbb3');txt(n+'/'+KN,786,1962,22,B,'right',700);for(let i=0;i<KN;i++){x.fillStyle=i<n?B:'#14241e';x.fillRect(294+i*100,1984,92,10)}}
function icon(kind,gl,tag,col,S=192){const c=mk(S,S),g=c.getContext('2d');g.scale(S/192,S/192);g.translate(96,96);g.scale(.78,.78);g.translate(-96,-96);const a=12,b=180;
 if(kind=='full'||kind=='back'){const e=g.createLinearGradient(0,a,0,b);e.addColorStop(0,'#111a17');e.addColorStop(1,'#040706');g.fillStyle=e;g.beginPath();g.roundRect(a,a,168,168,10);g.fill();g.strokeStyle='#2a4038';g.lineWidth=2.500;g.stroke()}
 if(kind=='full'||kind=='upon'){g.strokeStyle=col;g.lineWidth=3.600;g.lineCap='square';g.shadowColor=col;g.shadowBlur=6;for(const[p,q,i,j]of[[a,a,1,1],[b,a,-1,1],[a,b,1,-1],[b,b,-1,-1]]){g.beginPath();g.moveTo(p+i*20,q);g.lineTo(p,q);g.lineTo(p,q+j*20);g.stroke()}g.shadowBlur=0}
 if(gl){g.save();const k=tag?4.200:4.700;g.translate(96-12*k,(tag?82:96)-12*k);g.scale(k,k);g.lineWidth=5.600/k;g.lineCap='butt';g.lineJoin='miter';if(/h.01/.test(GL[gl]))g.lineCap='round';g.strokeStyle='#eef7f3';g.stroke(new Path2D(GL[gl]));g.restore();
  if(tag){g.letterSpacing='2px';g.font='700 21px Inter';g.textAlign='center';g.fillStyle=col;g.fillText(tag,96,162)}}return c}
