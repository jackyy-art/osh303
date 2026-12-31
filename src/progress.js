// Each chapter owns an independent save. Story indices are append-only.
class NightProgress {
 constructor(chapters,storage,profile='rush'){
   this.storage=storage
   this.saved=!!storage
   this.entries=chapters.map(ch=>{
     const key='dorm303-v1-'+(profile==='rush'?'':profile+'-')+ch.id
     let data={}
     try{
       const raw=storage?.getItem(key)
       if(raw)data=JSON.parse(raw)||{}
       else if(profile==='rush'&&ch.id==='noodles'){
         data.best=Number(storage?.getItem('dorm303-score'))
         data.cards=JSON.parse(storage?.getItem('dorm303-stories')||'[]')
       }
     }catch{this.saved=false}
     const valid=n=>Number.isSafeInteger(n)&&n>=0?n:0
     const cards=new Set(ch.stories.map((_,i)=>i).filter(i=>Array.isArray(data.cards)&&data.cards.includes(i)))
     const best=valid(data.best)
     return {...ch,key,cards,best,wins:Math.max(valid(data.wins),Number(best>0)),stars:Math.min(3,valid(data.stars)),fastest:valid(data.fastest)}
   })
 }
 available(entry){
   return this.entries.includes(entry)&&(!entry.requires||this.entries.some(e=>e.id===entry.requires&&e.wins>0))
 }
 get total(){return this.entries.reduce((n,e)=>n+e.best,0)}
 save({key,cards,best,wins,stars,fastest}){
   try{this.storage?.setItem(key,JSON.stringify({cards:[...cards],best,wins,stars,fastest}))}
   catch{this.saved=false}
 }
 unlock(entry,id){
   if(!entry.stories[id]||entry.cards.has(id))return false
   entry.cards.add(id)
   this.save(entry)
   return true
 }
 finish(entry,g){
   if(g.stage!=='win'||g.recorded)return 0
   g.recorded=true
   const gain=Math.max(0,g.score-entry.best)
   entry.best+=gain
   entry.wins++
   entry.stars=Math.max(entry.stars,g.stars)
   if(!g.retries)entry.fastest=Math.min(entry.fastest||g.time,g.time)
   this.save(entry)
   return gain
 }
}
if(typeof module!=='undefined')module.exports=NightProgress
