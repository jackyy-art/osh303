// Shared floor plan. The ambient clock runs even when the hall is off screen. +Z points from the balcony into the corridor.
// All timers are simulation ticks, including the recovery window after a sighting.
class DormWorld {
  constructor(random=Math.random){
    this.random=random
    this.door=this.doorTarget=this.exposure=0
    this.checkingDoor=this.doorHeld=this.checkedPass=false
    this.lights=Array(7).fill(0)
    this.timers=Array(7).fill(0)
    this.playerX=this.footDistance=0
    this.eventRooms=new Set()
    this.landings=[-28.4,28.4]
    this.clock=this.slide=this.cooldown=0
    this.hidden=this.caughtSight=this.investigated=this.escaped=this.kicked=false
    this.covers=[-26.4,-18.4,-10.4,-2.4,2.35,10.35,18.35,26.35].map(x=>({x,z:4.42,w:.55,d:.29}))
    const dir=random()<.5?1:-1
    this.guard={x:-dir*(3.75+random()),z:5.27,dir,state:'patrol',angle:dir*1.78,
      range:3.15,half:.55,timer:0,targetX:0,targetZ:3.5}
    this.guard.destination=0
    this.guard.walking=false
    this.visitor=this.visitTime=0
    this.metVisitor=false
    this.visitAfter=120+Math.floor(random()*90)
  }
  section(x){return Math.max(0,Math.min(6,Math.floor((x+28)/8)))}
  lightAt(x){return this.lights[this.section(x)]}
  get light(){return this.lightAt(this.playerX)}
  illuminate(x,ticks){
    const i=this.section(x)
    this.timers[i]=Math.max(this.timers[i],ticks)
    this.lights[i]=1
  }
  zone(x,z){return z>=3.5?'hall':z<=-3.12?'balcony':'dorm'}
  valid(x,z){
    if(!Number.isFinite(x+z))return false
    if(z>=3.9)return z<=5.65&&Math.abs(x)<=29&&
      !this.covers.some(c=>Math.abs(x-c.x)<c.w+.16&&Math.abs(z-c.z)<c.d+.16)
    if(z>3.04)return this.door>=.75&&Math.abs(x)<=.68
    if(z<=-3.5)return z>=-5.05&&Math.abs(x)<=3.75
    if(z< -1.16)return Math.abs(x-1.45)<=.4
    return Math.abs(x)<=1.57&&Math.hypot(x+.3,z+.91)>.66
  }
  move(g,dx,dz){
    const ox=g.x,oz=g.z
    // Substep so neither a fast player nor a long simulated frame can skip a wall.
    const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.075))
    for(let i=0;i<steps;i++){
      // Slide into the wall-side passage instead of snagging the lip of a cart.
      const nx=g.x+dx/steps
      if(this.valid(nx,g.z))g.x=nx
      else if(g.z>=3.9&&g.z<4.21&&Math.abs(dx)>Math.abs(dz)*1.6){
        const nz=Math.max(3.91,g.z-Math.abs(dx/steps))
        if(this.valid(g.x,nz))g.z=nz
      }
      if(this.valid(g.x,g.z+dz/steps))g.z+=dz/steps
    }
    return Math.hypot(g.x-ox,g.z-oz)
  }
  toggleDoor(fast=false){
    this.doorTarget=1-this.doorTarget
    // A closing panel is checked against the occupant in step().
    if(fast&&this.doorTarget)this.door=1
    this.fast=fast
    if(fast)this.noise(0,3.5,.87)
  }
  noise(x,z,strength){
    if(z<3.04)strength*=.1+.45*this.door
    const h=this.guard
    if(strength>=.5)this.illuminate(x,240)
    else if(z>=3.5&&strength>=.22)this.illuminate(x,105)
    if(strength<.16||Math.hypot(x-h.x,z-h.z)>strength*10+.3)return
    if(this.checkingDoor||this.cooldown>0&&strength<.5)return
    this.cooldown=90
    h.targetX=Math.max(-28.4,Math.min(28.4,x))
    h.targetZ=z
    if(h.state==='patrol'||h.state==='observe'||h.state==='search'){
      h.state='listen'
      h.timer=54
    }
    this.investigated=true
  }
  blocked(x,z,h=this.guard,pad=0){
    if(z<3.5){
      const cross=h.x+(x-h.x)*(h.z-3.5)/(h.z-z)
      // Hinged on the left. The free edge opens on the right before
      // there is enough room to walk through. Keep the shader in sync.
      if(this.door<=.08||Math.abs(cross)>.8||cross<.8-1.6*this.door)return true
    }
    // Intersect the sight segment against the physical (not expanded) boxes.
    for(const c of this.covers){
      let near=0,far=1
      for(const [v,d,k,r] of [[h.x,x-h.x,c.x,c.w+pad],[h.z,z-h.z,c.z,c.d+pad]]){
        if(Math.abs(d)<1e-8){
          if(Math.abs(v-k)>r){near=2;break}
        }else{
          const a=(k-r-v)/d,b=(k+r-v)/d
          near=Math.max(near,Math.min(a,b))
          far=Math.min(far,Math.max(a,b))
        }
      }
      if(near<=far)return true
    }
    return false
  }
  sees(x,z){
    const h=this.guard,dx=x-h.x,dz=z-h.z,r=Math.hypot(dx,dz)
    if(z< -1.16||r>h.range||this.blocked(x,z))return false
    return r<.51||dx*Math.sin(h.angle)+dz*Math.cos(h.angle)>=r*Math.cos(h.half)
  }
  // Visit all seven doors and both stair landings. After a distraction,
  // rejoin the planned circuit instead of endlessly chasing the last sound.
  nextStop(){
    const h=this.guard
    if(Math.abs(h.x)>=28.39)h.dir=-Math.sign(h.x)
    const stops=[-28.4,-24,-16,-8,0,8,16,24,28.4]
    h.destination=(h.dir>0?stops:stops.reverse()).find(x=>(x-h.x)*h.dir>.01)
    h.state='patrol'
    h.timer=0
  }
  checkDoor(g){
    const h=this.guard
    if(Math.abs(h.x)>3.6)this.checkedPass=false
    if(!this.checkingDoor&&!this.checkedPass&&this.door>=.32&&Math.abs(h.x)<=2.35&&
        (h.x*h.dir<=0||Math.abs(h.x)<1)){
      this.checkingDoor=this.checkedPass=this.investigated=true
      h.state='inspect';h.targetX=0;h.targetZ=3.5
      this.illuminate(0,245)
      g.sound('warn');g.tip('李大爷：303 怎么开着门？')
    }
    if(!this.checkingDoor)return
    if(h.state==='patrol'){
      this.checkingDoor=false
      return
    }
    if(h.state==='search'){
      // The first sweep lingers on the centre aisle, then checks both jambs.
      const age=136-h.timer
      h.angle=Math.PI+.16*Math.sin(age*.052)
      h.range=6.43
      h.half=.67
      this.illuminate(0,55)
    }
  }
  patrol(){
    const h=this.guard
    const oldX=h.x,light=this.lightAt(h.x)
    h.range=3.15+light*1.45
    h.half=.55+.16*light
    if(h.state==='patrol'){
      const dx=h.destination-h.x
      h.dir=Math.sign(dx)||h.dir
      h.x+=Math.max(-.034,Math.min(.034,dx))
      h.angle=h.dir*(1.78+.1*Math.sin(this.clock/44))
      if(Math.abs(dx)<=.034){
        const centre=h.destination===0,stairs=Math.abs(h.x)>28
        if(centre||stairs||this.random()<.48){
          h.state='observe'
          h.timer=h.duration=(centre?96:stairs?46:32)+Math.floor(this.random()*36)
        }else this.nextStop()
      }
    }else if(h.state==='observe'){
      const a=1-h.timer/h.duration
      h.angle=Math.PI-h.dir*.78*Math.cos(a*Math.PI*2)
      if(--h.timer<=0)this.nextStop()
    }else if(h.state==='listen'){
      h.angle=Math.atan2(h.targetX-h.x,h.targetZ-h.z)
      if(--h.timer<=0)h.state='inspect'
    }else if(h.state==='inspect'){
      const dx=h.targetX-h.x
      h.dir=Math.sign(dx)||h.dir
      h.x+=Math.max(-.041,Math.min(.041,dx))
      h.angle=Math.atan2(h.targetX-h.x,h.targetZ-h.z)
      if(Math.abs(dx)<.045){h.state='search';h.timer=136}
    }else{
      h.angle=Math.PI+.98*Math.sin((136-h.timer)*Math.PI/68)
      if(--h.timer<=0)this.nextStop()
    }
    h.walking=Math.abs(h.x-oldX)>.00001
    if(h.walking){
      this.footDistance+=Math.abs(h.x-oldX)
      if(this.footDistance>.78){
        this.footDistance-=.78
        this.illuminate(h.x,114)
      }
    }
  }
  ambientStep(){
    this.clock++
    if(this.cooldown)this.cooldown--
    for(let i=0;i<7;i++){
      if(this.timers[i])this.timers[i]--
      this.lights[i]=Math.min(1,this.timers[i]/30)
    }
    this.patrol()
  }
  // Each door can produce at most one incidental sound per visit to this night.
  // Only play nearby reactions; the simulation never pauses off camera.
  disturbance(g){
    const i=this.section(g.x),x=(i-3)*8
    if(i===3||i===4||Math.abs(x-g.x)>1.35||this.eventRooms.has(i))return
    this.eventRooms.add(i)
    const n=this.random()
    if(n>.8)return
    const [sound,line,strength]=n<.32?['door','有人轻轻带上了门。',.41]:
      n<.58?['slipper','一双拖鞋啪嗒落地，灯亮了。',.58]:
      ['phone','门后传来闹钟的震动。',.3]
    this.noise(x,3.75,strength)
    g.sound(sound);g.tip((300+i)+' · '+line)
  }
  step(g){
    this.playerX=g.x
    this.ambientStep()
    const inFrame=g.z>3.04&&g.z<3.9
    const held=inFrame&&!this.doorTarget
    if(held&&!this.doorHeld)g.tip('让开门槛，门才关得上。')
    this.doorHeld=held
    const delta=this.fast?1:g.reunion?1/36:1/72
    if(this.doorTarget)this.door=Math.min(1,this.door+delta)
    else if(!inFrame)this.door=Math.max(0,this.door-delta)
    this.checkDoor(g)
    // A neighbour cracks the door after hearing movement. Their footsteps
    // can attract the guard, but they never trigger an instant loss.
    if(!g.reunion&&g.z>=3.9&&!this.visitTime&&!this.metVisitor&&g.x>2.5&&
        (--this.visitAfter<=0||Math.abs(g.x-8)<2)){

      this.visitTime=300
      this.visitAfter=250+Math.floor(this.random()*125)
      this.noise(8,3.72,.44)
      g.sound('door');g.tip('304 的门开了条缝，里面的人在招手。')
    }
    if(this.visitTime){
      this.visitor=Math.min(1,(301-this.visitTime)/24,this.visitTime/24)
      this.visitTime--
      if(!this.metVisitor&&g.z>=3.9&&Math.hypot(g.x-8,g.z-3.72)<2.25){
        this.metVisitor=true;g.tip('304 同学：你也在等外卖？我帮你引开他。')
        g.sound('slipper');this.noise(-3.8,4.86,1)
      }
    }else this.visitor=0
    if(!g.reunion&&g.z>=3.9){
      this.disturbance(g)
      if(!this.kicked&&Math.hypot(g.x-1.1,g.z-5.2)<.34&&!g.soft&&g.walking){
        this.kicked=true
        this.noise(g.x,g.z,1)
        g.sound('clip');g.tip('瓶子滚响了！快避开手电。')
      }
      if(!this.slide&&Math.hypot(g.x-3.6,g.z-5.2)<.45&&!g.soft&&g.walking){
        this.slide=42
        this.skidX=Math.sin(g.facing)*.029;this.skidZ=Math.cos(g.facing)*.029
        g.sound('slipper');g.tip('地砖打滑！轻推摇杆或按 Shift 慢走。')
        this.noise(g.x,g.z,.57)
      }
      if(this.slide>28)this.move(g,this.skidX,this.skidZ)
    }
    if(this.slide)this.slide--
    this.hidden=g.z>=3.9&&this.blocked(g.x,g.z)
    this.caughtSight=this.sees(g.x,g.z)
    const last=this.exposure
    if(this.caughtSight){
      this.exposure=Math.min(1,last+1/72)
      if(!last){g.sound('warn');g.tip(g.z<3.9?'手电照进来了！快退到门侧或关门。':'手电照过来了！躲到掩体后。')}
      if(this.exposure>=1-1e-8)g.fail(g.z<3.9?'手电照进了 303！经过门口后随手关门，查寝时避开正对门的过道。':'被手电照住了！避开光束，借消防柜或推车遮挡。',3)
    }else{
      this.exposure=Math.max(0,last-1/35)
      if(last&&!this.exposure){this.escaped=true;g.sound('safe')}
    }
  }
}
if(typeof module!=='undefined')module.exports=DormWorld
