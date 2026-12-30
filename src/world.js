// Second-night floor plan. +Z points from the balcony into the corridor.
// All timers are simulation ticks, including the recovery window after a sighting.
class DormWorld {
  constructor(random=Math.random){
    this.random=random
    this.door=this.doorTarget=this.light=this.exposure=0
    this.lightTicks=this.clock=this.slide=this.cooldown=0
    this.hidden=this.caughtSight=this.investigated=this.escaped=this.kicked=false
    this.covers=[-2.4,2.35].map(x=>({x,z:4.42,w:.55,d:.29}))
    const dir=random()<.5?1:-1
    this.guard={x:-dir*(3.75+random()),z:5.27,dir,state:'patrol',angle:dir*1.78,
      range:3.15,half:.55,timer:0,targetX:0,targetZ:3.5}
    this.visitor=this.visitTime=0
    this.metVisitor=false
    this.visitAfter=120+Math.floor(random()*90)
  }
  zone(x,z){return z>=3.5?'hall':z<=-3.12?'balcony':'dorm'}
  valid(x,z){
    if(!Number.isFinite(x+z))return false
    if(z>=3.9)return z<=5.65&&Math.abs(x)<=5.5&&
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
    if(strength>=.5){
      this.lightTicks=240
      this.light=1
    }
    if(strength<.16||Math.hypot(x-h.x,z-h.z)>strength*10+.3)return
    if(this.cooldown>0&&strength<.5)return
    this.cooldown=90
    h.targetX=Math.max(-5.1,Math.min(5.1,x))
    h.targetZ=z
    if(h.state==='patrol'||h.state==='search'){
      h.state='listen'
      h.timer=54
    }
    this.investigated=true
  }
  blocked(x,z){
    const h=this.guard
    if(z<3.5){
      const cross=h.x+(x-h.x)*(h.z-3.5)/(h.z-z)
      if(this.door<.75||Math.abs(cross)>.8)return true
    }
    // Intersect the sight segment against the physical (not expanded) boxes.
    for(const c of this.covers){
      let near=0,far=1
      for(const [v,d,k,r] of [[h.x,x-h.x,c.x,c.w],[h.z,z-h.z,c.z,c.d]]){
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
    if(z<2.25||r>h.range||this.blocked(x,z))return false
    return r<.51||dx*Math.sin(h.angle)+dz*Math.cos(h.angle)>=r*Math.cos(h.half)
  }
  patrol(){
    const h=this.guard
    h.range=3.15+this.light*1.45
    h.half=.55+.16*this.light
    if(h.state==='patrol'){
      if(h.timer>0)h.timer--
      else{
        h.x+=h.dir*.018
        if(Math.abs(h.x)>=5.1){
          h.x=Math.sign(h.x)*5.1
          h.dir=-h.dir
          h.timer=38+Math.floor(this.random()*46)
        }
      }
      h.angle=h.dir*(1.78+.1*Math.sin(this.clock/44))
    }else if(h.state==='listen'){
      h.angle=Math.atan2(h.targetX-h.x,h.targetZ-h.z)
      if(--h.timer<=0)h.state='inspect'
    }else if(h.state==='inspect'){
      const dx=h.targetX-h.x
      h.dir=Math.sign(dx)||h.dir
      h.x+=Math.max(-.025,Math.min(.025,dx))
      h.angle=Math.atan2(h.targetX-h.x,h.targetZ-h.z)
      if(Math.abs(dx)<.045){h.state='search';h.timer=136}
    }else{
      h.angle=Math.PI+.98*Math.sin((136-h.timer)*Math.PI/68)
      if(--h.timer<=0){h.state='patrol';h.dir=h.x>0?-1:1}
    }
  }
  step(g){
    this.clock++
    if(this.cooldown)this.cooldown--
    if(this.lightTicks)this.lightTicks--
    this.light=Math.min(1,this.lightTicks/30)
    const inFrame=g.z>3.04&&g.z<3.9
    const delta=this.fast?1:1/72
    if(this.doorTarget)this.door=Math.min(1,this.door+delta)
    else if(!inFrame)this.door=Math.max(0,this.door-delta)
    this.patrol()
    // A neighbour cracks the door after hearing movement. Their footsteps
    // can attract the guard, but they never trigger an instant loss.
    if(g.z>=3.9&&!this.visitTime&&!this.metVisitor&&--this.visitAfter<=0){
      this.visitTime=300
      this.visitAfter=250+Math.floor(this.random()*125)
      this.noise(5.05,3.72,.44)
      g.sound('door');g.tip('304 的门开了条缝，里面的人在招手。')
    }
    if(this.visitTime){
      this.visitor=Math.min(1,(301-this.visitTime)/24,this.visitTime/24)
      this.visitTime--
      if(!this.metVisitor&&g.z>=3.9&&Math.hypot(g.x-5.05,g.z-3.72)<2.25){
        this.metVisitor=true;g.tip('304 同学：你也在等外卖？我帮你引开他。')
        g.sound('slipper');this.noise(-3.8,4.86,1)
      }
    }else this.visitor=0
    if(g.z>=3.9){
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
      if(!last){g.sound('warn');g.tip('手电照过来了！躲到掩体后。')}
      if(this.exposure>=1-1e-8)g.fail('被手电照住了！避开光束，借消防柜或推车遮挡。',3)
    }else{
      this.exposure=Math.max(0,last-1/35)
      if(last&&!this.exposure){this.escaped=true;g.sound('safe')}
    }
  }
}
if(typeof module!=='undefined')module.exports=DormWorld
