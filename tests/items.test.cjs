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
