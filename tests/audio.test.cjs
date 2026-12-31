const test=require('node:test'),assert=require('node:assert/strict')
const fs=require('node:fs'),vm=require('node:vm')
const Night=require('../src/game'),Delivery=require('../src/delivery')
const Sound=vm.runInNewContext(fs.readFileSync('src/sound.js','utf8')+'\nSound')
function mix(){
 const s=new Sound(),events=[],loops={}
 s.ctx={currentTime:0};s.buses={};s.gain=()=>{}
 s.play=id=>events.push(id)
 s.loop=(slot,id)=>loops[slot]=id
 return {s,events,loops}
}
test('Loop beds follow route and danger, then clear on pause',()=>{
 const {s,loops,events}=mix(),g=new Delivery()
 s.setScene('delivery');g.goto('hall');g.lamp=.85;s.update(g);s.update(g)
 assert.equal(loops.room,'hall');assert.equal(loops.pulse,'danger')
 assert.deepEqual(events,['dangerPing'])
 g.goto('haul');g.lamp=0;s.update(g)
 assert.equal(loops.room,'balcony');assert.equal(loops.pulse,null)
 s.setScene('pause');assert.equal(loops.theme,null);assert.equal(loops.hands,null)
})
test('Pour and breath end on release, readiness rings once',()=>{
 const {s,events,loops}=mix(),g=new Night()
 g.goto('water');g.held=true;s.update(g);assert.equal(loops.hands,'pour')
 g.held=false;s.update(g);assert.equal(loops.hands,null)
 g.goto('cool');g.blow=.48;s.update(g);assert.equal(loops.hands,'blow')
 g.temp=58;g.blow=0;s.update(g);s.update(g)
 assert.equal(loops.hands,null);assert.deepEqual(events,['waterStop','ready'])
})
test('Audio catalog is complete and independently decodable assets are present',()=>{
 const bank=fs.readdirSync('src/audio').filter(f=>/\.(mp3|wav)$/.test(f))
 assert.equal(bank.length,58)
 for(const f of bank)assert.ok(fs.statSync('src/audio/'+f).size>1000)
 for(const file of ['game','delivery','floor','reunion']){
  for(const m of fs.readFileSync('src/'+file+'.js','utf8').matchAll(/this\.sound\('([a-zA-Z]+)'\)/g))
   assert.ok(bank.includes(m[1]+'.wav'),m[1])
 }
})
test('Continuous walking changes ambient beds on both sides of the dorm',()=>{
 const {s,loops}=mix(),g=new Delivery()
 g.goto('walk');s.setScene('delivery')
 for(const [z,id] of [[0,'dorm'],[4,'hall'],[-4,'balcony'],[0,'dorm']]){
   g.z=z;s.update(g);assert.equal(loops.room,id)
 }
})
test('Reunion music follows the cat home and paw sounds respect distance and cooldown',()=>{
 const {s,loops,events}=mix(),g=new (require('../src/reunion'))()
 s.setScene('reunion');s.update(g)
 assert.equal(loops.theme,'reunion')
 g.phase='guide';g.guide.moving=true;s.update(g)
 assert.equal(loops.theme,'homeward');assert.ok(!events.includes('pawstep'))
 g.guide.x=g.x;g.guide.z=g.z;s.update(g);s.update(g)
 assert.equal(events.filter(id=>id==='pawstep').length,1)
 s.setScene('pause');assert.equal(loops.theme,null)
 s.setScene('reunion',g.phase);assert.equal(loops.theme,'homeward')
 g.phase='home';s.update(g);assert.equal(loops.theme,'homeward')
})
