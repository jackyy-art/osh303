function viewFor(stage,ratio){
 if(stage==='title')return [0,1.94,.04,.263,.46,Math.max(10.32,17.8/ratio),.327,.01]
 return [0,1.26,.56,-.08,.68,Math.max(10.1,12.65/ratio),0,.12]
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
function pose(data,g,t){
 const title=!g,s=title?'title':g.done?g.lastStage||'sweep':g.stage
 const move=(i,x=0,y=0,z=0,size=1)=>data.shift.set([x,y,z,size],i*4)
 const pivot=(i,x,y,z,a)=>data.pivot.set([x,y,z,a],i*4)
 const hide=i=>move(i,0,0,0,0)
 const sin=Math.sin
 for(let i=0;i<48;i++)move(i)
 // Clear the extra delivery joints on every frame, including title and
 // chapter changes. Original 48-joint data may still be used for night one.
 for(let i=48;i<data.shift.length/4;i++)hide(i)
 const blink=1-.96*Math.pow(Math.max(0,Math.cos(t*1.9)),128)
 const lean=g?.blow>0?.24:g?.held?.18:g?.walking?.105:.042*sin(t*2)
 move(45,blink,lean,g?.snoring?.032*sin(g.beat*.088):0)
 const guard=s==='lights'||s==='sweep'
 const a=guard?Math.min(1,g.age/(s==='lights'?(g.ally?180:120):180)):0
 data.event.set([g?.lightOff?.06:1,g?.truck>0?.74:0,guard?(s==='lights'?-4+4*a:4*a):g?.truck>0?4-g.truck/26:0,s==='sweep'?1.25:0])
 for(let i=0;i<3;i++){
   let awake=g&&(g.warn[i]||g.culprit===i||s==='friend'&&i===2||s==='calm'&&i===1)
   const breath=i===1&&g?(g.snoring?.076:.023)*sin(g.beat*.039):.027*sin(t*2.1+i)
   const twitch=g?.rustle===i&&g.rustleTicks?Math.sin(Math.PI*g.rustleTicks/38)**2:0
   move(i+1,0,awake?.142+.039*sin((7+i)*t):breath*.61+.061*twitch)
   pivot(i+1,i%2?3.15:-3.15,2.68,0,awake?(i===1?.24:-.27)+.06*sin(t*6):.034*sin(t+i)+(i===1?-.13:.13)*twitch)
   move(i+4,0,breath)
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
   const lift=g.walking?.155:0
   data.shift[47*4+1]=lift*sin(swing)*.54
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
   const awake=g&&(g.warn[i]||g.culprit===i||i===2&&s==='friend'||i===1&&s==='calm')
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
 if(g?.delivery){
   for(const id of [12,13,14,15,16,30])hide(id)
   move(52)
   if(!guard){
     move(50)
     const lamp=Math.max(0,Math.min(1,g.lamp||0))
     move(51,-1.045,1.386,3.53,.44+.94*lamp)
   }
   if(s==='hall'){
     move(47,0)
     for(let i=9;i<=11;i++)move(i,-1.28,g.held?-.1:0,.04)
   }
   if(g.taken){
     if(s==='return'){
       const cos=Math.cos(g.facing),sn=sin(g.facing)
       move(48,g.x+.42*cos,.372+.05*sin(g.stride),g.z-.42*sn,.79)
     }
   }else if(g.route==='door'){
     move(48,0,.102,3.506)
   }else if(g.route==='basket'){
     const y=1.606+1.124*(g.lift||0)
     move(17,1.3)
     move(49,.192,y,-2.617)
     move(53,.192,3.96,-2.617,3.96-y-.81)
     if(s==='haul')move(48,.192,y+.044,-2.617)
   }
 }
 if(!guard){hide(28);hide(29);hide(33);hide(34)}
 else {
   pivot(29,.0,1.1,0,.046*sin(t*6))
   move(29,data.event[2],.054*Math.abs(sin(t*9)))
   for(let i=33;i<=34;i++)move(i,data.event[2]+.125*sin(t*9+i*Math.PI),.11*Math.max(0,sin(t*9+i*Math.PI+1.57)))
 }
}
if(typeof module!=='undefined')module.exports={pose,viewFor,Orbit}
