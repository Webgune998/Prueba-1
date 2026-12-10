/* =====================================================================
   PUEBLO · motor del juego (mapa, vecinos, edificios, sucesos)
   Depende de la capa core: S, save, render, toast, esc, T, MES, $,
   y de la capa Plus: PLUS, plusAsk, pbx.
   ===================================================================== */
var PB_W=1966,PB_H=1060;
var PB_P=[{id:'vox',n:'VOX',c:'#5bb030'},{id:'psoe',n:'PSOE',c:'#e0242a'},{id:'pp',n:'PP',c:'#1f6fd1'},{id:'salf',n:'Se Acabó La Fiesta',c:'#3d4250'},{id:'podemos',n:'Podemos',c:'#6c2d82'}];
var PB_CAT=[['viv','Viviendas'],['deco','Decoración'],['nat','Naturaleza'],['com','Comercio'],['ser','Servicios'],['ocio','Ocio'],['mon','Monumentos']];
var PB_B=[
 {t:'cabana',k:'viv',n:'Cabaña',c:30,cap:2,inc:1,d:'Para 2 vecinos. +1 moneda al día.'},
 {t:'casa',k:'viv',n:'Casa',c:50,cap:4,inc:2,d:'Para 4 vecinos. +2 monedas al día.'},
 {t:'chalet',k:'viv',n:'Chalet',c:120,cap:6,inc:4,d:'Para 6 vecinos. +4 monedas al día.'},
 {t:'pisos',k:'viv',n:'Edificio de pisos',c:220,cap:12,inc:8,d:'Para 12 vecinos. +8 monedas al día.'},
 {t:'mansion',k:'viv',n:'Mansión',c:400,cap:8,inc:12,d:'Para 8 vecinos con mucho estilo. +12 al día.'},
 {t:'valla',k:'deco',n:'Valla',c:5,fe:1,d:'+1 de felicidad.'},
 {t:'papelera',k:'deco',n:'Papelera',c:6,fe:1,d:'Un pueblo limpio. +1 de felicidad.'},
 {t:'maceta',k:'deco',n:'Macetero',c:8,fe:1,d:'Flores en la calle. +1 de felicidad.'},
 {t:'buzon',k:'deco',n:'Buzón',c:12,fe:1,d:'Para las cartas. +1 de felicidad.'},
 {t:'banco',k:'deco',n:'Banco',c:15,fe:2,d:'Para descansar. +2 de felicidad.'},
 {t:'bandera',k:'deco',n:'Bandera',c:18,fe:2,d:'Con los colores de tu partido. +2 de felicidad.'},
 {t:'farola',k:'deco',n:'Farola',c:20,fe:2,d:'Ilumina las calles. +2 de felicidad.'},
 {t:'fuente',k:'deco',n:'Fuente',c:25,fe:3,d:'Agua fresca. +3 de felicidad.'},
 {t:'kiosco',k:'deco',n:'Kiosco de prensa',c:35,inc:1,fe:2,d:'+1 moneda al día y +2 de felicidad.'},
 {t:'arcoflor',k:'deco',n:'Arco de flores',c:45,fe:4,d:'Precioso para fotos. +4 de felicidad.'},
 {t:'reloj',k:'deco',n:'Reloj de plaza',c:60,fe:4,d:'Marca la hora real. +4 de felicidad.'},
 {t:'arbusto',k:'nat',n:'Arbusto',c:6,fe:1,d:'+1 de felicidad.'},
 {t:'arbol',k:'nat',n:'Árbol',c:10,fe:2,d:'Da sombra. +2 de felicidad.'},
 {t:'pino',k:'nat',n:'Pino',c:12,fe:2,d:'Huele a bosque. +2 de felicidad.'},
 {t:'palmera',k:'nat',n:'Palmera',c:20,fe:3,d:'Ambiente de playa. +3 de felicidad.'},
 {t:'manzano',k:'nat',n:'Manzano',c:25,inc:1,fe:2,d:'+1 moneda al día y +2 de felicidad.'},
 {t:'flores',k:'nat',n:'Jardín de flores',c:30,fe:4,d:'+4 de felicidad.'},
 {t:'colmena',k:'nat',n:'Colmena',c:35,inc:2,d:'Miel del pueblo. +2 monedas al día.'},
 {t:'huerto',k:'nat',n:'Huerto',c:40,inc:3,d:'+3 monedas al día.'},
 {t:'estanque',k:'nat',n:'Estanque con patos',c:55,fe:5,d:'+5 de felicidad.'},
 {t:'granja',k:'nat',n:'Granja',c:120,inc:8,d:'+8 monedas al día.'},
 {t:'molino',k:'nat',n:'Molino de viento',c:140,inc:9,fe:2,d:'+9 monedas al día y +2 de felicidad.'},
 {t:'heladeria',k:'com',n:'Heladería',c:70,inc:4,fe:2,d:'+4 monedas al día y +2 de felicidad.'},
 {t:'panaderia',k:'com',n:'Panadería',c:75,inc:6,d:'Pan recién hecho. +6 monedas al día.'},
 {t:'cafeteria',k:'com',n:'Cafetería',c:90,inc:6,fe:1,d:'+6 monedas al día y +1 de felicidad.'},
 {t:'farmacia',k:'com',n:'Farmacia',c:100,inc:5,fe:2,d:'+5 monedas al día y +2 de felicidad.'},
 {t:'pizzeria',k:'com',n:'Pizzería',c:110,inc:7,fe:2,d:'+7 monedas al día y +2 de felicidad.'},
 {t:'mercado',k:'com',n:'Mercado',c:130,inc:8,d:'Puestos de fruta y verdura. +8 al día.'},
 {t:'gasolinera',k:'com',n:'Gasolinera',c:160,inc:9,d:'+9 monedas al día.'},
 {t:'super',k:'com',n:'Supermercado',c:180,inc:12,fe:2,d:'Para la compra de todo el pueblo. +12 al día.'},
 {t:'bancof',k:'com',n:'Banco (oficina)',c:250,inc:15,d:'Guarda el dinero del pueblo. +15 al día.'},
 {t:'correos',k:'ser',n:'Oficina de correos',c:80,inc:4,d:'+4 monedas al día.'},
 {t:'ayto',k:'ser',n:'Ayuntamiento',c:100,inc:10,one:1,fe:5,d:'Donde trabaja el alcalde. +10 al día. Solo uno.'},
 {t:'biblioteca',k:'ser',n:'Biblioteca',c:120,inc:5,fe:4,d:'+5 monedas al día y +4 de felicidad.'},
 {t:'escuela',k:'ser',n:'Escuela',c:150,inc:8,fe:3,d:'+8 monedas al día y +3 de felicidad.'},
 {t:'bomberos',k:'ser',n:'Parque de bomberos',c:170,inc:5,fe:4,d:'+5 monedas al día y +4 de felicidad.'},
 {t:'comisaria',k:'ser',n:'Comisaría',c:180,inc:5,fe:4,d:'+5 monedas al día y +4 de felicidad.'},
 {t:'hospital',k:'ser',n:'Hospital',c:200,inc:10,fe:5,d:'+10 monedas al día y +5 de felicidad.'},
 {t:'estacion',k:'ser',n:'Estación de tren',c:300,inc:15,one:1,d:'Con tren de verdad. +15 al día. Solo una.'},
 {t:'universidad',k:'ser',n:'Universidad',c:450,inc:20,one:1,fe:5,d:'+20 monedas al día. Solo una.'},
 {t:'parque',k:'ocio',n:'Parque infantil',c:60,inc:1,fe:5,d:'Con columpio. +5 de felicidad.'},
 {t:'campo',k:'ocio',n:'Campo de fútbol',c:150,inc:6,fe:6,d:'+6 monedas al día y +6 de felicidad.'},
 {t:'piscina',k:'ocio',n:'Piscina',c:180,inc:7,fe:6,d:'+7 monedas al día y +6 de felicidad.'},
 {t:'cine',k:'ocio',n:'Cine',c:200,inc:9,fe:6,d:'+9 monedas al día y +6 de felicidad.'},
 {t:'polideportivo',k:'ocio',n:'Polideportivo',c:240,inc:9,fe:6,d:'+9 monedas al día y +6 de felicidad.'},
 {t:'teatro',k:'ocio',n:'Teatro',c:260,inc:10,fe:7,d:'+10 monedas al día y +7 de felicidad.'},
 {t:'noria',k:'ocio',n:'Noria',c:350,inc:12,fe:8,one:1,d:'Gira de verdad. +12 al día. Solo una.'},
 {t:'faro',k:'mon',n:'Faro',c:280,inc:6,fe:6,one:1,d:'Su luz gira. +6 al día. Solo uno.'},
 {t:'estatua',k:'mon',n:'Estatua del alcalde',c:300,fe:8,one:1,d:'El orgullo del pueblo. Solo una.'},
 {t:'torre',k:'mon',n:'Torre del reloj',c:320,inc:5,fe:8,one:1,d:'+5 al día y +8 de felicidad. Solo una.'},
 {t:'arco',k:'mon',n:'Arco del triunfo',c:500,inc:8,fe:10,one:1,d:'+8 al día y +10 de felicidad. Solo uno.'},
 {t:'castillo',k:'mon',n:'Castillo',c:600,inc:10,fe:12,one:1,d:'+10 al día y +12 de felicidad. Solo uno.'},
 {t:'catedral',k:'mon',n:'Catedral',c:700,inc:12,fe:12,one:1,d:'+12 al día y +12 de felicidad. Solo una.'}];
var PB_J=[['Panadero','Panadera','panaderia'],['Agricultor','Agricultora','huerto'],['Profesor','Profesora','escuela'],['Médico','Médica','hospital'],['Funcionario','Funcionaria','ayto'],['Jardinero','Jardinera','flores'],['Carpintero','Carpintera','casa'],['Cartero','Cartera','correos'],['Músico','Música','teatro'],['Cocinero','Cocinera','pizzeria'],['Programador','Programadora','bancof'],['Pintor','Pintora','estatua'],['Bombero','Bombera','bomberos'],['Cajero','Cajera','super'],['Policía','Policía','comisaria'],['Camarero','Camarera','cafeteria'],['Farmacéutico','Farmacéutica','farmacia'],['Bibliotecario','Bibliotecaria','biblioteca'],['Granjero','Granjera','granja'],['Maquinista','Maquinista','estacion'],['Entrenador','Entrenadora','campo'],['Socorrista','Socorrista','piscina'],['Heladero','Heladera','heladeria'],['Investigador','Investigadora','universidad'],['Frutero','Frutera','mercado']];
var PB_C=[
 ['España',['Lucía','Sofía','Carmen','Marta'],['Hugo','Pablo','Javier','Mateo'],['García','López','Martín','Sánchez','Romero']],
 ['México',['Ximena','Valeria','Fernanda'],['Santiago','Diego','Emiliano'],['Hernández','Ramírez','Torres']],
 ['Argentina',['Martina','Catalina','Abril'],['Thiago','Bautista','Joaquín'],['González','Fernández','Pérez']],
 ['Colombia',['Isabella','Mariana','Daniela'],['Samuel','Alejandro','Sebastián'],['Restrepo','Gómez','Muñoz']],
 ['Francia',['Camille','Léa','Chloé'],['Louis','Gabriel','Arthur'],['Martin','Bernard','Dubois']],
 ['Italia',['Giulia','Chiara','Francesca'],['Lorenzo','Matteo','Leonardo'],['Rossi','Russo','Ferrari']],
 ['Portugal',['Beatriz','Leonor','Inês'],['João','Tiago','Rodrigo'],['Silva','Santos','Ferreira']],
 ['Alemania',['Emma','Hannah','Mia'],['Lukas','Felix','Jonas'],['Müller','Schmidt','Weber']],
 ['Reino Unido',['Olivia','Amelia','Grace'],['Oliver','Harry','George'],['Smith','Jones','Taylor']],
 ['Estados Unidos',['Ava','Emily','Madison'],['Liam','Noah','Ethan'],['Johnson','Miller','Davis']],
 ['Brasil',['Ana','Júlia','Larissa'],['Miguel','Arthur','Heitor'],['Oliveira','Souza','Lima']],
 ['Marruecos',['Fátima','Salma','Aya'],['Youssef','Adam','Amine'],['Alaoui','Benali','Idrissi']],
 ['Japón',['Yui','Sakura','Hana'],['Haruto','Sota','Ren'],['Sato','Suzuki','Takahashi']],
 ['Rumanía',['Ioana','Elena','Maria'],['Andrei','Ștefan','Mihai'],['Popescu','Ionescu','Stan']],
 ['Nigeria',['Chiamaka','Ngozi','Amara'],['Chinedu','Emeka','Tunde'],['Okafor','Adeyemi','Eze']],
 ['India',['Ananya','Priya','Diya'],['Arjun','Rohan','Vihaan'],['Sharma','Patel','Gupta']],
 ['Suecia',['Ebba','Alice','Maja'],['William','Elias','Hugo'],['Andersson','Johansson','Nilsson']],
 ['Perú',['Camila','Valentina','Luciana'],['Gael','Adrián','Matías'],['Quispe','Flores','Rojas']],
 ['Ucrania',['Sofiia','Anna','Daryna'],['Maksym','Artem','Denys'],['Kovalenko','Bondarenko','Shevchenko']],
 ['China',['Mei','Xiu','Lan'],['Wei','Jun','Hao'],['Wang','Li','Zhang']]];
var PB_SK=['#f6d3b3','#eabf98','#d29f73','#a8744d','#7b4f32','#5a3825'],PB_HR=['#2b1d14','#5b3a1e','#a0622d','#e2b45a','#1a1a1a','#8a8a8a','#b8452e'],PB_SH=['#e4572e','#29a19c','#f2c14e','#4c6ef5','#9b5de5','#f15bb5','#00a676','#ff8c42','#3d5a80','#ef476f'],PB_PA=['#2f3e46','#3d405b','#6b4f3a','#22333b','#1d3557','#4a4e69'];
var PB_TIPS=['Cada día que entres llegará un vecino nuevo.','Cada hábito cumplido da +5 monedas al pueblo.','Toca una casa para ver quién vive en ella.','Pasa el ratón por un vecino para ver de dónde es.','Un pueblo feliz da más monedas cada día.','La decoración sube la felicidad del pueblo.','¡Vamos a por el mejor pueblo del mundo!','Arrastra el mapa para recorrer todo el pueblo.'];
var PB_EX0=-300,PB_EY0=-300,PB_EX1=1966+300,PB_EY1=1060+300,PB_WL={x0:-60,y0:-66,x1:2026,y1:1120,t:24};
var PB_AK=[['oveja','Oveja',.9],['vaca','Vaca',1.15],['conejo','Conejo',1],['ciervo','Ciervo',1.1],['zorro','Zorro',1],['caballo','Caballo',1.25],['gallina','Gallina',1],['cerdo','Cerdo',1]];
var PB_XV=[14,494,983,1472,1952],PB_YH=[110,250,390,530,670,810,950];
function pk(a){return a[Math.floor(Math.random()*a.length)];}
function pbDef(t){for(var i=0;i<PB_B.length;i++)if(PB_B[i].t===t)return PB_B[i];return null;}
function pbParty(){var id=S.pb&&S.pb.party;for(var i=0;i<PB_P.length;i++)if(PB_P[i].id===id)return PB_P[i];return PB_P[0];}
function pbPlot(i){var c=i%16,r=Math.floor(i/16);return {x:30+Math.floor(c/4)*489+(c%4)*113,y:Math.floor(r/2)*280+12+(r%2)*106,w:100,h:90};}
function pbFreeT(d){return d.k==='viv'||d.k==='deco'||d.k==='nat'||d.t==='ayto';}
function pbFreeP(i){var c=i%16,r=Math.floor(i/16),bk=Math.floor(c/4);return bk>=1&&bk<=2&&r>=2&&r<=5;}
function pbViv(){return S.pb.b.filter(function(b){var d=pbDef(b.t);return d&&d.k==='viv';}).length;}
function pbLock(d){if(PLUS)return '';if(!pbFreeT(d))return 'Este edificio es de Anprovilla Plus. Hazte Plus para expandir tu pueblo con todos los edificios.';if(d.k==='viv'&&pbViv()>=5)return 'Con la versión gratis puedes tener hasta 5 viviendas. Hazte Plus para expandir tu pueblo sin límite.';return '';}
function pbKind(t){var d=pbDef(t);return d?d.k:'viv';}
function pbBox(b){if(b.x!==undefined)return {x:b.x-50,y:b.y-90,w:100,h:90};return pbPlot(b.p);}
function pbFootT(t,x,y){var k=pbKind(t),w=k==='deco'?34:k==='nat'?44:92,h=k==='deco'?22:k==='nat'?26:56;return {x:x-w/2,y:y-h,w:w,h:h};}
function pbFoot(b){var bx=pbBox(b);return pbFootT(b.t,bx.x+50,bx.y+90);}
function pbHitBox(b){var f=pbFoot(b),k=pbKind(b.t),hh=k==='deco'?44:k==='nat'?72:100;return {x:f.x-4,y:f.y+f.h-hh,w:f.w+8,h:hh+6};}
var PB_ROADS=[[0,220,PB_W,60],[0,500,PB_W,60],[0,780,PB_W,60],[469,0,50,PB_H],[958,0,50,PB_H],[1447,0,50,PB_H]],PB_FREE={x0:519,y0:292,x1:1447,y1:768},PBGHOST=null,PBMOVE=-1;
function pbOv(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;}
/* Devuelve '' si se puede construir ahí, o el motivo: fuera, calle, ocupado o plus */
function pbCanPlace(t,x,y,skip){var f=pbFootT(t,x,y);if(f.x<0||f.y<0||f.x+f.w>PB_W||f.y+f.h>PB_H)return 'fuera';
 for(var i=0;i<PB_ROADS.length;i++){var r=PB_ROADS[i];if(pbOv(f,{x:r[0],y:r[1],w:r[2],h:r[3]}))return 'calle';}
 for(var j=0;j<S.pb.b.length;j++){if(j!==skip&&pbOv(f,pbFoot(S.pb.b[j])))return 'ocupado';}
 if(!PLUS&&!(f.x>=PB_FREE.x0&&f.x+f.w<=PB_FREE.x1&&f.y>=PB_FREE.y0&&f.y+f.h<=PB_FREE.y1))return 'plus';
 return '';}
