const test=require('node:test'),assert=require('node:assert/strict')
const Items=require('../src/items'),Night=require('../src/game'),World=require('../src/world')
function setup(){
 const g=new Night(()=>.3);g.goto('walk');g.world=new World(()=>.3);g.items=new Items(g);return g
}
test('physical pickups require proximity and reset on restart',()=>{
 const g=setup(),i=g.items
 for(const [id,x,z] of i.spots){
  assert.ok(g.world.valid(x,z),id)
  g.x=x;g.z=z;const action=i.nearby();action.run();assert.ok(i.has(id));assert.equal(i.nearby(),null)
 }
 assert.ok(g.ally&&g.memories.has(4));assert.equal(setup().items.names.length,0)
})
test('snack lures the cat, guard rescue and neighbour unlock independent stories',()=>{
 const g=setup(),i=g.items
 g.x=1.4;g.z=.8;i.nearby().run()
 g.goto('haul');g.x=0;g.z=-4.5;g.world.escaped=g.world.metVisitor=true
 for(let n=0;n<210;n++)i.step()
 assert.ok(i.fed);assert.deepEqual([...g.memories].sort(),[5,6,7])
})
test('Neighbour visits are physical, one-shot and local to the current run',()=>{
 const g=setup(),i=g.items
 const visit=(n)=>{
  g.x=(n-303)*8;g.z=3.94;g.greeting=0;i.step()
  assert.equal(g.visiting,n);i.contact();assert.ok(g.greeting>0)
 }
 g.x=8;g.z=1;i.contact()
 assert.equal(i.visits.size,0)
 visit(302);assert.ok(!i.pair)
 g.sock=true;visit(302);assert.ok(i.pair)
 visit(301);assert.ok(i.has('tissue'))
 visit(304);assert.ok(i.chopsticks)
 visit(305);assert.ok(!g.memories.has(13))
 g.goto('return');g.extraBag=true;g.taken=true;g.balance=.9
 visit(305);assert.equal(g.balance,.5);assert.ok(!g.extraBag)
 visit(305);assert.equal(g.balance,.5)
 visit(306);assert.ok(!g.memories.has(15));visit(300)
 assert.deepEqual([...g.memories].sort(),[12,13,14,15])
 assert.equal(setup().items.visits.size,0)
})
test('Sleep talk waits for a quiet moment and does not replay',()=>{
 const g=setup(),i=g.items
 g.region='dorm';g.time=i.dreamAt;g.noticeTime=0;g.world.caughtSight=true;i.step()
 assert.ok(!i.dreamed)
 g.world.caughtSight=false;i.step();assert.equal(i.reaction,i.sleepTalk)
 g.time+=150;g.noticeTime=0;i.step()
 assert.equal(i.reaction,undefined)
})
