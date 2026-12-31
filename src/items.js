// Physical interaction points are in walkable world coordinates, not screen pixels.
class DormItems {
 constructor(g){
  this.g=g
  this.visits=new Set()
  // Cosmetic choices use the injected simulation RNG. One local incident per
  // night gives a room personality without spawning noise behind the player.
  this.sleepTalk=Math.floor(g.random()*3)
  this.dreamAt=450+Math.floor(g.random()*480)
  this.catSpeed=.015+g.random()*.006
  this.catPounce=99+Math.floor(g.random()*25)
  this.owned=new Set()
  this.catX=-2.8;this.catZ=-4.74;this.catTime=0
  this.spots=[
   ['towel',-1.38,.45,'拿毛巾','包住门轴和吊钩，减少响声'],
   ['clip',-1.45,-4.4,'取晾衣夹','提篮时按 E 锁绳歇手'],
   ['ally',-1.35,2.1,'分个鸡腿','王老六替你望风，查寝多一秒'],
   ['snack',1.4,.8,'拿猫零食','遇到橘猫时自动引开它'],
   ['ear',-1.4,-.6,'扶正耳机','林学霸对声音不再那么敏感'],
   ['quilt',1.45,-.8,'盖好被子','张水牛睡得沉，呼噜持续更久'],
   ['strap',1.45,1.6,'解书包带','加固篮底，减小风吹摆幅'],
   ['fan',-1.4,1.3,'开风扇','低档风声掩护宿舍动作'],
   ['tissue',.4,-1.1,'拿纸巾','裹住袋口，返程少些窸窣声']
  ]
 }
 has(id){return this.owned.has(id)}
 get names(){return this.spots.filter(([id])=>this.has(id)).map(([id])=>({ally:'望风',ear:'耳机',quilt:'被子',towel:'毛巾',fan:'风扇',tissue:'纸巾',snack:'猫粮',strap:'背带',clip:'夹子'})[id])}
 nearby(g=this.g){
  if(g.taken||g.stage!=='walk')return null
  let best=.59,pick
  for(const row of this.spots){
   const [id,x,z]=row,r=Math.hypot(g.x-x,g.z-z)
   if(!this.has(id)&&r<best){pick=row;best=r}
  }
  if(!pick)return null
  const [id,x,z,label,hint]=pick
  return {label,hint,point:[x,.95,z],run:()=>{
    if(this.has(id)||Math.hypot(g.x-x,g.z-z)>.6||g.stage!=='walk')return
    this.owned.add(id)
    const who={ear:0,quilt:1,ally:2}[id]
    if(who!==undefined){this.reaction=who;this.until=g.time+100}
    g.sound(id==='quilt'?'blanket':id==='ally'?'turn':id==='tissue'?'page':'clip')
    if(id==='ally'){g.ally=true;g.memories.add(4);g.alert[2]=0;g.warn[2]=false}
    if(id==='ear')g.alert[0]*=.4
    if(id==='quilt'){g.stop=Math.min(g.period-20,g.stop+22);this.lastBeat=g.beat}
    g.tip(id==='ally'?'王老六：鸡腿算我的，门口我盯着。':hint)
  }}
 }
 // Nudge the nearest occupied door, never the meal's protection key.
 room(g=this.g){
  if(!g.walkingStage||g.z<3.9||g.z>4.76)return 0
  const wing=Math.round(g.x/8)
  return wing&&Math.abs(wing)<=3&&Math.abs(g.x-8*wing)<1.07?303+wing:0
 }
 contact(g=this.g){
  const room=this.room(g)
  if(!room||g.greeting>0)return
  const first=!this.visits.has(room)
  this.visits.add(room);g.greeting=125;g.visiting=room
  g.sound('pat')
  const say=t=>{g.tip(room+' · '+t);g.noticeTime=165}
  switch(room){
   case 300:case 306:
    if(this.visits.has(300)&&this.visits.has(306)){
     g.memories.add(15);say('那头敲两下，这头补一下。晚安。')
    }else say(room===300?'咚、咚。等了一会儿，最右边传来一声。':'咚。走廊最左边的墙里回了两声。')
    break
   case 301:
    if(first){this.owned.add('tissue');g.sound('page');say('嘘！塞张纸巾，塑料袋就不响了。')}
    else say('纸巾都给你了，快回去。')
    break
   case 302:
    if(g.sock&&!this.pair){
     this.pair=true;g.memories.add(14);g.sound('clip')
     say('找的是这只吧？风把它吹过来了。')
    }else say(this.pair?'两只都拿好了，别再让风卷走。':'谁把一只袜子晾到我这儿来了？')
    break
   case 304:
    if(first){
     this.chopsticks=true;g.memories.add(12);g.sound('clip')
     say('筷子？多得是。拿两双，给老六一双。')
    }else say(g.world.guard.x>g.x?'手电从右边来了。':'听见钥匙了吗？他在左边。')
    break
   case 305:
    if(g.extraBag){
     g.extraBag=false;g.memories.add(13);g.sound('bag')
     g.balance=Math.max(0,g.balance-.4)
     say('是我的！谢谢了。薯条还烫，你尝一根。')
    }else say(g.memories.has(13)?'小声点，别把他们都馋醒了。':'取餐架上有我的袋子，跟你的拴在一块儿。')
    break
  }
 }
 react(g,who,duration=105){
  this.reaction=who;this.until=g.time+duration
 }
 reactions(g){
  if(g.greeting>0)g.greeting--
  g.visiting=this.room(g)
  if(!g.visiting)g.greeting=0
  if(g.warn.some(Boolean)||g.world.caughtSight||g.noticeTime>0||this.reaction!==undefined)return
  if(g.region==='dorm'&&g.walkingStage&&g.time>=this.dreamAt&&!this.dreamed&&!g.taken){
   this.dreamed=true
   const who=this.sleepTalk
   this.react(g,who,126);g.sound('turn')
   g.tip(['林学霸：第三题……选酸辣的。','张水牛：别敲门……放窗台。','王老六：没睡……我是说，没饿。'][who])
  }else if(g.taken&&g.region==='dorm'&&g.ally&&!this.returnCall){
   this.returnCall=true;this.react(g,2);g.sound('turn')
   g.tip(this.chopsticks?'王老六：还带筷子了！给你留个鸡翅。':'王老六：你拿着吃的，我替你盯门。')
  }else if(g.taken&&g.region==='dorm'&&!this.smell&&g.z<.35&&g.x<-.75){
   this.smell=true;this.react(g,0);g.sound('turn')
   g.tip(this.has('ear')?'林学霸戴着耳机，闭着眼往袋子那边凑。':'林学霸：闻到了……明天问问哪家店。')
  }
 }
 step(g=this.g){
  if(this.reaction!==undefined&&g.time>=this.until)this.reaction=undefined
  this.reactions(g)
  if(this.has('ear'))g.alert[0]=Math.max(0,g.alert[0]-.065)
  if(this.has('quilt')&&g.beat<this.lastBeat)g.stop=Math.min(g.period-20,g.stop+22)
  this.lastBeat=g.beat
  const w=g.world
  if(w.escaped)g.memories.add(5)
  if(w.metVisitor)g.memories.add(7)
  if(g.ally&&w.guard.state==='listen'&&!this.whisper){
   this.whisper=true;this.react(g,2);g.tip('王老六：老李听见了，先别动！')
  }
  if(w.guard.state==='patrol')this.whisper=false
  const outside=g.z< -3.4
  const interested=outside&&(g.stage==='haul'||g.taken)
  const dest=this.fed?-3.26:interested?g.x:-2.65+.74*Math.sin(w.clock/95)
  this.catX+=Math.max(-this.catSpeed,Math.min(this.catSpeed,dest-this.catX))
  this.catZ=-4.73+.11*Math.sin(w.clock/41)
  if(!interested||this.fed||Math.abs(g.x-this.catX)>.92)return
  if(this.has('snack')){
   this.fed=true;g.sound('purr');g.memories.add(6);g.tip('橘猫叼走零食，松开了吊绳。');return
  }
  if(++this.catTime===1){g.sound('cat');g.tip('学长要扑过来了！先松绳，拿到餐就护好。')}
  if(this.catTime===this.catPounce){
   if(g.taken&&!g.protect)g.damage(9,'橘猫抓了一下袋口')
   else if(g.stage==='haul'&&g.held){g.swing=Math.min(1,g.swing+.27);g.sound('scratch');g.tip('猫爪拨了绳，往左稳住！')}
   else {g.memories.add(6);g.tip('扑了个空！学长悻悻地走了。')}
   this.fed=true
  }
 }
}
if(typeof module!=='undefined')module.exports=DormItems