function pbAt(i){var b=S.pb.b;for(var k=0;k<b.length;k++)if(b[k].p===i)return k;return -1;}
function pbMig(){var pb=S.pb;if(!pb||pb.v===2)return;pb.b.forEach(function(b){var c=b.p%8,r=Math.floor(b.p/8);b.p=(r+2)*16+c+4;});if(pb.fel===undefined)pb.fel=70;pb.v=2;}
function pbFel(){return S.pb.fel===undefined?70:S.pb.fel;}
function pbParts(){var bl=0;S.pb.b.forEach(function(b){var d=pbDef(b.t);if(d&&d.inc)bl+=d.inc;});return {base:5,tax:S.pb.people.length,bld:bl,fel:Math.round((pbFel()-50)/10)};}
function pbIncome(){var q=pbParts();return Math.max(1,q.base+q.tax+q.bld+q.fel);}
function pbMayor(){return (S.pb&&S.pb.mayor)||'Paco';}
function pbValue(){var s=S.pb.people.length*10+pbFel()*2;S.pb.b.forEach(function(b){var d=pbDef(b.t);if(d)s+=d.c;});return s;}
function pbNewPerson(){var c=pk(PB_C),f=Math.random()<.5,j=pk(PB_J);
 return {n:pk(f?c[1]:c[2])+' '+pk(c[3]),c:c[0],j:f?j[1]:j[0],jb:j[2],f:f,sk:pk(PB_SK),hr:pk(PB_HR),hs:f?pk([1,1,0,3]):pk([0,0,2,3]),sh:pk(PB_SH),pa:pk(PB_PA),cap:pk(PB_SH),d:T};}
function pbNewEvent(){
 var h=S.pb.evh||[],k,tries=0;do{k=Math.floor(Math.random()*PB_EV.length);tries++;}while(h.indexOf(k)>-1&&tries<40);
 h.push(k);S.pb.evh=h.slice(-40);var pi=Math.floor(Math.random()*S.pb.people.length),p=S.pb.people[pi];
 S.pb.ev={k:k,n:p.n,c:p.c,j:p.j,pi:pi,d:T};S.pb.evr=null;}
function pbDaily(){
 if(!S.pb)return null;pbMig();if(S.pb.last===T)return null;
 var inc=pbx(pbIncome()),p=pbNewPerson();S.pb.coins+=inc;S.pb.people.push(p);S.pb.last=T;PBNEW=S.pb.people.length-1;pbNewEvent();return {p:p,inc:inc};}
function pbFill(s,e){return s.replace(/\{a\}/g,pbMayor()).replace(/\{n\}/g,e.n).replace(/\{c\}/g,e.c).replace(/\{j\}/g,e.j);}
function pbResolve(o){
 var e=S.pb.ev;if(!e)return;var op=PB_EV[e.k][o+1],m=op[1],f=op[2],x=op[4],extra='';
 S.pb.coins=Math.max(0,S.pb.coins+m);S.pb.fel=Math.max(0,Math.min(100,pbFel()+f));
 if(x==='out'){var ix=-1;S.pb.people.forEach(function(p,i){if(ix<0&&p.n===e.n)ix=i;});if(ix>-1&&S.pb.people.length>1){S.pb.people.splice(ix,1);PBREF=null;extra=' ('+e.n+' ya no vive en el pueblo)';}}
 if(x==='in'){var np=pbNewPerson();S.pb.people.push(np);PBNEW=S.pb.people.length-1;extra=' Ha llegado '+np.n+' desde '+np.c+'.';}
 S.pb.evr={t:pbFill(op[3],e)+extra,m:m,f:f,q:pbFill(PB_EV[e.k][0],e)};
 S.pb.log=(S.pb.log||[]).concat([{d:T,t:pbFill(PB_EV[e.k][0],e),r:pbFill(op[3],e)}]).slice(-8);
 S.pb.ev=null;save();render();}
function pbAssign(){
 var A={home:{},work:{},res:{},wk:{}},slots=[];
 S.pb.b.forEach(function(b,ix){var d=pbDef(b.t);if(d&&d.cap)for(var k=0;k<d.cap;k++)slots.push(ix);});
 S.pb.people.forEach(function(p,i){if(i<slots.length){A.home[i]=slots[i];(A.res[slots[i]]=A.res[slots[i]]||[]).push(i);}});
 var cnt={};S.pb.people.forEach(function(p,i){if(!p.jb)return;var bs=[];S.pb.b.forEach(function(b,ix){if(b.t===p.jb)bs.push(ix);});if(!bs.length)return;cnt[p.jb]=(cnt[p.jb]||0)+1;var w=bs[cnt[p.jb]%bs.length];A.work[i]=w;(A.wk[w]=A.wk[w]||[]).push(i);});
 return A;}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
