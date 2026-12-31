const test=require('node:test'),assert=require('node:assert/strict')
const Reunion=require('../src/reunion'),Progress=require('../src/progress')
function meet(seed=.6){
 const g=new Reunion(()=>seed)
 g.goto('walk');g.x=-24;g.z=3.96
 g.press();g.press();assert.equal(g.phase,'guide')
 return g
}
function step(g,n){while(n--)g.step()}
test('100 seeds, hand signals only: wall lane, both transfers, box and door',()=>{
 for(let seed=0;seed<100;seed++){
   const g=meet(seed/100),c=g.guide
   // Isolate navigation from patrol. Exposure is tested separately below.
   g.world.sees=()=>false
   g.photo=true
   g.steer(1,0,true)
   for(let i=0;i<940&&g.x< -1.18;i++){
     if(c.state==='wait'){g.press();g.release()}
     g.step()
     assert.ok(c.z>=3.9&&c.z<=5.65&&!g.world.blocked(c.x,c.z,c,.1))
   }
   g.steer(0,0);step(g,65)
   assert.equal(g.quietPass,2)
   g.press(true)
   assert.equal(c.state,'box')
   g.steer(1,0,true);step(g,42);g.steer(0,0)
   g.press();step(g,75);g.steer(0,-1,true);step(g,42);g.steer(0,0)
   assert.ok(g.z<=3.04)
   g.press();step(g,75)
   assert.equal(g.stage,'win');assert.equal(g.score,3000)
   assert.deepEqual([...g.memories],[0,2,3])
   assert.equal(g.world.clock,g.time)
 }
})
test('blocked gesture, threshold, cooldown, sound masking and path around cabinet',()=>{
 for(const masked of [true,false]){
   const g=meet(),c=g.guide,w=g.world
   w.patrol=()=>{};w.guard.x=-5;w.guard.range=0
   g.x=-8.6;g.z=5.15;c.x=-12.1
   g.press();g.release();assert.equal(c.state,'wait')
   g.drum=masked?80:0
   g.press();step(g,26);assert.equal(c.calls,0)
   g.step();g.release();assert.equal(c.calls,1);assert.equal(c.state,'follow')
   assert.equal(w.investigated,!masked);assert.equal(w.light,masked?0:1)
   if(!masked)assert.equal(w.guard.targetX,g.x)
   for(let i=0;i<145;i++){
     g.step()
     assert.ok(!w.covers.some(o=>Math.abs(c.x-o.x)<o.w+.1&&Math.abs(c.z-o.z)<o.d+.1))
   }
   assert.ok(c.distance(g)<.15)
 }
})
test('separate exposure, retry restores a stable checkpoint without rolling time back',()=>{
 const g=meet(),w=g.world,c=g.guide
 g.x=-23
 w.sees=x=>x!==g.x
 step(g,32);assert.equal(c.scared,0);g.step();assert.equal(c.scared,1)
 assert.equal(w.exposure,0)
 w.sees=x=>x===g.x
 step(g,71);assert.equal(g.done,false);g.step();assert.equal(g.stage,'fail')
 g.memories.add(1);g.retry()
 assert.equal(g.world.clock,0);assert.equal(g.time,105);assert.equal(g.guide.state,'wait')
 assert.ok(g.memories.has(1));assert.equal(g.retries,1)
 const p=new Progress(require('../src/chapters')([]))
 const [a,b,e]=p.entries
 assert.equal(p.available(e),false)
 p.finish(b,{stage:'win',score:1500,stars:1,time:888})
 assert.ok(p.available(e));g.goto('win');p.finish(e,g)
 assert.equal(e.fastest,0);assert.equal(p.finish(e,g),0)
})
test('cancelled input and out of range calls are silent; moving cancels petting',()=>{
 const g=meet()
 g.press();step(g,26);g.release(false)
 assert.equal(g.guide.state,'wait')
 g.press(true);g.steer(1,0);g.step();assert.equal(g.pet,0)
 g.x=24;g.steer(0,0);g.press();step(g,30);g.release()
 assert.equal(g.guide.calls,0);assert.equal(g.guide.cool,0)
 g.press(true);assert.ok(g.memories.has(1))
})
function patrolRoute(n){
 const g=new Reunion(()=>n/100)
 function move(x,z,frames){
   g.steer(x,z,true)
   for(let i=0;i<frames;i++){
     if(g.done)return
     g.step()
     if(g.demo&&g.guide.state==='wait'&&g.guide.distance(g)<3){g.press();g.release()}
   }
   g.steer(0,0)
 }
 for(let i=0;i<3;i++){
   while(!g.done&&g.time<1400&&g.beat!==37)g.step()
   g.press();move(0,0,48)
 }
 move(0,0,12);move(-1,0,75);g.press()
 move(0,0,75);move(0,1,73);move(-1,0,867)
 for(let j=0;j<2400&&!g.done&&g.phase==='search';j++){g.press();g.step()}
 if(g.phase==='guide'){
   g.press();g.release();move(1,0,825);move(0,0,65);g.press(true)
   move(1,0,42);move(0,-1,45);g.press();move(0,0,85)
 }
 return g
}
test('full run with real patrol, from ladder to final knock, no microphone',()=>{
 const g=patrolRoute(3)
 assert.equal(g.stage,'win')
 assert.equal(g.guide.calls,0)
 assert.equal(g.score,2700)
 assert.equal(g.world.clock,g.time)
 assert.equal(g.world.door,0)
})
test('box to dorm: repeated presses cannot reverse the door and threshold closure waits for clearance',()=>{
 for(const soft of [true,false]){
   const g=meet()
   g.phase='home';g.guide.state='box'
   g.x=-1.18;g.z=4.02
   assert.equal(g.action(),'开门')
   g.press();step(g,12);g.press();step(g,26);g.press()
   assert.equal(g.world.door,1)
   assert.equal(g.world.doorTarget,1)
   g.steer(0,-1,soft)
   for(let i=0;i<90&&g.z>3.6;i++)g.step()
   assert.ok(g.z<3.9&&g.z>3.04)
   g.press();g.steer(0,0);step(g,12)
   assert.equal(g.world.door,1)
   g.steer(0,-1,soft);step(g,33);g.steer(0,0);step(g,45)
   assert.equal(g.stage,'win')
   assert.equal(g.world.door,0)
 }
})
test('the cat turns to the crouching player before the nameplate, calming does not slide it',()=>{
 const g=new Reunion(()=>.3)
 g.goto('walk');g.x=-23.2;g.z=4
 g.press();step(g,32)
 assert.ok(Math.abs(g.guide.yaw-Math.PI/2)<.2)
 g.press();g.press(true);step(g,39)
 assert.equal(g.guide.x,-24)
 assert.equal(g.guide.state,'follow')
 assert.ok(g.guide.nuzzle)
})
test('the wall separates the cat interaction from the indoor door control',()=>{
 const g=meet()
 g.x=0;g.z=3;g.guide.x=0;g.guide.z=4
 assert.equal(g.action(),'开门')
 g.press(true);step(g,36)
 assert.equal(g.world.door,1)
 assert.equal(g.action(),'关门')
})
test('desk, balcony and chapter props survive room switches',()=>{
 const {pose}=require('../src/pose')
 const d={shift:new Float32Array(88*4),pivot:new Float32Array(88*4),event:new Float32Array(4)}
 const visible=id=>d.shift[id*4+3]>0
 const delivery=new (require('../src/delivery'))()
 const reunion=new Reunion()
 for(const g of [delivery,reunion,null,reunion,delivery]){
   pose(d,g,4)
   assert.equal(visible(55),!!g,'shared deck and desk')
   assert.equal(visible(54),!g,'closed window only in lobby')
   assert.equal(visible(69),true)
   assert.equal(visible(52),!!g)
   assert.equal(visible(83),g===reunion)
   assert.equal(visible(87),g===delivery)
   assert.equal(visible(59),g===delivery)
 }
})
test('At 303 the marker follows the cat until safe to settle, then returns to the door',()=>{
 const g=meet(),c=g.guide
 g.x=-1.18;g.z=4.1
 assert.equal(g.floorUI().nest,false)
 c.x=-1.55;c.z=4.1;c.state='fear'
 assert.equal(g.floorUI().nest,false)
 assert.equal(g.floorUI().secondary,'蹲下安抚')
 c.state='follow';g.world.sees=()=>true
 assert.equal(g.floorUI().lit,true)
 g.press(true);assert.equal(g.phase,'guide')
 g.world.sees=()=>false
 assert.equal(g.floorUI().knock,true)
 assert.deepEqual(g.floorUI().point,[-1.18,.55,4.02])
 g.press(true);assert.equal(g.phase,'home')
 assert.equal(g.floorUI().pointLabel,'303')
})
