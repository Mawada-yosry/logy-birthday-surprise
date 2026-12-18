// Original Hijaz melodies and a bell arrangement of Happy Birthday.
const tracks=[
 ['ليلة لوجي',[0,1,5,4,1,0,-2,0,5,7,8,7,5,4,1,0],.48],
 ['Birthday Waltz',[0,0,2,0,5,4,null,0,0,2,0,7,5,null,0,0,12,9,5,4,2,10,10,9,5,7,5,null],.39],
 ['فرحة',[0,4,5,7,8,7,5,4,0,1,4,5,7,5,4,1,0,7,12,10,8,7,5,4],.23]]
let ctx,bus,timer,track=0,beat=0,muted=false
function tone(n,t,v,length){
 const o=ctx.createOscillator(),g=ctx.createGain()
 o.frequency.value=293.66*2**(n/12)
 g.gain.setValueAtTime(0,t)
 g.gain.linearRampToValueAtTime(v,t+.018)
 g.gain.exponentialRampToValueAtTime(.0001,t+length)
 o.connect(g).connect(bus);o.start(t);o.stop(t+length)
}
function tick(){
 if(ctx.state==="suspended"){timer=setTimeout(tick,150);return}
 const [,notes,d]=tracks[track],t=ctx.currentTime,n=notes[beat%notes.length]
 if(n!=null){tone(n,t,.11,1.6);tone(n+12,t,.028,.75);tone(n,t+.26,.028,1)}
 if(beat%2===0)tone((beat%4?7:0)-12,t,.068,1.3)
 if(track===2)tone(beat%2?19:-24,t,.08,.14)
 beat++
 if(beat===notes.length*2){change((track+1)%(track===2?3:2));return}
 timer=setTimeout(tick,d*1000)
}
function change(i){
 clearTimeout(timer);track=i;beat=0;song.textContent=tracks[i][0];tick()
}
function music(){
 if(!ctx){ctx=new AudioContext();bus=ctx.createGain();bus.connect(ctx.destination);change(0)}
 ctx.resume()
}
play.onclick=async()=>{
 if(ctx.state==='running')await ctx.suspend();else await ctx.resume()
 play.textContent=ctx.state==='running'?'Ⅱ':'▶'
 play.ariaLabel=ctx.state==='running'?'Pause music':'Play music'
}
mute.onclick=()=>{muted=!muted;bus.gain.value=muted?0:1;mute.textContent=muted?'×':'♫';mute.ariaLabel=muted?'Unmute music':'Mute music'}
next.onclick=()=>change((track+1)%3)
