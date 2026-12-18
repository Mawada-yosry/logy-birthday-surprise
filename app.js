const $=q=>document.querySelector(q),sections=[...document.querySelectorAll('section')]
let stage=0,index=0,x0,toast
const random=Math.random
function decorate(){
 sky.innerHTML=''
 for(let i=0;i<155;i++){
 const s=document.createElement('span')
 s.className='star';s.textContent=i%8?'•':'✦'
 s.style.cssText='left:'+random()*100+'%;top:'+random()*100+'%;font-size:'+(i%8?3+random()*9:10+random()*16)+'px;animation-delay:-'+random()*5+'s'
 if(parseFloat(s.style.left)>14 && parseFloat(s.style.left)<86 && parseFloat(s.style.top)>25 && parseFloat(s.style.top)<75)s.style.fontSize="5px";sky.append(s)
 }
 for(const side of ['left','right']){
 const compact=innerWidth<741
 const group=compact?[[-8,0],[6,-6],[-9,18],[-7,78],[5,88]]:[[-4,6],[8,16],[-3,31],[3,58],[-6,74],[12,80]]
 group.forEach(([x,y],i)=>{
 const b=document.createElement('div')
 b.className='balloon'+((i+(side==='left'?1:0))%2?' dark':'')
 b.style.cssText=side+':'+x+'%;top:'+(y+(side==='right'?4:0))+'%;--r:'+(side==='left'?-1:1)*(i%2?13:-9)+'deg;animation-delay:-'+i*1.3+'s;'+(i===5?'scale:.62':'')
 sky.append(b)
 })
 sky.insertAdjacentHTML('beforeend','<svg class="fly" style="'+side+':20%;top:'+(side==='left'?70:23)+'%" width="38" height="38" viewBox="-20 -20 40 40" fill="currentColor"><path d="M0 0Q-22-28-15-4L-8 1Q-18 18-2 7L0 2Q13 18 10 3L7 1Q25-23 7-10Z"/></svg>')
 }
}
decorate()
matchMedia('(max-width:740px)').onchange=decorate
function go(n){
 stage=n;sections.forEach((s,i)=>s.hidden=i!==n)
 document.body.classList.toggle('intro',n===0)
 $('footer').hidden=!n;steps.textContent='○'.repeat(n)+'●'+'○'.repeat(4-n)
 $('output').hidden=true
 if(n===1)slide(0)
 if(n===2&&track===2)change(0)
 scrollTo(0,0)
}
go(0)
function start(){go(1);celebrate(false);music();$('aside').hidden=false}
back.onclick=()=>go(stage-1)
const notes=['The way you make me laugh when I’m trying to be serious.','The little things only we find funny.','All the stories we’ll still be telling in ten years.']
function slide(d){
 const total=photos.length||notes.length
 index=(index+d+total)%total
 card.replaceChildren()
 if(photos.length){
 const pic=new Image();pic.src='assets/photos/'+encodeURIComponent(photos[index]);pic.alt='Memory '+(index+1)
 card.append(pic,['My favorite person','Us, always','A day worth keeping','That smile 💜'][index%4])
 }else{const note=document.createElement('span');note.className='note';note.textContent=notes[index];card.append(note)}
 count.textContent=(index+1)+' / '+total
 card.animate([{opacity:.2,transform:'translateX(15px)'},{opacity:1,transform:'none'}],350)
}
card.ontouchstart=e=>x0=e.touches[0].clientX
card.ontouchend=e=>{const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)slide(dx<0?1:-1)}
card.onclick=()=>{$('dialog div').innerHTML=card.innerHTML;$('dialog').showModal()}
heart.onclick=()=>{
 const out=$('output');out.hidden=false
 out.textContent=['','You make ordinary days my favorites 💜','بحبك يا لوجي 💜','I’m rooting for you, always.','Here’s to growing old together 💜'][stage]
 clearTimeout(toast);toast=setTimeout(()=>out.hidden=true,3500)
}
for(const line of letterText.split(/\r?\n\r?\n/)){
 const p=document.createElement('p');p.dir='auto';p.lang=/[ء-ي]/.test(line)?'ar':'en';p.textContent=line;$('article').append(p)
}
function reveal(button,fn){
 button.disabled=true;button.classList.add('open')
 setTimeout(()=>{button.hidden=true;fn();celebrate(true);scrollTo(0,0)},750)
}
mail.onclick=()=>reveal(mail,()=>{$('article').hidden=sections[2].lastElementChild.hidden=false})
candles.innerHTML='<i></i>'.repeat(5)
wish.onclick=()=>{candles.className='out';wish.hidden=true;blessing.hidden=false;change(2);celebrate(true,true)}
gift.onclick=()=>reveal(gift,()=>{secret.hidden=true;finale.hidden=false;showDance();celebrate(true,true)})
function celebrate(hearts,fire=false){
 const canvas=$('canvas'),c=canvas.getContext('2d'),w=canvas.width=innerWidth,h=canvas.height=innerHeight
 const colors=['#e5e7eb','#c084fc','#9251ff','#fceaff']
 const bits=Array.from({length:140},(_,i)=>({x:random()*w,y:-random()*h,v:100+random()*220,i}))
 const start=performance.now()
 function draw(now){
 const t=(now-start)/1000;c.clearRect(0,0,w,h)
 if(t>5)return
 c.globalAlpha=Math.min(1,5-t)
 for(const {x,y,v,i} of bits){
 c.fillStyle=colors[i%4]
 if(hearts&&i%6===0){c.font='22px serif';c.fillText('♥',x,h-y-t*v);continue}
 if(fire&&i<90){
 const k=i%3,r=(t+k*.4)%1.6
 c.fillRect(w*(.2+.3*k)+Math.sin(i*7)*r*126,h*(.2+k*.14)+Math.cos(i*7)*r*126+40*r*r,5-r*3,5-r*3)
 }else{c.save();c.translate(x+20*Math.sin(t*4+i),y+t*v);c.rotate(t*5+i);c.fillRect(0,0,6,11);c.restore()}
 }
 requestAnimationFrame(draw)
 }
 requestAnimationFrame(draw)
}
