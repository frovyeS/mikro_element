// Mikro Element — element verisi ve türetilmiş alanlar
const SYM='H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' ');
const NAME=`Hidrojen Helyum Lityum Berilyum Bor Karbon Azot Oksijen Flor Neon Sodyum Magnezyum Alüminyum Silisyum Fosfor Kükürt Klor Argon Potasyum Kalsiyum Skandiyum Titanyum Vanadyum Krom Manganez Demir Kobalt Nikel Bakır Çinko Galyum Germanyum Arsenik Selenyum Brom Kripton Rubidyum Stronsiyum İtriyum Zirkonyum Niyobyum Molibden Teknesyum Rutenyum Rodyum Paladyum Gümüş Kadmiyum İndiyum Kalay Antimon Tellür İyot Ksenon Sezyum Baryum Lantan Seryum Praseodim Neodim Prometyum Samaryum Evropiyum Gadolinyum Terbiyum Disprosyum Holmiyum Erbiyum Tulyum İterbiyum Lütesyum Hafniyum Tantal Tungsten Renyum Osmiyum İridyum Platin Altın Cıva Talyum Kurşun Bizmut Polonyum Astatin Radon Fransiyum Radyum Aktinyum Toryum Protaktinyum Uranyum Neptünyum Plütonyum Amerikyum Küriyum Berkelyum Kaliforniyum Einsteinyum Fermiyum Mendelevyum Nobelyum Lavrensiyum Rutherfordyum Dubniyum Seaborgiyum Bohriyum Hassiyum Meitneriyum Darmstadtiyum Röntgenyum Kopernikyum Nihonyum Flerovyum Moskovyum Livermoryum Tennessin Oganesson`.split(' ');

