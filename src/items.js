// Physical interaction points are in walkable world coordinates, not screen pixels.
class DormItems {
 constructor(g){
  this.g=g
  this.owned=new Set()
  this.catX=-2.8;this.catZ=-4.74;this.catTime=0
  this.spots=[
   ['towel',-1.38,.45,'拿毛巾','包住门轴和吊钩，减少响声'],
   ['clip',-1.45,-4.4,'取晾衣夹','提篮时按 E 锁绳歇手'],
   ['ally',-1.35,2.1,'分他鸡腿','王老六替你望风，查寝多一秒'],
   ['snack',1.4,.8,'拿猫零食','遇到橘猫时自动引开它'],
   ['ear',-1.4,-.6,'扶正耳机','林学霸对声音不再那么敏感'],
   ['quilt',1.45,-.8,'盖好被子','张雷公睡得沉，呼噜持续更久'],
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
 step(g=this.g){
  if(this.reaction!==undefined&&g.time>=this.until)this.reaction=undefined
  if(this.has('ear'))g.alert[0]=Math.max(0,g.alert[0]-.065)
  if(this.has('quilt')&&g.beat<this.lastBeat)g.stop=Math.min(g.period-20,g.stop+22)
  this.lastBeat=g.beat
  const w=g.world
  if(w.escaped)g.memories.add(5)
  if(w.metVisitor)g.memories.add(7)
  if(g.ally&&w.guard.state==='listen'&&!this.whisper){
   this.whisper=true;g.tip('王老六：老李听见了，先别动！')
  }
  if(w.guard.state==='patrol')this.whisper=false
  const outside=g.z< -3.4
  const interested=outside&&(g.stage==='haul'||g.taken)
  const dest=this.fed?-3.26:interested?g.x:-2.65+.74*Math.sin(w.clock/95)
  this.catX+=Math.max(-.018,Math.min(.018,dest-this.catX))
  this.catZ=-4.73+.11*Math.sin(w.clock/41)
  if(!interested||this.fed||Math.abs(g.x-this.catX)>.92)return
  if(this.has('snack')){
   this.fed=true;g.sound('purr');g.memories.add(6);g.tip('橘猫叼走零食，松开了吊绳。');return
  }
  if(++this.catTime===1){g.sound('cat');g.tip('学长要扑过来了！先松绳，拿到餐就护好。')}
  if(this.catTime===105){
   if(g.taken&&!g.protect)g.damage(9,'橘猫抓了一下袋口')
   else if(g.stage==='haul'&&g.held){g.swing=Math.min(1,g.swing+.27);g.sound('scratch');g.tip('猫爪拨了绳，往左稳住！')}
   else {g.memories.add(6);g.tip('扑了个空！学长悻悻地走了。')}
   this.fed=true
  }
 }
}
if(typeof module!=='undefined')module.exports=DormItems
