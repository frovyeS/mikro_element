// Sanal Laboratuvar 3D — görev mantığı, basit fizik ve kurallar
import * as THREE from 'three';

export const MISSION={title:'Saf su elde et',sub:'Tuzlu sudan damıtma'};
const HAND={flask:{p:[.27,-.34,-.55],r:[0,0,.12]},cond:{p:[.2,-.18,-.5],r:[0,-1.35,-.1]},recv:{p:[.27,-.32,-.5],r:[0,0,.1]},
  salt:{p:[.27,-.32,-.5],r:[0,0,.1]},stone:{p:[.25,-.28,-.45],r:[0,0,.1]},lighter:{p:[.22,-.22,-.42],r:[.2,0,.15]}};
const NAME={flask:'Balon joje',cond:'Kondenser',recv:'Toplama kabı',salt:'Tuzlu su şişesi',stone:'Kaynama taşı',lighter:'Çakmak'};

export const STEPS=[
  {t:'Koruyucu ekipmanı tak',d:'Sol duvardaki askılıktan önlük, gözlük ve eldiven al.',done:S=>S.ppe.coat&&S.ppe.goggles&&S.ppe.gloves},
  {t:'Havalandırmayı çalıştır',d:'Arka duvardaki çeker ocağın düğmesine bas.',done:S=>S.vent},
  {t:'Balon jojeyi sehpaya yerleştir',d:'Merkez tezgâhtan balon jojeyi alıp brülörün üstündeki kıskaca koy.',done:S=>S.placed.flask},
  {t:'Tuzlu su doldur',d:'Tuzlu su şişesini al, jojeye yönelip E’ye basılı tut. Yaklaşık üçte birine kadar doldur.',done:S=>S.filledOK},
  {t:'Kaynama taşı ekle',d:'Sıvı soğukken jojeye birkaç kaynama taşı at.',done:S=>S.stone},
  {t:'Kondenseri bağla',d:'Kondenseri alıp jojenin ağzına bağla.',done:S=>S.placed.cond},
  {t:'Toplama kabını yerleştir',d:'Kondenserin ucunun altına toplama kabını koy.',done:S=>S.placed.recv},
  {t:'Soğutma suyunu aç',d:'Tezgâhın solundaki musluğu aç.',done:S=>S.water},
  {t:'Brülörü yak',d:'Çakmağı al, brülöre yaklaşıp yak. Alev varken gaz vanasını aç.',done:S=>S.lit},
  {t:'Alevi orta düzeye ayarla',d:'Vana ile alevi 2. kademeye getir. Sakin kaynama hedef.',done:S=>S.lit&&S.gas===2},
  {t:'Damıtığı topla',d:'Saf suyun kabı doldurmasını izle. Jojede az sıvı kalınca gazı kapat. (T: zamanı hızlandır)',done:S=>S.dist>=.6*S.L0&&!S.lit&&S.dist>0},
  {t:'Soğumasını bekle',d:'Joje soğuyunca soğutma suyunu kapat. Sıcakken kesme!',done:S=>S.temp<40&&!S.water&&S.dist>0},
  {t:'Kalıntıyı boşalt',d:'Önce kondenseri çıkarıp yerine bırak (Q). Sonra soğuyan jojeyi alıp sağdaki atık kabına boşalt.',done:S=>S.emptied},
  {t:'Ellerini yıka',d:'Sağdaki lavaboda E’ye basılı tutarak ellerini yıka.',done:S=>S.washed},
];