// kütle · Pauling elektronegatifliği · erime °C · kaynama °C · yoğunluk (gaz: g/L, diğer: g/cm³) · hâl (20 °C) · keşif yılı (0 = antik)
// _ = veri yok, ? = bilinmiyor
const RAW=`
1.008 2.20 -259.1 -252.9 0.0899 g 1766
4.0026 _ _ -268.9 0.1785 g 1868
6.94 0.98 180.5 1342 0.534 s 1817
9.0122 1.57 1287 2469 1.85 s 1798
10.81 2.04 2076 3927 2.34 s 1808
12.011 2.55 3550 4027 2.267 s 0
14.007 3.04 -210 -195.8 1.2506 g 1772
15.999 3.44 -218.8 -183 1.429 g 1774
18.998 3.98 -219.7 -188.1 1.696 g 1886
20.180 _ -248.6 -246.1 0.9002 g 1898
22.990 0.93 97.8 883 0.971 s 1807
24.305 1.31 650 1090 1.738 s 1755
26.982 1.61 660.3 2519 2.70 s 1825
28.085 1.90 1414 3265 2.329 s 1824
30.974 2.19 44.2 280.5 1.82 s 1669
32.06 2.58 115.2 444.6 2.067 s 0
35.45 3.16 -101.5 -34 3.214 g 1774
39.95 _ -189.3 -185.8 1.784 g 1894
39.098 0.82 63.4 759 0.862 s 1807
40.078 1.00 842 1484 1.55 s 1808
44.956 1.36 1541 2836 2.985 s 1879
47.867 1.54 1668 3287 4.506 s 1791
50.942 1.63 1910 3407 6.0 s 1801
51.996 1.66 1907 2671 7.19 s 1797
54.938 1.55 1246 2061 7.21 s 1774
55.845 1.83 1538 2861 7.874 s 0
58.933 1.88 1495 2927 8.90 s 1735
58.693 1.91 1455 2913 8.908 s 1751
63.546 1.90 1085 2562 8.96 s 0
65.38 1.65 419.5 907 7.14 s 0
69.723 1.81 29.8 2400 5.91 s 1875
72.630 2.01 938.3 2833 5.323 s 1886
74.922 2.18 _ 614 5.727 s 1250
78.971 2.55 221 685 4.81 s 1817
79.904 2.96 -7.2 58.8 3.122 l 1826
83.798 3.00 -157.4 -153.4 3.749 g 1898
85.468 0.82 39.3 688 1.532 s 1861
87.62 0.95 777 1382 2.64 s 1790
88.906 1.22 1526 3345 4.472 s 1794
91.224 1.33 1855 4409 6.511 s 1789
92.906 1.6 2477 4744 8.57 s 1801
95.95 2.16 2623 4639 10.28 s 1778
98 1.9 2157 4265 11 s 1937
101.07 2.2 2334 4150 12.45 s 1844
102.91 2.28 1964 3695 12.41 s 1803
106.42 2.20 1555 2963 12.02 s 1803
107.87 1.93 961.8 2162 10.49 s 0
112.41 1.69 321.1 767 8.65 s 1817
114.82 1.78 156.6 2072 7.31 s 1863
118.71 1.96 231.9 2602 7.265 s 0
121.76 2.05 630.6 1587 6.697 s 0
127.60 2.1 449.5 988 6.24 s 1782
126.90 2.66 113.7 184.3 4.93 s 1811
131.29 2.6 -111.8 -108.1 5.894 g 1898
132.91 0.79 28.4 671 1.873 s 1860
137.33 0.89 727 1897 3.51 s 1808
138.91 1.10 920 3464 6.145 s 1839
140.12 1.12 795 3443 6.77 s 1803
140.91 1.13 935 3520 6.773 s 1885
144.24 1.14 1024 3074 7.007 s 1885
145 _ 1042 3000 7.26 s 1945
150.36 1.17 1072 1794 7.52 s 1879
151.96 1.2 826 1529 5.243 s 1901
157.25 1.20 1312 3273 7.895 s 1880
158.93 1.1 1356 3230 8.229 s 1843
162.50 1.22 1407 2567 8.55 s 1886
164.93 1.23 1461 2720 8.795 s 1878
167.26 1.24 1529 2868 9.066 s 1843
168.93 1.25 1545 1950 9.321 s 1879
173.05 1.1 824 1196 6.965 s 1878
174.97 1.27 1652 3402 9.84 s 1907
178.49 1.3 2233 4603 13.31 s 1923
180.95 1.5 3017 5458 16.654 s 1802
183.84 2.36 3422 5555 19.25 s 1783
186.21 1.9 3186 5596 21.02 s 1925
190.23 2.2 3033 5012 22.59 s 1803
192.22 2.20 2446 4428 22.56 s 1803
195.08 2.28 1768 3825 21.45 s 1735
196.97 2.54 1064 2856 19.30 s 0
200.59 2.00 -38.8 356.7 13.534 l 0
204.38 1.62 304 1473 11.85 s 1861
207.2 2.33 327.5 1749 11.34 s 0
208.98 2.02 271.4 1564 9.78 s 0
209 2.0 254 962 9.196 s 1898
210 2.2 _ _ _ ? 1940
222 2.2 -71 -61.7 9.73 g 1900
223 0.79 _ _ _ ? 1939
226 0.9 700 1737 5.5 s 1898
227 1.1 1050 3198 10.07 s 1899
232.04 1.3 1750 4788 11.72 s 1829
231.04 1.5 1572 _ 15.37 s 1913
238.03 1.38 1135 4131 19.1 s 1789
237 1.36 644 3902 20.45 s 1940
244 1.28 640 3228 19.816 s 1940
243 1.13 1176 2011 12 s 1944
247 1.28 1345 3110 13.51 s 1944
247 1.3 986 _ 14.78 s 1949
251 1.3 900 _ 15.1 s 1950
252 1.3 860 _ _ s 1952
257 1.3 _ _ _ ? 1952
258 1.3 _ _ _ ? 1955
259 1.3 _ _ _ ? 1958
266 1.3 _ _ _ ? 1961
267 _ _ _ _ ? 1969
268 _ _ _ _ ? 1970
269 _ _ _ _ ? 1974
270 _ _ _ _ ? 1981
277 _ _ _ _ ? 1984
278 _ _ _ _ ? 1982
281 _ _ _ _ ? 1994
282 _ _ _ _ ? 1994
285 _ _ _ _ ? 1996
286 _ _ _ _ ? 2004
289 _ _ _ _ ? 1999
290 _ _ _ _ ? 2003
293 _ _ _ _ ? 2000
294 _ _ _ _ ? 2010
294 _ _ _ _ ? 2002
`.trim().split('\n');

