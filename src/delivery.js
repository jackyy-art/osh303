// All route decisions follow physical proximity. The shared Night still owns
// the ladder, sleep cycle, roommate warnings and the final lights-out check.
class DeliveryNight extends (typeof module==='undefined'?Night:require('./game')) {
  constructor(random=Math.random){
    super(random)
    const World=typeof module==='undefined'?DormWorld:require('./world')
    const Items=typeof module==='undefined'?DormItems:require('./items')
    this.delivery=true
    this.world=new World(random)
    this.food=this.ordered=this.taken=this.protect=this.spilled=this.sock=false
    this.route=null
    this.visiting=this.greeting=0
    this.extraBag=false
    this.peek=this.hums=this.signalTicks=this.haulFrames=this.tension=this.swing=this.swingSpeed=0
    this.wind=this.balance=this.lamp=this.collisions=this.peakExposure=0
    this.knotted=this.hushed=this.checked=false
    this.clean=true
    this.integrity=100
    this.phase=random()*Math.PI*2
    this.lastHum=-Infinity
    this.items=new Items(this)
  }
  get region(){return this.world.zone(this.x,this.z)}
  get hidden(){return this.world.hidden}
  get lift(){return this.haulFrames/360}
  get byMint(){return this.stage==='walk'&&this.z>=-1.16&&this.z<-.32&&this.x<-.92}
  get near(){return !!this.action()}
  get stars(){return this.stage!=='win'?0:1+Number(!this.warnings&&this.peakExposure<.5)+Number(this.integrity>=90&&this.clean)}
  get score(){
    if(!this.stars)return 0
    return 1000+(!this.warnings?300:0)+(this.peakExposure===0?300:0)+3*this.integrity+
      (this.clean?300:0)+Math.max(0,500-5*Math.max(0,Math.floor(this.time/60)-90))+
      Math.min(300,100*[...this.memories].filter(i=>![1,2,9,10].includes(i)).length)
  }
  get ending(){
    if(this.spilled)return '可乐泡饭'
    if(this.world.escaped)return '极限救场'
    if(this.ally)return this.patient&&this.integrity>=90?'深夜分享家':'303 共犯联盟'
    if(this.memories.has(6))return '猫口夺食'
    if(this.items.pair)return '失物招领员'
    if(this.memories.has(13))return '顺路带一份'
    if(this.integrity===100&&this.warmth>=65&&this.time<60*60)return '金牌配送员'
    return this.route==='door'?'走廊幽灵':'空中接单员'
  }
  reply(mode){
    if(!this.ordered||this.replyMode||this.taken)return
    this.replyMode=mode
    if(mode==='quiet'){this.hushed=true;this.memories.add(10);this.tip('骑手：懂了，304 和 305 之间的架子上。')}
    if(mode==='basket'){this.basketReady=true;this.tip('骑手：绳子我扶着，先对暗号。')}
    if(mode==='wait'){this.patient=true;this.tip('骑手：行，我不催你。两边都能取。')}
  }
  get warmth(){return Math.max(0,100-Math.floor((this.time-(this.orderTime||0))/(this.patient?126:90)))}
  damage(points,why){
    this.integrity=Math.max(0,this.integrity-Math.round(points))
    this.spilled=this.integrity<75
    this.tip(why+' · 完好度 '+this.integrity+'%')
    this.sound('bag')
  }
  navigate(){
    if(!this.walkingStage)return super.navigate()
    const {axisX:x,axisZ:z}=this
    const corridor=this.region==='hall'
    const speed=(this.soft?(corridor?1.66:1.19):(corridor?2.97:2.58))*(this.protect?(corridor?.81:.66):1)/60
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
      this.balance+=turn*(this.soft?.032:.19)+dist*(this.soft?.018:this.extraBag?.19:.15)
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
      this.noise(bag?'外卖袋':slap?'碰拖鞋':rug?'地毯脚步':'脚步',(n+(bag?5:0))*(this.items.has('fan')?.57:1),[.42,.65,1.06])
    }
  }
  action(){
    if(!this.walkingStage)return null
    const near=(x,z,r)=>Math.hypot(this.x-x,this.z-z)<r
    if(this.taken&&near(1.48,2.49,.73))return 'bed'
    if(this.byMint&&!this.mint)return 'note'
    if(!this.ordered&&this.z<-.3&&this.z>=-1.16&&Math.abs(this.x)<1.22)return 'order'
    if(Math.abs(this.x)<.94&&Math.abs(this.z-3.5)<.99)return 'door'
    if(!this.taken&&near(12.9,4.8,1.06))return 'parcel'
    if(this.items.room(this))return 'neighbour'
    if(!this.taken&&near(0,-4.9,1.06))return 'basket'
    if(!this.sock&&near(-2.7,-4.4,.83))return 'sock'
    if(!this.memories.has(11)&&near(2.9,-4.7,.86))return 'other'
    return null
  }
  press(alt=false){
    if(this.done||this.wait||this.held||this.move)return
    if(this.stage==='signal'){
      if(alt)return this.leaveBasket()
      if(this.time-this.lastHum<16)return
      this.held=true;this.signalTicks=0;this.lastHum=this.time
      this.onBeat=this.snoring
      this.sound('hum')
      return
    }
    if(this.stage==='haul'){
      if(alt){
        if(this.items.has('clip')){this.knotted=!this.knotted;this.sound('clip')}
        else{this.haulFrames=Math.max(0,this.haulFrames-24);this.swingSpeed*=.35;this.tension*=.55}
      }else{this.knotted=false;this.held=true}
      return
    }
    if(!this.walkingStage)return super.press(alt)
    const a=this.action()
    if(alt){
      const item=this.items.nearby(this)
      if(item){item.run();return}
      if(this.taken){this.protect=!this.protect;this.sound('bag');return}
      if(a==='door'){
        if(this.peek){this.world.toggleDoor(true);this.peek=0;this.sound('door');this.clean=false}
        else{
          this.peek=210;this.memories.add(3)
          this.tip('李大爷在'+(this.world.guard.x<0?'左侧':'右侧')+' · 再按副键快速开关门')
        }
      }
      if(a==='parcel'){this.hushed=true;this.memories.add(10);this.tip('你比了个嘘。骑手点头，收起手机。')}
      return
    }
    if(!this.ordered&&(a==='parcel'||a==='basket'))return this.tip('先到窗前桌上看订单，确定取餐尾号。')
    switch(a){
      case 'neighbour':this.items.contact(this);break
      case 'note':this.mint=true;this.memories.add(0);this.sound('page');this.tip('便签：三声暗号，短、短、长。门外有推车能藏身。');break
      case 'order':
        this.ordered=true;this.orderTime=this.time;this.sound('phone');this.tip('尾号 303 · 304 和 305 之间的取餐架，或阳台吊篮。');break
      case 'door':
        this.world.toggleDoor();this.sound('door');this.peek=0
        if(!this.items.has('towel'))this.world.noise(0,3.5,.19)
        break
      case 'parcel':
        if(!this.checked){this.checked=true;this.sound('page');this.tip(this.hushed?'两袋拴在了一起，一袋写着 305。':'骑手正要打电话，副键示意他小声。');break}
        if(!this.hushed){this.world.noise(this.x,this.z,.76);this.clean=false;this.sound('phone')}
        this.route='door';this.receive();break
      case 'basket':
        this.route='basket';this.facing=Math.PI
        this.basketLatch=Math.hypot(this.axisX,this.axisZ)>.18?[this.axisX,this.axisZ]:null
        this.goto(this.hums===3?'haul':'signal');break
      case 'sock':this.sock=true;this.memories.add(8);this.sound('clip');this.tip('这只袜子绣着张雷公的名字。');break
      case 'other':this.memories.add(11);this.sound('rope');this.tip('旁边的吊篮写着 304。原来大家都没睡。');break
      case 'bed':this.ladder=this.count=0;this.goto('climb',14);break
      default:this.tip(this.deliveryUI().hint)
    }
  }
  release(commit=true){
    const submit=commit&&this.stage==='signal'&&this.held
    super.release(commit)
    if(!submit)return
    const correct=this.hums<2?this.signalTicks<27:this.signalTicks>=33
    if(!this.onBeat||!correct){
      this.clean=false
      this.noise('哼错暗号',17,[.7,1.12,.45],0)
      if(!this.done)this.tip(!this.onBeat?'等呼噜响时起音。':this.hums<2?'短音只需轻点。':'长音按住至少 0.55 秒。')
      return
    }
    this.sound('signalOK')
    this.noise('轻哼',12,[.7,1,.5],.8)
    if(!this.done&&++this.hums===3)this.goto('haul',12)
  }
  receive(){
    this.taken=true
    this.extraBag=this.route==='door'
    this.memories.add(this.route==='door'?1:2)
    this.goto('return')
    this.tip(this.extraBag?'多拴了一份 305 的餐。副键护餐，也可以顺路送去。':'外卖到手！副键护餐，回右下角床梯。')
  }
  swingBasket(){
    const seconds=this.age/60
    this.wind=.31*Math.sin(seconds*1.61+this.phase)+.64*Math.sin(seconds*.84+this.phase)**7
    const pull=this.held?1:0
    const wind=this.wind*(this.items.has('strap')?.48:1)*(this.basketReady&&this.lift<.4?.54:1)
    if(this.knotted){this.swingSpeed*=.92;this.swing*=.987}
    else{
      // Damped pendulum with a changing lever arm and a lateral control force.
      this.swingSpeed+=((wind*6+this.axisX*5.1)*(1+pull*.25)-this.swing*(5+this.lift*3)-this.swingSpeed*1.45)/60
      this.swing+=this.swingSpeed/60
    }
    if(Math.abs(this.swing)>.92){
      this.swing=Math.sign(this.swing)*.91;this.swingSpeed*=-.35
      this.clean=false;this.collisions++
      this.damage(9,'吊篮碰墙了，往反方向轻推')
      this.noise('碰墙',13,[1,.55,.35])
      if(this.done)return
    }
    this.tension=Math.max(0,this.tension+(pull?(.0065+.003*Math.abs(this.swing))*(this.ally?.83:1):-.012))
    if(this.tension>=1)return this.fail('绳结松了！张力升高就松手，分几次拉。')
    if(this.tension>.8)this.clean=false
    if(!pull)return
    this.haulFrames++
    if(this.haulFrames%60===0){
      this.sound('rope');this.noise('吊绳',this.items.has('towel')?4:11,[.72,.55,.37])
    }
    if(!this.done&&this.haulFrames>=360)this.receive()
  }
  leaveBasket(){
    this.release(false)
    this.goto('walk');this.route=null;this.basketLatch=false
    this.tip(this.hums===3?'吊绳已固定，回到栏杆可继续提篮。':'已松开吊绳，回来可接着对暗号。')
  }
  step(mic=0){
    if(this.done)return
    if(this.stage==='signal'||this.stage==='haul'){
      const moving=Math.hypot(this.axisX,this.axisZ)>.18
      if(!moving||this.basketLatch&&this.axisX*this.basketLatch[0]+this.axisZ*this.basketLatch[1]<=.05)this.basketLatch=null
      if(!this.wait&&!this.basketLatch&&(this.stage==='signal'?moving:this.axisZ>.65&&Math.abs(this.axisX)<.45&&!this.held))
        this.leaveBasket()
    }
    const before=this.stage,waiting=this.wait,allyStory=this.memories.has(4)
    super.step(mic)
    if(this.stage==='win'){
      if(!allyStory)this.memories.delete(4)
      if(this.integrity===100)this.memories.add(9)
    }
    if(waiting||this.done||['lights','sweep'].includes(this.stage))return
    if(this.peek>0)this.peek=this.action()==='door'?this.peek-1:0
    this.world.step(this)
    this.lamp=this.world.light
    this.peakExposure=Math.max(this.peakExposure,this.world.exposure)
    if(this.done)return
    this.items.step(this)
    if(this.done)return
    if(this.taken){
      if(this.world.slide===41)this.balance+=.57
      this.balance=Math.max(0,this.balance-(this.protect?.025:this.walking?.003:.014))
      if(this.balance>=1){this.balance=.28;this.damage(28,'可乐洒了！慢走或护餐')}
    }
    if(before!==this.stage)return
    if(before==='signal'&&this.held)this.signalTicks++
    if(before==='haul')this.swingBasket()
  }
  deliveryUI(){
    if(this.stage==='signal'){
      const long=this.hums===2
      return {title:'暗号 · 短 短 长',primary:long?'按住长哼':'轻哼一声',secondary:'放下绳子',hint:'呼噜时点两次、长按 0.55 秒 · 移动松绳',meter:long&&this.held?Math.min(1,this.signalTicks/33):this.hums/3,readout:'已回应 '+this.hums+' / 3',detail:long&&this.held?(this.signalTicks>=33?'松手确认':'再按一会儿'):'可以分几轮完成'}
    }
    if(this.stage==='haul'){
      return {title:'吊篮升至 '+Math.floor(this.lift*100)+'%',primary:'按住提篮',secondary:this.items.has('clip')?(this.knotted?'松开夹子':'夹稳绳子'):'放下一截',hint:'左右稳篮 · 松手后向下走可离开',meter:this.tension,readout:'张力 '+Math.round(this.tension*100)+'%',detail:(this.wind<0?'← 左风':'右风 →')+' · '+(this.swing<-.25?'向右扶':this.swing>.25?'向左扶':'篮子平稳')}
    }
    if(!this.walkingStage)return null
    const a=this.action(),item=this.items.nearby(this),hall=this.region==='hall',w=this.world
    const labels={neighbour:this.items.room(this)===305&&this.extraBag?'递过袋子':'轻敲 '+this.items.room(this),bed:'抓住床梯',order:'查看订单',note:'读便签',door:w.doorTarget?'轻关门':'轻开门',parcel:this.checked?'接过外卖':'核对尾号',basket:this.hums===3?'继续提篮':this.hums?'继续暗号':'接吊绳',sock:'捡起袜子',other:'看看隔壁'}
    const secondary=item?.label||(this.taken?(this.protect?'松开护餐':'抱紧外卖'):a==='door'?(this.peek?'快速开关':'偷看门缝'):a==='parcel'&&!this.hushed?'示意噤声':'')
    let point=[0,1.4,-1.8],pointLabel='窗前手机',title='到窗前桌边接单',hint='绕过圆凳，到窗前小桌看手机'
    if(this.taken){
      title='把外卖带回床铺';hint=this.protect?'已经护住外卖，慢慢走':'急转会洒 · 按副键护餐'
      point=[2.1,.6,2.48];pointLabel='右侧床梯'
      if(hall){point=[0,1.45,3.5];pointLabel='303 房门';hint=(this.x>.8?'← 向左':this.x<-.8?'向右 →':'穿过房门')+' · 回到 303，副键护餐'}
      if(this.region==='balcony'){point=[1.45,.65,-3.3];pointLabel='阳台通道';hint='从右侧通道回宿舍'}
    }else if(this.ordered){
      title=hall?'去 304 和 305 之间取餐':this.region==='balcony'?'到栏杆中央接绳':'到正门或阳台取餐'
      hint=hall?(this.x>13.5?'← 向左回取餐架':'向右 → 贴墙走，绕过推车'):this.region==='balcony'?'靠近中央栏杆，准备暗号':'下方正门走廊 · 右上方通往阳台'
      point=hall?[12.9,1,4.8]:this.z<0?[0,1,-4.85]:[0,1.5,3.5]
      pointLabel=hall?'尾号 303':this.z<0?'阳台吊篮':'303 正门'
    }
    if(a==='door')hint=w.doorHeld?'先走出门框，门会合上':w.doorTarget?(w.door<.75?'正在开门 · '+Math.round(w.door*100)+'%':'过门后记得随手关门'):'轻开约 1.2 秒 · 留意门外手电'
    if(a==='neighbour'){
      const room=this.items.room(this)
      point=[(room-303)*8,1.55,3.6];pointLabel=room+' 室'
      hint=room===305&&this.extraBag?'袋签上就是这个门牌':'门后好像有动静'
    }
    if(a==='parcel')hint=this.hushed?'骑手已经收起手机':'先示意小声，避免惊动宿管'
    if(a==='order')hint='读完手机消息，再自由走向任一出口'
    if(a==='note'){point=[-1.3,1.3,-1.85];pointLabel='桌角便签';hint='按主动作阅读便签'}
    if(a==='sock'){point=[-2.7,.55,-4.4];pointLabel='一只袜子';hint='这是谁的袜子？'}
    if(a==='other'){point=[2.9,1,-4.7];pointLabel='另一只篮';hint='隔壁也有一根绳子'}
    if(!this.ordered&&a==='door')hint='可以先探路 · 取餐前要到窗边看订单'
    if(!this.ordered&&(a==='basket'||a==='parcel'))hint='先回寝室，到窗前桌上核对订单'
    if(item?.hint)hint=item.hint
    if(this.ordered&&!this.taken&&a==='door'){point=[0,1.45,3.5];pointLabel='303 正门'}
    if(this.taken&&a==='bed')hint='按主动作抓梯，上爬三阶后立刻关灯'
    if(this.taken&&a==='door'&&w.door>.74)hint='沿门口回到室内，再往右走到床梯'
    if(w.checkingDoor&&this.region==='dorm')hint='宿管正在查门 · 退到门侧，避开光束'
    if(w.caughtSight)hint=hall?'快离开光束，躲到柜子或推车后！':'被照到了！向侧面躲开或关门'
    if(w.doorHeld)hint='先走出门框，门会合上'
    const exposed=hall||w.checkingDoor||w.exposure>0||a==='door'
    const meter=exposed?w.exposure:this.taken?this.balance:Math.max(...this.alert)/100
    const readout=exposed?(w.hidden?'掩体遮挡':'暴露 '+Math.round(100*w.exposure)+'%'):this.taken?'完好 '+this.integrity+'%' :''
    const detail=exposed?(w.checkingDoor?'查门 · 303':a==='door'?'门开 '+Math.round(w.door*100)+'%':w.light>0?'走廊灯亮了':'宿管 · '+({patrol:'巡逻',listen:'倾听',inspect:'调查',search:'搜索',observe:'驻足观察'})[w.guard.state]):this.taken?(this.protect?'已护餐':'晃动 '+Math.round(100*this.balance)+'%'):''
    return {title,hint,primary:labels[a]||'查看路线',secondary,point,pointLabel,meter,readout,detail}
  }
}
if(typeof module!=='undefined')module.exports=DeliveryNight