function lbl(g,t,cx,y,bg,fg){g.font='bold 8px system-ui,sans-serif';g.textAlign='center';var w=g.measureText(t).width+8;g.fillStyle=bg;rr(g,cx-w/2,y-7,w,11,3);g.fill();g.fillStyle=fg||'#fff';g.fillText(t,cx,y+2);}
function wnd(g,x,y,w,h,on){g.fillStyle=on?'#ffd774':'#9ed2f0';g.fillRect(x,y,w,h);g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=1;g.strokeRect(x,y,w,h);}
function tri(g,a,b,c,d,e,f,col){g.fillStyle=col;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.lineTo(e,f);g.closePath();g.fill();}
function flag(g,x,y,col,tm,s){s=s||1;g.fillStyle='#555';g.fillRect(x-1,y,2,30*s);g.fillStyle=col;g.beginPath();g.moveTo(x+1,y);for(var q=0;q<=8;q++)g.lineTo(x+1+q*3*s,y+Math.sin(tm*5+q*.8)*1.6);for(var q2=8;q2>=0;q2--)g.lineTo(x+1+q2*3*s,y+12*s+Math.sin(tm*5+q2*.8)*1.6);g.closePath();g.fill();}
function shop(g,x,y,w,a1,a2,txt,lb){g.fillStyle=w;g.fillRect(x+8,y+34,84,56);g.fillStyle='#4a4a4a';g.fillRect(x+5,y+30,90,6);for(var k=0;k<7;k++){g.fillStyle=k%2?a1:a2;g.fillRect(x+8+k*12,y+46,12,8);g.beginPath();g.arc(x+14+k*12,y+54,6,0,Math.PI);g.fill();}wnd(g,x+14,y+62,40,22,false);g.fillStyle='#6b4226';g.fillRect(x+62,y+62,18,28);lbl(g,txt,x+50,y+41,lb||a1);}
function civic(g,x,y,w,rf,txt,lb,cols){g.fillStyle=w;g.fillRect(x+6,y+36,88,54);tri(g,x+2,y+38,x+50,y+16,x+98,y+38,rf);if(cols){g.fillStyle='rgba(255,255,255,.85)';for(var k=0;k<4;k++)g.fillRect(x+16+k*20,y+46,6,38);}g.fillStyle='#6b4226';g.fillRect(x+43,y+68,14,22);lbl(g,txt,x+50,y+30,lb);}
var DR={
 arbol:function(g,x,y,tm,ix){var s=Math.sin(tm*1.4+ix)*1.6,cx=x+50;g.fillStyle='#7a4b2a';g.fillRect(cx-5,y+52,10,38);g.fillStyle='#2f8f46';g.beginPath();g.arc(cx-15+s*.5,y+52,18,0,7);g.arc(cx+15+s*.5,y+52,18,0,7);g.fill();g.fillStyle='#38a852';g.beginPath();g.arc(cx+s,y+38,24,0,7);g.fill();g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.arc(cx-7+s,y+30,8,0,7);g.fill();},
 manzano:function(g,x,y,tm,ix){DR.arbol(g,x,y,tm,ix);var s=Math.sin(tm*1.4+ix)*1.6;g.fillStyle='#e23b3b';[[-14,48],[10,32],[16,52],[-4,26],[-20,36],[4,46]].forEach(function(a){g.beginPath();g.arc(x+50+a[0]+s,y+a[1],3.2,0,7);g.fill();});},
 pino:function(g,x,y,tm,ix){var cx=x+50,s=Math.sin(tm*1.2+ix);g.fillStyle='#6b4226';g.fillRect(cx-4,y+70,8,20);[[74,30],[54,25],[34,19]].forEach(function(a,i){tri(g,cx-a[1]+s*i*.4,y+a[0],cx+s*i*.7,y+a[0]-28,cx+a[1]+s*i*.4,y+a[0],i%2?'#2c7a3f':'#25683a');});},
 arbusto:function(g,x,y){g.fillStyle='#2f8f46';g.beginPath();g.arc(x+36,y+78,13,0,7);g.arc(x+64,y+78,13,0,7);g.fill();g.fillStyle='#3faa56';g.beginPath();g.arc(x+50,y+72,15,0,7);g.fill();g.fillStyle='#f06292';g.beginPath();g.arc(x+44,y+68,2.5,0,7);g.arc(x+60,y+76,2.5,0,7);g.fill();},
 palmera:function(g,x,y,tm,ix){var s=Math.sin(tm*1.3+ix)*3,cx=x+50;g.strokeStyle='#9c6b3c';g.lineWidth=7;g.beginPath();g.moveTo(cx-6,y+90);g.quadraticCurveTo(cx+10,y+55,cx+2+s*.3,y+24);g.stroke();g.strokeStyle='#2f9e4f';g.lineWidth=4;g.lineCap='round';[[-30,10],[30,8],[-22,-8],[24,-10],[0,-16]].forEach(function(a){g.beginPath();g.moveTo(cx+2+s*.3,y+24);g.quadraticCurveTo(cx+a[0]*.6+s,y+18+a[1]*.5-8,cx+a[0]+s,y+24+a[1]);g.stroke();});g.fillStyle='#6b4226';g.beginPath();g.arc(cx-2,y+28,3,0,7);g.arc(cx+5,y+29,3,0,7);g.fill();},
 flores:function(g,x,y,tm){g.fillStyle='#7b5233';rr(g,x+8,y+56,84,32,8);g.fill();var cs=['#ef476f','#ffd166','#c77dff','#fff','#ff8c42'];for(var r=0;r<3;r++)for(var c=0;c<7;c++){var fx=x+16+c*11,fy=y+62+r*9+Math.sin(tm*2+c)*.6;g.strokeStyle='#3faa56';g.lineWidth=1.5;g.beginPath();g.moveTo(fx,fy+5);g.lineTo(fx,fy);g.stroke();g.fillStyle=cs[(r*7+c)%5];g.beginPath();g.arc(fx,fy,3,0,7);g.fill();}},
 estanque:function(g,x,y,tm){var cx=x+50;g.fillStyle='#8d9aa6';g.beginPath();g.ellipse(cx,y+66,46,22,0,0,7);g.fill();g.fillStyle='#4fb3e8';g.beginPath();g.ellipse(cx,y+65,41,18,0,0,7);g.fill();for(var i=0;i<2;i++){var a=(tm*.6+i/2)%1;g.strokeStyle='rgba(255,255,255,'+(0.6-a*.6)+')';g.lineWidth=1;g.beginPath();g.ellipse(cx-14+i*24,y+64,4+a*12,2+a*5,0,0,7);g.stroke();}g.fillStyle='#3faa56';g.beginPath();g.ellipse(cx+22,y+72,6,3,0,0,7);g.fill();var dx=cx+Math.cos(tm*.5)*26,dy=y+64+Math.sin(tm*.5)*9;g.fillStyle='#fff';g.beginPath();g.ellipse(dx,dy,5,3.5,0,0,7);g.fill();g.beginPath();g.arc(dx+(Math.sin(tm*.5)>0?-4:4),dy-4,2.6,0,7);g.fill();g.fillStyle='#ffb020';g.fillRect(dx+(Math.sin(tm*.5)>0?-8:6),dy-4.5,2.5,1.5);},
 colmena:function(g,x,y,tm){var cx=x+50;g.fillStyle='#6b4226';g.fillRect(cx-16,y+80,4,10);g.fillRect(cx+12,y+80,4,10);g.fillStyle='#e2a93b';g.fillRect(cx-18,y+56,36,24);g.fillStyle='#c98d1e';g.fillRect(cx-20,y+52,40,6);g.fillRect(cx-18,y+66,36,3);g.fillStyle='#333';g.fillRect(cx-4,y+74,8,3);for(var i=0;i<5;i++){var a=tm*2.4+i*1.3;g.fillStyle='#ffd400';g.beginPath();g.arc(cx+Math.cos(a)*(18+i*3),y+56+Math.sin(a*1.3)*12,2,0,7);g.fill();}},
 huerto:function(g,x,y,tm){g.fillStyle='#7b5233';rr(g,x+8,y+40,84,48,6);g.fill();for(var r=0;r<3;r++)for(var c=0;c<6;c++){g.fillStyle=(r+c)%3?'#3fae4f':'#e35d4f';g.beginPath();g.arc(x+18+c*13,y+52+r*14+Math.sin(tm*2+c+r)*.6,4,0,7);g.fill();}g.strokeStyle='#c9a26b';g.lineWidth=2;g.strokeRect(x+5,y+37,90,54);},
 granja:function(g,x,y,tm){g.fillStyle='#b23a30';g.fillRect(x+12,y+40,62,50);g.beginPath();g.moveTo(x+8,y+42);g.lineTo(x+22,y+22);g.lineTo(x+64,y+22);g.lineTo(x+78,y+42);g.closePath();g.fillStyle='#7d2620';g.fill();g.fillStyle='#fff';g.fillRect(x+32,y+60,22,30);g.strokeStyle='#b23a30';g.lineWidth=2;g.beginPath();g.moveTo(x+32,y+60);g.lineTo(x+54,y+90);g.moveTo(x+54,y+60);g.lineTo(x+32,y+90);g.stroke();g.fillStyle='#cfd6dd';g.fillRect(x+78,y+28,16,62);g.beginPath();g.arc(x+86,y+28,8,Math.PI,0);g.fill();},
 molino:function(g,x,y,tm){var cx=x+50;g.fillStyle='#f1ece2';g.beginPath();g.moveTo(cx-14,y+90);g.lineTo(cx-9,y+34);g.lineTo(cx+9,y+34);g.lineTo(cx+14,y+90);g.closePath();g.fill();tri(g,cx-12,y+36,cx,y+20,cx+12,y+36,'#6d4c41');g.fillStyle='#6b4226';g.fillRect(cx-4,y+74,8,16);g.save();g.translate(cx,y+32);g.rotate(tm*1.2);for(var i=0;i<4;i++){g.rotate(Math.PI/2);g.fillStyle='#d9cbb0';g.fillRect(2,-3,34,6);g.strokeStyle='#8a7a5c';g.lineWidth=1;g.strokeRect(2,-3,34,6);}g.restore();g.fillStyle='#555';g.beginPath();g.arc(cx,y+32,3,0,7);g.fill();},
 banco:function(g,x,y){g.fillStyle='#4a3626';g.fillRect(x+24,y+66,4,22);g.fillRect(x+72,y+66,4,22);g.fillStyle='#a8703f';g.fillRect(x+18,y+50,64,5);g.fillRect(x+18,y+58,64,5);g.fillRect(x+16,y+66,68,6);},
 farola:function(g,x,y,tm,ix){var cx=x+50,gl=.55+Math.sin(tm*3+ix)*.08,rg=g.createRadialGradient(cx,y+24,2,cx,y+24,40);rg.addColorStop(0,'rgba(255,214,120,'+gl+')');rg.addColorStop(1,'rgba(255,214,120,0)');g.fillStyle=rg;g.beginPath();g.arc(cx,y+24,40,0,7);g.fill();g.fillStyle='#2b2f38';g.fillRect(cx-2.5,y+26,5,62);g.fillRect(cx-9,y+84,18,5);g.fillStyle='#ffe3a1';g.fillRect(cx-7,y+16,14,12);tri(g,cx-10,y+17,cx,y+8,cx+10,y+17,'#2b2f38');},
 fuente:function(g,x,y,tm){var cx=x+50;g.fillStyle='#9aa3ad';g.beginPath();g.ellipse(cx,y+72,42,15,0,0,7);g.fill();g.fillStyle='#4fb3e8';g.beginPath();g.ellipse(cx,y+70,35,10,0,0,7);g.fill();g.fillStyle='#b8c0c9';g.fillRect(cx-4,y+40,8,30);g.beginPath();g.ellipse(cx,y+42,14,5,0,0,7);g.fill();g.fillStyle='rgba(120,200,255,.9)';for(var i=0;i<8;i++){var a=(tm*1.6+i/8)%1,dxx=(i%2?1:-1)*(4+a*22),dyy=-14+a*a*44-a*30;g.beginPath();g.arc(cx+dxx,y+40+dyy+a*24,2,0,7);g.fill();}},
 valla:function(g,x,y){g.fillStyle='#fff';for(var k=0;k<9;k++){g.fillRect(x+8+k*10,y+64,6,24);tri(g,x+8+k*10,y+64,x+11+k*10,y+59,x+14+k*10,y+64,'#fff');}g.fillRect(x+6,y+70,88,3);g.fillRect(x+6,y+80,88,3);},
 papelera:function(g,x,y){var cx=x+50;g.fillStyle='#2e7d32';rr(g,cx-9,y+62,18,26,3);g.fill();g.fillStyle='#1b5e20';g.fillRect(cx-11,y+59,22,5);g.fillStyle='rgba(255,255,255,.3)';g.fillRect(cx-5,y+66,2,18);},
 maceta:function(g,x,y,tm){var cx=x+50;g.fillStyle='#c0623b';g.beginPath();g.moveTo(cx-16,y+66);g.lineTo(cx+16,y+66);g.lineTo(cx+11,y+90);g.lineTo(cx-11,y+90);g.closePath();g.fill();g.fillStyle='#3faa56';g.beginPath();g.arc(cx-8,y+62,8,0,7);g.arc(cx+8,y+62,8,0,7);g.arc(cx,y+56,9,0,7);g.fill();['#ef476f','#ffd166','#c77dff','#fff'].forEach(function(c,i){g.fillStyle=c;g.beginPath();g.arc(cx-10+i*7,y+54+(i%2)*6+Math.sin(tm*2+i),3,0,7);g.fill();});},
 buzon:function(g,x,y){var cx=x+50;g.fillStyle='#777';g.fillRect(cx-2,y+62,4,28);g.fillStyle='#f5c400';rr(g,cx-11,y+44,22,20,4);g.fill();g.fillStyle='#333';g.fillRect(cx-6,y+50,12,2.5);},
 bandera:function(g,x,y,tm){flag(g,x+44,y+14,pbParty().c,tm,1.8);g.fillStyle='#777';g.fillRect(x+40,y+86,10,4);},
 kiosco:function(g,x,y){g.fillStyle='#2e7d5b';g.fillRect(x+28,y+50,44,40);for(var k=0;k<6;k++){g.fillStyle=k%2?'#fff':'#2e7d5b';g.fillRect(x+24+k*9,y+42,9,9);}wnd(g,x+34,y+58,32,14,false);g.fillStyle='#f2c14e';g.fillRect(x+36,y+76,8,10);g.fillStyle='#ef476f';g.fillRect(x+48,y+76,8,10);lbl(g,'PRENSA',x+50,y+36,'#2e7d5b');},
 arcoflor:function(g,x,y,tm){var cx=x+50;g.strokeStyle='#2f8f46';g.lineWidth=9;g.beginPath();g.arc(cx,y+88,32,Math.PI,0);g.stroke();for(var i=0;i<=10;i++){var a=Math.PI+i*Math.PI/10;g.fillStyle=['#ef476f','#ffd166','#fff','#c77dff'][i%4];g.beginPath();g.arc(cx+Math.cos(a)*32,y+88+Math.sin(a)*32,3.2+Math.sin(tm*2+i)*.4,0,7);g.fill();}},
 reloj:function(g,x,y){var cx=x+50,d=new Date(),h=d.getHours()%12+d.getMinutes()/60,m=d.getMinutes()+d.getSeconds()/60;g.fillStyle='#2b2f38';g.fillRect(cx-3,y+38,6,50);g.fillRect(cx-10,y+86,20,4);g.fillStyle='#fff';g.beginPath();g.arc(cx,y+28,13,0,7);g.fill();g.strokeStyle='#2b2f38';g.lineWidth=2.5;g.stroke();g.lineWidth=2;g.beginPath();g.moveTo(cx,y+28);g.lineTo(cx+Math.sin(h/12*6.283)*6,y+28-Math.cos(h/12*6.283)*6);g.moveTo(cx,y+28);g.lineTo(cx+Math.sin(m/60*6.283)*9.5,y+28-Math.cos(m/60*6.283)*9.5);g.stroke();},
 cabana:function(g,x,y){var cx=x+50;g.fillStyle='#a0703f';g.fillRect(x+24,y+54,52,36);g.strokeStyle='#7d5530';g.lineWidth=1.5;for(var k=0;k<5;k++){g.beginPath();g.moveTo(x+24,y+60+k*7);g.lineTo(x+76,y+60+k*7);g.stroke();}tri(g,x+16,y+58,cx,y+30,x+84,y+58,'#5b3a1e');g.fillStyle='#4a2f17';g.fillRect(cx-7,y+70,14,20);wnd(g,x+30,y+62,10,9,true);},
 casa:function(g,x,y,tm,ix,pan){var cx=x+50,wc=pan?'#f6e6cf':['#f3e3c3','#f7d6c4','#dfe8d3','#e9dcf2'][ix%4];g.fillStyle='#8b8b8b';g.fillRect(x+64,y+14,10,24);var sm=(tm*.5)%1;g.fillStyle='rgba(220,220,220,'+(0.6-sm*.6)+')';g.beginPath();g.arc(x+69+sm*6,y+10-sm*22,4+sm*6,0,7);g.fill();g.fillStyle=wc;g.fillRect(x+14,y+40,72,50);tri(g,x+6,y+44,cx,y+12,x+94,y+44,pan?'#8a5a2b':'#b5473a');g.fillStyle='#6b4226';g.fillRect(cx-8,y+64,16,26);wnd(g,x+22,y+52,16,14,true);wnd(g,x+62,y+52,16,14,true);
  if(pan){for(var k=0;k<6;k++){g.fillStyle=k%2?'#fff':'#d9534f';g.fillRect(x+14+k*12,y+44,12,7);}lbl(g,'PAN',cx,y+32,'#5a3a1a');}},
 panaderia:function(g,x,y,tm,ix){DR.casa(g,x,y,tm,ix,true);},
 chalet:function(g,x,y,tm,ix){var cx=x+50;g.fillStyle='#f1ece2';g.fillRect(x+8,y+34,84,56);tri(g,x+2,y+38,cx,y+6,x+98,y+38,'#3f4a5a');[[16,42],[36,42],[58,42],[78,42],[16,62],[78,62]].forEach(function(a,i){wnd(g,x+a[0]-2,y+a[1],12,12,(i+ix)%3!==0);});g.fillStyle='#6b4226';g.fillRect(cx-8,y+64,16,26);g.fillStyle='#2f8f46';g.fillRect(x+4,y+84,24,6);g.fillRect(x+72,y+84,24,6);},
 pisos:function(g,x,y,tm,ix){g.fillStyle='#c9b8a6';g.fillRect(x+16,y-14,68,104);g.fillStyle='#8d7b69';g.fillRect(x+13,y-18,74,6);for(var r=0;r<7;r++)for(var c=0;c<4;c++){if(r===6&&(c===1||c===2))continue;wnd(g,x+22+c*15,y-6+r*13,9,8,((r*7+c*3+ix)%5)<2);}g.fillStyle='#6b4226';g.fillRect(x+40,y+74,20,16);},
 mansion:function(g,x,y,tm,ix){var cx=x+50;g.fillStyle='#efe6d2';g.fillRect(x+2,y+42,96,48);tri(g,x-2,y+46,x+22,y+28,x+46,y+46,'#6d4c41');tri(g,x+54,y+46,x+78,y+28,x+102,y+46,'#6d4c41');g.fillStyle='#f7f0de';g.fillRect(x+30,y+28,40,62);tri(g,x+26,y+30,cx,y+8,x+74,y+30,'#5a3e35');g.fillStyle='#fff';for(var k=0;k<4;k++)g.fillRect(x+33+k*10,y+40,4,40);[[8,52],[20,52],[74,52],[86,52],[8,70],[86,70]].forEach(function(a,i){wnd(g,x+a[0],y+a[1],8,10,(i+ix)%2===0);});g.fillStyle='#6b4226';g.fillRect(cx-6,y+72,12,18);g.fillStyle='#d4af37';g.beginPath();g.arc(cx,y+20,3,0,7);g.fill();},
 heladeria:function(g,x,y){shop(g,x,y,'#fde2ef','#f06292','#fff','HELADOS');g.fillStyle='#e0a96d';tri(g,x+86,y+82,x+92,y+66,x+98,y+82,'#e0a96d');g.fillStyle='#ffd1e8';g.beginPath();g.arc(x+92,y+64,6,0,7);g.fill();},
 cafeteria:function(g,x,y){shop(g,x,y,'#ead7b8','#6b3e26','#f3e1c6','CAFÉ');},
 pizzeria:function(g,x,y){shop(g,x,y,'#fff3e0','#c62828','#2e7d32','PIZZA');},
 farmacia:function(g,x,y,tm){shop(g,x,y,'#f5f5f5','#2e9e5b','#fff','FARMACIA');var on=Math.sin(tm*3)>0;g.fillStyle=on?'#22c55e':'#15803d';g.fillRect(x+84,y+12,6,18);g.fillRect(x+78,y+18,18,6);},
 mercado:function(g,x,y){var cs=[['#e4572e','#fff'],['#29a19c','#fff'],['#f2c14e','#fff']];for(var i=0;i<3;i++){var sx=x+4+i*32;g.fillStyle='#8a5a2b';g.fillRect(sx+2,y+60,2,30);g.fillRect(sx+26,y+60,2,30);for(var k=0;k<3;k++){g.fillStyle=cs[i][k%2];g.fillRect(sx+k*10,y+52,10,10);}g.fillStyle='#a8703f';g.fillRect(sx,y+72,30,8);['#e23b3b','#ff8c42','#3fae4f','#ffd166'].forEach(function(c,j){g.fillStyle=c;g.beginPath();g.arc(sx+5+j*7,y+70,3,0,7);g.fill();});}lbl(g,'MERCADO',x+50,y+44,'#8a5a2b');},
 gasolinera:function(g,x,y){g.fillStyle='#e8e8e8';g.fillRect(x+4,y+34,92,8);g.fillStyle='#d32f2f';g.fillRect(x+4,y+40,92,4);g.fillStyle='#999';g.fillRect(x+10,y+44,4,46);g.fillRect(x+86,y+44,4,46);[30,58].forEach(function(px){g.fillStyle='#2e7d32';rr(g,x+px,y+64,12,26,2);g.fill();g.fillStyle='#fff';g.fillRect(x+px+2,y+68,8,6);});lbl(g,'GASOLINERA',x+50,y+30,'#d32f2f');},
 super:function(g,x,y){g.fillStyle='#f4f4f4';g.fillRect(x+2,y+32,96,58);g.fillStyle='#2e9e5b';g.fillRect(x,y+28,100,10);g.fillStyle='#ff8c42';g.fillRect(x,y+38,100,4);wnd(g,x+8,y+50,52,26,false);g.fillStyle='#9ed2f0';g.fillRect(x+66,y+52,26,38);g.strokeStyle='#fff';g.lineWidth=1;g.beginPath();g.moveTo(x+79,y+52);g.lineTo(x+79,y+90);g.stroke();lbl(g,'SUPERMERCADO',x+50,y+33,'#2e9e5b');g.strokeStyle='#555';g.lineWidth=1.2;g.strokeRect(x+14,y+80,10,6);g.beginPath();g.arc(x+16,y+88,1.5,0,7);g.arc(x+22,y+88,1.5,0,7);g.stroke();},
 bancof:function(g,x,y){civic(g,x,y,'#e6e1d6','#b9b1a0','BANCO','#1d3557',true);g.fillStyle='#d4af37';g.font='bold 12px system-ui';g.textAlign='center';g.fillText('€',x+50,y+33);},
 correos:function(g,x,y){g.fillStyle='#ffd23f';g.fillRect(x+8,y+34,84,56);g.fillStyle='#1d3557';g.fillRect(x+5,y+30,90,6);wnd(g,x+16,y+46,22,16,false);wnd(g,x+62,y+46,22,16,false);g.fillStyle='#1d3557';g.fillRect(x+42,y+64,16,26);lbl(g,'CORREOS',x+50,y+24,'#1d3557');},
 ayto:function(g,x,y,tm){var cx=x+50;g.fillStyle='#e9e2d0';g.fillRect(x+4,y+38,92,52);tri(g,x,y+40,cx,y+18,x+100,y+40,'#cfc5ad');g.fillStyle='#fff';for(var k=0;k<4;k++)g.fillRect(x+14+k*22,y+44,7,40);g.fillStyle='#6b4226';g.fillRect(cx-7,y+68,14,22);g.fillStyle='#fff';g.beginPath();g.arc(cx,y+30,6,0,7);g.fill();g.strokeStyle='#333';g.lineWidth=1.2;g.beginPath();g.moveTo(cx,y+30);g.lineTo(cx+Math.cos(tm*.3)*4.5,y+30+Math.sin(tm*.3)*4.5);g.moveTo(cx,y+30);g.lineTo(cx,y+26);g.stroke();flag(g,cx,y-6,pbParty().c,tm);g.fillStyle='#333';g.font='bold 8px system-ui';g.textAlign='center';g.fillText('AYUNTAMIENTO',cx,y+62);},
 biblioteca:function(g,x,y){civic(g,x,y,'#e8dcc6','#8d6e63','BIBLIOTECA','#5d4037',true);},
 escuela:function(g,x,y,tm){var cx=x+50;g.fillStyle='#f2c76e';g.fillRect(x+8,y+42,84,48);g.fillStyle='#b5473a';g.fillRect(x+4,y+36,92,8);g.fillStyle='#f2c76e';g.fillRect(cx-10,y+14,20,24);tri(g,cx-13,y+16,cx,y+4,cx+13,y+16,'#b5473a');g.fillStyle='#8a6d1a';g.beginPath();g.arc(cx+Math.sin(tm*4)*1.5,y+26,4,0,7);g.fill();for(var k=0;k<3;k++)wnd(g,x+16+k*26,y+50,14,12,false);g.fillStyle='#6b4226';g.fillRect(cx-7,y+70,14,20);g.fillStyle='#333';g.font='bold 8px system-ui';g.textAlign='center';g.fillText('ESCUELA',cx,y+68);},
 bomberos:function(g,x,y,tm){g.fillStyle='#c62828';g.fillRect(x+6,y+34,88,56);g.fillStyle='#8e1c1c';g.fillRect(x+3,y+30,94,6);[12,54].forEach(function(px){g.fillStyle='#eee';g.fillRect(x+px,y+52,34,38);g.strokeStyle='#bbb';g.lineWidth=1;for(var k=1;k<5;k++){g.beginPath();g.moveTo(x+px,y+52+k*7.5);g.lineTo(x+px+34,y+52+k*7.5);g.stroke();}});lbl(g,'BOMBEROS',x+50,y+44,'#8e1c1c');g.fillStyle=Math.sin(tm*6)>0?'#ff5252':'#ffd166';g.beginPath();g.arc(x+92,y+28,3,0,7);g.fill();},
 comisaria:function(g,x,y,tm){g.fillStyle='#e3eaf5';g.fillRect(x+6,y+34,88,56);g.fillStyle='#1d4ed8';g.fillRect(x+3,y+30,94,7);for(var k=0;k<3;k++)wnd(g,x+14+k*26,y+48,16,14,false);g.fillStyle='#1e3a8a';g.fillRect(x+42,y+68,16,22);lbl(g,'POLICÍA',x+50,y+24,'#1d4ed8');var b=Math.sin(tm*6)>0;g.fillStyle=b?'#3b82f6':'#ef4444';g.fillRect(x+80,y+24,8,6);},
 hospital:function(g,x,y){var cx=x+50;g.fillStyle='#f4f7fa';g.fillRect(x+6,y+22,88,68);g.strokeStyle='#cdd6df';g.lineWidth=1;g.strokeRect(x+6,y+22,88,68);g.fillStyle='#e23b3b';g.fillRect(cx-4,y+28,8,22);g.fillRect(cx-11,y+35,22,8);for(var k=0;k<4;k++)wnd(g,x+12+k*21,y+56,12,10,false);g.fillStyle='#7fb3d5';g.fillRect(cx-9,y+72,18,18);},
 estacion:function(g,x,y,tm){g.fillStyle='#d7ccc8';g.fillRect(x+14,y+28,72,40);tri(g,x+8,y+30,x+50,y+12,x+92,y+30,'#6d4c41');wnd(g,x+22,y+38,14,14,false);wnd(g,x+64,y+38,14,14,false);g.fillStyle='#6b4226';g.fillRect(x+44,y+46,12,22);lbl(g,'ESTACIÓN',x+50,y+24,'#6d4c41');g.fillStyle='#9e9e9e';g.fillRect(x,y+70,100,5);g.fillStyle='#5d4037';for(var k=0;k<10;k++)g.fillRect(x+k*10+2,y+78,6,10);g.fillStyle='#777';g.fillRect(x,y+80,100,2);g.fillRect(x,y+86,100,2);var tx=x-60+((tm*30)%220);g.save();g.beginPath();g.rect(x,y+60,100,30);g.clip();g.fillStyle='#d32f2f';rr(g,tx,y+66,40,16,4);g.fill();g.fillStyle='#1d3557';rr(g,tx-36,y+66,34,16,4);g.fill();g.fillStyle='#9ed2f0';g.fillRect(tx+6,y+69,8,6);g.fillRect(tx+20,y+69,8,6);g.fillRect(tx-30,y+69,8,6);g.fillRect(tx-18,y+69,8,6);g.restore();},
 universidad:function(g,x,y){var cx=x+50;g.fillStyle='#e8dcc6';g.fillRect(x+2,y+40,96,50);g.fillStyle='#d7c7a8';g.beginPath();g.arc(cx,y+40,22,Math.PI,0);g.fill();g.fillStyle='#b08d57';g.fillRect(cx-1,y+10,2,10);g.fillStyle='#fff';for(var k=0;k<6;k++)g.fillRect(x+10+k*15,y+48,5,36);g.fillStyle='#6b4226';g.fillRect(cx-6,y+72,12,18);lbl(g,'UNIVERSIDAD',cx,y+44,'#8d6e63');},
 parque:function(g,x,y,tm){g.fillStyle='#e9c46a';rr(g,x+6,y+60,88,28,8);g.fill();g.strokeStyle='#d62828';g.lineWidth=3;g.beginPath();g.moveTo(x+14,y+86);g.lineTo(x+22,y+40);g.lineTo(x+30,y+86);g.moveTo(x+46,y+86);g.lineTo(x+54,y+40);g.lineTo(x+62,y+86);g.moveTo(x+22,y+40);g.lineTo(x+54,y+40);g.stroke();var a=Math.sin(tm*2.2)*.6;g.save();g.translate(x+38,y+40);g.rotate(a);g.strokeStyle='#555';g.lineWidth=1.2;g.beginPath();g.moveTo(-5,0);g.lineTo(-5,30);g.moveTo(5,0);g.lineTo(5,30);g.stroke();g.fillStyle='#1d3557';g.fillRect(-7,29,14,4);g.restore();g.fillStyle='#4c6ef5';g.beginPath();g.moveTo(x+70,y+50);g.lineTo(x+76,y+50);g.lineTo(x+94,y+86);g.lineTo(x+86,y+86);g.closePath();g.fill();g.fillStyle='#555';g.fillRect(x+68,y+50,3,36);},
 campo:function(g,x,y,tm){g.fillStyle='#3a9d4a';g.fillRect(x+2,y+30,96,60);g.fillStyle='#45ad55';for(var k=0;k<6;k++)if(k%2)g.fillRect(x+2+k*16,y+30,16,60);g.strokeStyle='#fff';g.lineWidth=1.5;g.strokeRect(x+6,y+34,88,52);g.beginPath();g.moveTo(x+50,y+34);g.lineTo(x+50,y+86);g.stroke();g.beginPath();g.arc(x+50,y+60,9,0,7);g.stroke();g.strokeRect(x+6,y+50,8,20);g.strokeRect(x+86,y+50,8,20);var bx=x+50+Math.sin(tm*.9)*34,by=y+60+Math.sin(tm*1.7)*16;g.fillStyle='#fff';g.beginPath();g.arc(bx,by,2.6,0,7);g.fill();},
 piscina:function(g,x,y,tm){g.fillStyle='#e0e0e0';rr(g,x+4,y+40,92,50,6);g.fill();g.fillStyle='#29b6f6';rr(g,x+10,y+46,80,38,4);g.fill();g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=1.2;for(var k=0;k<3;k++){g.beginPath();for(var q=0;q<=16;q++)g.lineTo(x+12+q*4.8,y+56+k*10+Math.sin(tm*3+q*.7+k)*1.4);g.stroke();}g.strokeStyle='#999';g.lineWidth=1.5;g.beginPath();g.moveTo(x+82,y+40);g.lineTo(x+82,y+54);g.moveTo(x+88,y+40);g.lineTo(x+88,y+54);g.stroke();},
 cine:function(g,x,y,tm){g.fillStyle='#2b2d42';g.fillRect(x+6,y+30,88,60);g.fillStyle='#ef233c';g.fillRect(x+12,y+38,76,18);g.fillStyle='#fff';g.font='bold 12px system-ui';g.textAlign='center';g.fillText('CINE',x+50,y+51);for(var k=0;k<13;k++){g.fillStyle=((k+Math.floor(tm*4))%2)?'#ffd166':'#7a6a3a';g.beginPath();g.arc(x+12+k*6.3,y+35,1.6,0,7);g.arc(x+12+k*6.3,y+59,1.6,0,7);g.fill();}g.fillStyle='#8d99ae';g.fillRect(x+38,y+66,24,24);},
 polideportivo:function(g,x,y){g.fillStyle='#90a4ae';g.fillRect(x+4,y+50,92,40);g.fillStyle='#546e7a';g.beginPath();g.moveTo(x+2,y+52);g.quadraticCurveTo(x+50,y+14,x+98,y+52);g.closePath();g.fill();for(var k=0;k<4;k++)wnd(g,x+12+k*21,y+58,12,8,false);g.fillStyle='#37474f';g.fillRect(x+42,y+70,16,20);lbl(g,'DEPORTES',x+50,y+44,'#37474f');},
 teatro:function(g,x,y){g.fillStyle='#7b1e2b';g.fillRect(x+6,y+30,88,60);tri(g,x+2,y+32,x+50,y+12,x+98,y+32,'#5a1420');g.fillStyle='#b71c1c';g.beginPath();g.moveTo(x+16,y+44);g.quadraticCurveTo(x+30,y+70,x+22,y+90);g.lineTo(x+16,y+90);g.fill();g.beginPath();g.moveTo(x+84,y+44);g.quadraticCurveTo(x+70,y+70,x+78,y+90);g.lineTo(x+84,y+90);g.fill();g.fillStyle='#d4af37';g.fillRect(x+16,y+42,68,3);g.fillStyle='#2b1a10';g.fillRect(x+40,y+66,20,24);lbl(g,'TEATRO',x+50,y+38,'#d4af37','#3a1a00');},
 noria:function(g,x,y,tm){var cx=x+50,cy=y+38;g.strokeStyle='#555';g.lineWidth=3;g.beginPath();g.moveTo(cx-18,y+90);g.lineTo(cx,cy);g.lineTo(cx+18,y+90);g.stroke();g.strokeStyle='#90a4ae';g.lineWidth=2;g.beginPath();g.arc(cx,cy,32,0,7);g.stroke();var cs=['#ef476f','#ffd166','#06d6a0','#118ab2','#9b5de5','#ff8c42','#f15bb5','#00a676'];for(var i=0;i<8;i++){var a=tm*.4+i*Math.PI/4,px=cx+Math.cos(a)*32,py=cy+Math.sin(a)*32;g.strokeStyle='#b0bec5';g.lineWidth=1;g.beginPath();g.moveTo(cx,cy);g.lineTo(px,py);g.stroke();g.fillStyle=cs[i];rr(g,px-5,py,10,8,2);g.fill();}g.fillStyle='#555';g.beginPath();g.arc(cx,cy,3,0,7);g.fill();},
 faro:function(g,x,y,tm){var cx=x+50;g.save();g.globalAlpha=.28;g.fillStyle='#fff6b0';var a=tm*1.2;g.beginPath();g.moveTo(cx,y+4);g.lineTo(cx+Math.cos(a-.18)*90,y+4+Math.sin(a-.18)*30);g.lineTo(cx+Math.cos(a+.18)*90,y+4+Math.sin(a+.18)*30);g.closePath();g.fill();g.restore();for(var k=0;k<5;k++){g.fillStyle=k%2?'#fff':'#d62828';var w0=16-k*1.6;g.fillRect(cx-w0,y+76-k*14,w0*2,14);}g.fillStyle='#ffe082';g.fillRect(cx-7,y-2,14,10);tri(g,cx-10,y-2,cx,y-12,cx+10,y-2,'#333');g.fillStyle='#795548';g.fillRect(cx-20,y+86,40,4);},
 estatua:function(g,x,y,tm){var cx=x+50;g.fillStyle='#9aa3ad';g.fillRect(x+30,y+64,40,26);g.fillStyle='#b8c0c9';g.fillRect(x+26,y+60,48,6);g.save();g.translate(cx,y+60);g.scale(1.7,1.7);g.fillStyle='#d4af37';g.fillRect(-5,-24,10,14);g.beginPath();g.arc(0,-28,5.5,0,7);g.fill();g.fillRect(-3.5,-11,3,11);g.fillRect(.5,-11,3,11);g.fillRect(4,-26,2.5,10);g.fillRect(-5,-40,10,8);g.fillRect(-7,-33,14,2);g.restore();var sh=(Math.sin(tm*2)+1)/2;g.fillStyle='rgba(255,255,255,'+(sh*.7)+')';g.beginPath();g.arc(cx+8,y+16,2,0,7);g.fill();},
 torre:function(g,x,y,tm){var cx=x+50,d=new Date(),h=d.getHours()%12+d.getMinutes()/60,m=d.getMinutes();g.fillStyle='#c8b89a';g.fillRect(cx-16,y+6,32,84);tri(g,cx-20,y+8,cx,y-22,cx+20,y+8,'#6d4c41');g.fillStyle='#fff';g.beginPath();g.arc(cx,y+22,11,0,7);g.fill();g.strokeStyle='#333';g.lineWidth=2;g.beginPath();g.moveTo(cx,y+22);g.lineTo(cx+Math.sin(h/12*6.283)*6,y+22-Math.cos(h/12*6.283)*6);g.moveTo(cx,y+22);g.lineTo(cx+Math.sin(m/60*6.283)*9,y+22-Math.cos(m/60*6.283)*9);g.stroke();wnd(g,cx-5,y+44,10,14,false);g.fillStyle='#6b4226';g.fillRect(cx-7,y+72,14,18);},
 arco:function(g,x,y){g.fillStyle='#d8cbb0';g.fillRect(x+8,y+24,84,66);g.fillStyle='#c3b493';g.fillRect(x+4,y+18,92,10);g.fillStyle='#6dbb52';g.beginPath();g.moveTo(x+34,y+90);g.lineTo(x+34,y+58);g.arc(x+50,y+58,16,Math.PI,0);g.lineTo(x+66,y+90);g.closePath();g.fill();g.fillStyle='#b8a782';for(var k=0;k<2;k++){g.fillRect(x+14+k*58,y+34,14,4);g.fillRect(x+14+k*58,y+62,14,4);}g.fillStyle='#d4af37';g.fillRect(x+40,y+30,20,6);},
 castillo:function(g,x,y,tm){var st='#a1887f',dk='#8d6e63';g.fillStyle=st;g.fillRect(x+14,y+44,72,46);for(var k=0;k<7;k++)g.fillRect(x+14+k*11,y+38,7,7);[[2,22],[74,22]].forEach(function(a){g.fillStyle=dk;g.fillRect(x+a[0],y+a[1],24,68);for(var k=0;k<3;k++)g.fillRect(x+a[0]+k*9,y+a[1]-6,6,7);tri(g,x+a[0]-2,y+a[1]-6,x+a[0]+12,y+a[1]-26,x+a[0]+26,y+a[1]-6,'#5d4037');});g.fillStyle='#3e2723';g.beginPath();g.moveTo(x+40,y+90);g.lineTo(x+40,y+70);g.arc(x+50,y+70,10,Math.PI,0);g.lineTo(x+60,y+90);g.fill();wnd(g,x+10,y+46,6,10,true);wnd(g,x+84,y+46,6,10,true);flag(g,x+14,y-26,pbParty().c,tm,.8);},
 catedral:function(g,x,y){var cx=x+50;g.fillStyle='#d7ccc8';g.fillRect(x+20,y+30,60,60);[[4,10],[76,10]].forEach(function(a){g.fillStyle='#c5b5ae';g.fillRect(x+a[0],y+a[1],20,80);tri(g,x+a[0]-2,y+a[1],x+a[0]+10,y+a[1]-30,x+a[0]+22,y+a[1],'#795548');});tri(g,x+18,y+32,cx,y+8,x+82,y+32,'#8d6e63');g.fillStyle='#6a4c93';g.beginPath();g.arc(cx,y+44,9,0,7);g.fill();g.strokeStyle='#ffd166';g.lineWidth=1;for(var k=0;k<6;k++){g.beginPath();g.moveTo(cx,y+44);g.lineTo(cx+Math.cos(k*1.047)*9,y+44+Math.sin(k*1.047)*9);g.stroke();}g.fillStyle='#4e342e';g.beginPath();g.moveTo(cx-9,y+90);g.lineTo(cx-9,y+70);g.arc(cx,y+70,9,Math.PI,0);g.lineTo(cx+9,y+90);g.fill();wnd(g,x+10,y+40,8,14,true);wnd(g,x+82,y+40,8,14,true);}};