export const CATS=[
  {key:'alkali',label:'Alkali metal',color:'#ff5a4e'},
  {key:'earth',label:'Toprak alkali metal',color:'#ff9f1c'},
  {key:'transition',label:'Geçiş metali',color:'#3b82f6'},
  {key:'post',label:'Geçiş sonrası metal',color:'#17a8b8'},
  {key:'metalloid',label:'Yarı metal',color:'#8cc63f'},
  {key:'nonmetal',label:'Ametal',color:'#2fb36d'},
  {key:'halogen',label:'Halojen',color:'#f2c10d'},
  {key:'noble',label:'Soygaz',color:'#6c6cf2'},
  {key:'lan',label:'Lantanit',color:'#a855f7'},
  {key:'act',label:'Aktinit',color:'#ec4899'},
  {key:'unk',label:'Özellikleri bilinmiyor',color:'#8e8e93'},
];
export const BLOCKS=[
  {key:'s',label:'s bloğu',color:'#ff7a45'},{key:'p',label:'p bloğu',color:'#2fb36d'},
  {key:'d',label:'d bloğu',color:'#3b82f6'},{key:'f',label:'f bloğu',color:'#a855f7'},
];
export const STATES=[
  {key:'g',label:'Gaz',color:'#22b8e6'},{key:'l',label:'Sıvı',color:'#3b82f6'},
  {key:'s',label:'Katı',color:'#7c8794'},{key:'?',label:'Bilinmiyor',color:'#b0b0b8'},
];
export const CAT_BY=Object.fromEntries(CATS.map(c=>[c.key,c]));
export const BLOCK_BY=Object.fromEntries(BLOCKS.map(c=>[c.key,c]));
export const STATE_BY=Object.fromEntries(STATES.map(c=>[c.key,c]));
export const SHELL='KLMNOPQ';

export const fold=s=>String(s).toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
export const fmtNum=(v,max=2,min=0)=>v.toLocaleString('tr-TR',{maximumFractionDigits:max,minimumFractionDigits:min});
const toUnit=(c,u)=>u==='K'?c+273.15:u==='F'?c*9/5+32:c;
export const tempStr=(c,u)=>c==null?'—':`${fmtNum(Math.round(toUnit(c,u)*10)/10,1)} ${u==='K'?'K':'°'+u}`;
export const massStr=e=>{const s=fmtNum(e.mass,4);return(e.rad?`[${s}]`:s)+' u'};
export const densStr=e=>e.dens==null?'—':e.state==='g'?`${fmtNum(e.dens,4)} g/L`:`${fmtNum(e.dens,3)} g/cm³`;
export const enStr=e=>e.en==null?'—':fmtNum(e.en,2,2);
export const yearStr=e=>e.year===0?'Antik çağlar':String(e.year);