export function createGame(W,camera,emit,sfx=()=>{}){
  const S={ppe:{coat:0,goggles:0,gloves:0},vent:0,lit:0,gas:0,spark:0,leak:0,water:0,placed:{flask:0,cond:0,recv:0},
    liquid:0,L0:.33,stone:0,temp:22,boil:0,dist:0,score:100,log:[],step:0,speed:1,hand:null,holding:null,holdT:0,
    filledOK:0,emptied:0,washed:0,done:0,foam:0,foamT:0,dripping:0,noCool:0,g3:0,msg:null,aim:null,t0:performance.now(),tEnd:0};
  const seen={};let mid=0,pourT=0,lastJ='',acc=0;
  const say=(text,kind='info')=>{S.msg={id:++mid,text,kind};if(kind==='bad')sfx('bad')};
  const pen=(key,pts,title,text)=>{
    if(!seen[key]){seen[key]=1;S.score=Math.max(0,S.score-pts);S.log.push({t:title,m:text,p:pts})}
    say(`${text}${seen[key]===1?` (−${pts} puan)`:''}`,'bad');
  };
  const ppeOK=()=>S.ppe.coat&&S.ppe.goggles&&S.ppe.gloves;
  const needPPE=()=>{if(ppeOK())return false;pen('ppe',5,'Koruyucu ekipman','Koruyucu ekipman olmadan malzemeye dokunulmaz. Önce önlük, gözlük ve eldiven tak.');return true};
  const scene=W.scene,items=W.items;
  const stream=new THREE.Mesh(new THREE.CylinderGeometry(.004,.004,1,6),new THREE.MeshBasicMaterial({color:0x8cc4ff,transparent:true,opacity:.8}));stream.visible=false;scene.add(stream);
  const wp=new THREE.Vector3(),wq=new THREE.Vector3(),UP=new THREE.Vector3(0,1,0);

  const toHand=id=>{sfx('pick');const it=items[id];camera.add(it);it.position.set(...HAND[id].p);it.rotation.set(...HAND[id].r);S.hand=id};
  const sendHome=id=>{const it=items[id];scene.add(it);it.position.copy(it.userData.home);it.rotation.copy(it.userData.homeRot);if(it.userData.ad)it.userData.ad.rotation.z=0;if(S.hand===id)S.hand=null;if(S.placed[id])S.placed[id]=0};
  const putSlot=id=>{sfx('place');const sl=W.slots[id],it=items[id];scene.add(it);it.position.copy(sl.pos);it.rotation.copy(sl.rot);if(it.userData.ad)it.userData.ad.rotation.z=sl.adRot;S.placed[id]=1;S.hand=null};

  function prompt(id){
    const h=S.hand;
    if(id.startsWith('ppe:')){const k=id.slice(4);return S.ppe[k]?null:{t:{coat:'Önlüğü giy',goggles:'Gözlüğü tak',gloves:'Eldivenleri giy'}[k]}}
    if(id.startsWith('item:')){
      const k=id.slice(5);
      if(k==='flask'&&S.placed.flask){
        if(h==='salt')return{t:'Tuzlu suyu dök (basılı tut)',hold:true};
        if(h==='stone')return{t:'Kaynama taşı ekle'};
      }
      if(h)return null;
      return{t:`${NAME[k]} al`};
    }
    if(id==='slot:flask')return h==='flask'?{t:'Balon jojeyi kıskaca yerleştir'}:null;
    if(id==='slot:cond')return h==='cond'?{t:'Kondenseri jojeye bağla'}:null;
    if(id==='slot:recv')return h==='recv'?{t:'Toplama kabını yerleştir'}:null;
    switch(id){
      case'vent':return{t:S.vent?'Havalandırmayı kapat':'Havalandırmayı çalıştır'};
      case'tap':return{t:S.water?'Soğutma suyunu kapat':'Soğutma suyunu aç'};
      case'valve':return{t:['Gaz vanasını aç','Alevi büyüt (2. kademe)','Alevi büyüt (3. kademe)','Gaz vanasını kapat'][S.gas]};
      case'burner':return h==='lighter'?{t:'Çakmağı yak'}:null;
      case'waste':return h==='flask'?{t:'Kalıntıyı atık kabına boşalt'}:null;
      case'sink':return{t:'Ellerini yıka (basılı tut)',hold:true};
    }
    return null;
  }

  function act(id){
    const p=prompt(id);if(!p)return;
    if(id.startsWith('ppe:')){
      const k=id.slice(4);S.ppe[k]=1;W.ppe[k].visible=false;
      if(k==='gloves')W.hands.visible=true;
      sfx('pick');
      say({coat:'Önlük giyildi.',goggles:'Gözlük takıldı.',gloves:'Eldiven giyildi.'}[k],'ok');return;
    }
    if(id==='vent'){sfx('click');S.vent=S.vent?0:1;say(S.vent?'Havalandırma çalışıyor.':'Havalandırma kapandı.',S.vent?'ok':'info');return}
    if(id==='tap'){
      if(S.water&&S.temp>45&&S.placed.flask)pen('cutwater',10,'Soğutma suyu','Düzenek hâlâ sıcakken soğutma suyu kesilmez. Soğumasını bekle.');
      sfx('click');S.water=S.water?0:1;if(S.water&&!S.placed.cond)say('Su akıyor; kondenser bağlı değil.','info');else if(S.water)say('Soğutma suyu açıldı.','ok');return;
    }
    if(id==='sink')return; // basılı tutma ile
    if(id==='valve'){
      if(needPPE())return;
      sfx('click');
      if(S.gas===0){
        if(!S.vent)pen('vent',8,'Havalandırma','Brülör çalıştırılırken çeker ocak/havalandırma açık olmalı.');
        if(S.spark>0){S.gas=1;S.lit=1;S.spark=0;if(S.hand==='lighter')sendHome('lighter');say('Brülör yandı. Çakmağı yerine bıraktın.','ok')}
        else{S.gas=1;S.leak=1;pen('leak',10,'Gaz kaçağı','Önce ateş kaynağını hazırla, sonra gazı aç! Gaz birikiyor; vanayı kapat.')}
      }else if(S.gas<3){S.gas++;say(`Alev kademe ${S.gas}.`,'info')}
      else{S.gas=0;S.lit=0;S.leak=0;say('Gaz kapatıldı.','ok')}
      return;
    }
    if(id==='burner'){
      if(needPPE())return;
      if(!S.vent)pen('vent',8,'Havalandırma','Ateşle çalışırken çeker ocak/havalandırma açık olmalı.');
      if(S.leak){S.leak=0;S.gas=0;S.lit=0;pen('flash',15,'Alev patlaması','Biriken gaz çakmakla tutuştu! Önce vanayı kapat, ortamı havalandır.');return}
      S.spark=7;say('Çakmak yandı. Şimdi gaz vanasını aç.','info');return;
    }
    if(id==='waste'){
      if(S.hand==='flask'){S.liquid=0;S.stone=0;S.foam=0;S.emptied=1;sendHome('flask');say('Kalıntı atık kabına boşaltıldı.','ok')}return;
    }
    if(id.startsWith('slot:')){
      const k=id.slice(5);
      if(k==='cond'&&!S.placed.flask){say('Önce balon jojeyi sehpaya yerleştir.','info');return}
      putSlot(k);say({flask:'Balon joje yerleşti.',cond:'Kondenser bağlandı.',recv:'Toplama kabı yerleşti.'}[k],'ok');return;
    }
    if(id.startsWith('item:')){
      const k=id.slice(5);
      if(k==='flask'&&S.placed.flask&&S.hand==='stone'){
        if(S.boil||S.temp>60)pen('stonehot',8,'Kaynama taşı','Kaynayan/sıcak sıvıya taş atılmaz: ani köpürme ve sıçrama olur.');
        else say('Kaynama taşı eklendi.','ok');
        S.stone=1;sendHome('stone');return;
      }
      if(needPPE())return;
      if(k==='flask'&&S.placed.flask){
        if(S.lit||S.gas>0){say('Önce gazı kapat.','info');return}
        if(S.placed.cond){say('Önce kondenseri çıkar.','info');return}
        if(S.temp>45){pen('burn',10,'Yanık riski','Sıcak cam yanık yapar! Soğumasını bekle.');return}
        S.placed.flask=0;
      }
      if(k==='cond'||k==='recv')S.placed[k]=0;
      toHand(k);
    }
  }

  function endPour(){
    if(S.liquid>=.2&&S.liquid<=.45){S.filledOK=1;say('Tam kıvamında: yaklaşık üçte bir.','ok')}
    else if(S.liquid>.45){S.filledOK=1;if(!seen.spill)pen('over',5,'Doldurma','Fazla doldurdun: kaynarken taşabilir. Balon joje en fazla üçte bir doldurulmalı.')}
    else if(S.liquid>0)say('Biraz daha doldur.','info');
  }
  const api={
    S,prompt,
    setAim(id){S.aim=id},
    press(){
      const id=S.aim;if(!id)return;const p=prompt(id);if(!p)return;
      if(p.hold){if(id==='item:flask'&&needPPE())return;S.holding=id;S.holdT=0;pourT=0}else act(id);
    },
    release(){if(S.holding==='item:flask'&&S.hand==='salt'&&pourT>0)endPour();S.holding=null;S.holdT=0},
    drop(){if(S.hand){sfx('place');sendHome(S.hand)}},
    // Sıradaki görevin hedefi (yardımcı işaret için)
    target(){
      const s=S.step,h=S.hand;
      switch(s){
        case 0:{const m=['coat','goggles','gloves'].find(k=>!S.ppe[k]);return m?'ppe:'+m:null}
        case 1:return'vent';
        case 2:return h==='flask'?'slot:flask':h?null:'item:flask';
        case 3:return h==='salt'?'item:flask':h?null:'item:salt';
        case 4:return h==='stone'?'item:flask':h?null:'item:stone';
        case 5:return h==='cond'?'slot:cond':h?null:'item:cond';
        case 6:return h==='recv'?'slot:recv':h?null:'item:recv';
        case 7:return'tap';
        case 8:return S.gas>0?null:S.spark>0?'valve':h==='lighter'?'burner':h?null:'item:lighter';
        case 9:return'valve';
        case 10:return S.dist>=.6*S.L0?'valve':null;
        case 11:return S.temp<40?'tap':null;
        case 12:return h==='flask'?'waste':S.placed.cond?(h?null:'item:cond'):(h?null:'item:flask');
        case 13:return'sink';
      }
      return null;
    },
    toggleSpeed(){S.speed=S.speed===1?4:1;say(S.speed>1?'Zaman 4× hızlı.':'Zaman normal.','info')},
    update(dt){
      if(S.done)return;
      const sd=dt*S.speed;
      // basılı tutma
      if(S.holding){
        if(S.aim!==S.holding||!prompt(S.holding)){api.release()}
        else if(S.holding==='item:flask'){S.liquid=Math.min(.62,S.liquid+.09*dt);pourT+=dt;if(S.liquid>=.6)pen('spill',5,'Taşırma','Joje ağzına kadar doldu ve taştı.');if(!S.lit)S.L0=S.liquid}
        else if(S.holding==='sink'){S.holdT+=dt;if(S.holdT>=2.5&&S.step>=13){S.washed=1;S.holding=null}else if(S.holdT>=2.5){S.holdT=0;S.holding=null;say('Temizlik işi bitmeden ellerini yıkamak erken.','info')}}
      }
      // çakmak
      if(S.spark>0)S.spark=Math.max(0,S.spark-dt);
      // ısınma
      const heating=S.lit&&S.gas>0&&S.placed.flask;
      if(heating){
        const rate=[0,.55,1.25,3.2][S.gas]/(.5+S.liquid*2);
        if(S.liquid>.01)S.temp=Math.min(100,S.temp+rate*sd);else S.temp+=rate*3*sd;
      }else S.temp+=(22-S.temp)*Math.min(1,.03*sd);
      const wasBoil=S.boil;
      S.boil=heating&&S.temp>=99.5&&S.liquid>.01?1:0;
      if(S.boil&&!wasBoil&&!S.stone){pen('bump',8,'Kaynama taşı','Kaynama taşı yoktu: sıvı ani fışkırdı. Taş soğukken eklenir.');S.foam=1;S.foamT=2}
      if(S.boil){
        const ev=[0,.0035,.007,.018][S.gas]*sd;S.liquid=Math.max(0,S.liquid-ev);
        if(S.placed.cond&&S.placed.recv&&S.water){S.dist+=ev;S.dripping=1;S.noCool=0}
        else{S.dripping=0;S.noCool+=sd;if(S.noCool>3)pen('steam',10,'Buhar kaçağı','Buhar yoğuşmadan kaçıyor: kondenser, toplama kabı ve soğutma suyu hazır olmalı.')}
        S.g3=S.gas===3?S.g3+sd:Math.max(0,S.g3-sd);
        if(S.g3>5||S.liquid>.5){pen('boilover',12,'Taşma','Kaynayan sıvı taştı! Alevi 3. kademeye çıkarma ve joje üçte birden fazla doldurulmamalı.');S.liquid=Math.max(.2,S.liquid-.1);S.g3=0;S.foam=1;S.foamT=2}
      }else{S.dripping=0;S.noCool=0}
      if(S.foamT>0){S.foamT-=dt;if(S.foamT<=0)S.foam=0}
      if(S.lit&&S.liquid<=.006&&S.temp>140){pen('dry',15,'Kuruyan joje','Joje kuruyana kadar ısıtıldı: cam çatlayabilir. Sıvı azalınca gazı kapat. Güvenlik için gaz kesildi.');S.gas=0;S.lit=0}
      // sıvı görselleri
      W.fl.set(S.liquid);W.rl.set(S.dist/.3*.7);
      // adımlar
      const st0=S.step;while(STEPS[S.step]&&STEPS[S.step].done(S))S.step++;if(S.step>st0)sfx(S.step>=STEPS.length?'done':'ok');
      if(S.step>=STEPS.length){S.done=1;S.tEnd=performance.now();say('Görev tamamlandı!','ok')}
      // elde tutulan şişe eğilmesi ve dökülen sıvı
      const pouring=S.holding==='item:flask'&&S.hand==='salt';
      if(S.hand==='salt'){const it=items.salt;it.rotation.z+=((pouring?1.05:.1)-it.rotation.z)*Math.min(1,dt*8)}
      stream.visible=pouring;
      if(pouring){
        items.salt.localToWorld(wp.set(0,.23,0));items.flask.localToWorld(wq.set(0,.42,0));
        const d=wq.clone().sub(wp);stream.position.copy(wp).addScaledVector(d,.5);stream.scale.set(1,d.length(),1);stream.quaternion.setFromUnitVectors(UP,d.normalize());
      }
      // HUD
      acc+=dt;
      if(acc>.1){acc=0;api.flush()}
    },
    snap(){
      const p=S.aim?prompt(S.aim):null;
      return{step:S.step,score:S.score,ppe:{...S.ppe},temp:Math.round(S.temp),boil:S.boil,leak:S.leak,gas:S.gas,lit:S.lit,water:S.water,flask:S.placed.flask,
        hand:S.hand?NAME[S.hand]:null,speed:S.speed,msg:S.msg,done:S.done,log:S.log.slice(),prompt:p?p.t:null,hold:p&&p.hold?1:0,
        holdP:S.holding==='sink'?Math.min(1,S.holdT/2.5):S.holding?Math.min(1,S.liquid/.45):0,
        liq:Math.round(S.liquid*100),secs:Math.round(((S.tEnd||performance.now())-S.t0)/1000)};
    },
    flush(){const s=api.snap(),j=JSON.stringify(s);if(j!==lastJ){lastJ=j;emit(s)}},
  };
  api.flush();
  return api;
}