function pbBuild(g,t,x,y,ix,tm){var f=DR[t];if(f)f(g,x,y,tm,ix);}
var PBNEW=-1,PBNPC=[],PBREF=null,PBRAF=0,PBLT=0,PBMODE='',PBSEL=null,PBBUB={t:'',u:0},PBNEXT=0,PBMAY=null,PBGROUND=null,PBCAT='viv',PBHOV=-1,PBCAMSET=false,CAM={x:0,y:0,z:1},PTR={},PBDRAG=null;
function pbMkNpc(i,edge){var y0=pk([250,530,810]);return {i:i,x:edge?-14:pk(PB_XV),y:edge?530:y0,dir:1,ph:Math.random()*6,st:'i',wait:Math.random()*2,sp:28+Math.random()*24,seed:Math.random()*9,path:[],off:(Math.random()-.5)*14,look:0};}
function pbSync(){
 if(PBREF!==S.pb){PBREF=S.pb;PBNPC=[];PBSEL=null;PBMODE='';}
 if(!S.pb)return;
 while(PBNPC.length<S.pb.people.length){var i=PBNPC.length,e=(i===PBNEW);var n=pbMkNpc(i,e);if(e){n.st='w';n.path=[{x:300+Math.random()*200,y:530+n.off}];}PBNPC.push(n);}
 if(PBNPC.length>S.pb.people.length)PBNPC.length=S.pb.people.length;}
