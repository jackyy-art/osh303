const test=require('node:test'),assert=require('node:assert/strict')
const DeliveryNight=require('../src/delivery')
const ticks=(g,n)=>{for(let i=0;i<n;i++)g.step()}
function snore(g){
  ticks(g,g.wait)
  for(let i=0;i<330&&g.beat!==36;i++)g.step()
  assert.equal(g.beat,36)
}
function stairs(g){
  for(let i=0;i<3;i++){snore(g);g.press();ticks(g,48)}
  ticks(g,g.wait)
}
function walk(g,x,z,n){g.steer(x,z,true);ticks(g,n);g.steer(0,0)}
function route(basket){
  const g=new DeliveryNight(()=>.6)
  stairs(g)
  walk(g,-1,0,40);walk(g,0,-1,200)
  g.press()
  assert.equal(g.stage,'route')
  g.press(basket)
  assert.equal(g.stage,basket?'signal':'hall')
  return g
}
function signal(g){
  for(let i=0;i<3;i++){snore(g);g.press();g.release();ticks(g,25)}
  assert.equal(g.stage,'haul')
}
for(const basket of [false,true])test('Delivery full manual run via '+(basket?'basket':'door'),()=>{
  const g=route(basket)
  if(basket)signal(g)
  for(let i=0;i<4;i++){
    snore(g);g.press();ticks(g,basket?75:60);g.release()
  }
  assert.equal(g.stage,'return')
  ticks(g,g.wait)
  if(basket){walk(g,0,1,200);walk(g,1,0,40)}
  else {assert.equal(g.z,2.6);walk(g,1,0,90)}
  g.press()
  stairs(g)
  assert.equal(g.stage,'lights')
  g.press();ticks(g,310)
  assert.equal(g.stage,'win')
  assert.deepEqual([...g.memories],[basket?2:1])
  assert.ok(g.score>0)
})
test('Sensor, rope and cancelled holds',()=>{
  const door=route(false)
  door.press();ticks(door,20);door.release(false);ticks(door,60)
  assert.equal(door.doorFrames,20)
  assert.equal(door.lamp,0)
  door.press();ticks(door,200);assert.match(door.reason,/走廊灯/)
  const basket=route(true)
  snore(basket);basket.press();basket.press()
  assert.equal(basket.hums,1)
  ticks(basket,25);basket.press();ticks(basket,25);basket.press()
  ticks(basket,basket.wait);basket.press();ticks(basket,120)
  assert.match(basket.reason,/绳结/)
})
test('Window note is optional and fresh runs have no cargo',()=>{
  const g=new DeliveryNight()
  g.goto('walk');g.x=-1.15;g.z=-.65
  g.press(true);assert.deepEqual([...g.memories],[0])
  assert.equal(g.stage,'walk')
  assert.equal(new DeliveryNight().taken,false)
})
