const test=require('node:test'),assert=require('node:assert/strict')
const DeliveryNight=require('../src/delivery')
function tick(g,n){for(let i=0;i<n;i++)g.step()}
function beat(g){
  tick(g,g.wait)
  for(let n=0;n<340&&g.beat!==36;n++)g.step()
  assert.equal(g.beat,36,g.reason)
}
function stairs(g){
  for(let i=0;i<3;i++){beat(g);g.press();tick(g,48)}
  tick(g,g.wait)
}
function walk(g,x,z){
  for(const k of ['x','z']){
    const goal=k==='x'?x:z
    for(let i=0;i<1800&&Math.abs(goal-g[k])>.022;i++){
      const d=Math.sign(goal-g[k])
      g.steer(k==='x'?d:0,k==='z'?d:0,true)
      g.step()
      assert.ok(!g.done,g.reason)
    }
    assert.ok(Math.abs(goal-g[k])<.023,'stuck at '+[g.x,g.z]+' going to '+[x,z])
  }
  g.steer(0,0)
}
function start(r=.6){
 const g=new DeliveryNight(()=>r)
 stairs(g);walk(g,.63,-.72)
 assert.equal(g.action(),'order')
 g.press();assert.ok(g.ordered)
 return g
}
function finish(g){
 assert.equal(g.action(),'bed');g.press();stairs(g)
 assert.equal(g.stage,'lights');g.press();tick(g,310)
 assert.equal(g.stage,'win',g.reason);assert.ok(g.score>=1000&&g.score<=3000)
}
function signals(g){
 for(const duration of [4,4,36]){
   beat(g);g.press();tick(g,duration);g.release()
 }
 assert.equal(g.stage,'haul');tick(g,g.wait)
}
test('Balcony round trip on foot, all manual, via alternate basket and clothespin',()=>{
 const g=start()
 walk(g,1.45,-4.43);walk(g,2.8,-4.43);g.press()
 assert.ok(g.memories.has(11))
 walk(g,-2.7,-4.43);g.press();assert.ok(g.sock)
 walk(g,-1.45,-4.43);g.press(true);assert.ok(g.items.has('clip'))
 walk(g,0,-4.43);g.press();signals(g)
 for(let i=0;i<4;i++){
   g.press();tick(g,90);g.release()
   if(!g.taken){g.press(true);assert.ok(g.knotted);tick(g,60)}
 }
 assert.ok(g.taken);assert.ok(g.memories.has(2));assert.equal(g.region,'balcony')
 g.press(true);assert.ok(g.protect)
 walk(g,1.45,2.49);finish(g)
 assert.ok(!g.memories.has(4))
})
test('Door round trip: peer through door, avoid cone, quiet parcel exchange, climb back',()=>{
 const g=start(.6)
 walk(g,.63,2.86);walk(g,.0,2.86);g.press(true);assert.ok(g.memories.has(3))
 g.press();tick(g,74);assert.equal(g.world.door,1)
 walk(g,0,3.93);walk(g,12.85,3.93)
 assert.equal(g.action(),'parcel');g.press(true);g.press();g.press()
 assert.equal(g.route,'door');assert.equal(g.region,'hall')
 assert.ok(g.memories.has(1)&&g.memories.has(10))
 g.press(true);walk(g,0,2.52);walk(g,1.47,2.52);finish(g)
})
test('Wrong and cancelled signals do not count, sustained overload loses the parcel',()=>{
 const g=start();walk(g,1.45,-4.45);walk(g,0,-4.45);g.press()
 beat(g);g.press();tick(g,36);g.release();assert.equal(g.hums,0)
 beat(g);g.press();g.release(false);assert.equal(g.hums,0)
 tick(g,17);g.press(true);assert.equal(g.stage,'walk');g.press();signals(g)
 g.press();tick(g,180);assert.match(g.reason,/绳结/)
})
test('Physically distinct note, meal protection and carry impact',()=>{
 const g=new DeliveryNight(()=>.6)
 g.goto('walk');g.x=-1.4;g.z=-.6
 g.press();assert.ok(g.memories.has(0))
 g.press(true);assert.ok(g.items.has('ear'))
 g.goto('return');g.taken=true;g.x=0;g.z=1
 for(let j=0;j<4;j++){g.steer(j%2?-1:1,0);tick(g,3)}
 assert.ok(g.spilled);const integrity=g.integrity
 g.press(true)
 for(let j=0;j<20;j++){g.steer(j%2?-1:1,0);tick(g,3)}
 assert.equal(g.integrity,integrity)
 assert.equal(new DeliveryNight().integrity,100)
})
test('A rider reply is single-use and can never force a particular route',()=>{
 const quiet=start();quiet.reply('quiet');quiet.reply('basket')
 assert.ok(quiet.hushed&&!quiet.basketReady&&quiet.memories.has(10))
 const patient=start(),usual=start()
 patient.reply('wait');usual.reply('basket')
 tick(patient,800);tick(usual,800)
 assert.ok(patient.warmth>usual.warmth);assert.equal(usual.route,null)
 assert.equal(patient.route,null)
})
test('Door-side visit does not consume the protection control or respawn the order',()=>{
 const g=new DeliveryNight(()=>.57)
 g.goto('walk');g.ordered=true;g.x=4.9;g.z=4.8
 assert.notEqual(g.action(),'parcel')
 g.x=12.9;assert.equal(g.action(),'parcel')
 g.press();g.press();assert.equal(g.stage,'return');assert.ok(g.extraBag)
 g.x=16;g.z=4
 assert.equal(g.action(),'neighbour');assert.equal(g.deliveryUI().primary,'递过袋子')
 g.press(true);assert.ok(g.protect&&g.extraBag)
 g.press();assert.ok(g.taken&&!g.extraBag&&g.protect)
 g.x=12.9;assert.notEqual(g.action(),'parcel')
})
test('Leaving a signal cancels a held hum and preserves completed beats for re-entry',()=>{
 const g=new DeliveryNight()
 Object.assign(g,{x:0,z:-4.45,ordered:true});g.goto('walk');g.press()
 g.beat=40;g.press();tick(g,6);g.release();assert.equal(g.hums,1)
 tick(g,18);g.press();g.steer(1,0);tick(g,5);g.release()
 assert.equal(g.stage,'walk');assert.ok(g.x>.1);assert.equal(g.hums,1)
 g.steer(0,0);g.press();assert.equal(g.stage,'signal')
 g.press(true);assert.equal(g.stage,'walk')
})
test('A held approach is ignored until neutral. Hauling lets go on a deliberate down input',()=>{
 const g=new DeliveryNight()
 Object.assign(g,{x:0,z:-4.45,ordered:true});g.goto('walk');g.steer(-1,0);g.press()
 tick(g,4);assert.equal(g.stage,'signal')
 g.steer(0,0);tick(g,1);g.hums=3;g.goto('haul');g.haulFrames=80
 g.steer(1,0);tick(g,5);assert.equal(g.stage,'haul')
 g.steer(0,1);tick(g,4);assert.equal(g.stage,'walk');assert.ok(g.z> -4.4)
 g.steer(0,0);g.press();assert.equal(g.stage,'haul');assert.equal(g.haulFrames,80)
})
test('Balcony exit slides along the right wall and clears both narrow jambs',()=>{
 const g=new DeliveryNight()
 Object.assign(g,{x:1.98,z:-4.4,ordered:true});g.goto('walk');g.steer(0,1);tick(g,102)
 assert.ok(g.z> -1.16&&g.x<=1.57)
})
