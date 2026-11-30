// Sanal Laboratuvar — ses (WebAudio ile üretilir; harici dosya yok)
export function createAudio(){
  let ctx=null,master=null,loops={},buf=null,vol=.7;
  const ensure=()=>{
    if(ctx)return ctx;
    try{ctx=new (window.AudioContext||window.webkitAudioContext)()}catch{return null}
    master=ctx.createGain();master.gain.value=vol;master.connect(ctx.destination);
    buf=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);const d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    const noise=(type,freq,q)=>{const s=ctx.createBufferSource();s.buffer=buf;s.loop=true;const f=ctx.createBiquadFilter();f.type=type;f.frequency.value=freq;f.Q.value=q;const g=ctx.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(master);s.start();return g};
    loops.room=noise('lowpass',260,.4);loops.flame=noise('bandpass',420,.7);loops.hiss=noise('highpass',5000,.4);loops.water=noise('bandpass',2400,.5);loops.boil=noise('bandpass',900,1.4);
    const o=ctx.createOscillator();o.type='sawtooth';o.frequency.value=92;const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=240;const g=ctx.createGain();g.gain.value=0;o.connect(f);f.connect(g);g.connect(master);o.start();loops.hum=g;
    const lfo=ctx.createOscillator();lfo.frequency.value=8;const lg=ctx.createGain();lg.gain.value=.012;lfo.connect(lg);lg.connect(loops.boil.gain);lfo.start();
    return ctx;
  };
  const tone=(f,dur,type='sine',v=.2,to=0,delay=0)=>{
    if(!ensure())return;const t=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain();
    o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur);
    g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.02);
  };
  const burst=(freq,dur,v=.15,type='lowpass')=>{
    if(!ensure())return;const t=ctx.currentTime,s=ctx.createBufferSource();s.buffer=buf;s.playbackRate.value=.8+Math.random()*.4;
    const f=ctx.createBiquadFilter();f.type=type;f.frequency.value=freq;const g=ctx.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random());s.stop(t+dur+.02);
  };
  const SFX={
    click:()=>{tone(1900,.04,'square',.05);tone(1300,.05,'square',.04,0,.03)},
    pick:()=>{burst(1400,.07,.1);tone(620,.09,'sine',.07,420)},
    place:()=>{burst(500,.12,.18);tone(190,.14,'sine',.14,110)},
    ok:()=>{tone(660,.22,'sine',.09);tone(880,.3,'sine',.08,0,.09)},
    bad:()=>{tone(170,.28,'sawtooth',.09,110)},
    step:()=>burst(380,.05,.05),
    done:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.4,'sine',.09,0,i*.12)),
  };
  const set=(g,v)=>{g.gain.setTargetAtTime(v,ctx.currentTime,.15)};
  return{
    resume(){const c=ensure();if(c&&c.state==='suspended')c.resume().catch(()=>{})},
    play(n){SFX[n]&&SFX[n]()},
    volume(v){vol=v;if(master)master.gain.setTargetAtTime(v,ctx.currentTime,.05)},
    // Duruma bağlı sürekli sesler
    update(S,on){
      if(!ctx)return;const a=on?1:0;
      set(loops.room,.035*a);set(loops.hum,S.vent?.05*a:0);
      set(loops.flame,S.lit&&S.gas>0?(.02+S.gas*.03)*a:0);
      set(loops.hiss,S.leak?.06*a:0);
      set(loops.water,S.water?.05*a:0);
      set(loops.boil,S.boil?.05*a:0);
    },
    dispose(){if(ctx){ctx.close().catch(()=>{});ctx=null;loops={}}},
  };
}
