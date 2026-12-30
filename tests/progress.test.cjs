const test=require('node:test'),assert=require('node:assert/strict')
const Progress=require('../src/progress')
const chapters=[{id:'noodles',stories:['a','b']},{id:'test',stories:['c']}]
const memory=()=>{
 const values=new Map()
 return {getItem:k=>values.get(k),setItem:(k,v)=>values.set(k,v)}
}
const win=(score,time=3600,stars=2)=>({stage:'win',score,time,stars})
test('first chapter imports legacy best and valid cards, second stays isolated',()=>{
 const store=memory()
 store.setItem('dorm303-score','1200')
 store.setItem('dorm303-stories','[1,1,90]')
 const p=new Progress(chapters,store),[a,b]=p.entries
 assert.equal(p.total,1200)
 assert.deepEqual([...a.cards],[1])
 assert.equal(b.cards.size,0)
 assert.equal(p.unlock(b,0),true)
 assert.equal(p.unlock(b,0),false)
 p.unlock(a,0)
 const q=new Progress(chapters,store)
 assert.deepEqual(q.entries.map(e=>e.cards.size),[2,1])
 assert.equal(q.total,1200)
})
test('only improvements count and a run settles once',()=>{
 const store=memory(),p=new Progress(chapters,store),[a,b]=p.entries
 const g=win(1400)
 assert.equal(p.finish(a,g),1400)
 assert.equal(p.finish(a,g),0)
 assert.equal(p.finish(a,{stage:'fail'}),0)
 assert.equal(p.finish(a,win(1200,3100)),0)
 assert.equal(p.finish(a,win(1500,4000,3)),100)
 p.finish(b,win(1350))
 const q=new Progress(chapters,store)
 assert.equal(q.total,2850)
 assert.equal(q.entries[0].wins,3)
 assert.equal(q.entries[0].stars,3)
 assert.equal(q.entries[0].fastest,3100)
})
test('blocked storage retains progress in memory',()=>{
 const p=new Progress(chapters,{getItem(){throw Error()},setItem(){throw Error()}})
 p.unlock(p.entries[0],1)
 p.finish(p.entries[0],win(1500))
 assert.equal(p.saved,false)
 assert.equal(p.total,1500)
 assert.ok(p.entries[0].cards.has(1))
})
