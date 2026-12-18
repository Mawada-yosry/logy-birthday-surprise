const T=require('../assets/three/three.min.js')
const {execFileSync}=require('child_process')
const W=600,H=540
function render(scene){
 scene.updateMatrixWorld()
 const data=Buffer.alloc(W*H*4),depth=new Float32Array(W*H).fill(-100)
 let seed=18
 function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
 scene.traverse(o=>{
 if(!o.isMesh)return
 const m=o.matrixWorld.elements,a=o.matrixWorld.clone().invert().elements
 const radius=Math.ceil(108*Math.max(...[0,4,8].map(j=>Math.hypot(m[j],m[j+1],m[j+2]))))+6
 const cx=300+105*m[12],cy=270-105*m[13]
 const rgb=o.material.color.clone().convertLinearToSRGB().toArray()
 const A=a[8]**2+a[9]**2+a[10]**2
 const fur=o.userData.fur
 for(let y=Math.max(0,Math.floor(cy-radius));y<Math.min(H,cy+radius);y++)
 for(let x=Math.max(0,Math.floor(cx-radius));x<Math.min(W,cx+radius);x++){
 const X=(x-300)/105,Y=(270-y)/105
 const u=a[0]*X+a[4]*Y+a[12],v=a[1]*X+a[5]*Y+a[13],w=a[2]*X+a[6]*Y+a[14]
 const B=u*a[8]+v*a[9]+w*a[10],D=B*B-A*(u*u+v*v+w*w-1)
 if(D<0)continue
 const z=(Math.sqrt(D)-B)/A,k=y*W+x
 if(depth[k]>z)continue
 const i=u+a[8]*z,j=v+a[9]*z,l=w+a[10]*z
 let nx=i*a[0]+j*a[1]+l*a[2],ny=i*a[4]+j*a[5]+l*a[6],nz=i*a[8]+j*a[9]+l*a[10]
 const len=Math.hypot(nx,ny,nz);nx/=len;ny/=len;nz/=len
 const light=Math.max(0,-.46*nx+.68*ny+.56*nz)
 const rim=(1-nz)**3
 const spec=Math.max(0,-.27*nx+.38*ny+.884*nz)**30*(fur?8:80)
 const level=.64+.48*light+.08*ny+(fur?(rand()-.5)*.23:0)
 const c=rgb.map((val,ch)=>Math.min(255,val*255*level+spec+rim*[82,48,130][ch]+(ch===2?16:0)))
 const n=fur?Math.floor(rand()*7)+1:1
 const dx=nx+(rand()-.5)*1.1,dy=.47-ny+(rand()-.5)*.94
 for(let t=0;t<n;t++){
 const p=t?Math.round(y+t*dy)*W+Math.round(x+t*dx):k
 if(depth[p]>z+t*.009)continue
 depth[p]=z+t*.009
 for(let ch=0;ch<3;ch++)data[p*4+ch]=Math.min(255,c[ch]*(1+t*.016))
 data[p*4+3]=255
 }
 }
 })
 return data
}
function createBear(){
 const scene=new T.Scene()
 const sphere=new T.SphereGeometry(1,12,8)
 const honey=0xc58551, cream=0xffdfb1, blush=0xee9c84, ink=0x241018
 const group=(parent,x=0,y=0,z=0)=>{
   const joint=new T.Group()
   parent.add(joint);joint.position.set(x,y,z);return joint
 }
 // Each ellipsoid carries its own short, outward-growing plush fibres.
 function ball(parent,color,x,y,z,w,h,d,fur=false){
   const mesh=new T.Mesh(sphere,new T.MeshStandardMaterial({color,roughness:color===ink?.19:.72}))
   mesh.scale.set(w,h,d);mesh.position.set(x,y,z);parent.add(mesh)
   mesh.userData.fur=fur
   return mesh
 }
 const root=group(scene),torso=group(root,0,-.62),head=group(torso,0,1.46)
 ball(torso,honey,0,0,0,.88,1,.69,true)
 ball(torso,cream,0,-.12,.39,.61,.72,.36,true)
 ball(head,honey,0,0,0,1.19,1.01,.91,true)
 const limbs=[]
 for(const s of [-1,1]){
   ball(head,honey,s*.88,.73,-.1,.45,.45,.31,true)
   ball(head,blush,s*.92,.77,.075,.28,.28,.18,true)
   ball(head,blush,s*.71,-.22,.697,.17,.085,.033)
   ball(head,ink,s*.445,.06,.854,.128,.151,.104)
   ball(head,0xffffff,s*.445-.038,.115,.951,.035,.035,.02)
   const arm=group(torso,s*.67,.35)
   ball(arm,honey,0,-.48,0,.33,.65,.35,true)
   ball(arm,cream,0,-.89,.26,.21,.21,.09)
   const foot=group(root,s*.49,-1.18)
   ball(foot,honey,0,-.5,.17,.44,.61,.49,true)
   ball(foot,cream,0,-.58,.56,.32,.34,.14,true)
   ball(foot,0xc88070,0,-.66,.695,.16,.13,.035)
   for(let i=-1;i<=1;i++)ball(foot,0xc88070,i*.125,-.48+.044*(1-i*i),.69,.049,.059,.03)
   limbs.push({arm,foot,s})
 }
 ball(head,cream,0,-.31,.82,.51,.37,.24,true)
 ball(head,ink,0,-.18,1.054,.182,.122,.087)
 for(const s of [-1,1]){
   for(let i=0;i<=22;i++){
     const t=i/22
     ball(head,ink,s*.21*t,-.28-.4*t+.3*t*t,1.075-.014*t,.017,.017,.017)
   }
 }
 const bow=group(torso,0,.48,.91)
 for(const s of [-1,1]){
   const loop=ball(bow,0x8d28d8,s*.275,0,0,.29,.211,.131)
   loop.rotation.z=s*.25;loop.material.roughness=.23
   ball(bow,0x5d139c,s*.24,-.19,-.07,.117,.285,.065).rotation.z=s*.55
   ball(bow,0x52118d,s*.277,.003,.113,.16,.039,.03).rotation.z=s*.25
 }
 ball(bow,0xb258fc,0,0,.147,.153,.16,.112)
 ball(bow,0xfbeaff,0,0,.246,.066,.066,.04)
 const reduced=false
 return phase=>{
   const sway=Math.sin(phase),lift=Math.abs(sway),amount=reduced?.18:1
   root.position.set(.19*sway*amount,-.035+lift*.11*amount,0)
   root.rotation.y=.32*sway*amount
   torso.rotation.z=-.14*sway*amount
   head.rotation.z=.23*Math.cos(phase)*amount
   head.rotation.x=.065*Math.sin(phase*2)*amount
   for(const {s,arm,foot} of limbs){
     arm.rotation.z=s*(1.36+amount*(.72*s*sway+.19*Math.sin(phase*2)))
     arm.rotation.x=-.35
     foot.rotation.x=-Math.max(0,s*sway)*.89*amount
     foot.rotation.z=s*(.16+.21*Math.max(0,s*sway)*amount)
     foot.position.y=-1.18-lift*.11*amount
   }
   return render(scene)
 }
}


const draw=createBear()
for(let i=0;i<24;i++){
 execFileSync('node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe',['-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','600x540','-i','pipe:0','-quality','88','assets/bear/pose-'+i+'.webp'],{input:draw(i*Math.PI/12)})
}
