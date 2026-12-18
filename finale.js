// Cues in seconds from the start of each local recording.
const refrain = [
 'كل سنة ورا سنة ورا سنة','وأنا وإنت مع بعضنا','زي ما إنت وزي ما أنا',
 'نكبر سوا وننطلق سوا','نلعب سوا ونضحك سوا','نتفرفش سوا وندردش سوا',
 'نهزر ونلبس سوا','كل سنة بينا تعدي حلوة','تعدي هوا'
]
const chorus = times => times.map((time,i)=>[time,refrain[i]])
const birthday = 'Happy birthday to you'
const lyrics = [
 [[1.9,birthday],[6.9,birthday],[11.7,'Happy birthday, happy birthday'],[16.5,birthday],
 [21.4,birthday],[26.3,birthday],[31.2,'Happy birthday, happy birthday'],[36,birthday],[40.5,'']],
 [[0,''],[11.9,'كل سنة وإنت قلبي'],[15.7,'كل سنة وإنت جنبي'],[19.5,'كل سنة وإنت الحب'],
 [23.3,'كل سنة وإنت التوب'],[27,'كل سنة ليك بتحلو'],[30.8,'واكل منهم كل الجو'],
 [34.6,'كل سنة وأنا لازق فيك'],[38.4,'وأنا أقرب حد ليك'],
 ...chorus([42.15,45.95,49.7,53.5,55.4,57.3,59.2,61.1,64.1]),
 [66.7,'كل سنة وإنت طيب'],[70.5,'كل سنة مني قريب'],[74.3,'كل سنة وإنت قمر'],
 [78.1,'كل سنة وإنت خطر'],[81.9,'كل سنة وإنت رايق'],[85.6,'ولا يوم أشوفك مضايق'],
 [89.4,'كل سنة وإنت مهم'],[93.2,'صاحبي وحبيبي وأهلي يا عم'],
 ...chorus([97,100.8,104.55,108.35,110.25,112.15,114,115.9,118.9]),[120.4,'']]
]

const stageCanvas=document.querySelector('#teddy')
stageCanvas.width=600
stageCanvas.height=540
const pen=stageCanvas.getContext('2d')
const frames=[]
const gentle=matchMedia('(prefers-reduced-motion: reduce)')
let frame,lastDraw=-1,lastCue='',pose=-1
function prepareTeddy(){
 if(frames.length)return
 for(let i=0;i<24;i++){
   const img=new Image()
   img.src='assets/bear/pose-'+i+'.webp'
   img.onload=()=>{lastDraw=-1}
   frames.push(img)
 }
}
function dance(phase){
 const target=Math.round((gentle.matches ? .16*Math.sin(phase):phase)*12/Math.PI+24000)%24
 const img=frames[target]?.naturalWidth?frames[target]:frames.find(pic=>pic.naturalWidth)
 if(!img||pose===img)return
 pen.clearRect(0,0,600,540)
 pen.drawImage(img,0,0)
 pose=img
}
function followMusic(){
 if(stage!==4||finale.hidden)return
 const time=player.currentTime
 const cues=lyrics[track]
 let i=cues.length-1
 while(i>=0&&time<cues[i][0])i--
 const key=track+'-'+i
 if(key!==lastCue){
   lastCue=key
   const box=document.querySelector('#karaoke')
   box.lang=track?'ar':'en';box.dir=track?'rtl':'ltr'
   box.firstElementChild.textContent=cues[i]?.[1]||'♫'
   box.lastElementChild.textContent=cues[i+1]?.[1]||''
   box.firstElementChild.animate([{opacity:.55},{opacity:1}],180)
   lastDraw=-1
 }
 if(Math.abs(time-lastDraw)>=1/60){
   lastDraw=time
   dance(Math.PI*(time-(track ? .425 : .12))*(track?127:99)/60)
 }
 frame=requestAnimationFrame(followMusic)
}
function showDance(){
 prepareTeddy()
 cancelAnimationFrame(frame)
 lastDraw=-1
 followMusic()
}
new MutationObserver(()=>{if(stage===4){prepareTeddy();if(!finale.hidden)showDance()}}).observe(sections[4],{attributes:true,attributeFilter:['hidden']})
gift.addEventListener('pointerdown',prepareTeddy,{once:true})

for(let n=0;n<10;n++){
 const particle=document.createElement('i')
 particle.setAttribute('aria-hidden','true')
 particle.textContent=n%3?'♥':'✦'
 particle.style.cssText='left:'+(n%2?85+n:14-n)+'%;animation-delay:-'+n*.43+'s'
 document.querySelector('#dais').append(particle)
}
