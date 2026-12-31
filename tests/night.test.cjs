const test=require('node:test'), assert=require('node:assert/strict')
const Night=require('../src/game')
const ticks=(g,n,mic)=>{for(let i=0;i<n;i++)g.step(mic)}
const ready=g=>ticks(g,g.wait)
const until=(g,fn)=>{for(let i=0;i<1300;i++){if(fn())return;g.step()}assert.fail('timeout '+g.stage)}
function hold(g,n){
  ready(g);g.press();ticks(g,n);g.release()
}
function journey({open=false,gift=false,feed=false,error=false}={}){
 const g=new Night(()=>.6)
 for(let i=0;i<3;i++){
   if(error&&i===0){ticks(g,125);g.press();ticks(g,48+150);continue}
   until(g,()=>g.beat===37)
   g.press();ticks(g,48)
 }
 assert.equal(g.stage,'walk')
 ready(g);g.steer(-1,0,true);ticks(g,40);g.steer(0,-1,true);ticks(g,200);g.steer(0,0);g.press()
 assert.equal(g.stage,'tear')
 ready(g);until(g,()=>g.snoring&&g.beat<50)
 hold(g,4);hold(g,5)
 assert.equal(g.stage,'water')
 hold(g,215)
 assert.equal(g.stage,'window')
 ready(g);g.press(open)
 assert.equal(g.stage,'cool')
 hold(g,190)
 assert.equal(g.stage,'calm')
 hold(g,110)
 assert.equal(g.stage,'cool')
 hold(g,open?174:212)
 assert.ok(g.temp<=58)
 g.press()
 if(open){assert.equal(g.stage,'cat');ready(g);if(feed)g.press();else ticks(g,g.catTime)}
 assert.equal(g.stage,'eat')
 for(let n=0;n<3;n++){ready(g);until(g,()=>g.beat===45);hold(g,9)}
 assert.equal(g.stage,'friend')
 ready(g)
 if(gift)g.press()
 if(g.stage==='friend')ticks(g,150)
 for(let n=0;n<2;n++){ready(g);until(g,()=>g.beat===45);hold(g,9)}
 assert.equal(g.stage,'crush')
 ready(g);ticks(g,49);hold(g,120)
 assert.equal(g.stage,'return')
 ready(g);g.steer(0,1,true);ticks(g,200);g.steer(1,0,true);ticks(g,40);g.steer(0,0);g.press()
 assert.equal(g.stage,'climb')
 ready(g);until(g,()=>g.beat===36);g.steer(0,-1);ticks(g,145);g.steer(0,0)
 assert.equal(g.stage,'lights')
 ready(g);g.press();ticks(g,366)
 assert.equal(g.stage,'win')
 return g
}
test('all endings and mutually exclusive sausage choices',()=>{
 const g=journey()
 assert.equal(g.stars,3);assert.equal(g.ending,'幽灵传人')
 assert.equal(journey({gift:true}).ending,'共犯同盟')
 assert.equal(journey({open:true,gift:true}).ending,'共犯同盟')
 assert.equal(journey({open:true,gift:true,feed:true}).ally,false)
 assert.equal(journey({error:true}).ending,'暗影食神')
 g.time=6300;g.perfect=true
 assert.equal(g.score,1650)
})
test('contact frame, quiet recovery and consecutive errors',()=>{
 const g=new Night(()=>.6)
 g.press();ticks(g,18);assert.equal(g.alert[2],0)
 g.step();assert.equal(g.alert[2],64)
 ticks(g,29+150);assert.equal(g.alert[2],45)
 g.press();ticks(g,48);assert.equal(g.stage,'fail')
 const b=new Night(()=>.6);ticks(b,35);b.press();ticks(b,19)
 assert.equal(+b.alert[2].toFixed(1),12.8)
})
test('cover boundaries, repeated quick rip, cancelled input',()=>{
 for(const [beat,truck,n] of [[35,0,75.6],[36,0,15.12],[113,0,15.12],[114,0,75.6],[70,5,3.78]]){
   const g=new Night(()=>.6);g.goto('tear');g.beat=beat;g.truck=truck
   g.press();g.release(false);assert.equal(g.count,0)
   g.press();g.release();assert.equal(+g.alert[0].toFixed(2),n)
 }
 const g=new Night(()=>.6);g.goto('tear');g.beat=140
 hold(g,1);hold(g,2)
 assert.equal(g.stage,'fail');assert.equal(g.culprit,0)
})
test('temperature threshold, interruption, scent, loudness hysteresis',()=>{
 const g=new Night(()=>.6);g.goto('cool')
 ticks(g,184,16);assert.equal(g.stage,'cool')
 g.step(16);assert.equal(g.stage,'calm')
 hold(g,108);ready(g)
 ticks(g,185,16);assert.ok(g.temp<=58)
 const b=new Night(()=>.6);b.goto('cool')
 ticks(b,23,24);b.step(0);ticks(b,23,24)
 assert.equal(b.stage,'cool')
 b.step(24);assert.equal(b.stage,'fail')
 const smell=new Night(()=>.6);smell.goto('cool');ticks(smell,600)
 assert.equal(+smell.peak.toFixed(1),55)
})
test('light detection and fail precedence at last frame',()=>{
 const g=new Night(()=>.6);g.goto('lights');ticks(g,120);assert.equal(g.stage,'fail')
 const b=new Night(()=>.6);b.goto('sweep');ticks(b,156);ticks(b,24,12)
 assert.equal(b.stage,'fail');assert.equal(b.score,0)
})
test('scene data, poses and camera have finite coordinates',()=>{
 const E=require('../src/engine'),{pose,viewFor}=require('../src/pose')
 const m=E.build(require('../src/dorm'))
 assert.ok(m.vertices.every(Number.isFinite))
 assert.ok(m.indices.every(i=>i<m.vertices.length/11))
 assert.ok(m.indices.length/3 <110000)
 for(const stage of ['title','stairs','tear','water','window','cool','calm','cat','eat','friend','crush','climb','lights','sweep']){
   const g=new Night(()=>.6);g.goto(stage)
   const d={pivot:new Float32Array(84*4),shift:new Float32Array(84*4),event:new Float32Array(4)}
   pose(d,stage==='title'?null:g,1)
   assert.ok(Object.values(d).every(a=>a.every(Number.isFinite)))
   for(const ratio of [1.33,1.78,2.18])assert.ok(E.camera(viewFor(stage,ratio),ratio).every(Number.isFinite))
 }
})
test('delivery rig tracks the flashlight, door, rope and chapter reset',()=>{
 const E=require('../src/engine'),{pose,viewFor}=require('../src/pose')
 const g=new (require('../src/delivery'))(()=>.6)
 const d={pivot:new Float32Array(84*4),shift:new Float32Array(84*4),event:new Float32Array(4),patrol:new Float32Array(4),sight:new Float32Array(4)}
 g.world.door=1
 g.world.visitor=.82
 g.swing=.59;g.haulFrames=230;g.route='basket'
 for(const stage of ['stairs','walk','signal','haul','return','climb','lights','sweep']){
   g.stage=stage
   pose(d,g,3)
   assert.ok(Object.values(d).every(v=>v.every(Number.isFinite)))
   assert.equal(d.sight[3],1)
   assert.ok(d.shift[53*4+3]>0)
   assert.ok(d.shift[68*4+1]>1.4)
   if(stage==='haul'){
     assert.ok(Math.abs(d.shift[49*4]-g.swing)<.001)
     assert.equal(d.shift[48*4+3],1)
     assert.ok(Math.abs(d.patrol[0]-g.world.guard.x)<.001)
   }
   for(const aspect of [1.33,1.78,2.18]){
     const view=E.camera(viewFor(stage,aspect,g),aspect)
     for(const x of [-5.5,5.5])for(const z of [-5.05,5.65]){
       const [left,top]=E.project(view,x,0,z)
       assert.ok(left>0&&left<100&&top>0&&top<100)
     }
   }
 }
 pose(d,null,0)
 assert.equal(d.sight[0],0)
 assert.equal(d.shift[55*4+3],0)
 assert.equal(d.shift[54*4+3],1)
})
test('gallery rail, indexed bay culling, seven lamps and ambient guard stay in sync',()=>{
 const E=require('../src/engine'),{pose,viewFor}=require('../src/pose')
 const mesh=E.build(require('../src/dorm'))
 assert.equal(mesh.ranges.reduce((sum,r)=>sum+r.count,0),mesh.indices.length)
 for(const [i,r] of mesh.ranges.entries()){
   assert.equal(r.start,i?mesh.ranges[i-1].start+mesh.ranges[i-1].count:0)
   assert.equal(r.count%3,0)
 }
 const g=new (require('../src/delivery'))(()=>.6)
 g.stage='walk'
 for(const aspect of [1.33,1.78,2.18])for(const x of [-29,-24,-16,-8,0,8,16,24,29]){
   g.x=x;g.z=3.91
   const m=E.camera(viewFor(g.stage,aspect,g),aspect)
   const [left,top]=E.project(m,x,1,g.z)
   assert.ok(left>42&&left<58&&top>30&&top<67)
   const active=E.visibleRanges(mesh,m)
   assert.ok(active.some(r=>r.slot===g.world.section(x)+2))
   assert.ok(active.every(r=>r.slot!==(x>=0?2:8)))
   if(Math.abs(x)>25){
     assert.ok(active.every(r=>r.slot!==1))
     assert.ok(active.reduce((sum,r)=>sum+r.count,0)<mesh.indices.length*.35)
   }
 }
 const d={pivot:new Float32Array(84*4),shift:new Float32Array(84*4),event:new Float32Array(4),
   patrol:new Float32Array(4),sight:new Float32Array(4),hallL:new Float32Array(4),hallR:new Float32Array(4)}
 const first=new Night(()=>.6)
 first.world=g.world
 first.world.lights=[0,1,0,0,1,1,0]
 pose(d,first,1)
 assert.deepEqual([...d.hallL,...d.hallR],[0,1,0,0,1,1,0,0])
 assert.equal(d.shift[29*4+3],1)
 assert.equal(d.shift[55*4+3],0)
 for(let i=74;i<=80;i++)assert.equal(d.shift[i*4+3],1)
 g.visiting=305;g.greeting=35
 pose(d,g,1)
 assert.equal(d.shift[57*4],16)
 assert.equal(d.shift[82*4],16)
 pose(d,null,0)
 assert.equal(d.shift[77*4+3],0)
 assert.equal(d.sight[0],0)
})
test('HTTP handler only serves game files and blocks traversal',async()=>{
 const {serve}=await import('../tools/server.mjs')
 for(const [url,code] of [['/',200],['/src/dorm.js',200],['/README.md',404],['/src/../package.json',404]]){
   await serve({url},{writeHead(n){assert.equal(n,code);return this},end(){}})
 }
})
test('late microphone authorization is released after cancellation',async()=>{
 const vm=require('node:vm')
 const fs=require('node:fs')
 let resolveMedia,stopped=0
 const context={navigator:{mediaDevices:{getUserMedia:()=>new Promise(r=>resolveMedia=r)}},setTimeout:()=>0}
 const S=vm.runInNewContext(fs.readFileSync('src/sound.js','utf8')+'\nSound',context)
 const s=new S()
 s.start=()=>{};s.ctx={}
 const pending=s.calibrate(()=>{},()=>{})
 s.stopMic()
 resolveMedia({getTracks:()=>[{stop(){stopped++}}]})
 assert.equal(await pending,false)
 assert.equal(stopped,1)
})
test('same input sequence in mic / manual, including calming',()=>{
 for(const mic of [false,true]){
   const g=new Night(()=>.6)
   g.goto('cool')
   if(!mic)g.press()
   ticks(g,185,mic?10:0)
   assert.equal(g.stage,'calm')
   hold(g,108)
   ready(g)
   if(!mic)g.press()
   ticks(g,185,mic?10:0)
   g.release()
   g.press()
   assert.equal(g.stage,'eat')
 }
})
test('manual ladder stops immediately and reverses, diagonal movement is normalized',()=>{
 const g=new Night()
 g.steer(0,1);ticks(g,12);g.steer(0,0);ticks(g,20)
 assert.equal(g.ladder,.25)
 g.steer(0,-1);ticks(g,14);assert.equal(g.ladder,0)
 g.goto('walk');g.press();assert.equal(g.stage,'walk')
 g.steer(-1,-1);const {x,z}=g;g.step()
 assert.ok(Math.abs(Math.hypot(g.x-x,g.z-z)-2.28/60)<1e-8)
 g.x=-.3;g.z=0;g.steer(0,-1);ticks(g,40)
 assert.ok(g.z>=-.25)
})
test('soft footsteps are quieter on the same path',()=>{
 const noise=soft=>{
   const g=new Night()
   g.goto('walk');g.x=.8;g.z=1.5
   g.beat=140;g.steer(0,-1,soft)
   until(g,()=>g.log.length)
   return g.alert[2]
 }
 assert.ok(noise(true)<noise(false))
})
test('random windows, water targets and cat behavior are bounded and signalled',()=>{
 const a=new Night(()=>0),b=new Night(()=>.999)
 assert.deepEqual([a.stop,b.stop,a.period,b.period],[91,129,228,312])
 assert.deepEqual([a.waterTarget,b.waterTarget],[76,83])
 for(const g of [a,b]){
   g.goto('cat');ticks(g,90)
   assert.equal(g.alert[0],g.pounce?25:0)
 }
})
test('orbit limits, anchored zoom, camera persistence and reset',()=>{
 const {Orbit,viewFor}=require('../src/pose')
 const E=require('../src/engine')
 const orbit=new Orbit()
 const view=viewFor('walk',16/9)
 for(const stage of ['cool','cat','sweep','lights','climb'])assert.deepEqual(viewFor(stage,16/9),view)
 orbit.rotate(-99,-99)
 assert.ok(view[3]+orbit.yaw>=-Math.PI/2&&view[4]+orbit.pitch>=0)
 orbit.rotate(99,99)
 assert.ok(view[3]+orbit.yaw<=Math.PI/2&&view[4]+orbit.pitch<=Math.PI/2)
 orbit.reset()
 const m=E.camera(view,16/9)
 const [x,y]=E.project(m,0,1.4,-2)
 orbit.zoom(20,x/50-1,1-y/50)
 const [a,b]=E.project(orbit.apply(m),0,1.4,-2)
 assert.ok(Math.abs(a-x)+Math.abs(b-y)<.001)
 assert.equal(orbit.scale,4)
 orbit.zoom(.01);assert.equal(orbit.scale,1);assert.equal(orbit.x,0)
})
test('side trip to the left windowsill lets the player keep the sausage',()=>{
 const g=new Night(()=>.2)
 assert.ok(g.pounce)
 g.goto('walk')
 g.press(true)
 assert.equal(g.mint,false)
 g.steer(-1,0,true);ticks(g,183)
 g.steer(0,-1,true);ticks(g,190)
 assert.ok(g.byMint)
 g.press(true)
 assert.equal(g.stage,'walk')
 assert.ok(g.mint)
 assert.equal(g.pounce,false)
 g.goto('cat');ticks(g,g.catTime)
 assert.equal(g.stage,'eat')
 assert.equal(g.food,true)
 assert.equal(g.memories.has(5),false)
 assert.equal(g.log.some(line=>line.includes('猫扒窗')),false)
})
test('story portraits distinguish outcomes, including the two sausage recipients',()=>{
 const cat=journey({open:true,feed:true})
 const friend=journey({gift:true})
 for(const g of [cat,friend]){
   assert.ok(g.memories.has(1))
   assert.ok(g.memories.has(2))
   assert.ok(g.memories.has(4))
 }
 assert.ok(cat.memories.has(5)&&!cat.memories.has(3))
 assert.ok(friend.memories.has(3)&&!friend.memories.has(5))
})
test('missed timing does not collect the corresponding story',()=>{
 const g=new Night(()=>.6)
 g.goto('tear')
 hold(g,2);ready(g);g.beat=42;hold(g,2)
 assert.equal(g.memories.has(1),false)
 g.goto('calm');ticks(g,180)
 assert.equal(g.memories.has(2),false)
 for(const temp of [57,49,50,56]){
   const tasting=new Night();tasting.calm=true
   tasting.goto('cool');tasting.temp=temp;tasting.press()
   assert.equal(tasting.memories.has(0),temp>=50&&temp<=56)
 }
})
