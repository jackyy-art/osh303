// No wall clock, browser, or renderer dependencies. Each step is 1/60 second.
class Night {
  constructor(random=Math.random){
    this.random=random
    this.rollBeat()
    this.catThreshold=42+Math.floor(random()*26)
    this.pounce=random()<.55
    this.catTime=this.pounce?144:212
    this.waterTarget=76+Math.floor(random()*8)
    this.waterSpeed=225+Math.floor(random()*50)
    this.x=1.48;this.z=2.49;this.ladder=0
    this.stride=this.distance=this.axisX=this.axisZ=0
    this.facing=0
    this.walking=this.soft=false
    this.stage='stairs'
    this.time=this.beat=this.progress=this.age=this.covered=this.warnings=this.idle=0
    this.alert=[0,0,0]
    this.warn=[false,false,false]
    this.quiet=0
    this.temp=98
    this.scent=this.peak=this.red=this.stale=this.truck=this.sudden=0
    this.open=this.ally=this.cat=this.calm=this.lightOff=this.held=false
    this.food=true
    this.memories=new Set()
    this.mint=false
    this.quietPackets=0
    this.noiseTrace=[]
    this.sound=()=>{}
    this.rustle=-1;this.rustleTicks=0
    this.notice=''
    this.noticeTime=this.wait=this.force=this.move=0
    this.low=0
  }
  rollBeat(){
    this.period=228+Math.floor(this.random()*85)
    this.stop=36+55+Math.floor(this.random()*39)+(this.role==="dream"?12:0)
  }
  get walkingStage(){return this.stage==='walk'||this.stage==='return'}
  get byMint(){return this.stage==='walk'&&this.x<-.92&&this.z<-.32}
  get near(){
    return this.stage==='walk'?this.z<-.32&&Math.abs(this.x)<1.25:
      this.x>.98&&Math.abs(this.z-2.49)<.52
  }
  steer(x,z,soft=false){
    const len=Math.max(1,Math.hypot(x,z))
    this.axisX=x/len;this.axisZ=z/len;this.soft=soft
  }
  navigate(){
    const x=this.axisX,z=this.axisZ
    if(!this.walkingStage){
      const down=this.stage==='stairs'
      const direction=this.move?1:(down?z:-z)
      if(!direction)return
      const prev=this.ladder
      this.ladder=Math.max(0,Math.min(3,prev+direction/48))
      this.walking=this.ladder!==prev
      if(this.move)this.move--
      if(Math.floor(prev+.61)!==Math.floor(this.ladder+.61)){
        this.sound('ladder')
        this.noise('踩梯',down?32:this.ally?13:19,[.3,.8,2])
        if(this.done)return
      }
      this.count=Math.floor(this.ladder+1e-6)
      if(this.ladder>=2.99999){
        this.count=0
        this.goto(down?'walk':'lights',down?12:60)
      }
      return
    }
    const speed=(this.soft?(this.role==="detour"?1.034:.94):2.28)/60
    const valid=(a,b)=>Math.abs(a)<=1.57&&b>=-1.16&&b<=3.04&&Math.hypot(a+.3,b+.91)>.66
    const ox=this.x,oz=this.z
    if(valid(this.x+x*speed,this.z))this.x+=x*speed
    if(valid(this.x,this.z+z*speed))this.z+=z*speed
    const dist=Math.hypot(this.x-ox,this.z-oz)
    this.walking=dist>0
    if(!dist)return
    this.facing=Math.atan2(x,z)
    this.stride+=dist*7
    this.distance+=dist
    if(this.distance>.61){
      this.distance-=.61
      const rug=this.z>-.87&&this.z<2.28
      const slippers=Math.hypot(this.x-1.38,this.z-2.28)<.38
      this.noise(slippers?'碰拖鞋':rug?'地毯脚步':'木板脚步',this.soft?1:slippers?14:rug?3:9,[.4,.7,1.25])
      this.sound(this.soft?'stepSoft':slippers?'slipper':rug?'stepRug':'stepWood')
    }
  }
  get done(){return this.stage==='win'||this.stage==='fail'}
  get snoring(){return this.beat>=36&&this.beat<this.stop&&this.stage!=='calm'}
  get thunder(){return this.stage==='crush'&&this.age>=48&&this.age<198}
  get cover(){return this.thunder?1:this.truck>0?.95:this.snoring?.8:0}
  get ending(){return this.ally?'共犯同盟':this.warnings?'暗影食神':'幽灵传人'}
  get stars(){return this.stage==='win'?1+Number(!this.warnings)+Number(this.covered>=3):0}
  get score(){return this.stars?1000+(this.stars-1)*200+10*Math.max(0,120-Math.floor(this.time/60))+(this.perfect?100:0):0}
  roomText(txt){
    if(!this.mates)return txt
    const cast=typeof module==='undefined'?DormCast:require('./cast')
    return cast.rename(this.mates,txt)
  }
  tip(txt){this.notice=this.roomText(txt);this.noticeTime=118}
  goto(stage,delay=0){
    this.stage=stage
    if(stage!=='cool')this.blow=0
    this.age=this.progress=this.move=this.idle=this.force=this.red=this.sudden=0
    this.wait=delay
    this.release(false)
    if(stage==='walk'||stage==='climb')this.sound('clip')
  }
  fail(reason,who=-1){
    if(this.done)return
    this.reason=this.roomText(reason)
    this.culprit=who
    this.lastStage=this.stage
    this.goto('fail')
    this.sound('oops')
  }
  add(i,n,cause){
    this.alert[i]=Math.min(100,this.alert[i]+n)
    if(this.alert[i]>=100)this.fail(['林学霸','张水牛','王老六'][i]+'醒了！'+cause,i)
    else if(this.alert[i]>=60&&!this.warn[i]){
      this.warn[i]=true
      this.warnings++
      this.tip(['林学霸','张水牛','王老六'][i]+'翻身了，松手静候 2.5 秒')
      this.sound('warn')
    }
  }
  get log(){
    return this.noiseTrace.map(({name,mask,i,amount})=>name+' · '+(mask?'借声':'未掩护')+' · '+(this.mates||['林','张','王'])[i]+' +'+amount.toFixed(1))
  }
  noise(name,value,weights,mask=this.cover){
    if(this.role==='rush'&&name==='踩梯')value*=.82
    if(this.role==='study'&&mask)value*=.75
    if(this.role==='feast'&&name==='吸面')value*=.7
    const raw=weights.map((w,j)=>w*value*(1-mask)*(this.temper?.[j]??1)*(this.role==='spark'&&j===2?.8:1))
    const i=raw.indexOf(Math.max(...raw))
    this.quiet=this.idle=0
    this.noiseTrace.unshift({name,mask:!!mask,i,amount:raw[i]})
    if(this.noiseTrace.length>3)this.noiseTrace.pop()
    if(mask)this.covered++
    raw.forEach((n,j)=>{if(!this.done)this.add(j,n,name+'声太响了')})
    // Quiet footfalls stay in the log. Only audible events interrupt dialogue.
    if(this.done||this.warn.some(Boolean)||value<5)return
    if(!mask){this.rustle=i;this.rustleTicks=38}
    if(mask)this.tip((this.thunder?'轰隆…':this.truck?'车开过去了…':'呼——噜…')+'  盖住了'+name+'声')
    else this.tip(name+'声 · '+['学霸皱了皱眉','水牛动了一下','老六抓紧床沿'][i])
  }
  press(alt=false){
    if(this.done||this.wait||this.held||this.move)return
    if(this.walkingStage){
      if(alt&&this.stage==='walk'){
        if(!this.byMint||this.mint)return
        this.mint=true
        this.pounce=false
        this.catTime=212
        this.tip('窗沿撒了猫薄荷，学长会安静些。')
        return
      }
      if(!this.near)return this.tip(this.stage==='walk'?'靠近窗前的备餐台':'回到右下角的床梯')
      if(this.stage==='walk')this.goto('tear',64)
      else {this.ladder=this.count=0;this.goto('climb',14)}
    }else if(this.stage==='window'){
      this.open=alt
      this.goto('cool',24)
    }else if(this.stage==='cat'||this.stage==='friend'){
      if(!alt&&this.food){
        this.food=false
        if(this.stage==='friend'){
          this.memories.add(3)
          this.ally=true
          this.alert[2]=0;this.warn[2]=false
          this.tip('王老六：你吃吧，我替你盯门。')
          this.goto('eat',42)
        }else{
          this.memories.add(5)
          this.tip('学长叼着火腿肠走了。')
          this.goto('eat',40)
        }
      }
    }else if(this.stage==='lights'){
      this.lightOff=true
      this.sound('lights')
    }else if(this.stage==='stairs'){
      this.move=48
    }else if(this.stage==='climb'){
      this.move=48
    }else if(this.stage==='cool'&&this.temp<=58&&this.calm){
      this.perfect=this.temp>=50&&this.temp<=56
      this.count=0
      if(this.perfect)this.memories.add(0)
      this.cat=this.open||this.peak>=this.catThreshold-1e-6
      this.goto(this.cat?'cat':'eat',30)
    }else {
      this.held=true
      this.force=alt?.8:.48
    }
  }
  release(commit=true){
    if(this.held&&commit&&!this.done){
      if(this.stage==='water'&&this.progress>=this.waterTarget/100)this.water()
      else if(this.stage==='tear'||this.stage==='eat'){
        if(this.progress<1)this.serving(false)
      }else if(this.stage==='crush')this.progress=0
    }
    if(!commit&&this.stage!=='water'&&this.stage!=='calm')this.progress=0
    this.held=false
    this.force=0
  }
  water(){

    this.noise('接水',this.progress>(this.waterTarget+10)/100?48:16,[.7,1.4,.6])
    if(!this.done)this.goto('window',45)
  }
  serving(slow){
    const tear=this.stage==='tear'
    this.held=false
    this.progress=0
    this.sound(tear?'tear':'slurp')
    this.noise(tear?'撕袋':'吸面',tear?(slow?14:42):(slow?12:38),[1.8,.5,.8])
    if(this.done)return
    if(tear&&this.snoring&&++this.quietPackets===2)this.memories.add(1)
    this.count++
    if(tear&&this.count===2)this.goto('water',30)
    else if(!tear&&this.count===3)this.goto('friend',30)
    else if(!tear&&this.count===5)this.goto('crush',32)
    else this.wait=16
  }
  count=0
  step(mic=0){
    if(this.done)return
    if(this.noticeTime>0)this.noticeTime--
    if(this.rustleTicks>0)this.rustleTicks--
    if(this.wait){this.wait--;return}
    this.time++;this.age++
    const s=this.stage
    if(s==='calm'){
      if(this.held)this.progress+=1/108
      const ok=this.progress>=1-1e-6
      if(ok||this.age>=180){
        if(!ok)this.noise('断鼾',40,[1.2,1.6,1.1],0)
        if(this.done)return
        if(ok){this.memories.add(2);this.tip('张水牛：嗯…空调还开着…')}
        this.calm=true;this.beat=0
        this.goto('cool',15)
        this.truck=210
        this.sound('truck')
      }
      return
    }
    if(s==='cat'||s==='friend'){
      if(s==='cat'&&this.pounce&&this.age===90){
        this.sound('scratch')
        this.noise('猫扒窗',20,[1.25,.6,.8],0)
        if(this.done)return
      }
      if(this.age>=(s==='cat'?this.catTime:150)){this.goto('eat',28)}
      return
    }
    if(s==='lights'||s==='sweep'){
      if(s==='lights'){
        if(this.age===1)this.sound('keys')
        if(this.age>=(this.ally?180:120)){
          if(!this.lightOff)this.fail('手电照到了桌灯！记得先关灯盖被。',3)
          else this.goto('sweep')
        }
      } else {
        this.red=this.held||mic>=12?this.red+1:0
        if(this.red>=24)this.fail('李大爷发现你了！扫窗时松手保持安静。',3)
        else if(this.age>=180){this.memories.add(4);this.goto('win');this.sound('win')}
      }
      return
    }
    if(++this.beat>=this.period){this.beat=0;this.rollBeat()}
    if(this.beat===36)this.sound('snore')
    if(this.truck>0)this.truck--
    if(!this.held&&!this.move&&(!(this.walkingStage||s==='stairs'||s==='climb')||!this.axisX&&!this.axisZ)&&mic<6){
      this.quiet++
      this.alert=this.alert.map((a,i)=>{
        if(this.warn[i]&&this.quiet>=150){this.warn[i]=false;this.tip(['林学霸按紧了耳机','张水牛又睡熟了','王老六松开了床沿'][i]);return Math.min(45,a)}
        return Math.max(0,a-4/60)
      })
    }else this.quiet=0
    if(s!=='crush'&&s!=='climb'&&!this.warn.some(Boolean)&&++this.idle>=960){
      this.noise('肚子叫',34,[1.2,1.6,1.1],0)
      this.sound('growl')
      if(this.done)return
    }
    if(s!=='cool'){
      if(mic>=23){
        if(++this.sudden===15)this.noise('出声',35,[1.2,1.6,1.1],0)
        this.low=0
      }else if(mic<17&&++this.low>=18)this.sudden=0
      if(this.done)return
    }
    this.walking=false
    if(this.walkingStage||s==='stairs'||s==='climb'){
      this.navigate()
    }else if(s==='cool'){
      const f=this.held?this.force:mic>=23?1:mic>=17?.8:mic>=6?.48:0
      this.blow=f
      const zone=f>=.91?3:f>=.69?2:f>=.28?1:0
      this.red=zone===3?this.red+1:0
      if(this.red>=24)return this.fail('八级台风！力度进入红区，面汤洒了。')
      const before=this.temp
      this.temp=Math.max(25,this.temp-[.4,this.open?8:6.5,9.5,12][zone]/60)
      if(Math.floor((98-this.temp)/5)>Math.floor((98-before)/5))this.idle=0
      this.scent=Math.max(0,Math.min(100,this.scent+[this.open?1.5:5.5,-12,-15,-20][zone]/60))
      this.peak=Math.max(this.peak,this.scent)
      this.stale=this.scent>=100?this.stale+1:0
      if(this.stale>=120)return this.fail('香味飘到了林学霸的枕头边。',0)
      if(zone>=2){
        this.add(0,9*(1-this.cover)/60,'风')
        this.add(1,18*(1-this.cover)/60,'风')
        if(this.done)return
      }
      if(!this.calm&&this.temp<=78){this.goto('calm',20);this.sound('warn')}
    }else if(this.held){
      if(s==='water'){
        const prev=this.progress
        this.progress+=1/this.waterSpeed
        if(Math.floor(this.progress*5)>Math.floor(prev*5))this.idle=0
        if(this.progress>(this.waterTarget+10)/100)this.water()
      }else if(s==='tear'||s==='eat'){
        this.progress+=1/(s==='tear'?144:96)
        if(this.progress>=1-1e-6)this.serving(true)
      }else if(s==='crush'){
        this.progress+=1/120
        if(this.progress>=1-1e-6){
          this.sound('crush')
          this.noise('压桶',36,[1.8,.5,.8])
          if(!this.done)this.goto('return',60)
        }
      }
    }
    if(s==='crush'&&this.age===48)this.sound('thunder')
  }
}
if(typeof module!=='undefined')module.exports=Night