const L=(a,b,z)=>z>=a&&z<=b;
function catOf(z){
  if([3,11,19,37,55,87].includes(z))return'alkali';
  if([4,12,20,38,56,88].includes(z))return'earth';
  if(L(57,71,z))return'lan';
  if(L(89,103,z))return'act';
  if(L(109,118,z))return'unk';
  if([2,10,18,36,54,86].includes(z))return'noble';
  if([9,17,35,53,85].includes(z))return'halogen';
  if([5,14,32,33,51,52].includes(z))return'metalloid';
  if([1,6,7,8,15,16,34].includes(z))return'nonmetal';
  if([13,31,49,50,81,82,83,84].includes(z))return'post';
  return'transition';
}
// r: tablo satırı (1-7 ana gövde, 9 lantanit, 10 aktinit), c: sütun, p: periyot, g: grup
function pos(z){
  const p=z<=2?1:z<=10?2:z<=18?3:z<=36?4:z<=54?5:z<=86?6:7;
  if(L(57,71,z))return{r:9,c:z-54,p:6,g:null};
  if(L(89,103,z))return{r:10,c:z-86,p:7,g:null};
  let c;
  if(z===1)c=1;else if(z===2)c=18;
  else if(p===2||p===3){const o=z-(p===2?2:10);c=o<=2?o:o+10}
  else if(p===4)c=z-18;else if(p===5)c=z-36;
  else if(p===6)c=z<=56?z-54:z-68;
  else c=z<=88?z-86:z-100;
  return{r:p,c,p,g:c};
}
const ORDER='1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p'.split(' ');
const CAP={s:2,p:6,d:10,f:14};
const fill=z=>{const o={};let left=z;for(const k of ORDER){const c=Math.min(CAP[k[1]],left);if(c){o[k]=c;left-=c}if(!left)break}return o};
const OVR={24:{'4s':1,'3d':5},29:{'4s':1,'3d':10},41:{'5s':1,'4d':4},42:{'5s':1,'4d':5},44:{'5s':1,'4d':7},45:{'5s':1,'4d':8},46:{'5s':0,'4d':10},47:{'5s':1,'4d':10},57:{'4f':0,'5d':1},58:{'4f':1,'5d':1},64:{'4f':7,'5d':1},78:{'6s':1,'5d':9},79:{'6s':1,'5d':10},89:{'5f':0,'6d':1},90:{'5f':0,'6d':2},91:{'5f':2,'6d':1},92:{'5f':3,'6d':1},93:{'5f':4,'6d':1},96:{'5f':7,'6d':1},103:{'6d':0,'7p':1},111:{'7s':1,'6d':10}};
const NOBLE=[[86,'Rn'],[54,'Xe'],[36,'Kr'],[18,'Ar'],[10,'Ne'],[2,'He']];
const lord=k=>Number(k[0])*10+'spdf'.indexOf(k[1]);
function config(z){
  const occ={...fill(z),...(OVR[z]||{})};
  const full=Object.keys(occ).filter(k=>occ[k]>0).sort((a,b)=>lord(a)-lord(b)).map(k=>({o:k,k:occ[k]}));
  const nb=NOBLE.find(([n])=>n<z);
  let tokens=full,core='';
  if(nb){core=nb[1];const c=fill(nb[0]);tokens=full.map(t=>({o:t.o,k:t.k-(c[t.o]||0)})).filter(t=>t.k>0)}
  const shells=[];
  full.forEach(t=>{const n=+t.o[0];shells[n-1]=(shells[n-1]||0)+t.k});
  return{core,tokens,full,shells:Array.from(shells,v=>v||0)};
}
export const cfgText=(e,full)=>{const c=e.cfg;const t=(full?c.full:c.tokens).map(x=>x.o+x.k).join(' ');return(!full&&c.core?`[${c.core}] `:'')+t};

export const ELEMENTS=SYM.map((sym,i)=>{
  const z=i+1,t=RAW[i].trim().split(/\s+/),n=x=>x==='_'?null:Number(x);
  const dens=n(t[4]),state=t[5];
  const e={z,sym,name:NAME[i],mass:n(t[0]),en:n(t[1]),mp:n(t[2]),bp:n(t[3]),dens,state,year:Number(t[6]),cat:catOf(z),...pos(z)};
  e.rho=dens==null?null:state==='g'?dens/1000:dens;
  e.block=L(57,71,z)||L(89,103,z)?'f':e.c<=2||z===2?'s':e.c>=13?'p':'d';
  e.rad=z===43||z===61||L(84,89,z)||z>=93;
  e.cfg=config(z);
  e.shells=e.cfg.shells;
  e.key=fold(e.name);e.sf=fold(sym);e.ck=fold(CAT_BY[e.cat].label);
  return e;
});
export const BY_Z=Object.fromEntries(ELEMENTS.map(e=>[e.z,e]));
export const METRICS={
  en:{label:'Elektronegatiflik',hue:'#ff9500',get:e=>e.en},
  mass:{label:'Atom kütlesi',hue:'#0a84ff',get:e=>e.mass},
  mp:{label:'Erime noktası',hue:'#ff453a',get:e=>e.mp},
  rho:{label:'Yoğunluk',hue:'#7d5cf5',get:e=>e.rho,log:true},
};
