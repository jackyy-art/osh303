const test=require('node:test'),assert=require('node:assert/strict')
const report=require('../src/report'),Night=require('../src/game'),Delivery=require('../src/delivery')
const entry={label:'第一夜',stories:Array.from({length:6},()=>[]),cards:new Set([0,3]),best:1500,result:()=> '成功'}
const render=(g,unlock=null)=>report(g,entry,{total:1900},300,unlock,()=> '')
test('A room has one reading per sleeper and preserves the hall and rope meters',()=>{
 const g=new Delivery()
 g.goto('walk');g.alert=[0,0,16]
 assert.equal(g.deliveryUI().readout,'')
 g.z=4.6;g.world.exposure=.45
 assert.equal(g.deliveryUI().readout,'暴露 45%')
 g.goto('haul');g.tension=.7
 assert.equal(g.deliveryUI().readout,'张力 70%')
})
test('Report keeps three latest sounds, cause, mask and rounded time independent',()=>{
 const g=new Delivery()
 for(const s of ['开门','脚步','地毯脚步','碰墙'])g.noise(s,3.2,[0,0,1],s==='碰墙'?.8:0)
 g.time=8262;g.fail('被手电照住了！',3)
 const {title,body}=render(g)
 assert.equal(title,'被发现了！')
 assert.match(body,/被手电照住了！/);assert.match(body,/2:17.7/)
 assert.doesNotMatch(body,/开门/);assert.ok(body.indexOf('碰墙')<body.indexOf('地毯脚步'))
 assert.match(body,/王老六/);assert.match(body,/\+0.6/);assert.match(body,/未掩护/)
 assert.equal(g.log.length,3)
})
test('Win supports empty history, rollover, sparse collection, score and next night',()=>{
 const g=new Night();g.goto('win');g.time=3599
 const {body}=render(g,{label:'第二夜',title:'外卖'})
 for(const s of ['1:00.0','总积分 1900','新纪录 +300','解锁 第二夜','还没有发出动静'])assert.ok(body.includes(s))
 assert.equal(body.match(/class="found"/g).length,2)
})
