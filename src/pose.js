// Both the 3D model and the floor plan follow the inspection choreography.
function visibleGuard(g,s=g.stage){
 if(s!=='lights'&&s!=='sweep')return g.world?.guard
 const a=Math.min(1,g.age/(s==='lights'?(g.ally?180:120):180))
 return {x:s==='lights'?-4+4*a:4.3*a,z:5.27,
   angle:Math.PI+(s==='sweep'?1.31*Math.sin(a*4.12):.54),state:'inspect',
   range:4.58,half:.69,walking:true}
}
function viewFor(stage,ratio,g){
 if(g?.usesFloor){
   const k=Math.min(1,Math.max(0,(g.z-3.02)/.86))
   const hall=k*k*(3-2*k)
   // A smooth rail through the doorway. No abrupt camera cut at a bay boundary.
   return [g.x*hall,1.11-.15*hall,.26+3.81*hall,-.082,.918-.284*hall,
     Math.max(15.25-6.48*hall,(18.49-4.96*hall)/ratio),0,.057+.017*hall]
 }
 if(stage==='title')return [0,1.94,.04,.263,.46,Math.max(10.32,17.8/ratio),.327,.01]
 return [0,1.25,1.06,-.08,.68,Math.max(12.65,16.55/ratio),0,.073]
}
// Optical zoom keeps the camera outside the room and preserves depth clipping.
class Orbit {
 constructor(){this.reset()}
 reset(){this.yaw=0;this.pitch=0;this.scale=1;this.x=this.y=0}
 rotate(dx,dy){
   this.yaw=Math.max(-1.49,Math.min(1.65,this.yaw+dx))
   this.pitch=Math.max(-.62,Math.min(.88,this.pitch+dy))
 }
 zoom(factor,x=0,y=0){
   const old=this.scale
   this.scale=Math.min(4,Math.max(1,old*factor))
   this.pan((x-this.x)*(1-this.scale/old),(y-this.y)*(1-this.scale/old))
 }
 pan(dx,dy){
   const max=this.scale-1
   this.x=Math.max(-max,Math.min(max,this.x+dx))
   this.y=Math.max(-max,Math.min(max,this.y+dy))
 }
 apply(m){
   for(let i=0;i<16;i+=4){
     m[i]=m[i]*this.scale+m[i+3]*this.x
     m[i+1]=m[i+1]*this.scale+m[i+3]*this.y
   }
   return m
 }
}
function pose(data,g,t,reduced=false){
 const title=!g,s=title?'title':g.done?g.lastStage||(g.reunion?'walk':'sweep'):g.stage
 const move=(i,x=0,y=0,z=0,size=1)=>data.shift.set([x,y,z,size],i*4)
 const pivot=(i,x,y,z,a)=>data.pivot.set([x,y,z,a],i*4)
 const hide=i=>move(i,0,0,0,0)
 const sin=Math.sin
 data.pivot.fill(0)
 data.patrol?.fill(0)
 data.sight?.fill(0)
 data.hallL?.fill(0)
 data.hallR?.fill(0)
 for(let i=0;i<48;i++)move(i)
 // Clear the extra delivery joints on every frame, including title and
 // chapter changes. Original 48-joint data may still be used for night one.
 for(let i=48;i<data.shift.length/4;i++)hide(i)
 if(data.shift.length>=86*4){
   if(!g?.reunion)move(84)
   if(g?.reunion&&g.stage==='win')move(85)
 }
 if(data.shift.length>54*4)move(54)
 if(data.shift.length>69*4)move(69,0,0,g?.usesFloor?-2.7:0)
 const blink=1-.96*Math.pow(Math.max(0,Math.cos(t*1.9)),128)
 const energy=({dream:.65,spark:1.25,feast:1.1,detour:.77,study:.85})[g?.role]??1
 const lean=g?.blow>0?.24:g?.held?.18:g?.walking?.105*energy:.042*sin(t*2*energy)
 move(45,blink,lean,g?.snoring?.032*sin(g.beat*.088):0)
 const guard=s==='lights'||s==='sweep'
 const a=guard?Math.min(1,g.age/(s==='lights'?(g.ally?180:120):180)):0
 data.event.set([g?.lightOff?.06:1,g?.truck>0?.74:0,guard?(s==='lights'?-4+4*a:4*a):g?.truck>0?4-g.truck/26:0,s==='sweep'?1.25:0])
 for(let i=0;i<3;i++){
   let awake=g&&(g.warn[i]||g.items?.reaction===i||g.culprit===i||s==='friend'&&i===2||s==='calm'&&i===1)
   const breath=i===1&&g?(g.snoring?.076:.023)*sin(g.beat*.039):.027*sin(t*2.1+i)
   const twitch=g?.rustle===i&&g.rustleTicks?Math.sin(Math.PI*g.rustleTicks/38)**2:0
   move(i+1,0,awake?.142+.039*sin((7+i)*t):breath*.61+.061*twitch*(g?.temper?.[i]??1))
   pivot(i+1,i%2?3.15:-3.15,2.68,0,awake?(i===1?.24:-.27)+.06*sin(t*6):.034*sin(t+i)+(i===1?-.13:.13)*twitch)
   const roll=awake?.064*sin(t*3+i):.021*twitch
   move(i+4,roll,breath+Math.abs(roll)*.7)
   pivot(i+4,i===1?3.15:-3.15,2.46,0,roll)
 }
 if(guard){move(8,.16,-.79,.13,.82);pivot(8,2.87,2.54,1.02,0)}
 else if(!title&&s!=='stairs'&&s!=='climb'||s==='climb'||s==='stairs'&&g.ladder>0)hide(8)
 else move(8,0,.038*sin(t*2))
 const cooking=!title&&!guard&&!['walk','return','stairs','climb'].includes(s)
 if(cooking||s==='walk'||s==='return'||s==='stairs'&&g.ladder>0||s==='climb'){
   const floor=s==='walk'||s==='return'
   move(47,cooking?3.52:floor?g.facing:1.3)
   const height=cooking?.045*Math.sin(t*3):floor?0:(s==='climb'?g.ladder:3-g.ladder)*.55
   const swing=floor?g.stride:g.ladder*Math.PI
   const lift=g.walking?.155*energy:0
   data.shift[47*4+1]=lift*sin(swing)*.54
   const grip=floor?0:cooking?(g.held?.76:.25):.92
   const arc=floor?lift*2.81:!cooking?.45:g.held?.19:0
   move(70,grip+arc*sin(swing+t*(cooking?5:0)))
   move(71,grip-arc*sin(swing+t*(cooking?5:0)))
   for(let i=9;i<=11;i++){
     const step=Math.sin(swing+i*Math.PI)
     move(i,cooking?-.63:floor?g.x-1.28:.18+height*.12,height+(i===9?.025*Math.abs(step):lift*Math.max(0,step))-(floor&&g.soft?.09:0),cooking?-3.54:floor?g.z-2.52:0)
     if(i!==9)pivot(i,1.28,.68,0,lift*step*1.55)
   }
 }else for(let i=9;i<=11;i++)hide(i)
 if(s==='lights'||s==='sweep'||s==='climb'||s==='return')hide(12)
 if(s==='crush'){pivot(12,0,1.08,-2,0);move(12,0,0,0,1-.82*g.progress)}
 for(let i=0;i<2;i++){
   if(s!=='tear'&&!title&&s!=='stairs'&&s!=='walk'||s==='tear'&&g.count>i)hide(i+13)
   else if(s==='tear'&&g.count===i){
     move(13+i,.18*g.progress,.16+.06*sin(t*6),.18)
     pivot(13+i,-.6,1.1,0,.42+g.progress)
   }
 }
 if(g&&!g.food)hide(15)
 if(s!=='eat'&&s!=='cool'&&s!=='friend')hide(16)
 if(s==='eat')move(16,0,g.progress*.5,g.progress*.56)
 if(g?.open)move(17,1.3,0,0)
 if(g?.lightOff)hide(18)
 for(let i=0;i<7;i++){
   const f=(i/7+t*.56)%1
   if(!['cool','eat','title','friend','cat','calm'].includes(s))hide(20+i)
   else move(20+i,.154*sin(i*7)+f*(.125*sin(f*6+t)-(g?.blow||0)*.93),1.661+f*.647,-2.01+.068*sin(i*9),1-f*.8)
 }
 if(!title&&['stairs','walk','return','tear','water','crush','climb','lights','sweep'].includes(s))hide(30)
 if(s==='water'){
   move(12,1.26,-.02,.25,.8)
   pivot(12,0,1.08,-2,0)
 }else hide(31)
 if(s==='water'&&!g.held)hide(31)
 if(s==='crush'||s==='eat'&&g.held||s==='tear'&&g.held)move(32,.38,.14*g.progress,-.25)
 else hide(32)
 for(const j of [19,46]){
   if(s!=='cat')hide(j)
   else {
     const reach=g.pounce?Math.max(0,1-Math.abs(g.age-(j===19?78:87))/29):0
     move(j,0,.31*reach,.15*reach)
   }
 }
 if(s!=='cat')hide(27)
 else move(27,0,Math.abs((g.pounce?.14:.05)*sin(t*6)),0)
 if(s==='eat'&&g.held){
   pivot(35,.052,1.586,-1.92,0);move(35,0,0,0,g.progress)
 }else hide(35)
  for(let i=0;i<3;i++){
   const awake=g&&(g.warn[i]||g.items?.reaction===i||g.culprit===i||i===2&&s==='friend'||i===1&&s==='calm')
   if(!awake)hide(42+i)
   if(!awake)hide(36+i)
   else {
     move(36+i,0,.04*sin((7+i)*t),0)
     pivot(36+i,i===1?2.74:-2.73,2.67,0,(i===2?.33:.17)*sin(t*7))
   }
 }
 if(!g?.ally)hide(39)
 if(s!=='cat')hide(40)
 else pivot(40,.45,1.93,0,sin(t*(g.pounce?12:4))*.48)
 // A quiet visitor on the sill. No simulation or gameplay sounds in the lobby.
 if(title){
   const beat=reduced?0:Math.max(0,sin(t*.62))**8
   for(const id of [19,27,40,46]){
     const tail=id===40&&!reduced?.18*sin(t*3):0
     pivot(id,.21,1.54,-2.692,tail)
     const lift=id===19?.17*beat:id===27?.025*beat:0
     move(id,0,-.042+lift,-.2,.76)
   }
 }
 for(const id of [28,29,33,34])hide(id)
 const world=g?.world||{}
 if(g){
   for(const id of [50,56,74,75,76,77,78,79,80])move(id)
   // The first night has an ambient patrol. The final scripted inspection
   // takes over on both nights without changing its timing or fail conditions.
   const h=visibleGuard(g,s)
   const lamps=world.lights||[0,0,0,world.light||0,0,0,0]
   const light=guard?1:lamps[3]
   data.hallL?.set([lamps[0],lamps[1],lamps[2],light])
   data.hallR?.set([lamps[4],lamps[5],lamps[6],0])
   move(51,-1.045,1.386,3.53,.39+.93*light)
   const who=g.visiting||(world.visitor>0?304:0)
   if(who&&who!==303){
     const x=(who-303)*8,open=g.visiting?1:world.visitor
     const bob=.036*sin(t*4),z=-.95*(1-open)
     move(57,x,bob,z)
     move(82,x,bob,z)
     pivot(82,.373,1.063,3.966,(g.greeting?.53:.17)*sin(t*8))
   }
   if(h){
     const yaw=h.angle,clock=guard?g.age:world.clock
     data.patrol?.set([h.x,h.z,sin(yaw),Math.cos(yaw)])
     data.sight?.set([h.range,Math.cos(h.half),light,world.door||0])
     const walk=h.walking??(h.state==='patrol'||h.state==='inspect')
     const stride=walk?sin(clock*.136):0
     const scan=walk?.085*sin(clock*.071):h.state==='listen'?.38*sin(clock*.104):.23*sin(clock*.065)
     move(68,yaw,1.49*(world.door||0),scan,-.197*stride)
     move(29,h.x,.045*Math.abs(stride)+(walk?0:.016*sin(t*3)),h.z-4.24)
     pivot(29,0,1.1,4.24,h.state==='listen'?.112:.026*stride)
     for(const i of [33,34]){
       const step=(i===33?1:-1)*stride
       move(i,h.x,.103*Math.max(0,step),h.z-4.24+.194*step)
     }
   }
 }
 if(g?.usesFloor){
   for(const id of [12,13,14,15,16,17,30,54])hide(id)
   for(const id of [52,55,81])move(id)
   if(g.delivery&&data.shift.length>=88*4)move(87)
   const has=k=>g.items?.has?.(k)
   for(const [i,k] of ['towel','clip','snack','ear','quilt','strap','fan','tissue'].entries()){
     if(!has(k))move(60+i)
   }
   move(66)
   move(72,world.kicked?.44:0,0,world.kicked?.34:0)
   move(73)
   pivot(73,-1.4,.517,1.371,has('fan')?t*11:0)
   if(!g.sock)move(58)
   if(g.items&&Number.isFinite(g.items.catX)&&Number.isFinite(g.items.catZ)){
     for(const id of [19,27,40,46]){
       pivot(id,.21,1.54,-2.692,id===40?.19*sin(4*t):0)
       move(id,g.items.catX-.21,-1.46+.025*Math.abs(sin(5*t)),g.items.catZ+2.692,.82)
     }
   }
   // Lowering the shoulder while hiding and raising it to work the rope
   // keep the avatar rooted to the same collision position throughout.
   const floor=!guard&&s!=='stairs'&&s!=='climb'
   if(floor){
     const face=g.reunion&&(g.pet||g.gesture)?Math.atan2(g.guide.x-g.x,g.guide.z-g.z):s==='signal'||s==='haul'?Math.PI:g.facing
     move(47,face)
     const crouch=g.pet||g.gesture?.31:world.hidden?.22:g.soft?.1:g.peek>0?.14:0
     const walk=g.walking?sin(g.stride):0
     const tug=s==='haul'&&g.held
     const reach=g.pet||g.gesture?.76:tug?.7+.38*sin(t*11):s==='signal'&&g.held?.9:g.protect?.46:0
     move(70,reach+walk*.48)
     move(71,g.taken?g.protect?.58:.12:reach-walk*.48)
     for(let i=9;i<=11;i++){
       const step=i===10?walk:-walk
       move(i,g.x-1.28,i===9?.046*Math.abs(walk)-crouch+(tug?.064*sin(t*11):0):.158*Math.max(0,step)-crouch*.42,g.z-2.52)
       if(i!==9)pivot(i,1.28,.68,0,.24*step)
     }
     if(g.taken){
       const dx=.42,dz=g.protect?.405:.318
       pivot(48,0,.66,0,(g.balance||0)*sin(t*7)*.46)
       move(48,g.x+dx*Math.cos(face)+dz*sin(face),.29-crouch+(g.protect?.193:.035*walk),g.z-dx*sin(face)+dz*Math.cos(face),.78)
     }
   }
   if(g.reunion){
     const c=g.guide
     move(83)
     const cuddle=g.pet?sin(Math.PI*(g.petTicks-g.pet)/g.petTicks):0
     const resting=c.state==='box'
     // The first knock cues a short hop, then the cat settles into the shirt.
     const hop=resting&&g.landing?Math.max(0,(g.knock-28)/27):0
     const blend=hop*hop*(3-2*hop)
     const catX=c.x+blend*((g.landing?.x??c.x)-c.x)
     const catZ=c.z+blend*((g.landing?.z??c.z)-c.z)
     const ears=c.state==='fear'?1:c.attention?.55*sin(c.attention*.62):c.state==='wait'?.25+.2*sin(t*6):0
     // Facial animation channels are independent of the static corridor props.
     data.pivot[47*4]=ears
     data.pivot[47*4+1]=resting||c.nuzzle?1:Math.max(cuddle,Math.max(0,Math.cos(t*1.7))**96)
     data.pivot[47*4+2]=cuddle
     data.shift[47*4+2]=c.yaw
     for(const id of [19,27,40,46]){
       const foot=id===19?1:id===46?-1:0
       const height=c.state==='fear'?-.14:resting?.14*(1-hop)+.21*sin(Math.PI*hop)+.012*sin(t*2.2):
         foot&&c.state==='door'&&!g.met?.16+.11*sin(t*9+foot):
         c.state==='wait'?-.048+.016*sin(t*2.8):c.moving?.045*Math.abs(sin(c.stride))+(foot?.08*foot*sin(c.stride):0):0
       pivot(id,.21,1.54,-2.692,id===40?(resting?.045:c.state==='fear'?.06:.23)*sin(t*4):0)
       move(id,catX-.21,-1.46+height,catZ+2.692,.82)
     }
     // Keep the common balcony, counter, light and phone. Delivery props stay off.
     for(const id of [58,61,72,81])hide(id)
     return
   }
   if(!g.taken&&g.route!=='basket')move(48,12.9,.149,4.8)
   const y=.095+1.197*Math.min(1,g.lift||0),x=g.swing||0
   const drop=2.78-y-.806
   const length=Math.hypot(x,drop)
   const tilt=Math.atan2(x,drop)
   move(49,x,y,-4.9)
   pivot(49,0,.806,0,tilt*.37)
   move(53,0,2.78,-4.9,length)
   pivot(53,0,0,0,tilt)
   pivot(59,-.648,.872,-5.036,(g.lift||0)*Math.PI*7)
   move(59)
   if(!g.taken&&g.route==='basket'&&s==='haul'){
     move(48,x,y+.044,-4.9)
     pivot(48,0,.762,0,tilt*.37)
   }
 }

}
if(typeof module!=='undefined')module.exports={pose,viewFor,Orbit}