function near(a,v){var b=a[0];a.forEach(function(q){if(Math.abs(q-v)<Math.abs(b-v))b=q;});return b;}
function pbRoute(n,tx,ty){
 var P=[],x=n.x,y=n.y,o=n.off,yhP=near(PB_YH,y),yhT=near(PB_YH,ty),xs=near(PB_XV,tx);
 if(Math.abs(y-yhP)>8){P.push({x:x,y:yhP+o*.4});y=yhP;}
 if(yhP!==yhT){var xs2=near(PB_XV,(x+tx)/2);if(Math.random()<.5)xs2=xs;P.push({x:xs2+o,y:y+o*.4});P.push({x:xs2+o,y:yhT+o*.4});}
 if(Math.random()<.35&&Math.abs(tx-x)>200){var mid=x+(tx-x)*(.3+Math.random()*.4);P.push({x:mid,y:yhT+o*.4});P.push({x:mid,y:yhT+o*.4,w:1+Math.random()*2});}
 P.push({x:tx,y:yhT+o*.4});P.push({x:tx,y:ty});
 n.path=P;n.st='w';}
function pbTarget(n){
 var A=PBA,p=S.pb&&S.pb.people[n.i],r=Math.random(),k=-1;
 if(p&&A){if(r<.35&&A.work[n.i]!==undefined)k=A.work[n.i];else if(r<.6&&A.home[n.i]!==undefined)k=A.home[n.i];else if(r<.75&&S.pb.b.length)k=Math.floor(Math.random()*S.pb.b.length);}
 if(k>-1&&S.pb.b[k]){var pl=pbBox(S.pb.b[k]);pbRoute(n,pl.x+15+Math.random()*70,pl.y+pl.h+5+Math.random()*6);return;}
 pbRoute(n,20+Math.random()*1920,pk(PB_YH)+(Math.random()-.5)*14);}
function pbStep(n,dt){
 if(n.st==='i'){n.wait-=dt;n.ph+=dt*2;n.look-=dt;if(n.look<=0){n.look=.6+Math.random()*1.2;if(Math.random()<.5)n.dir=-n.dir;}if(n.wait<=0){if(n.may)pbMayTarget(n);else pbTarget(n);}return;}
 var w=n.path[0];if(!w){n.st='i';n.wait=1.5+Math.random()*4;return;}
 var dx=w.x-n.x,dy=w.y-n.y,d=Math.hypot(dx,dy);
 if(d<1.5){n.path.shift();if(w.w){n.st='i';n.wait=w.w;}return;}
 var v=Math.min(n.sp*dt,d);n.x+=dx/d*v;n.y+=dy/d*v;if(Math.abs(dx)>.3)n.dir=dx<0?-1:1;n.ph+=dt*n.sp*.32;}
function pbMayBase(){var k=-1;if(S.pb)S.pb.b.forEach(function(b,i){if(b.t==='ayto'&&k<0)k=i;});if(k>-1){var pl=pbBox(S.pb.b[k]);return {a:pl.x-14,b:pl.x+pl.w+14,y:pl.y+pl.h+10};}return {a:840,b:1120,y:530};}
function pbMayTarget(n){var bs=pbMayBase();n.side=!n.side;n.path=[{x:n.side?bs.b:bs.a,y:bs.y}];n.st='w';}
function pbPerson(g,n,p,t,may){
 var moving=n.st==='w',sw=moving?Math.sin(n.ph)*5:0,bob=moving?-Math.abs(Math.sin(n.ph))*1.6:Math.sin(t*2.2+n.seed)*.6,sc=may?1.75:1.4;
 g.save();g.translate(n.x,n.y);g.scale(sc*n.dir,sc);
 g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(0,0,8,3,0,0,7);g.fill();
 g.lineCap='round';g.strokeStyle=may?'#1f2430':p.pa;g.lineWidth=3.4;
 g.beginPath();g.moveTo(-2,-12+bob);g.lineTo(-2+sw,-1);g.moveTo(2,-12+bob);g.lineTo(2-sw,-1);g.stroke();
 g.fillStyle='#222';g.beginPath();g.ellipse(-1+sw,-1,2.4,1.3,0,0,7);g.ellipse(3-sw,-1,2.4,1.3,0,0,7);g.fill();
 g.strokeStyle=p.sk;g.lineWidth=2.8;g.beginPath();g.moveTo(-5,-21+bob);g.lineTo(-6-sw*.7,-13+bob);g.moveTo(5,-21+bob);g.lineTo(6+sw*.7,-13+bob);g.stroke();
 g.fillStyle=may?'#1f2430':p.sh;rr(g,-6,-24+bob,12,13,3);g.fill();
 if(may){g.strokeStyle=pbParty().c;g.lineWidth=3;g.beginPath();g.moveTo(-6,-23+bob);g.lineTo(6,-12+bob);g.stroke();g.fillStyle='#fff';g.beginPath();g.moveTo(-1.5,-24+bob);g.lineTo(0,-20+bob);g.lineTo(1.5,-24+bob);g.fill();}
 if(p.hs===1){g.fillStyle=p.hr;rr(g,-6.5,-33+bob,13,13,4);g.fill();}
 g.fillStyle=p.sk;g.beginPath();g.arc(0,-29+bob,6,0,7);g.fill();
 g.fillStyle=p.hr;
 if(p.hs===0||p.hs===1){g.beginPath();g.arc(0,-30+bob,6.4,Math.PI*1.02,Math.PI*1.98);g.fill();g.fillRect(-6.4,-31+bob,3,4);}
 else if(p.hs===3){g.fillStyle=p.cap;g.beginPath();g.arc(0,-30+bob,6.4,Math.PI,0);g.fill();g.fillRect(0,-31.5+bob,9,2.2);}
 if(may){g.fillStyle='#16181f';g.fillRect(-6,-37+bob,12,3);g.fillRect(-4,-45+bob,8,9);g.fillStyle=pbParty().c;g.fillRect(-4,-39+bob,8,2);}
 g.fillStyle='#1a1a1a';g.beginPath();g.arc(2.6,-29.5+bob,.95,0,7);g.fill();
 if(!moving&&Math.sin(t*1.3+n.seed)>.985){g.fillStyle=p.sk;g.fillRect(1.6,-30.4+bob,2,1.4);}
 g.restore();}
function pbGround(){
 var Z=1.25,EW=PB_EX1-PB_EX0,EH=PB_EY1-PB_EY0,c=document.createElement('canvas');c.width=Math.round(EW*Z);c.height=Math.round(EH*Z);var g=c.getContext('2d');g.scale(Z,Z);g.translate(-PB_EX0,-PB_EY0);
 var sd=11;function rnd(){sd=(sd*9301+49297)%233280;return sd/233280;}
 g.fillStyle='#5fa847';g.fillRect(PB_EX0,PB_EY0,EW,EH);
 for(var i=0;i<70;i++){var x=PB_EX0+rnd()*EW,y=PB_EY0+rnd()*EH,r=60+rnd()*120,rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,rnd()<.5?'rgba(120,190,80,.35)':'rgba(60,130,50,.3)');rg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=rg;g.fillRect(x-r,y-r,r*2,r*2);}
 var W=PB_WL;var gr=g.createLinearGradient(0,W.y0,0,W.y1);gr.addColorStop(0,'#93d26d');gr.addColorStop(1,'#78c25a');g.fillStyle=gr;g.fillRect(W.x0,W.y0,W.x1-W.x0,W.y1-W.y0);
 for(var i2=0;i2<40;i2++){var x2=rnd()*PB_W,y2=rnd()*PB_H,r2=50+rnd()*90,rg2=g.createRadialGradient(x2,y2,0,x2,y2,r2);rg2.addColorStop(0,rnd()<.5?'rgba(180,225,130,.22)':'rgba(90,160,70,.08)');rg2.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=rg2;g.fillRect(x2-r2,y2-r2,r2*2,r2*2);}
 for(var k=0;k<2600;k++){var gx=PB_EX0+rnd()*EW,gy=PB_EY0+rnd()*EH;g.strokeStyle=rnd()<.5?'rgba(40,110,40,.28)':'rgba(255,255,255,.14)';g.lineWidth=1;g.beginPath();g.moveTo(gx,gy);g.lineTo(gx+(rnd()-.5)*2,gy-3-rnd()*3);g.stroke();}
 for(var j=0;j<220;j++){g.fillStyle=['#fff','#ffd166','#ef476f','#c77dff','#8ecae6'][j%5];g.beginPath();g.arc(PB_EX0+rnd()*EW,PB_EY0+rnd()*EH,1.8,0,7);g.fill();}
 function road(x,y,w,h,hor){g.fillStyle='#ebe3d0';g.fillRect(x,y,w,h);var s=8;g.fillStyle='#d6c49c';if(hor)g.fillRect(x,y+s,w,h-2*s);else g.fillRect(x+s,y,w-2*s,h);g.fillStyle='#b9a47a';if(hor){g.fillRect(x,y+s-1.5,w,1.5);g.fillRect(x,y+h-s,w,1.5);}else{g.fillRect(x+s-1.5,y,1.5,h);g.fillRect(x+w-s,y,1.5,h);}
  for(var q=0;q<(w*h)/220;q++){g.fillStyle=rnd()<.5?'rgba(150,120,70,.18)':'rgba(255,255,255,.22)';var px=hor?x+rnd()*w:x+s+rnd()*(w-2*s),py=hor?y+s+rnd()*(h-2*s):y+rnd()*h;g.fillRect(px,py,3,2);}}
 for(var b2=0;b2<3;b2++)road(0,b2*280+220,PB_W,60,true);
 PB_XV.forEach(function(xv,ix){if(ix>0&&ix<4)road(xv-25,0,50,PB_H,false);});
 for(var b3=0;b3<3;b3++){var cy=b3*280+220;[494,983,1472].forEach(function(xv){g.fillStyle='#d6c49c';g.fillRect(xv-17,cy+8,34,44);g.fillStyle='rgba(255,255,255,.8)';for(var s2=0;s2<4;s2++){g.fillRect(xv-34,cy+11+s2*11,8,6);g.fillRect(xv+26,cy+11+s2*11,8,6);}});}
 for(var b4=0;b4<3;b4++){var ry=b4*280+249;g.fillStyle='rgba(255,255,255,.55)';for(var m=10;m<PB_W;m+=56)if(![494,983,1472].some(function(v){return Math.abs(m+12-v)<40;}))g.fillRect(m,ry,24,2.5);}
 [494,983,1472].forEach(function(xv){g.fillStyle='rgba(255,255,255,.55)';for(var m2=10;m2<PB_H;m2+=56){if([0,1,2].some(function(b){return m2+12>b*280+214&&m2<b*280+286;}))continue;g.fillRect(xv-1.2,m2,2.5,24);}});
 function tree(x,y,s){g.fillStyle='rgba(0,0,0,.15)';g.beginPath();g.ellipse(x+4,y+4,16*s,6*s,0,0,7);g.fill();g.fillStyle='#6b4226';g.fillRect(x-3*s,y-14*s,6*s,14*s);g.fillStyle=rnd()<.5?'#2f7d3c':'#3a8f45';g.beginPath();g.arc(x,y-24*s,15*s,0,7);g.arc(x-10*s,y-16*s,11*s,0,7);g.arc(x+10*s,y-16*s,11*s,0,7);g.fill();g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.arc(x-4*s,y-30*s,5*s,0,7);g.fill();}
 function pine(x,y,s){g.fillStyle='#5a3a1e';g.fillRect(x-2*s,y-10*s,4*s,10*s);[0,1,2].forEach(function(i){var w=(18-i*4)*s,yy=y-8*s-i*11*s;g.fillStyle=i%2?'#24603a':'#2d7346';g.beginPath();g.moveTo(x-w,yy);g.lineTo(x,yy-18*s);g.lineTo(x+w,yy);g.closePath();g.fill();});}
 var pts=[];for(var t=0;t<260;t++){var side=Math.floor(rnd()*4),tx,ty;if(side===0){tx=PB_EX0+rnd()*EW;ty=PB_EY0+10+rnd()*55;}else if(side===1){tx=PB_EX0+rnd()*EW;ty=PB_EY1-rnd()*45;}else if(side===2){tx=PB_EX0+10+rnd()*45;ty=PB_EY0+rnd()*EH;}else{tx=PB_EX1-10-rnd()*45;ty=PB_EY0+rnd()*EH;}pts.push([tx,ty]);}
 for(var t2=0;t2<22;t2++){var a=rnd();pts.push(a<.25?[PB_EX0+80+rnd()*(EW-160),PB_EY0+80+rnd()*100]:a<.5?[PB_EX0+80+rnd()*(EW-160),PB_EY1-60-rnd()*100]:a<.75?[PB_EX0+80+rnd()*110,PB_EY0+80+rnd()*(EH-160)]:[PB_EX1-80-rnd()*110,PB_EY0+80+rnd()*(EH-160)]);}
 pts.sort(function(p,q){return p[1]-q[1];}).forEach(function(p){if(rnd()<.45)pine(p[0],p[1],.9+rnd()*.5);else tree(p[0],p[1],.9+rnd()*.5);});
 [[PB_EX0+150,PB_EY0+150,60,26],[PB_EX1-160,PB_EY1-150,70,28],[PB_EX1-150,PB_EY0+520,50,22]].forEach(function(o){g.fillStyle='#7f8c99';g.beginPath();g.ellipse(o[0],o[1],o[2]+5,o[3]+4,0,0,7);g.fill();g.fillStyle='#4fb3e8';g.beginPath();g.ellipse(o[0],o[1],o[2],o[3],0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.ellipse(o[0]-o[2]*.3,o[1]-o[3]*.3,o[2]*.3,o[3]*.2,0,0,7);g.fill();});
 for(var r3=0;r3<30;r3++){var rx=rnd()<.5?PB_EX0+80+rnd()*150:PB_EX1-80-rnd()*150,ry2=PB_EY0+80+rnd()*(EH-160);g.fillStyle='#9aa3ad';g.beginPath();g.ellipse(rx,ry2,7+rnd()*6,5+rnd()*3,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.ellipse(rx-2,ry2-2,3,2,0,0,7);g.fill();}
 pbWall(g);
 return c;}
function pbWall(g){
 var W=PB_WL,t=W.t;
 function seg(x,y,w,h){g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x+4,y+6,w,h);g.fillStyle='#b8a888';g.fillRect(x,y,w,h);g.strokeStyle='rgba(90,75,55,.35)';g.lineWidth=1;if(w>h){for(var r=0;r<3;r++){g.beginPath();g.moveTo(x,y+r*8+8);g.lineTo(x+w,y+r*8+8);g.stroke();for(var k=(r%2)*9;k<w;k+=18){g.beginPath();g.moveTo(x+k,y+r*8);g.lineTo(x+k,y+r*8+8);g.stroke();}}g.fillStyle='#cbbd9e';for(var m=0;m<w;m+=16)g.fillRect(x+m,y-7,9,8);g.fillStyle='#d8cbaf';g.fillRect(x,y-1,w,3);}
  else{for(var r2=0;r2<3;r2++){g.beginPath();g.moveTo(x+r2*8+8,y);g.lineTo(x+r2*8+8,y+h);g.stroke();for(var k2=(r2%2)*9;k2<h;k2+=18){g.beginPath();g.moveTo(x+r2*8,y+k2);g.lineTo(x+r2*8+8,y+k2);g.stroke();}}g.fillStyle='#cbbd9e';for(var m2=0;m2<h;m2+=16)g.fillRect(x-7,y+m2,8,9);g.fillStyle='#d8cbaf';g.fillRect(x-1,y,3,h);}}
 seg(W.x0,W.y0,W.x1-W.x0,t);seg(W.x0,W.y1-t,W.x1-W.x0,t);seg(W.x0,W.y0,t,W.y1-W.y0);seg(W.x1-t,W.y0,t,W.y1-W.y0);
 function tower(cx,cy){g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(cx+5,cy+8,26,12,0,0,7);g.fill();g.fillStyle='#a8977a';g.fillRect(cx-22,cy-22,44,44);g.fillStyle='#bfae8e';g.fillRect(cx-18,cy-18,36,36);g.fillStyle='#968566';for(var i=0;i<4;i++){g.fillRect(cx-22+i*12,cy-28,8,8);}g.fillStyle='#7b6a50';g.fillRect(cx-4,cy-4,8,8);g.fillStyle='#c0392b';g.beginPath();g.moveTo(cx,cy-46);g.lineTo(cx+14,cy-40);g.lineTo(cx,cy-34);g.fill();g.fillStyle='#555';g.fillRect(cx-1,cy-46,2,22);}
 var xs=[],ys=[];for(var x=W.x0+t/2;x<=W.x1;x+=(W.x1-W.x0-t)/7)xs.push(x);for(var y=W.y0+t/2;y<=W.y1;y+=(W.y1-W.y0-t)/4)ys.push(y);
 xs.forEach(function(x){tower(x,W.y0+t/2);tower(x,W.y1-t/2);});ys.forEach(function(y,i){if(i>0&&i<ys.length-1){tower(W.x0+t/2,y);tower(W.x1-t/2,y);}});}
