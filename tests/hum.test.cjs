const test=require('node:test'),assert=require('node:assert/strict')
const Gate=require('../src/hum'),Delivery=require('../src/delivery')
test('hum: periodic voice band, noise rejection and silence',()=>{
 for(const rate of [44100,48000]){
  const a=new Float32Array(4096)
  assert.equal(Gate.voiced(a,rate),false)
  let seed=303
  for(let i=0;i<a.length;i++)a[i]=(seed=seed*16807%2147483647)/2147483647-.5
  assert.equal(Gate.voiced(a,rate),false)
  for(const f of [95,177,285,390]){
   for(let i=0;i<a.length;i++)a[i]=.2*Math.sin(2*Math.PI*f*i/rate)+.07*Math.sin(4*Math.PI*f*i/rate)
   assert.equal(Gate.voiced(a,rate),true)
  }
 }
})
test('hum: cancel, debounce and complete two shorts and a long without buttons',()=>{
 const g=new Delivery(()=>.5),gate=new Gate()
 g.goto('signal')
 function tick(n,vol){for(let i=0;i<n;i++){gate.tick(g,vol,vol>0);g.step()}}
 tick(8,16);assert.equal(g.held,false)
 g.beat=38;tick(10,14);gate.cancel(g);assert.equal(g.hums,0);assert.equal(g.held,false)
 tick(20,0)
 for(const n of [11,14,43]){g.beat=37;tick(n,15);tick(20,0)}
 assert.equal(g.stage,'haul')
})
test('hum: calibration tail cannot count as an answer',()=>{
 const g=new Delivery(()=>.5),gate=new Gate()
 g.goto('signal');g.beat=38;gate.awaitSilence=true
 for(let i=0;i<45;i++)gate.tick(g,17,true)
 assert.equal(g.held,false)
 for(let i=0;i<6;i++)gate.tick(g,0,false)
 for(let i=0;i<5;i++)gate.tick(g,17,true)
 assert.equal(g.held,true)
})
