function unionScore(scene) {
  const c = scene.sound.context;
  let enabled = false, next = 0, step = 0, bus;
  try { enabled = localStorage.unionMusic === 'on'; } catch {}
  function sync() {
    if (!c) return;
    if (enabled) c.resume().catch(()=>{});
    if (!bus) {
      bus = c.createGain(); bus.gain.value = 0;
      bus.connect(scene.sound.masterVolumeNode || c.destination);
    }
    bus.gain.setTargetAtTime(enabled ? .38 : 0,c.currentTime,.025);
  }
  function note(n,volume,duration,attack,type='triangle',delay=0) {
    const o=c.createOscillator(), g=c.createGain(), t=next+delay;
    o.type=type; o.frequency.value=440*2**((n-69)/12);
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(volume,t+attack);
    g.gain.exponentialRampToValueAtTime(.0001,t+duration);
    o.connect(g); g.connect(bus); o.start(t); o.stop(t+duration);
  }
  const harmony=[[38,53,57,64],[34,53,60,62],[41,52,57,60],[36,52,55,62],[31,50,58,65],[34,53,57,62],[33,52,55,62],[33,52,55,61]];
  return {
    get on(){return enabled}, sync,
    toggle(){ enabled=!enabled; sync(); try { localStorage.unionMusic=enabled?'on':'off'; } catch {} },
    tick(){
      if(!enabled || !bus || c.state!=='running') return;
      next=Math.max(next,c.currentTime+.01);
      while(next<c.currentTime+.18){
        const i=step%8, bar=Math.floor(step/8), chord=harmony[bar%8];
        if(!i) chord.slice(1).forEach(n=>note(n,.105,4.6,.52));
        if(i%2===0) note(chord[0]+(i===6?12:0),.33,.68,.025);
        const pitch=chord[[1,3,2,1,2,3,1,2][i]]+(bar>=8?12:0);
        note(pitch,.09,.49,.012,'sine');
        if(i===0||i===5){ const lead=(i?[69,72,67,64,70,69,67,61]:[76,74,72,67,65,72,74,73])[bar%8];
          note(lead,.14,2,.15); note(lead,.048,2,.1,'sine',.45);
        }
        step=(step+1)%128; next+=.32;
      }
    }
  };
}


window.UnionScore = { score: unionScore };
