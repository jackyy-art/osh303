class FloorNight extends (typeof module==='undefined'?Night:require('./game')) {
  usesFloor=true
  get region(){return this.world.zone(this.x,this.z)}
  navigate(){
    if(!this.walkingStage)return super.navigate()
    const {axisX:x,axisZ:z}=this
    const corridor=this.region==='hall'
    const speed=(this.soft?(corridor?1.66:1.19):(corridor?2.97:2.58))*(this.role==='detour'&&this.soft?1.1:1)*(this.protect?(corridor?.81:.66):1)/60
    // The passage is wider than the landing. Slide past either jamb on approach.
    let dx=x*speed
    if(Math.abs(x)<.15&&((z>0&&this.z<=-1.16&&this.z+z*speed>=-1.16&&this.x>1.57)||
       (z<0&&this.z>=-1.16&&this.z+z*speed< -1.16&&this.x>.72&&this.x<1.05)||
       (z>0&&this.z<=-3.5&&this.z+z*speed> -3.5&&Math.abs(this.x-1.45)<.78&&Math.abs(this.x-1.45)>.4)))
      dx=Math.sign(1.45-this.x)*speed*Math.abs(z)
    const dist=this.world.move(this,dx,z*speed)
    this.walking=dist>1e-6
    if(!this.walking){
      if(z>.3&&this.z<=-3.5&&this.z> -3.58&&this.noticeTime<25)
        this.tip(this.x<1.05?'桌子挡住了，向右走到蓝色通道再下行 →':'← 向左走到蓝色通道再下行')
      return
    }
    const angle=Math.atan2(x,z)
    if(this.taken&&!this.protect){
      const turn=1-Math.cos(this.facing-angle)
      this.balance+=(this.role==="feast"?.76:1)*(turn*(this.soft?.032:.19)+dist*(this.soft?.018:this.extraBag?.19:.15))
    }
    this.facing=angle
    this.stride+=dist*7
    this.distance+=dist
    if(this.distance<.61)return
    this.distance-=.61
    this.foot={x:this.x,z:this.z,at:this.time,soft:this.soft}
    const rug=this.z>-.87&&this.z<2.28
    const slap=Math.hypot(this.x-1.38,this.z-2.28)<.38
    const bag=this.taken&&!this.protect&&!this.items.has('tissue')&&!this.soft
    this.sound(this.soft?'stepSoft':slap?'slipper':rug?'stepRug':'stepWood')
    if(bag)this.sound('bag')
    if(this.region==='hall'){
      this.world.noise(this.x,this.z,this.soft?.08:bag?.38:.24)
      this.idle=0
    }else{
      const n=this.soft?1:slap?14:rug?3:7
      this.noise(bag?'外卖袋':slap?'碰拖鞋':rug?'地毯脚步':'脚步',(n+(bag?5:0))*(this.items?.has('fan')?.57:1),[.42,.65,1.06])
    }
  }
}
if(typeof module!=='undefined')module.exports=FloorNight
