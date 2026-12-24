{
const $=i=>document.getElementById(i),tenang=matchMedia('(prefers-reduced-motion:reduce)').matches;
// jembatan ke Android; di luar aplikasi dipakai data contoh agar bisa diuji di peramban
const AX=window.Alexis||(()=>{const p={};return{daftar:()=>JSON.stringify(window.CONTOH||[]),bawaan:()=>'{}',buka:k=>console.log('buka '+k),info(){},copot(){},ambil:k=>p[k]||'',simpan(k,v){p[k]=v},pasangKunci(){},jadikanUtama(){}}})();
GL.tambah='M12 5v14M5 12h14';
let APP=new Map,slot=[];const kotakIkon=[];
const muatApp=()=>{APP=new Map(JSON.parse(AX.daftar()).map(a=>[a.k,a]));BW=JSON.parse(AX.bawaan())};
let BW={};const BG={phone:'phone',messages:'msg',chrome:'globe',camera:'cam',gallery:'img',settings:'gear'};
const gambarnya=a=>{const[p,c]=a.k.split('/'),l=IKON[p];if(!l){for(const n in BG)if(BW[n]==p)return[BG[n],''];return['','']}const q=l.find(x=>c.endsWith(x[0]))||(p=='com.android.contacts'&&/dial/i.test(c)?['','phone','']:l[0]);return[q[1],q[2]]};
const cariPaket=(p,re)=>{const l=[...APP.values()].filter(a=>a.k.startsWith(p+'/'));return(re&&l.find(a=>re.test(a.k)))||l[0]};
const susunAwal=()=>{const bw=BW,pakai=new Set,cari=n=>{let a=bw[n]&&cariPaket(bw[n],n=='phone'?/dial|phone|twelve/i:null);if(!a)for(const p in IKON){if(IKON[p].some(x=>x[3]==n)&&(a=cariPaket(p)))break}return a&&!pakai.has(a.k)?(pakai.add(a.k),a.k):''};
 const l=[];for(const[i,n]of[[8,'phone'],[9,'messages'],[10,'chrome'],[11,'camera'],[0,'whatsapp'],[1,'instagram'],[2,'terminal'],[3,'youtube'],[4,'maps'],[5,'gallery'],[6,'tokopedia'],[7,'settings']])l[i]=cari(n);
 for(const n of['tiktok','facebook','shopee','telegram','playstore','gmail','spotify','calendar','clock','files','calculator'])for(let i=0;i<8;i++)if(!l[i]){l[i]=cari(n);break}return l};
const simpanSlot=()=>AX.simpan('slot',JSON.stringify(slot));
const ketuk=[];
const buat=i=>{const kk=slot[i],ap=kk&&APP.get(kk),[gl,tag]=ap?gambarnya(ap):['tambah',''],n=ap?ap.n:'';
 const b=document.createElement('button');b.className='ik';b.setAttribute('aria-label',n||'Kotak kosong, pilih aplikasi');
 b.style.left=(IC[i][0]-84)/10.8+'%';b.style.top=(IC[i][1]-84)/23.88+'%';
 const bay=document.createElement('div');bay.className='b';const o=[0,1].map(()=>{const e=document.createElement('div');e.className='o';return e});
 const t=document.createElement('div');t.className='t';const lap=(kind,g,tg,cls)=>{const c=icon(kind,g,tg,B,288);if(cls)c.className=cls;t.append(c);return c};
 const tebal=[1,2,3,4].map(()=>lap('back','','','k')),alas=lap('back','',''),kilau=document.createElement('div');kilau.className='g';t.append(kilau);
 const sudut=lap('upon','',''),glif=gl?lap('glyph',gl,tag):t.appendChild(Object.assign(new Image,{src:'ikon/'+encodeURIComponent(kk),alt:''}));
 b.append(bay,...o,t);if(n&&i<8){const l=document.createElement('div');l.className='n';l.textContent=n;b.append(l)}
 if(kotakIkon[i])kotakIkon[i].replaceWith(b);else $('hp').append(b);kotakIkon[i]=b;if(!ap)b.style.opacity=.55;
 // pegas: p = tekan, rx/ry = kemiringan
 const st={p:0,x:0,y:0},v={p:0,x:0,y:0},tj={p:0,x:0,y:0};let jalan=0,lalu=0;
 const gambar=()=>{const s=b.offsetWidth/100,p=st.p;t.style.transform=`translateZ(${p*26*s}px) rotateX(${st.x}deg) rotateY(${st.y}deg)`;
  tebal.forEach((c,j)=>c.style.transform=`translateZ(${-(j+1)*3.2*p*s}px)`);sudut.style.transform=`translateZ(${p*13*s}px)`;glif.style.transform=`translateZ(${p*30*s}px)`;
  kilau.style.opacity=Math.max(0,Math.min(1,p));kilau.style.transform=`translateZ(${p*2*s}px)`;kilau.style.background=`radial-gradient(circle at ${50+st.y*1.7}% ${50-st.x*1.7}%,#d9ffecaa,#3df59a44 28%,#3df59a00 62%)`;
  bay.style.opacity=Math.max(0,Math.min(1,p))*.85;bay.style.transform=`translate(${-st.y*.5*s}px,${(8+st.x*.5)*p*s}px) scale(${1+p*.12})`};
 const langkah=w=>{const dt=Math.min(.032,(w-lalu)/1000||.016);lalu=w;let gerak=0;for(const k in st){v[k]+=((tj[k]-st[k])*260-v[k]*17)*dt;st[k]+=v[k]*dt;gerak+=Math.abs(v[k])+Math.abs(tj[k]-st[k])}
  gambar();if(gerak>.02)requestAnimationFrame(langkah);else jalan=0};
 const mulai=()=>{if(tenang){Object.assign(st,tj);gambar();return}if(!jalan){jalan=1;lalu=performance.now();requestAnimationFrame(langkah)}};
 const arah=e=>{const r=b.getBoundingClientRect();tj.y=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width-.5)*2))*26;tj.x=-Math.max(-1,Math.min(1,((e.clientY-r.top)/r.height-.5)*2))*26};
 const denyut=()=>{if(!tenang)o.forEach((e,j)=>e.animate([{opacity:.95,transform:'scale(1)'},{opacity:0,transform:`scale(${1.9-j*.35})`}],{duration:620,delay:j*110,easing:'cubic-bezier(.1,.7,.3,1)'}))};
 const lepas=()=>{tj.p=tj.x=tj.y=0;b.style.zIndex='';mulai()};
 let lama=0,awal=null;
 b.addEventListener('pointerdown',e=>{awal=[e.clientX,e.clientY];clearTimeout(lama);lama=setTimeout(()=>{awal=null;lepas();menuKotak(i)},520);arah(e);tj.p=1;b.style.zIndex=5;denyut();mulai()});
 b.addEventListener('pointermove',e=>{if(awal&&Math.hypot(e.clientX-awal[0],e.clientY-awal[1])>14){awal=null;clearTimeout(lama)}if(tj.p){arah(e);mulai()}});
 b.addEventListener('pointerup',()=>{clearTimeout(lama);if(awal){awal=null;setTimeout(()=>{lepas();ap?AX.buka(kk):bukaLaci(i)},170)}else lepas()});
 for(const n of['pointercancel','pointerleave'])b.addEventListener(n,()=>{clearTimeout(lama);awal=null;lepas()});
 b.addEventListener('contextmenu',e=>e.preventDefault());
 gambar();ketuk[i]=()=>{if(tj.p)return;tj.p=.75;tj.x=10;tj.y=-12;denyut();mulai();setTimeout(()=>{if(tj.p===.75)lepas()},260)};
};
const jam=()=>{const d=new Date();$('jam').textContent=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');$('tgl').textContent=d.toLocaleDateString('id-ID',{weekday:'long'}).toUpperCase()+' // '+[d.getDate(),d.getMonth()+1].map(n=>String(n).padStart(2,'0')).join('.')+'.'+d.getFullYear()};jam();setInterval(jam,5000);
const pilih=m=>{FL=m;$('wkt').className=m?'datar':'';$('bola').setAttribute('aria-pressed',!m);$('datar').setAttribute('aria-pressed',!!m);diam()};
const diam=()=>{if(tenang&&siap)frame(.37,.37)};
// laba-laba hidup dan efek sentuh
OTO=tenang?1:0;
const lb={x:860,y:1500,h:-1.2,v:0,tx:240,ty:1250,buru:0,ganti:0,ft:null},AT=$('atas').getContext('2d'),fx=[],ge=[],kena=new Set();let wl=0;
const kotak=[[40,Y2,560,H2],[624,Y2,416,H2],[40,Y4,1000,H4]];
const titik=e=>{const r=$('hp').getBoundingClientRect();return[(e.clientX-r.left)/r.width*1080,(e.clientY-r.top)/r.height*2388]};
const acak=(a,b)=>a+Math.random()*(b-a);
const ledak=(X,Y,besar)=>{const cab=Array.from({length:besar?10:4},(_,i)=>{let a=Math.round(i*8/10)*Math.PI/4,p=[X,Y];const l=[p];for(let j=0;j<4;j++){const d=acak(22,64);p=[p[0]+Math.cos(a)*d,p[1]+Math.sin(a)*d];l.push(p);a+=[-1,0,1][Math.floor(Math.random()*3)]*Math.PI/4}return l});
 const kp=kotak.find(([a,b,w,h])=>X>a&&X<a+w&&Y>b&&Y<b+h)||(FL&&X>FX&&X<FX+FW&&Y>FY&&Y<FY+FH?[FX,FY,FW,FH]:null),bola=!FL&&Math.hypot(X-GX,Y-GY)<GR;
 fx.push({X,Y,t0:performance.now(),cab,kp:besar?kp:null,bola:besar&&bola,besar,hr:besar?Array.from({length:14},()=>({a:acak(0,TAU),v:acak(90,300),g:Math.floor(acak(0,MG.length))})):[]});if(fx.length>14)fx.shift()};
if(!tenang){let akhirP=null;$('hp').addEventListener('pointerdown',e=>{if(e.target.closest('#bar'))return;const p=titik(e);ledak(...p,1);Object.assign(lb,{tx:p[0],ty:p[1],buru:1});akhirP=p},true);
 $('hp').addEventListener('pointermove',e=>{if(!e.buttons||!akhirP)return;const p=titik(e);if(Math.hypot(p[0]-akhirP[0],p[1]-akhirP[1])>70){ledak(...p,0);lb.tx=p[0];lb.ty=p[1];lb.buru=1;akhirP=p}},true)}
const hidup=w=>{if(tenang)return;const dt=Math.min(.05,(w-wl)/1000||.03);wl=w;
 x.globalCompositeOperation='lighter';for(let i=fx.length-1;i>=0;i--){const f=fx[i],t=(w-f.t0)/900;if(t>=1){fx.splice(i,1);continue}if(t<0)continue;const e=1-(1-t)**3,m=1-t;
  x.lineCap='butt';for(const[r,c,l]of f.besar?[[190,B,5],[130,V,3],[70,R_,3]]:[[60,B,3]]){x.globalAlpha=m;x.strokeStyle=c;x.lineWidth=l;x.save();x.translate(f.X,f.Y);x.rotate(e*.785);x.strokeRect(-r*e,-r*e,2*r*e,2*r*e);x.restore()}
  for(const l of f.cab){const n=e*(l.length-1);x.strokeStyle=B;for(const[lw,al]of[[10,.18],[3,1]]){x.lineWidth=lw;x.globalAlpha=al*m;x.beginPath();x.moveTo(...l[0]);let u=l[0];for(let j=1;j<l.length&&j-1<n;j++){const q=Math.min(1,n-j+1);u=[l[j-1][0]+(l[j][0]-l[j-1][0])*q,l[j-1][1]+(l[j][1]-l[j-1][1])*q];x.lineTo(...u)}x.stroke();if(lw==3)dot(...u,16,B,m)}}
  for(const h of f.hr){x.globalAlpha=m;x.drawImage(GA[1],h.g*30,0,30,32,f.X+Math.cos(h.a)*h.v*e-15,f.Y+Math.sin(h.a)*h.v*e+90*t*t-16,30,32)}
  if(f.kp){const[a,b,W1,H1]=f.kp;x.globalAlpha=m*.16;x.fillStyle=B;x.fillRect(a,b,W1,H1);x.globalAlpha=m;x.strokeStyle='#e9fff5';x.lineWidth=5;x.strokeRect(a,b,W1,H1);x.fillStyle=B;x.fillRect(a,b+H1*e,W1,5)}
  if(f.bola)for(const k of[0,.18]){const q=Math.max(0,e-k);x.globalAlpha=m;x.strokeStyle=k?V:B;x.lineWidth=5;x.beginPath();x.arc(GX,GY,GR+4+70*q,0,TAU);x.stroke()}}
 x.globalAlpha=1;x.globalCompositeOperation='source-over';
 // gerak
 let dx=lb.tx-lb.x,dy=lb.ty-lb.y,d=Math.hypot(dx,dy);if(d<46&&w>lb.ganti){if(lb.buru){lb.buru=0;lb.ganti=w+900;ledak(lb.x,lb.y,0)}else{lb.tx=acak(130,950);lb.ty=acak(150,2200);lb.ganti=w+acak(200,1200)}}
 const mau=d<46?0:lb.buru?620:210;lb.v+=(mau-lb.v)*Math.min(1,dt*6);if(d>=46){let b=Math.atan2(dy,dx)-lb.h;b=Math.atan2(Math.sin(b),Math.cos(b));lb.h+=Math.max(-1,Math.min(1,b*1.6))*dt*(lb.buru?6.5:3);lb.x+=Math.cos(lb.h)*lb.v*dt*Math.max(.15,Math.cos(b));lb.y+=Math.sin(lb.h)*lb.v*dt*Math.max(.15,Math.cos(b))}
 lb.x=Math.max(60,Math.min(1020,lb.x));lb.y=Math.max(60,Math.min(2330,lb.y));
 if(!lb.ft)lb.ft=LG.map(l=>({p:kaki(lb.x,lb.y,lb.h,l),e:1}));
 const lama=lb.buru?.09:.16,ada=[0,1].map(g=>lb.ft.some((f,i)=>LG[i].ph*2==g&&f.e<1));
 lb.ft.forEach((f,i)=>{const l=LG[i],g=l.ph*2,r=kaki(lb.x+Math.cos(lb.h)*lb.v*.13,lb.y+Math.sin(lb.h)*lb.v*.13,lb.h,l),j=Math.hypot(r[0]-f.p[0],r[1]-f.p[1]);
  if(f.e>=1&&(j>35&&!ada[1-g]||j>96)){f.a=f.p;f.e=0;ada[g]=true}if(f.e<1){f.e=Math.min(1,f.e+dt/lama);const s=f.e*f.e*(3-2*f.e);f.p=[f.a[0]+(r[0]-f.a[0])*s,f.a[1]+(r[1]-f.a[1])*s];if(f.e>=1)ge.push({x:f.p[0],y:f.p[1],c:B,R:46,w:2,t:w,d:520})}});
 for(const o of SAS()){const k=o.x+'_'+o.y,m=Math.hypot(lb.x-o.x,lb.y-o.y)<o.r;if(m&&!kena.has(k)){kena.add(k);ge.push({x:o.x,y:o.y,c:o.c,R:o.R,w:5,t:w,d:1300});if(o.ikon!==undefined)ketuk[o.ikon]?.()}else if(!m)kena.delete(k)}
 for(const k in CT){const q=pr(CT[k],1.002),m=q.z>.1&&Math.hypot(lb.x-q.x,lb.y-q.y)<46;if(m&&!kena.has(k)){kena.add(k);ge.push({x:q.x,y:q.y,c:T,R:120,w:4,t:w,d:1000})}else if(!m)kena.delete(k)}
 x=AT;x.clearRect(0,0,1080,2388);
 for(let i=ge.length-1;i>=0;i--){const g=ge[i],e=(w-g.t)/g.d;if(e>=1)ge.splice(i,1);else gel(g.x,g.y,e,g.c,g.R,g.w)}
 spider(lb.x,lb.y,lb.h,lb.ft.map(f=>[...f.p,f.e<1]),w/3000%1);x=CX0};
let siap=false,akhir=0;const pilihSimpan=m=>{pilih(m);AX.simpan('peta',String(m))};$('bola').onclick=()=>pilihSimpan(0);$('datar').onclick=()=>pilihSimpan(1);
// mutu gambar menyesuaikan kemampuan HP
let mutu=1,jeda=31,hemat=AX.ambil('hemat')=='1',hitung=0,lambat=0,sbl=0;
const aturMutu=q=>{mutu=q;for(const c of[cv,$('atas')]){c.width=Math.round(1080*q);c.height=Math.round(2388*q);c.getContext('2d').setTransform(q,0,0,q,0,0)}};
const aturHemat=()=>{jeda=hemat?62:31;aturMutu(hemat?.6:Number(AX.ambil('mutu'))||1);hitung=lambat=0};
const putar=w=>{requestAnimationFrame(putar);if(document.hidden||$('laci').classList.contains('buka')||w-akhir<jeda)return;const d=w-sbl;sbl=w;akhir=w;frame((w/12000+.3)%1,(w/24000+.33)%1);hidup(w);
 // jeda > 3 detik berarti layar baru dibuka lagi, bukan lambat
 if(!hemat&&d<3000){hitung++;lambat+=d;const r=lambat/hitung;if(hitung>=90||hitung>=6&&r>220){if(r>52){if(mutu>.4){aturMutu(mutu>.8?.7:.38);AX.simpan('mutu',String(mutu))}else jeda=r>220?500:62}console.log('jeda bingkai '+Math.round(r)+' ms, mutu '+mutu);hitung=lambat=0}}};
// lembar menu
const lembar=(judul,ket,isi)=>{const l=$('lembar');l.textContent='';const b=document.createElement('b');b.textContent=judul;l.append(b);if(ket){const p=document.createElement('p');p.textContent=ket;l.append(p)}for(const[t,f]of[...isi,['Batal',()=>{}]]){const k=document.createElement('button');k.textContent=t;k.onclick=()=>{$('tirai').classList.remove('buka');f()};l.append(k)}$('tirai').classList.add('buka')};
$('tirai').onclick=e=>{if(e.target==$('tirai'))$('tirai').classList.remove('buka')};
const taruh=(i,k)=>{slot[i]=k;simpanSlot();buat(i)};
const menuKotak=i=>{const a=APP.get(slot[i]);if(!a){bukaLaci(i);return}lembar(a.n,'',[['Ganti aplikasi di kotak ini',()=>bukaLaci(i)],['Kosongkan kotak',()=>taruh(i,'')],['Info aplikasi',()=>AX.info(a.k)]])};
const menuApp=a=>lembar(a.n,'',[...[0,1].map(b=>['Taruh di baris '+(b+1),()=>{let i=[0,1,2,3].map(n=>n+b*4).find(n=>!slot[n]);if(i===undefined)i=b*4+3;taruh(i,a.k);tutupLaci()}]),['Info aplikasi',()=>AX.info(a.k)],['Copot pemasangan',()=>AX.copot(a.k)]]);
const menuAtur=()=>lembar('ALEXIS // atur','Layar kunci memakai peta yang sedang dipilih.',[['Pasang layar kunci laba-laba',()=>AX.pasangKunci()],['Jadikan launcher utama',()=>AX.jadikanUtama()],[hemat?'Matikan hemat baterai':'Nyalakan hemat baterai',()=>{hemat=!hemat;AX.simpan('hemat',hemat?'1':'0');aturHemat()}],['Kembalikan susunan ikon awal',()=>{slot=susunAwal();simpanSlot();gambarSemua()}]]);
$('atur').onclick=menuAtur;
// laci semua aplikasi
let tujuan=null,laciBasi=true;
const isiLaci=()=>{laciBasi=false;$('isi').textContent='';for(const a of APP.values()){const b=document.createElement('button'),p=document.createElement('div'),s=document.createElement('span'),[g,t]=gambarnya(a);p.className='p';p.append(icon('full',g,t,B,144));if(!g)p.append(Object.assign(new Image,{loading:'lazy',src:'ikon/'+encodeURIComponent(a.k),alt:''}));s.textContent=a.n;b.dataset.n=a.n.toLowerCase();b.append(p,s);
  let lama=0,tahan=false;b.addEventListener('pointerdown',()=>{tahan=false;lama=setTimeout(()=>{tahan=true;if(tujuan===null)menuApp(a)},520)});for(const n of['pointerup','pointercancel','pointerleave','pointermove'])b.addEventListener(n,e=>{if(n!='pointermove'||Math.abs(e.movementY)>4)clearTimeout(lama)});
  b.onclick=()=>{if(tahan)return;if(tujuan!==null){taruh(tujuan,a.k);tutupLaci()}else{AX.buka(a.k);setTimeout(tutupLaci,400)}};b.oncontextmenu=e=>e.preventDefault();$('isi').append(b)}};
const bukaLaci=(i=null)=>{tujuan=i;$('pesan').textContent=i===null?'':'Pilih aplikasi untuk kotak '+(i+1);if(laciBasi)isiLaci();$('cari').value='';saring();$('isi').scrollTop=0;$('laci').classList.add('buka')};
const tutupLaci=()=>{$('laci').classList.remove('buka');$('cari').blur();tujuan=null};
const saring=()=>{const q=$('cari').value.trim().toLowerCase();for(const b of $('isi').children)b.style.display=b.dataset.n.includes(q)?'':'none'};
$('cari').oninput=saring;$('tutup').onclick=tutupLaci;
let ly=null;$('isi').addEventListener('touchstart',e=>{ly=$('isi').scrollTop<=0?e.touches[0].clientY:null},{passive:true});$('isi').addEventListener('touchend',e=>{if(ly!==null&&$('isi').scrollTop<=0&&e.changedTouches[0].clientY-ly>110)tutupLaci()});
// geser ke atas: laci; tahan area kosong: menu atur
let gs=null,tk=0;$('hp').addEventListener('pointerdown',e=>{gs=[e.clientX,e.clientY];clearTimeout(tk);if(!e.target.closest('.ik,#bar'))tk=setTimeout(menuAtur,650)});
$('hp').addEventListener('pointermove',e=>{if(gs&&Math.hypot(e.clientX-gs[0],e.clientY-gs[1])>14)clearTimeout(tk)});
for(const n of['pointerup','pointercancel'])$('hp').addEventListener(n,e=>{clearTimeout(tk);if(gs&&n=='pointerup'&&gs[1]-e.clientY>80&&Math.abs(e.clientX-gs[0])<gs[1]-e.clientY)bukaLaci();gs=null});
document.addEventListener('contextmenu',e=>e.preventDefault());
const gambarSemua=()=>{for(let i=0;i<12;i++)buat(i)};
// dipanggil dari Android
window.pulang=()=>{$('tirai').classList.remove('buka');tutupLaci()};
window.muatUlang=()=>{muatApp();let ubah=false;slot.forEach((k,i)=>{if(k&&!APP.has(k)){slot[i]='';ubah=true}});if(ubah)simpanSlot();gambarSemua();laciBasi=true;if($('laci').classList.contains('buka')){isiLaci();saring()}};
muatApp();try{slot=JSON.parse(AX.ambil('slot'))}catch(e){slot=susunAwal();simpanSlot()}
gambarSemua();pilih(AX.ambil('peta')=='1'?1:0);aturHemat();
initGlobe('bumi.jpg','lapisan.jpg').then(()=>{siap=true;console.log('ALEXIS siap, aplikasi: '+APP.size+', layar '+innerWidth+'x'+innerHeight+(tenang?', animasi dimatikan sistem':''));$('tepi').getContext('2d').drawImage(ST,0,0,270,597);if(tenang)diam();else requestAnimationFrame(putar)}).catch(e=>console.error('globe gagal: '+e));
}
