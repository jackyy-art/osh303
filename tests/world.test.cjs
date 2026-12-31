const test=require('node:test'),assert=require('node:assert/strict')
const DormWorld=require('../src/world')
const setup=()=>[new DormWorld(()=>.4),{x:0,z:2.8,sound(){},tip(){},fail(reason){this.reason=reason}}]
const run=(w,g,n)=>{while(n--&&!g.reason)w.step(g)}
test('Continuous floor plan, doorway cannot crush or teleport the player',()=>{
 const [w,g]=setup()
 // Isolate the hinge from patrol detection while standing in the open door.
 w.guard.x=24
 w.move(g,0,3);assert.ok(g.z<=3.04)
 w.toggleDoor();run(w,g,74);w.move(g,0,.5)
 w.toggleDoor();run(w,g,96);assert.equal(w.door,1);assert.ok(w.doorHeld)
 w.move(g,0,.5);run(w,g,80);assert.equal(w.door,0);assert.ok(!w.doorHeld&&!g.reason)
 assert.equal(w.zone(g.x,g.z),'hall')
 w.move(g,0,-8);assert.ok(g.z>=3.9)
 w.toggleDoor(true);w.move(g,0,-2);w.move(g,1.4,0);w.move(g,0,-8)
 assert.equal(w.zone(g.x,g.z),'balcony')
 w.move(g,-1.4,0);w.move(g,0,8);assert.ok(g.z<=-3.5)
})
test('Light can recover; patrol investigates a sound and then resumes',()=>{
 const [w,g]=setup(),states=new Set()
 w.noise(1,5.2,1);assert.equal(w.light,1)
 for(let i=0;i<600;i++){states.add(w.guard.state);w.step(g)}
 assert.deepEqual([...states],['listen','inspect','search','patrol','observe'])
 assert.equal(w.light,0);assert.equal(g.reason,undefined)
})
test('Cabinet and closed door interrupt sight, not just movement',()=>{
 const [w]=setup()
 Object.assign(w.guard,{x:2.35,angle:Math.PI})
 assert.equal(w.sees(2.35,3.93),false)
 assert.equal(w.sees(2.35,4.9),true)
 assert.equal(w.valid(2.35,4.4),false)
 assert.equal(w.valid(2.35,3.92),true)
 w.guard.x=0
 assert.equal(w.sees(0,2.9),false);w.toggleDoor(true);assert.equal(w.sees(0,2.9),true)
})
test('Short exposure can be broken, sustained exposure fails',()=>{
 const [w,g]=setup()
 Object.assign(w.guard,{x:0,state:'listen',timer:210,targetX:0,targetZ:4})
 g.z=4;run(w,g,42);assert.ok(w.exposure>.5&&!g.reason)
 g.x=2.35;run(w,g,32);assert.equal(w.exposure,0);assert.equal(w.escaped,true)
 g.x=0;run(w,g,72);assert.match(g.reason,/手电/)
})
test('Sneaking avoids the bottle, running trips it once',()=>{
 const [w,g]=setup();Object.assign(g,{x:1.1,z:5.2,soft:true,walking:true})
 w.step(g);assert.equal(w.light,0)
 g.soft=false;w.step(g);assert.equal(w.kicked,true);assert.equal(w.light,1)
 g.z=2;run(w,g,550);assert.equal(w.light,0)
})
test('304 interaction is local, transient, and cannot be farmed',()=>{
 const [w,g]=setup()
 w.visitAfter=1;g.x=7.5;g.z=4
 w.step(g)
 assert.ok(w.visitor>0&&w.metVisitor)
 assert.equal(w.guard.targetX,-3.8)
 run(w,g,310)
 assert.equal(w.visitor,0)
 assert.equal(w.metVisitor,true)
})
test('A near-wall approach slides behind the cart without crossing its body',()=>{
 const [w,g]=setup()
 g.x=1;g.z=4.16
 for(let i=0;i<120;i++){w.move(g,.024,0);assert.ok(w.valid(g.x,g.z))}
 assert.ok(g.x>3.2&&g.z<4)
})
test('Both long hall lanes reach seven doors and stairs, with solid covers between',()=>{
 const [w,g]=setup()
 for(const z of [3.93,5.2]){
   g.x=-29;g.z=z
   for(let room=300;room<=306;room++){
     w.move(g,(room-303)*8-g.x,0)
     assert.ok(Math.abs(g.x-(room-303)*8)<1e-8)
     assert.equal(w.section(g.x),room-300)
   }
   w.move(g,10,0);assert.ok(g.x>28.9&&g.x<=29)
   w.move(g,-60,0);assert.ok(g.x< -28.9&&g.x>=-29)
 }
 for(const c of w.covers)assert.equal(w.valid(c.x,c.z),false)
 assert.ok(w.valid(12.9,4.8))
})
test('Ambient circuit crosses every sector, checks 303 repeatedly and lights both stairwells',()=>{
 const [w]=setup(),seen=new Set(),lit=new Set()
 let stops=0,previous=''
 for(let i=0;i<6000;i++){
   w.ambientStep()
   const h=w.guard
   assert.ok(Math.abs(h.x)<=28.401)
   if(h.state==='observe'){
     seen.add(h.x)
     if(previous!=='observe'&&h.x===0)stops++
   }
   previous=h.state
   w.lights.forEach((l,i)=>{if(l>0)lit.add(i)})
 }
 assert.ok(seen.has(-28.4)&&seen.has(28.4)&&stops>=2)
 assert.equal(lit.size,7)
 assert.equal(w.caughtSight,false)
 assert.equal(w.exposure,0)
})
test('Remote lamps do not wake the guard or illuminate unrelated sections',()=>{
 const [w]=setup()
 w.noise(23,4.1,.83)
 assert.equal(w.lightAt(24),1)
 assert.equal(w.lightAt(0),0)
 assert.equal(w.guard.state,'patrol')
 for(let n=0;n<240;n++)w.ambientStep()
 assert.equal(w.lightAt(24),0)
 w.noise(-23,4,.24)
 assert.equal(w.lightAt(-24),1)
 assert.equal(w.lightAt(-16),0)
})
test('Far corridor incident is local and fires once per room',()=>{
 const [w,g]=setup(),events=[]
 Object.assign(g,{x:-24,z:3.93,sound:id=>events.push(id)})
 run(w,g,10)
 assert.deepEqual(events,['slipper'])
 assert.equal(w.lightAt(-24),1)
 assert.equal(w.guard.state,'patrol')
})
test('The door aperture opens from the handle side before it admits a walker',()=>{
 const [w]=setup()
 Object.assign(w.guard,{x:0,angle:Math.PI})
 w.door=.4
 assert.equal(w.sees(.54,2.9),true)
 assert.equal(w.sees(-.54,2.9),false)
 assert.equal(w.valid(.54,3.3),false)
 w.door=0
 assert.equal(w.sees(.54,2.9),false)
})
test('Patrol notices an open 303 from either approach and catches an exposed player inside',()=>{
 for(const dir of [-1,1]){
   const [w,g]=setup()
   Object.assign(w.guard,{x:-dir*3,dir})
   g.z=.35;w.door=w.doorTarget=1
   run(w,g,30);assert.ok(w.checkingDoor&&!g.reason)
   run(w,g,75);assert.ok(w.exposure>0&&w.exposure<1)
   assert.equal(w.guard.x,0);assert.equal(w.guard.walking,false)
   run(w,g,80);assert.match(g.reason,/303/)
 }
})
test('Closing in time or stepping off the sightline breaks inspection without trapping the guard',()=>{
 for(const close of [true,false]){
   const [w,g]=setup()
   w.door=w.doorTarget=1;w.guard.x=0;g.z=2.82
   run(w,g,22);assert.ok(w.caughtSight&&w.checkingDoor)
   if(close)w.toggleDoor()
   else g.x=1.48
   run(w,g,260)
   assert.equal(g.reason,undefined);assert.ok(w.escaped&&!w.checkingDoor)
   assert.ok(Math.abs(w.guard.x)>3)
 }
})
test('An empty doorway draws investigation but does not expose a player on the balcony',()=>{
 const [w,g]=setup()
 g.z=-4.55;w.door=w.doorTarget=1
 run(w,g,90);assert.ok(w.checkingDoor)
 run(w,g,325);assert.ok(!w.checkingDoor&&!g.reason&&!w.exposure)
})
