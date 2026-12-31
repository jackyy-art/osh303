const test=require('node:test'),assert=require('node:assert/strict')
const Cast=require('../src/cast'),Progress=require('../src/progress')
const build=require('../src/engine').build,dorm=require('../src/dorm')
const chapters=['noodles','delivery','reunion'].map((id,i)=>({
 id,requires:[null,'noodles','delivery'][i],stories:[['我','夜行','无','安静'],['张水牛','梦','无','他在睡觉']],
 create:()=>new (require('../src/'+['game','delivery','reunion'][i]))(()=>.5)
}))
test('six independent save slots, legacy scores only belong to the original lead',()=>{
 const db=new Map([['dorm303-score','1220'],['dorm303-v1-delivery','{"wins":1}']])
 const store={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)}
 const open=h=>new Progress(Cast.chapters(h,chapters),store,h.id)
 for(const [i,h] of Cast.heroes.entries()){
   const p=open(h),[a,b,c]=p.entries
   assert.equal(p.total,i?0:1220)
   assert.equal(p.available(c),!i)
   if(i){
     assert.equal(p.available(b),false)
     p.finish(a,{stage:'win',score:1100+i,stars:1,time:500})
     p.unlock(a,1)
     assert.equal(p.available(b),true)
     assert.equal(p.available(c),false)
   }
 }
 assert.deepEqual(Cast.heroes.map(h=>open(h).total),[1220,1101,1102,1103,1104,1105])
 assert.equal(open(Cast.heroes[0]).entries[0].cards.size,0)
})
test('cast, dialogue, alert source and checkpoint survive all 18 starts',()=>{
 for(const h of Cast.heroes){
   const names=Cast.room(h).map(p=>p.name)
   assert.equal(new Set([...names,h.name]).size,4)
   for(const ch of Cast.chapters(h,chapters)){
     const g=ch.create()
     assert.equal(ch.stories[1][0],names[1])
     assert.deepEqual(g.mates,names)
     if(g.reunion){g.snapshot();g.retry();assert.equal(g.role,h.id)}
     g.noise('踩梯',10,[0,1,0],0)
     assert.ok(g.notice.includes(names[1]))
     g.add(2,101,'响声');assert.ok(g.reason.includes(names[2]))
   }
 }
})
test('six distinct room meshes build with finite interleaved vertices',()=>{
 const sizes=new Set()
 for(const h of Cast.heroes){
   const mesh=build(api=>dorm(api,[...Cast.room(h),h]))
   assert.ok(mesh.vertices.every(Number.isFinite))
   sizes.add(mesh.vertices.length)
 }
 assert.equal(sizes.size,6)
})
test('each lead has a measurable speciality',()=>{
 const [rush,study,dream,feast,spark,detour]=Cast.heroes.map(h=>Cast.chapters(h,chapters).map(c=>c.create()))
 rush[0].noise('踩梯',10,[1,0,0],0);assert.equal(rush[0].alert[0],8.2)
 study[0].noise('撕袋',20,[1,0,0],.8);assert.ok(Math.abs(study[0].alert[0]-3)<.001)
 assert.equal(dream[1].stop-rush[1].stop,12)
 assert.equal(feast[2].petTicks,30)
 assert.equal(spark[2].gestureRange,4.2)
 for(const games of [rush,detour]){
   const g=games[2];g.goto('walk');g.x=-12;g.z=5.1;g.steer(1,0,true);g.navigate()
 }
 assert.ok(detour[2].x>rush[2].x)
})