function pbInWall(x,y){var W=PB_WL,o=W.x0-10<=x&&x<=W.x1+10&&W.y0-14<=y&&y<=W.y1+10,inn=W.x0+W.t+6<x&&x<W.x1-W.t-6&&W.y0+W.t+6<y&&y<W.y1-W.t-6;return o&&!inn;}
var PBAN=[];
function pbBand(s){var W=PB_WL;return s===0?{x0:PB_EX0+70,x1:PB_EX1-70,y0:PB_EY0+80,y1:W.y0-40}:s===1?{x0:PB_EX0+70,x1:PB_EX1-70,y0:W.y1+40,y1:PB_EY1-55}:s===2?{x0:PB_EX0+65,x1:W.x0-40,y0:PB_EY0+80,y1:PB_EY1-55}:{x0:W.x1+40,x1:PB_EX1-65,y0:PB_EY0+80,y1:PB_EY1-55};}
function pbInitAnimals(){if(PBAN.length)return;var herd=[['oveja',6],['vaca',4],['conejo',6],['ciervo',3],['zorro',2],['caballo',3],['gallina',6],['cerdo',3]];herd.forEach(function(h){var s=Math.floor(Math.random()*4),B=pbBand(s),cx=B.x0+Math.random()*(B.x1-B.x0),cy=B.y0+Math.random()*(B.y1-B.y0);for(var i=0;i<h[1];i++){var k=PB_AK.filter(function(a){return a[0]===h[0];})[0];PBAN.push({k:h[0],nm:k[1],sc:k[2],s:s,x:Math.max(B.x0,Math.min(B.x1,cx+(Math.random()-.5)*90)),y:Math.max(B.y0,Math.min(B.y1,cy+(Math.random()-.5)*60)),dir:Math.random()<.5?-1:1,ph:Math.random()*6,st:'i',wait:Math.random()*4,sp:{conejo:40,zorro:34,caballo:30,ciervo:30,gallina:18,cerdo:16,vaca:12,oveja:14}[h[0]]*(0.8+Math.random()*.4),tx:0,ty:0});}});}
function pbAnStep(a,dt){if(a.st==='i'){a.wait-=dt;a.ph+=dt*3;if(a.wait<=0){var B=pbBand(a.s);a.tx=Math.max(B.x0,Math.min(B.x1,a.x+(Math.random()-.5)*360));a.ty=Math.max(B.y0,Math.min(B.y1,a.y+(Math.random()-.5)*160));a.st='w';}return;}
 var dx=a.tx-a.x,dy=a.ty-a.y,d=Math.hypot(dx,dy);if(d<1.5){a.st='i';a.wait=2+Math.random()*6;return;}var v=Math.min(a.sp*dt,d);a.x+=dx/d*v;a.y+=dy/d*v;if(Math.abs(dx)>.3)a.dir=dx<0?-1:1;a.ph+=dt*a.sp*.35;}
