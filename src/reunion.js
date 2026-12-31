class ReunionNight extends (typeof module==='undefined'?FloorNight:require('./floor')){
 constructor(random=Math.random){
   super(random)
   const W=typeof module==='undefined'?DormWorld:require('./world')
   const C=typeof module==='undefined'?CatGuide:require('./catGuide')
   this.seed=Math.floor(random()*4294967296)
   this.random=()=>((this.seed=(Math.imul(this.seed,1664525)+1013904223)>>>0)/4294967296)
   this.world=new W(this.random);this.guide=new C()
   this.reunion=true;this.phase='search'
   this.retries=this.peakExposure=this.hold=this.pet=this.gesture=this.drum=this.quietPass=0
   this.passes=[];this.lastNoise='走廊很静'
 }
 get stars(){return this.stage==='win'?1+Number(!this.warnings&&this.peakExposure<.5)+Number(!this.guide.scared&&!this.retries):0}
 get score(){return this.stars?1200+(this.stars-1)*500+250*this.quietPass+(this.photo?300:0):0}
 get ending(){return this.guide.scared?'一起回家':'一路轻轻'}
 get petTicks(){return this.role==='feast'?30:39}
 get gestureRange(){return this.role==='spark'?4.2:3.6}
 get roar(){return this.drum>0&&(this.drum-1)%480>=72&&(this.drum-1)%480<(this.guide.scared>=2?252:192)}
 get box(){return Math.hypot(this.x+1.18,this.z-4.02)<=1.2}
 get boxLit(){
   const w=this.world,c=this.guide
   return Boolean(w.exposure||w.sees(c.x,c.z)||w.sees(this.x,this.z))
 }
 get doorNear(){
   return Math.abs(this.x)<(this.phase==='home'?1.52:.94)&&Math.abs(this.z-3.5)<(this.phase==='home'&&this.z<=3.04?1.82:1.18)
 }
 // Keep the physical jambs. Steer an inward push from the box around the left post.
 navigate(){
   const x=this.axisX,z=this.axisZ
   if(this.phase==='home'&&this.z>=3.9&&this.doorNear&&z<-.15&&Math.abs(x)<.2&&Math.abs(this.x)>.61){
     this.axisX=-Math.sign(this.x)*Math.abs(z)*.89
     this.axisZ=z*.45
   }
   super.navigate()
   this.axisX=x;this.axisZ=z
 }
 doorAction(){
   const w=this.world
   if(w.doorTarget&&w.door<.75)return '推门中…'
   if(!w.doorTarget&&w.door>0)return '关门中…'
   if(this.phase==='home'&&this.z<=3.04&&!w.doorTarget)return '已关好'
   if(this.phase==='home'&&this.z>=3.9&&w.doorTarget)return '走进寝室'
   return w.doorTarget?'关门':'开门'
 }
 emit(label,x,z,n,id){
   this.lastNoise=label+(n<.16?' · 滚筒掩护':' · '+(303+Math.round(x/8))+' 门前')
   this.world.noise(x,z,n);this.sound(id)
 }
 action(){
   const c=this.guide
   if(this.phase==='home')return this.doorNear?this.doorAction():this.z<3.04?'回到门边':'靠近 303'
   if(this.phase==='guide'){
     if(this.z>=3.9&&this.box&&Math.hypot(c.x+1.18,c.z-4.02)<=1.2&&c.state!=='fear'&&!this.world.blocked(-1.18,4.02,c,.1))return '轻敲箱沿'
     if(this.doorNear&&this.z<3.9)return this.doorAction()
     if(c.distance(this)<=1.1&&!this.world.blocked(c.x,c.z,this))return '蹲下安抚'
     if(Math.abs(this.x-24)<1.45&&!this.memories.has(1))return '回敲一下'
     if(this.doorNear)return this.doorAction()
     return ''
   }
   if(this.doorNear)return this.doorAction()
   if(this.z<3.9)return '去门口'
   if(Math.abs(this.x+24)<1.45)return this.met?'摸摸名牌':'蹲下看猫'
   if(Math.abs(this.x+16)<1.45)return '看合影'
   if(Math.abs(this.x+8)<1.45)return '掀开晾衣布'
   return '循着爪印'
 }
 press(alt=false){
   if(!this.walkingStage)return super.press(alt)
   if(this.wait||this.done||this.held||this.pet)return
   const c=this.guide,w=this.world
   if(this.phase==='guide'&&!alt){this.held=true;this.hold=0;return}
   const a=this.action()
   if(a==='走进寝室')return this.tip('门已打开，朝寝室里走。')
   if(a==='关门'&&this.z>3.04&&this.z<3.9){
     this.closeInside=true;return this.tip('走过门槛就带上门。')
   }
   if(a==='开门'||a==='关门'){
     this.closeInside=false;w.toggleDoor();this.sound('door');return
   }
   if(a==='掀开晾衣布')return this.tip('布后面还有湿爪印，一直往左。')
   if(a==='看合影'){this.photo=true;this.sound('page');return this.tip('毕业合影最下面那排，有件印着 300 的系服。')}
   if(a==='蹲下看猫'){this.met=true;c.attention=20;this.gesture=48;this.sound('purr');return this.tip('学长一直在挠门。名字被撕掉了…')}
   if(a==='摸摸名牌'){
     if(w.exposure||Math.abs(w.guard.x+24)<7)return this.tip('钥匙太近，先去左侧柜后。')
     this.phase='guide';c.state='wait';this.sound('phone')
     this.message=true;this.snapshot();return
   }
   if(a==='蹲下安抚'){this.pet=this.petTicks;return}
   if(a==='回敲一下'){this.memories.add(1);this.sound('tap');return this.tip('306 回了一下。左边没再响。')}
   if(a==='轻敲箱沿'){
     if(this.boxLit)return this.tip('先等光移开。')
     this.landing={x:c.x,z:c.z}
     c.x=-1.18;c.z=4.02;c.state='box';this.phase='home';this.knock=55
     this.sound('boxNest');this.sound('tap');if(this.photo)this.memories.add(0)
     this.tip('旧衣服背面印着 300。回寝把门关好。')
   }
 }
 release(commit=true){
   if(this.held&&commit&&this.hold<27)this.guide.command(this,false)
   this.hold=0;this.held=false
   if(!commit)this.pet=0
 }
 snapshot(){
   const {random,sound,checkpoint,world,...state}=this
   const {random:unused,...floor}=world
   this.checkpoint=structuredClone({state,floor})
 }
 retry(){
   const {time,memories,checkpoint,retries,sound,random,tapCall}=this
   const {state,floor}=structuredClone(checkpoint)
   const world=Object.assign(Object.create(Object.getPrototypeOf(this.world)),floor,{random})
   const guide=Object.assign(Object.create(Object.getPrototypeOf(this.guide)),state.guide)
   for(const k of Object.keys(this))delete this[k]
   Object.assign(this,state,{world,guide,checkpoint,time,memories,sound,random,tapCall,retries:retries+1,message:false})
   this.steer(0,0)
 }
 step(){
   if(this.done)return
   const waiting=this.wait,w=this.world,c=this.guide
   if(this.region==='hall')this.idle=0
   super.step()
   if(waiting||this.done)return
   if(this.closeInside){
     if(this.z<=3.04&&w.doorTarget){w.toggleDoor();this.sound('door')}
     if(this.z<=3.04||this.z>=3.9)this.closeInside=false
   }
   w.step(this);this.peakExposure=Math.max(this.peakExposure,w.exposure)
   if(this.done)return
   if(this.time===1){this.sound('tap');this.tip('306　·　咚！　　　300　·　…')}
   if(this.gesture)this.gesture--
   if(this.phase==='search'){
     c.step(this)
     if(this.x>6&&!this.east){this.east=true;this.tip('304：湿爪印往左，去 300 看看。')}
     if(c.distance(this)<6&&this.time%155===0)this.sound('scratch')
     return
   }
   if(this.phase==='home'){
     c.step(this)
     if(this.knock&&[42,6].includes(--this.knock)){this.sound('tap');if(this.knock===6)this.tip(this.goodnight||'306 回敲了一下。回寝关门吧。')}
     if(this.knock===1)this.sound('purr')
     if(!this.knock&&this.z<=3.04&&!w.door&&!w.doorTarget){
       if(!c.calls)this.memories.add(2)
       this.memories.add(3);this.goto('win');this.sound('win')
     }
     return
   }
   if(this.x>=-12&&this.x<=-6){
     this.drum++
     if(this.drum%480===73)this.sound('drum')
   }else this.drum=0
   if(this.held&&++this.hold===27)c.command(this,true)
   if(this.walking||c.distance(this)>1.1)this.pet=0
   if(this.pet&&!--this.pet){c.state='follow';c.target=null;c.next=0;c.lit=0;c.nuzzle=35;this.sound('purr')}
   c.step(this)
   if(!this.demo&&c.x>=-20.2&&c.state==='follow'&&!c.target){
     this.demo=true;c.state='wait';this.sound('clip');this.tip('盆子晃了一下。你先走，再招手。')
   }
   for(const [i,x] of [-18.4,-10.4].entries()){
     if(!this.passes[i]&&Math.min(c.x,this.x)>x+.72){
       this.passes[i]=true
       if(!w.exposure&&!c.lit&&c.scared===(this.prevScare||0)&&!this.loud)this.quietPass++
       this.prevScare=c.scared;this.loud=false
     }
   }
 }
 floorUI(){
   if(!this.walkingStage)return
   const c=this.guide,a=this.action(),guide=this.phase==='guide',home=this.phase==='home'
   const d=c.distance(this),w=this.world
   const blocked=w.blocked(c.x,c.z,this)
   const status={wait:'等候',follow:'跟随',fear:'受惊',box:'入箱',door:'等门'}[c.state]
   // Keep the cat as the target when separated or frightened, even at the door.
   const nearBox=guide&&Math.hypot(this.x+1.18,this.z-4.02)<4.8
   const knock=a==='轻敲箱沿',lit=knock&&this.boxLit
   const nest=nearBox&&!this.pet&&c.state!=='fear'&&(knock||(!blocked&&d<this.gestureRange&&c.state==='follow'))
   const hint=home?(this.z<=3.04?(w.doorTarget?'轻轻把门带上':'嘘，学长睡了。'):w.doorTarget?'朝寝室里走 · 跨过门槛再关门':'纸箱右边就是 303'):!guide?(this.z<3.9?'床梯左侧 · 推开 303':'往左找 300 · 留意手电'):
    this.pet?'轻轻摸摸…':c.state==='fear'?'避开光束，靠近安抚':lit?'等手电移开':knock?'轻敲箱沿，让它安心睡':nearBox&&this.z<3.9?'先回门外接学长':nearBox&&d>=this.gestureRange?'回头接学长':nearBox&&!blocked?(c.state==='wait'?'招手，让它跟过来':this.box?'等它靠近箱沿':'带它到门左的纸箱'):
    this.roar?'滚筒轰鸣 · 轻唤有掩护':this.drum&&this.drum<=72?'滚筒在晃，等它响起来…':d>7?'走近学长再招手':blocked?'柜子挡住了手势 · 长按轻唤':'轻点手势 · 长按轻唤 · 慢走等它跟上'
   const x=home||!guide&&this.doorNear?0:guide?c.x:this.region==='hall'?-24:0
   return {nest,knock,lit,title:home?'晚安，学长':knock?(lit?'先避光':'轻敲箱沿'):guide?'带学长回纸箱':'谁看见学长了？',hint,
     primary:guide?(this.held?'轻唤…':blocked?'手势受阻':c.state==='follow'?'留下':'招手'):a,
     secondary:guide?a:'',readout:w.caughtSight?'快避光！':w.hidden?'掩体后':'巡逻中',meter:w.exposure,
     detail:guide?status+' '+(c.x<this.x?'◀ ':'▶ ')+d.toFixed(1)+' m':'三层 · '+(303+Math.round(this.x/8)),
     point:nest?[-1.18,.55,4.02]:[x,1,guide?c.z:x?4:3.5],pointLabel:nest?(lit?'等一下':knock?'轻敲':'旧纸箱'):guide?'学长 · '+status:x?'300':'303'}
 }
}
if(typeof module!=='undefined')module.exports=ReunionNight
