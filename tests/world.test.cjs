const test=require('node:test'),assert=require('node:assert/strict')
const DormWorld=require('../src/world')
const setup=()=>[new DormWorld(()=>.4),{x:0,z:2.8,sound(){},tip(){},fail(reason){this.reason=reason}}]
const run=(w,g,n)=>{while(n--&&!g.reason)w.step(g)}
test('Continuous floor plan, doorway cannot crush or teleport the player',()=>{
 const [w,g]=setup()
 w.move(g,0,3);assert.ok(g.z<=3.04)
 w.toggleDoor();run(w,g,74);w.move(g,0,.5)
 w.toggleDoor();run(w,g,96);assert.equal(w.door,1)
 w.move(g,0,.5);run(w,g,80);assert.equal(w.door,0)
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
 assert.deepEqual([...states],['listen','inspect','search','patrol'])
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
 g.z=2;run(w,g,250);assert.equal(w.light,0)
})
test('304 interaction is local, transient, and cannot be farmed',()=>{
 const [w,g]=setup()
 w.visitAfter=1;g.x=4.5;g.z=4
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