function pbAnimal(g,a,t){
 var mv=a.st==='w',sw=mv?Math.sin(a.ph)*2.4:0,gz=!mv&&Math.sin(t*.8+a.ph)>.2;
 g.save();g.translate(a.x,a.y);g.scale(a.dir*a.sc,a.sc);
 g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(0,0,a.k==='gallina'||a.k==='conejo'?7:13,3.5,0,0,7);g.fill();
 g.lineCap='round';
 function legs(col,top,xs,w){g.strokeStyle=col;g.lineWidth=w||2.2;xs.forEach(function(lx,i){var s=(i%2?1:-1)*sw;g.beginPath();g.moveTo(lx,top);g.lineTo(lx+s,0);g.stroke();});}
 if(a.k==='oveja'){legs('#2b2b2b',-6,[-6,-2,3,7]);g.fillStyle='#f4f1ea';[[-6,-12,6],[0,-14,7],[6,-12,6],[-2,-9,6],[4,-9,6]].forEach(function(c){g.beginPath();g.arc(c[0],c[1],c[2],0,7);g.fill();});g.fillStyle='#2b2b2b';g.beginPath();g.ellipse(11,gz?-8:-14,4,3.4,0,0,7);g.fill();g.beginPath();g.ellipse(9,gz?-10:-16,2,1.2,-.6,0,7);g.fill();}
 else if(a.k==='vaca'){legs('#eee',-9,[-10,-5,6,11],3);g.fillStyle='#f7f7f7';rr(g,-14,-22,28,14,6);g.fill();g.fillStyle='#222';g.beginPath();g.ellipse(-6,-17,5,3.5,0,0,7);g.ellipse(6,-12,4,3,0,0,7);g.fill();g.fillStyle='#f7f7f7';g.beginPath();g.ellipse(16,gz?-10:-20,5,4.5,0,0,7);g.fill();g.fillStyle='#f2a7b0';g.beginPath();g.ellipse(20,gz?-8:-18,2.6,2.2,0,0,7);g.fill();g.strokeStyle='#d9c9a5';g.lineWidth=1.6;g.beginPath();g.moveTo(14,gz?-14:-24);g.lineTo(13,gz?-17:-27);g.stroke();g.strokeStyle='#999';g.lineWidth=1.4;g.beginPath();g.moveTo(-14,-18);g.quadraticCurveTo(-18,-12,-17,-6+Math.sin(t*3)*1.5);g.stroke();}
 else if(a.k==='conejo'){var hop=mv?-Math.abs(Math.sin(a.ph))*7:0;g.translate(0,hop);g.fillStyle='#b59b82';g.beginPath();g.ellipse(0,-6,7,5,0,0,7);g.fill();g.beginPath();g.arc(6,-10,4,0,7);g.fill();g.beginPath();g.ellipse(5,-17,1.6,5,-.15,0,7);g.ellipse(8,-17,1.6,5,.2,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(-7,-7,2.4,0,7);g.fill();g.fillStyle='#222';g.beginPath();g.arc(7.5,-10.5,.9,0,7);g.fill();}
 else if(a.k==='ciervo'||a.k==='caballo'){var cb=a.k==='ciervo'?'#a0683c':'#5b3a24';legs(cb,-12,[-9,-5,6,10],2.4);g.fillStyle=cb;g.beginPath();g.ellipse(0,-17,12,6.5,0,0,7);g.fill();g.strokeStyle=cb;g.lineWidth=5;g.beginPath();g.moveTo(9,-19);g.lineTo(gz?16:14,gz?-10:-29);g.stroke();g.beginPath();g.ellipse(gz?18:16,gz?-8:-30,5,3,gz?.8:.3,0,7);g.fill();
  if(a.k==='ciervo'){g.fillStyle='#fff';g.beginPath();g.arc(-11,-18,2.4,0,7);g.fill();if(!gz){g.strokeStyle='#d9c3a0';g.lineWidth=1.4;g.beginPath();g.moveTo(14,-32);g.lineTo(11,-40);g.lineTo(8,-43);g.moveTo(11,-40);g.lineTo(14,-44);g.moveTo(16,-32);g.lineTo(19,-39);g.lineTo(22,-41);g.stroke();}}
  else{g.strokeStyle='#2a1a10';g.lineWidth=2.4;g.beginPath();g.moveTo(-12,-19);g.quadraticCurveTo(-18,-12,-16,-4+Math.sin(t*4)*1.5);g.stroke();if(!gz){g.beginPath();g.moveTo(10,-22);g.lineTo(13,-31);g.stroke();}}}
 else if(a.k==='zorro'){legs('#2b1a10',-5,[-6,-2,4,8],2);g.fillStyle='#e07b2c';g.beginPath();g.ellipse(0,-8,10,4.6,0,0,7);g.fill();g.beginPath();g.moveTo(-9,-9);g.quadraticCurveTo(-22,-14+Math.sin(t*3)*2,-20,-5);g.quadraticCurveTo(-14,-6,-9,-7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(-20,-6,2,0,7);g.fill();g.fillStyle='#e07b2c';g.beginPath();g.moveTo(8,-14);g.lineTo(17,-9);g.lineTo(8,-6);g.closePath();g.fill();g.beginPath();g.moveTo(8,-14);g.lineTo(9,-19);g.lineTo(12,-13);g.fill();g.fillStyle='#222';g.beginPath();g.arc(17,-9,1.2,0,7);g.fill();}
 else if(a.k==='gallina'){var pk2=gz?Math.max(0,Math.sin(t*9+a.ph))*4:0;g.strokeStyle='#e0a030';g.lineWidth=1.6;g.beginPath();g.moveTo(-1,-4);g.lineTo(-1+sw,0);g.moveTo(2,-4);g.lineTo(2-sw,0);g.stroke();g.fillStyle='#fff';g.beginPath();g.ellipse(0,-8,6,5,0,0,7);g.fill();g.beginPath();g.moveTo(-5,-10);g.lineTo(-9,-14);g.lineTo(-6,-7);g.fill();g.beginPath();g.arc(5,-13+pk2,3.2,0,7);g.fill();g.fillStyle='#e23b3b';g.beginPath();g.arc(5,-16.5+pk2,1.6,0,7);g.fill();g.fillStyle='#f0a020';g.beginPath();g.moveTo(8,-13+pk2);g.lineTo(11,-12+pk2);g.lineTo(8,-11+pk2);g.fill();}
 else if(a.k==='cerdo'){legs('#e79aa5',-5,[-6,-2,4,8],3);g.fillStyle='#f4b6c2';g.beginPath();g.ellipse(0,-9,11,6.5,0,0,7);g.fill();g.beginPath();g.arc(10,gz?-6:-10,5.5,0,7);g.fill();g.fillStyle='#e48b9b';g.beginPath();g.ellipse(15,gz?-5:-9,2.4,2,0,0,7);g.fill();g.beginPath();g.moveTo(8,gz?-11:-15);g.lineTo(10,gz?-15:-19);g.lineTo(12,gz?-11:-15);g.fill();g.strokeStyle='#e48b9b';g.lineWidth=1.3;g.beginPath();g.arc(-12,-11,2.4,0,5);g.stroke();}
 g.restore();}
function pbBubble(g,x,y,txt){
 g.font='600 14px system-ui,sans-serif';var words=txt.split(' '),lines=[],ln='';
 words.forEach(function(w){var tt=ln?ln+' '+w:w;if(g.measureText(tt).width>250&&ln){lines.push(ln);ln=w;}else ln=tt;});if(ln)lines.push(ln);
 var w=0;lines.forEach(function(l){w=Math.max(w,g.measureText(l).width);});w+=24;var h=lines.length*19+16,v=pbView(),bx=Math.max(8,Math.min(v.w-w-8,x-w/2)),by=Math.max(6,y-h-14),tx=Math.max(bx+14,Math.min(bx+w-14,x));
 g.fillStyle='rgba(0,0,0,.18)';rr(g,bx+2,by+3,w,h,12);g.fill();g.fillStyle='#fff';rr(g,bx,by,w,h,12);g.fill();
 g.beginPath();g.moveTo(tx-7,by+h-1);g.lineTo(tx,by+h+10);g.lineTo(tx+7,by+h-1);g.fill();
 g.fillStyle='#1b1d2e';g.textAlign='left';lines.forEach(function(l,i){g.fillText(l,bx+12,by+24+i*19);});}
function pbTip(g,x,y,a,b){g.font='700 13px system-ui,sans-serif';var w=Math.max(g.measureText(a).width,(g.font='12px system-ui,sans-serif',g.measureText(b).width))+20,v=pbView(),bx=Math.max(6,Math.min(v.w-w-6,x-w/2)),by=Math.max(6,y-50);g.fillStyle='rgba(20,22,40,.92)';rr(g,bx,by,w,40,10);g.fill();g.textAlign='left';g.fillStyle='#fff';g.font='700 13px system-ui,sans-serif';g.fillText(a,bx+10,by+17);g.fillStyle='#cfd3ea';g.font='12px system-ui,sans-serif';g.fillText(b,bx+10,by+33);}
function pbView(){var cv=$('pbcv');return {w:cv.clientWidth||800,h:cv.clientHeight||500};}
function pbZmin(){var v=pbView();return Math.min(v.w/(PB_EX1-PB_EX0),v.h/(PB_EY1-PB_EY0));}
function pbClamp(){var v=pbView(),vw=v.w/CAM.z,vh=v.h/CAM.z,EW=PB_EX1-PB_EX0,EH=PB_EY1-PB_EY0;CAM.x=vw>=EW?PB_EX0+(EW-vw)/2:Math.max(PB_EX0,Math.min(PB_EX1-vw,CAM.x));CAM.y=vh>=EH?PB_EY0+(EH-vh)/2:Math.max(PB_EY0,Math.min(PB_EY1-vh,CAM.y));}
function pbCenter(x,y){var v=pbView();CAM.x=x-v.w/CAM.z/2;CAM.y=y-v.h/CAM.z/2;pbClamp();}
function pbZoom(f,sx,sy){var v=pbView();if(sx===undefined){sx=v.w/2;sy=v.h/2;}var wx=CAM.x+sx/CAM.z,wy=CAM.y+sy/CAM.z;CAM.z=Math.max(pbZmin(),Math.min(2.6,CAM.z*f));CAM.x=wx-sx/CAM.z;CAM.y=wy-sy/CAM.z;pbClamp();}
function pbWP(e){var r=$('pbcv').getBoundingClientRect(),sx=e.clientX-r.left,sy=e.clientY-r.top;return {sx:sx,sy:sy,x:CAM.x+sx/CAM.z,y:CAM.y+sy/CAM.z};}
function pbHitM(x,y){return PBMAY&&Math.abs(x-PBMAY.x)<20&&y<PBMAY.y+10&&y>PBMAY.y-80;}
function pbHitA(x,y){var best=-1,bd=1e9;PBAN.forEach(function(a,i){var dx=Math.abs(x-a.x),dy=y-a.y;if(dx<20*a.sc&&dy<8&&dy>-34*a.sc){var dd=dx+Math.abs(dy+10);if(dd<bd){bd=dd;best=i;}}});return best;}
function pbHitP(x,y){var best=-1,bd=1e9;PBNPC.forEach(function(n){var dx=Math.abs(x-n.x),dy=y-n.y;if(dx<14&&dy<8&&dy>-50){var dd=dx+Math.abs(dy+22)*.5;if(dd<bd){bd=dd;best=n.i;}}});return best;}
var PBA=null;
/* Noche: tiñe el mapa de azul y enciende ventanas y farolas */
function pbGlow(g,x,y,r,c,a){var q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba('+c+','+a+')');q.addColorStop(1,'rgba('+c+',0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);}
function pbNight(g,x0,y0,x1,y1,tm){
 g.save();g.globalCompositeOperation='multiply';g.fillStyle='#4a5a8c';g.fillRect(x0-200,y0-200,x1-x0+400,y1-y0+400);
 g.globalCompositeOperation='lighter';
 PB_XV.forEach(function(x,i){PB_YH.forEach(function(y,j){if(x<x0-80||x>x1+80||y<y0-80||y>y1+80)return;var f=.85+Math.sin(tm*1.3+i*3+j)*.06;pbGlow(g,x+26,y-26,70,'255,176,90',.22*f);g.fillStyle='rgba(255,220,160,.9)';g.fillRect(x+24,y-30,4,4);});});
 if(S.pb)S.pb.b.forEach(function(b,ix){var pl=pbBox(b),kk=pbKind(b.t);if(kk==='deco'||kk==='nat'||ix===PBMOVE||pl.x>x1||pl.x+pl.w<x0||pl.y>y1||pl.y+pl.h<y0)return;var f=.8+Math.sin(tm*.9+ix*1.7)*.12;pbGlow(g,pl.x+pl.w/2,pl.y+pl.h*.45,pl.w*.85,'255,170,80',.26*f);});
 g.restore();}
/* Vista previa de lo que vas a construir, pegada al ratón o al dedo */
function pbGhost(g,tm){
 if(!PLUS){g.save();g.strokeStyle='rgba(255,190,110,.7)';g.lineWidth=2;g.setLineDash([10,8]);g.strokeRect(PB_FREE.x0,PB_FREE.y0,PB_FREE.x1-PB_FREE.x0,PB_FREE.y1-PB_FREE.y0);g.restore();}
 var q=PBGHOST;if(!q){var v=pbView();q=PBGHOST={x:CAM.x+v.w/CAM.z/2,y:CAM.y+v.h/CAM.z/2};}var why=pbCanPlace(PBMODE,q.x,q.y,PBMOVE),f=pbFootT(PBMODE,q.x,q.y);
 g.save();g.fillStyle=why?'rgba(255,69,58,.35)':'rgba(48,209,88,.35)';g.strokeStyle=why?'#ff453a':'#30d158';g.lineWidth=2;rr(g,f.x-4,f.y-4,f.w+8,f.h+8,8);g.fill();g.stroke();
 g.globalAlpha=.8;pbBuild(g,PBMODE,q.x-50,q.y-90,0,tm);g.restore();}
function pbFrame(ts){
 var sec=$('s-pueblo');if(!sec||!sec.classList.contains('on')||document.hidden){PBRAF=0;return;}
 PBRAF=requestAnimationFrame(pbFrame);
 var dt=Math.min(.05,PBLT?(ts-PBLT)/1000:0);PBLT=ts;var tm=ts/1000;
 pbSync();if(S.pb)PBA=pbAssign();
 var cv=$('pbcv'),g=cv.getContext('2d'),r=window.devicePixelRatio||1,v=pbView();
 if(cv.width!==Math.round(v.w*r)||cv.height!==Math.round(v.h*r)){cv.width=Math.round(v.w*r);cv.height=Math.round(v.h*r);pbClamp();}
 if(!PBCAMSET){CAM.z=Math.max(pbZmin(),Math.min(1,v.w/760));var mb=pbMayBase();pbCenter((mb.a+mb.b)/2,mb.y-80);PBCAMSET=true;}
 if(!PBGROUND)PBGROUND=pbGround();
 g.setTransform(1,0,0,1,0,0);g.fillStyle='#0b0f1a';g.fillRect(0,0,cv.width,cv.height);
 g.setTransform(r*CAM.z,0,0,r*CAM.z,-CAM.x*r*CAM.z,-CAM.y*r*CAM.z);
 g.drawImage(PBGROUND,PB_EX0,PB_EY0,PB_EX1-PB_EX0,PB_EY1-PB_EY0);pbInitAnimals();
 var vx0=CAM.x-140,vx1=CAM.x+v.w/CAM.z+140,vy0=CAM.y-140,vy1=CAM.y+v.h/CAM.z+160;
 if(!PBMAY){PBMAY={x:980,y:530,dir:1,ph:0,st:'i',wait:.5,sp:34,seed:1,may:true,side:false,path:[],look:1};}
 var mayP={sk:'#eabf98',hr:'#4a4a4a',hs:0,sh:'#1f2430',pa:'#1f2430'},items=[];
 if(S.pb){
  /* el modo construir ya no usa huecos: ver pbGhost */
  S.pb.b.forEach(function(b,ix){if(ix===PBMOVE)return;var pl=pbBox(b);if(pl.x>vx1||pl.x+pl.w<vx0||pl.y>vy1||pl.y+pl.h<vy0)return;items.push({y:pl.y+pl.h,f:function(){g.fillStyle='rgba(30,60,20,.18)';g.beginPath();g.ellipse(pl.x+54,pl.y+pl.h-1,46,7,0,0,7);g.fill();pbBuild(g,b.t,pl.x,pl.y,ix,tm);if(PBSEL&&PBSEL.k==='b'&&PBSEL.i===ix){g.strokeStyle='#ffd166';g.lineWidth=3;rr(g,pl.x-3,pl.y-3,pl.w+6,pl.h+6,10);g.stroke();}}});});
  PBNPC.forEach(function(n){pbStep(n,dt);if(n.x<vx0||n.x>vx1||n.y<vy0||n.y>vy1)return;var p=S.pb.people[n.i];items.push({y:n.y,f:function(){if(PBSEL&&PBSEL.k==='p'&&PBSEL.i===n.i){g.strokeStyle='#ffd166';g.lineWidth=2.5;g.beginPath();g.ellipse(n.x,n.y,16,6,0,0,7);g.stroke();}pbPerson(g,n,p,tm,false);}});});
 }
 PBAN.forEach(function(a){pbAnStep(a,dt);if(a.x<vx0||a.x>vx1||a.y<vy0||a.y>vy1)return;items.push({y:a.y,f:function(){pbAnimal(g,a,tm);}});});
 pbStep(PBMAY,dt);items.push({y:PBMAY.y,f:function(){pbPerson(g,PBMAY,mayP,tm,true);}});
 items.sort(function(a,b){return a.y-b.y;}).forEach(function(it){it.f();});
 pbNight(g,vx0,vy0,vx1,vy1,tm);
 if(S.pb&&PBMODE)pbGhost(g,tm);
 for(var cl=0;cl<5;cl++){var ccx=PB_EX0+((cl*620+tm*9)%(PB_EX1-PB_EX0+600))-300,ccy=PB_EY0+120+cl*330;if(ccx<vx0-300||ccx>vx1+300)continue;var crg=g.createRadialGradient(ccx,ccy,0,ccx,ccy,260);crg.addColorStop(0,'rgba(20,40,60,.045)');crg.addColorStop(1,'rgba(20,40,60,0)');g.fillStyle=crg;g.beginPath();g.ellipse(ccx,ccy,260,150,0,0,7);g.fill();}
 g.setTransform(r,0,0,r,0,0);
 var vg=g.createRadialGradient(v.w/2,v.h/2,Math.min(v.w,v.h)*.45,v.w/2,v.h/2,Math.max(v.w,v.h)*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(10,20,30,.22)');g.fillStyle=vg;g.fillRect(0,0,v.w,v.h);
 var bt='';
 if(!S.pb)bt='¡Hola! Soy el alcalde. Este es un juego que te hace tener más constancia. ¡Consigue el mejor pueblo del mundo! Primero, elige tu partido.';
 else{if(tm>PBNEXT){PBBUB={t:S.pb.ev?'¡Ha pasado algo en el pueblo! Mira el suceso del día.':pk(PB_TIPS),u:tm+5};PBNEXT=tm+16;}if(PBBUB.u>tm)bt=PBBUB.t;}
 if(bt)pbBubble(g,(PBMAY.x-CAM.x)*CAM.z,(PBMAY.y-CAM.y)*CAM.z-82*CAM.z,bt);
 var hv=PBSEL&&PBSEL.k==='p'?PBSEL.i:PBHOV;
 if(S.pb&&hv>-1&&PBNPC[hv]){var hn=PBNPC[hv],hp=S.pb.people[hv];pbTip(g,(hn.x-CAM.x)*CAM.z,(hn.y-CAM.y)*CAM.z-50*CAM.z,hp.n,hp.c+' · '+hp.j);}
 if(hv===-2||(PBSEL&&PBSEL.k==='m'))pbTip(g,(PBMAY.x-CAM.x)*CAM.z,(PBMAY.y-CAM.y)*CAM.z-80*CAM.z,pbMayor(),'Alcalde y estafador · '+pbParty().n);
 if(hv<=-100&&PBAN[-100-hv]){var ha=PBAN[-100-hv];pbTip(g,(ha.x-CAM.x)*CAM.z,(ha.y-CAM.y)*CAM.z-34*CAM.z,ha.nm,'Vive fuera de la muralla');}
 g.fillStyle='rgba(0,0,0,.45)';rr(g,10,v.h-34,180,24,12);g.fill();g.fillStyle='#fff';g.font='700 13px system-ui';g.textAlign='left';g.fillText((S.pb?S.pb.people.length:0)+' vecinos · '+(S.pb?S.pb.coins:0)+' monedas',20,v.h-17);}
function pbStart(){if(!PBRAF){PBLT=0;PBRAF=requestAnimationFrame(pbFrame);}}
function pbClick(e){
 if(!S.pb){var q0=pbWP(e);if(pbInWall(q0.x,q0.y))toast('DONAL TROP ha puesto una muralla. Hazte Plus para expandir el pueblo.');return;}var q=pbWP(e);
 if(PBMODE){var why=pbCanPlace(PBMODE,q.x,q.y,PBMOVE);PBGHOST=q;
  if(why){if(why==='plus')plusAsk('Ese terreno es de DONAL TROP. Hazte Plus para expandir el pueblo y construir en todo el terreno.');else toast(why==='calle'?'No puedes construir encima de la calle':why==='ocupado'?'Ahí ya hay algo construido':'Eso queda fuera del pueblo');return;}
  if(PBMOVE>-1){var mb=S.pb.b[PBMOVE];mb.x=Math.round(q.x);mb.y=Math.round(q.y);delete mb.p;PBMOVE=-1;PBMODE='';PBGHOST=null;save();render();toast(pbDef(mb.t).n+' movido');return;}
  var d=pbDef(PBMODE);if(S.pb.coins<d.c){toast('Te faltan '+(d.c-S.pb.coins)+' monedas');PBMODE='';PBGHOST=null;renderPueblo();return;}
  S.pb.coins-=d.c;if(d.fe)S.pb.fel=Math.min(100,pbFel()+d.fe);S.pb.b.push({t:d.t,x:Math.round(q.x),y:Math.round(q.y)});PBMODE='';PBGHOST=null;save();render();toast(d.n+' construido');return;}
 if(pbHitM(q.x,q.y)){PBSEL={k:'m'};renderPueblo(true);return;}
 var best=pbHitP(q.x,q.y);
 if(best>-1){PBSEL={k:'p',i:best};renderPueblo(true);return;}
 var an=pbHitA(q.x,q.y);if(an>-1){toast(PBAN[an].nm+': vive fuera de la muralla');return;}
 if(pbInWall(q.x,q.y)){PBSEL={k:'w'};renderPueblo(true);toast('DONAL TROP ha puesto una muralla');return;}
 for(var j=S.pb.b.length-1;j>=0;j--){var p2=pbHitBox(S.pb.b[j]);if(q.x>=p2.x&&q.x<=p2.x+p2.w&&q.y>=p2.y&&q.y<=p2.y+p2.h){PBSEL={k:'b',i:j};renderPueblo(true);return;}}
 PBSEL=null;renderPueblo();}
function pbFmt(k){return parseInt(k.slice(8),10)+' de '+MES[+k.slice(5,7)-1];}
function pbWho(i){var p=S.pb.people[i],F=PB_F[p.c],fact=F?F[1][i%F[1].length]:'';return '<li class="habit pbwho"><span class="pbav" style="background:'+p.sh+'"></span><span class="nm"><b>'+esc(p.n)+'</b> · '+esc(p.c)+' · '+esc(p.j)+(F?'<br><span class="pbsay">«'+esc(F[0])+'»</span> <span style="color:var(--mute);font-size:13px">Dato de '+esc(p.c)+': '+esc(fact)+'</span>':'')+'</span><button class="x" data-pbv="'+i+'">Ver</button></li>';}
function renderPueblo(scroll){
 if(!$('s-pueblo'))return;
 pbMig();pbSync();var has=!!S.pb;
 $('pbparty').hidden=has;$('pbmain').hidden=!has;
 if(!has){$('pbsub').textContent='El alcalde te espera para fundar tu pueblo desde cero.';$('pbstats').innerHTML='';$('pbev').hidden=true;$('pbpl').innerHTML=PB_P.map(function(p){return '<button class="tm" data-pp="'+p.id+'"><span class="pbdot" style="background:'+p.c+'"></span>'+esc(p.n)+'</button>';}).join('');return;}
 var pa=pbParty(),A=pbAssign();PBA=A;
 $('pbsub').innerHTML='Alcalde: <b>'+esc(pbMayor())+'</b> · Gobierna <b style="color:'+pa.c+'">'+esc(pa.n)+'</b> · Pueblo fundado el '+pbFmt(S.pb.since)+'. Cada día que entres llega un vecino nuevo.';
 var cap=0;S.pb.b.forEach(function(b){var d=pbDef(b.t);if(d&&d.cap)cap+=d.cap;});
 $('pbstats').innerHTML='<div><b>'+S.pb.coins+'</b><span>monedas</span></div><div><b>'+S.pb.people.length+'</b><span>vecinos</span></div><div><b>'+Math.min(cap,S.pb.people.length)+'/'+cap+'</b><span>con casa</span></div><div><b>'+pbFel()+'%</b><span>felicidad</span></div><div><b>+'+pbx(pbIncome())+'</b><span>monedas cada día'+(PLUS?' (x2 Plus)':'')+'</span></div><div><b>'+pbValue()+'</b><span>valor del pueblo</span></div>';
 var ev=S.pb.ev,er=S.pb.evr,eh='';
 if(ev){var E=PB_EV[ev.k];eh='<small class="pbk">Suceso del día</small><h3>'+esc(pbFill(E[0],ev))+'</h3><div class="pbops">'+[1,2].map(function(o){var op=E[o];return '<button class="btn" data-pbo="'+(o-1)+'">'+esc(pbFill(op[0],ev))+(op[1]<0?' <span class="pbcost">'+op[1]+' monedas</span>':'')+'</button>';}).join('')+'</div>';}
 else if(er){var ch=function(v,u){return v?'<span class="chip'+(v<0?' neg':'')+'">'+(v>0?'+':'')+v+' '+u+'</span>':'';};eh='<small class="pbk">Suceso del día · resuelto</small><h3>'+esc(er.q)+'</h3><p style="margin:6px 0 10px">'+esc(er.t)+'</p><div class="chips" style="margin:0 0 10px">'+ch(er.m,'monedas')+ch(er.f,'felicidad')+'</div><button class="x" data-pbx="3">Cerrar</button>';}
 $('pbev').hidden=!eh;$('pbev').innerHTML=eh;
 $('pbmode').innerHTML=PBMODE?'<span>'+(PBMOVE>-1?'Mueve':'Coloca')+' <b>'+esc(pbDef(PBMODE).n)+'</b>: arrástralo por el mapa y suéltalo donde quieras. En verde se puede; en rojo no.</span> <button class="x" data-pbx="1">Cancelar</button>':(function(){var q=pbParts();return 'Cada día ganas <b>+'+pbIncome()+'</b> monedas: '+q.base+' de base + '+q.tax+' de impuestos (1 por vecino) + '+q.bld+' de tus edificios '+(q.fel>=0?'+ ':'− ')+Math.abs(q.fel)+' por la felicidad. Cada hábito cumplido da +5 más.';})();
 $('pbmode').className='pbmode'+(PBMODE?' on':'');
 $('pbcat').innerHTML=PB_CAT.map(function(c){var n=PB_B.filter(function(d){return d.k===c[0];}).length;return '<button class="chip'+(PBCAT===c[0]?' act':'')+'" data-pbc="'+c[0]+'">'+c[1]+' · '+n+'</button>';}).join('');
 var built={};S.pb.b.forEach(function(b){built[b.t]=(built[b.t]||0)+1;});
 $('pbshop').innerHTML=PB_B.filter(function(d){return d.k===PBCAT;}).map(function(d){var lock=d.one&&built[d.t],can=!lock&&S.pb.coins>=d.c;return '<div class="card pbit'+(PBMODE===d.t?' sel':'')+'"><canvas width="110" height="112" data-pbpv="'+d.t+'"></canvas><b>'+esc(d.n)+'</b><small>'+esc(d.d)+'</small><span class="price">'+d.c+' monedas</span>'+(built[d.t]&&!d.one?'<span class="note">Tienes '+built[d.t]+'</span>':'')+(!lock&&pbLock(d)?'<button class="buy" data-pbb="'+d.t+'">✦ Plus</button>':'<button class="buy" data-pbb="'+d.t+'"'+(can?'':' disabled')+'>'+(lock?'Construido':'Construir')+'</button>')+'</div>';}).join('');
 Array.prototype.forEach.call(document.querySelectorAll('[data-pbpv]'),function(c){var g=c.getContext('2d');g.clearRect(0,0,110,112);g.fillStyle='rgba(109,187,82,.35)';rr(g,6,90,98,20,10);g.fill();pbBuild(g,c.dataset.pbpv,5,20,1,1.3);});
 var inf=$('pbinfo');
 if(PBSEL&&PBSEL.k==='p'&&S.pb.people[PBSEL.i]){var i=PBSEL.i,p=S.pb.people[i],F=PB_F[p.c],hm=A.home[i],wk=A.work[i];
  inf.hidden=false;inf.innerHTML='<div class="row" style="align-items:flex-start"><div><small style="color:var(--mute)">Vecino</small><h3>'+esc(p.n)+'</h3><p class="sub" style="margin:4px 0 6px">Viene de <b>'+esc(p.c)+'</b> · Trabaja de <b>'+esc(p.j)+'</b> · Llegó el '+pbFmt(p.d)+'</p><p style="margin:0 0 4px">Vive en: <b>'+(hm!==undefined?esc(pbDef(S.pb.b[hm].t).n):'todavía no tiene casa')+'</b>'+(wk!==undefined?' · Trabaja en: <b>'+esc(pbDef(S.pb.b[wk].t).n)+'</b>':'')+'</p>'+(F?'<p style="margin:0"><span class="pbsay">«'+esc(F[0])+'»</span><br><span style="color:var(--mute)">Te cuenta sobre '+esc(p.c)+': '+esc(F[1].join(' '))+'</span></p>':'')+'</div><button class="x" data-pbx="2" aria-label="Cerrar">✕</button></div>';}
 else if(PBSEL&&PBSEL.k==='m'){inf.hidden=false;inf.innerHTML='<div class="row" style="align-items:flex-start"><div><small style="color:var(--mute)">Alcalde</small><h3>'+esc(pbMayor())+'</h3><p class="sub" style="margin:4px 0 8px">Trabajo: <b>Alcalde y estafador</b> · Partido: <b style="color:'+pbParty().c+'">'+esc(pbParty().n)+'</b></p><div class="row" style="gap:8px;justify-content:flex-start;flex-wrap:wrap"><input type="text" id="pbmn2" maxlength="24" value="'+esc(pbMayor())+'" aria-label="Nombre del alcalde" style="max-width:220px"><button class="btn" data-pbmn="1">Cambiar nombre</button></div></div><button class="x" data-pbx="2" aria-label="Cerrar">✕</button></div>';}
 else if(PBSEL&&PBSEL.k==='w'){inf.hidden=false;inf.innerHTML='<div class="row" style="align-items:flex-start"><div><small style="color:var(--mute)">Muralla</small><h3>DONAL TROP ha puesto una muralla</h3>'+(PLUS?'<p style="margin:6px 0 0;font-weight:800;color:var(--ok)">¡Has expandido el pueblo! Puedes construir en todo el terreno.</p>':'<p style="margin:6px 0 10px;font-weight:800;color:var(--sun)">Hazte Plus para EXPANDIR EL PUEBLO: todo el terreno, casas sin límite y todos los edificios.</p><button class="btn" data-plus="">✦ Expandir el pueblo</button>')+'</div><button class="x" data-pbx="2" aria-label="Cerrar">✕</button></div>';}
 else if(PBSEL&&PBSEL.k==='b'&&S.pb.b[PBSEL.i]){var bi=PBSEL.i,bb=S.pb.b[bi],dd=pbDef(bb.t),rs=A.res[bi]||[],wks=A.wk[bi]||[],h='';
  if(dd.cap)h+='<h4 class="pbh">Viven aquí ('+rs.length+'/'+dd.cap+')</h4>'+(rs.length?'<ul class="list">'+rs.map(pbWho).join('')+'</ul>':'<p class="sub" style="margin:0">Está vacía. El próximo vecino que llegue vivirá aquí.</p>');
  if(bb.t==='ayto')h+='<h4 class="pbh">Trabaja aquí</h4><p style="margin:0 0 6px"><b>'+esc(pbMayor())+'</b>, alcalde y estafador, de <b style="color:'+pbParty().c+'">'+esc(pbParty().n)+'</b>.</p>';
  if(wks.length)h+='<h4 class="pbh">Trabajan aquí</h4><ul class="list">'+wks.map(pbWho).join('')+'</ul>';
  else if(!dd.cap&&bb.t!=='ayto'&&PB_J.some(function(j){return j[2]===bb.t;}))h+='<p class="sub" style="margin:0">Todavía no trabaja nadie aquí. Llegará alguien con este oficio.</p>';
  inf.hidden=false;inf.innerHTML='<div class="row" style="align-items:flex-start"><div><small style="color:var(--mute)">Construcción</small><h3>'+esc(dd.n)+'</h3><p class="sub" style="margin:4px 0 8px">'+esc(dd.d)+'</p></div><div class="row" style="gap:6px"><button class="x" data-pbmv="'+bi+'">Mover</button><button class="no" data-pbd="'+bi+'">Derribar (+'+Math.floor(dd.c/2)+')</button><button class="x" data-pbx="2" aria-label="Cerrar">✕</button></div></div>'+h;}
 else inf.hidden=true;
 if(scroll&&!inf.hidden)inf.scrollIntoView({behavior:'smooth',block:'nearest'});
 $('pbpeople').innerHTML=S.pb.people.map(function(p,i){return i;}).reverse().map(function(i){var p=S.pb.people[i];return '<li class="habit"><span class="pbav" style="background:'+p.sh+'"></span><span class="nm">'+esc(p.n)+'<br><span style="color:var(--mute);font-size:13px">'+esc(p.c)+' · '+esc(p.j)+' · llegó el '+pbFmt(p.d)+(A.home[i]===undefined?' · sin casa':'')+'</span></span><button class="x" data-pbv="'+i+'">Ver</button></li>';}).join('');}
(function(){
 var cv=$('pbcv');if(!cv)return;
 cv.addEventListener('pointerdown',function(e){try{cv.setPointerCapture(e.pointerId);}catch(x){}PTR[e.pointerId]={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY};if(!PBDRAG)PBDRAG={moved:false,d0:0};var ids=Object.keys(PTR);if(ids.length===2){var a=PTR[ids[0]],b=PTR[ids[1]];PBDRAG.d0=Math.hypot(a.x-b.x,a.y-b.y);PBDRAG.moved=true;}});
 cv.addEventListener('pointermove',function(e){var p=PTR[e.pointerId];
  if(!p){if(e.pointerType==='mouse'){var w=pbWP(e);if(PBMODE){PBGHOST=w;cv.style.cursor='none';return;}var hp=pbHitP(w.x,w.y),ha;PBHOV=hp>-1?hp:pbHitM(w.x,w.y)?-2:((ha=pbHitA(w.x,w.y))>-1?-100-ha:-1);cv.style.cursor=PBHOV!==-1||pbInWall(w.x,w.y)?'pointer':(PBMODE?'crosshair':'grab');}return;}
  var ids=Object.keys(PTR);
  if(ids.length>=2){p.x=e.clientX;p.y=e.clientY;var a0=PTR[ids[0]],b0=PTR[ids[1]],d=Math.hypot(a0.x-b0.x,a0.y-b0.y);if(PBDRAG.d0){var rc=cv.getBoundingClientRect();pbZoom(d/PBDRAG.d0,(a0.x+b0.x)/2-rc.left,(a0.y+b0.y)/2-rc.top);}PBDRAG.d0=d;return;}
  var dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
  if(Math.abs(e.clientX-p.sx)+Math.abs(e.clientY-p.sy)>6)PBDRAG.moved=true;
  if(PBMODE&&ids.length===1){PBGHOST=pbWP(e);PBDRAG.place=true;cv.style.cursor='none';return;}
  if(PBDRAG.moved){CAM.x-=dx/CAM.z;CAM.y-=dy/CAM.z;pbClamp();cv.style.cursor='grabbing';}});
 function up(e){var p=PTR[e.pointerId];delete PTR[e.pointerId];if(p&&PBDRAG&&(PBDRAG.place||!PBDRAG.moved)&&!Object.keys(PTR).length)pbClick(e);if(!Object.keys(PTR).length){PBDRAG=null;cv.style.cursor='grab';}}
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',function(e){delete PTR[e.pointerId];if(!Object.keys(PTR).length)PBDRAG=null;});
 cv.addEventListener('pointerleave',function(){PBHOV=-1;});
 cv.addEventListener('wheel',function(e){e.preventDefault();var w=pbWP(e);pbZoom(e.deltaY<0?1.12:1/1.12,w.sx,w.sy);},{passive:false});
 window.addEventListener('resize',function(){if(PBRAF)pbClamp();});
 $('s-pueblo').addEventListener('click',function(e){
  var t=e.target.closest('button');if(!t)return;
  if(t.dataset.pp){var mn=($('pbmn').value||'').trim().slice(0,24);if(!mn){toast('Primero escribe el nombre del alcalde');$('pbmn').focus();return;}S.pb={party:t.dataset.pp,coins:80+(S.pbBank||0),people:[],b:[],last:'',since:T,fel:70,v:2,mayor:mn};S.pbBank=0;var nw=pbDaily();save();render();PBBUB={t:'¡Soy '+mn+', tu alcalde! Ya ha llegado '+nw.p.n+' desde '+nw.p.c+'. Construye la primera casa por 50 monedas.',u:performance.now()/1000+8};PBNEXT=performance.now()/1000+12;toast('Pueblo fundado. Ha llegado '+nw.p.n);return;}
  if(t.dataset.pbz!==undefined){var z=+t.dataset.pbz;if(z===0){CAM.z=pbZmin();pbClamp();}else pbZoom(z>0?1.3:1/1.3);return;}
  if(t.dataset.pbc){PBCAT=t.dataset.pbc;renderPueblo();return;}
  if(t.dataset.pbo!==undefined){pbResolve(+t.dataset.pbo);return;}
  if(t.dataset.pbb){var d=pbDef(t.dataset.pbb);var lk=pbLock(d);if(lk){plusAsk(lk);return;}if(S.pb.coins<d.c){toast('Te faltan '+(d.c-S.pb.coins)+' monedas');return;}PBMODE=d.t;PBMOVE=-1;PBGHOST=null;PBSEL=null;CAM.z=Math.max(pbZmin(),Math.min(CAM.z,.7));pbClamp();renderPueblo();$('pbcv').scrollIntoView({behavior:'smooth',block:'center'});return;}
  if(t.dataset.pbmn){var nv=($('pbmn2').value||'').trim().slice(0,24);if(!nv){toast('Escribe un nombre');return;}S.pb.mayor=nv;save();render();toast('El alcalde ahora se llama '+nv);return;}
  if(t.dataset.pbmv!==undefined){PBMOVE=+t.dataset.pbmv;PBMODE=S.pb.b[PBMOVE].t;var bb=pbBox(S.pb.b[PBMOVE]);PBGHOST={x:bb.x+50,y:bb.y+90};PBSEL=null;renderPueblo();$('pbcv').scrollIntoView({behavior:'smooth',block:'center'});return;}
  if(t.dataset.pbx){if(t.dataset.pbx==='1'){PBMODE='';PBMOVE=-1;PBGHOST=null;}else if(t.dataset.pbx==='3'){S.pb.evr=null;save();}else PBSEL=null;renderPueblo();return;}
  if(t.dataset.pbv!==undefined){var vi=+t.dataset.pbv;PBSEL={k:'p',i:vi};if(PBNPC[vi])pbCenter(PBNPC[vi].x,PBNPC[vi].y);renderPueblo();$('pbcv').scrollIntoView({behavior:'smooth',block:'center'});return;}
  if(t.dataset.pbd!==undefined){var k=+t.dataset.pbd,b=S.pb.b[k];if(!b)return;var df=pbDef(b.t);if(!confirm('¿Derribar '+df.n+'? Recuperas '+Math.floor(df.c/2)+' monedas.'))return;S.pb.b.splice(k,1);S.pb.coins+=Math.floor(df.c/2);if(df.fe)S.pb.fel=Math.max(0,pbFel()-df.fe);PBSEL=null;save();render();toast(df.n+' derribado');}
 });
})();

