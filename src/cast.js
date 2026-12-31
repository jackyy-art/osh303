// Stable IDs belong to saves. The order in each room is listener, snorer, lookout.
const DormCast=(()=>{
 const leads=[
  ['rush','陆燃','DDL 战神','今天的事，凌晨也算今天。','踩梯声 −18%',[6,7,8],'spike','e1eaf0','ffffff','ef3926','891937','ff8446'],
  ['study','沈知夏','卷王转世','先算一下，呼噜之间有几秒。','借声时噪声 −25%',[9,10,3],'bun','251d36','87627a','ecd4a7','af7455','fff5d1'],
  ['dream','顾眠','床帘结界师','我没醒，我只是梦游。','呼噜延长 0.2 秒',[6,0,4],'mask','17234b','5272aa','8763cd','4f387e','ccafff'],
  ['feast','唐小满','干饭判官','夜宵得趁热，分你一口。','吃面更轻 · 护餐稳 · 安抚快',[1,10,11],'bob','682b25','f58b43','d32e3f','811b36','ff8662'],
  ['spark','程朗','社牛悍匪','门口交给我，咱们打个配合。','望风更稳 · 招手 +0.6 m',[0,2,8],'curl','542d27','c27c4c','2966df','203980','79bdff'],
  ['detour','许遥','绕路大师','这条路远一点，但没人看见。','潜行速度 +10%',[9,1,3],'long','2b203e','855f99','ffe7c3','b68e70','fff5e0']
 ]
 const extras=[
  ['林学霸','specs','193658','4976a0','158e96'],['张水牛','spike','642f27','ed9551','2868af'],['王老六','band','2c1f48','a367bb','a03550'],
  ['钟晴','specs','154558','479fa2','228da3'],['苏桃','mask','bc5577','ffb7b8','556ab2'],['乔双','twin','512837','bf6348','e7952f']
 ]
 const people=leads.map(([id,name,title,line,perk,room,style,hair,shine,coat,shade,light],tile)=>({id,name,title,line,perk,room,style,hair,shine,coat,shade,light,tile,sheet:'cast'}))
 const heroes=people.slice()
 const openings=[
  ['饿得睡不着…','外卖到了，别敲门','谁看见学长了？'],
  ['等下一个呼噜','先看取餐路线','爪印往左去了'],
  ['梦里也有面香','再睡就凉了…','谁在挠门呀？'],
  ['今晚加个蛋！','酱汁可别洒了','还没吃饭吧？'],
  ['给他们留一口','谁来搭把手？','学长，等我！'],
  ['慢点，别踩响','绕阳台走呢？','沿着墙边找找']
 ]
 heroes.forEach((h,i)=>h.opening=openings[i])
 extras.forEach(([name,style,hair,shine,coat],tile)=>people.push({name,style,hair,shine,coat,tile,sheet:'neighbors'}))
 const goodnight=[
   '这回不赶了。等你睡着再走。','三百到三零三，刚好走了三扇门。','这回换我给你掖被角。','明早第一口，留给你。','好啦，三零三又多了个室友。','走了点弯路，还好一起回来了。'
 ]
 heroes.forEach((h,i)=>h.goodnight=goodnight[i])
 const mutters=['还没交稿…','这题算错了…','拉好床帘…','给我留一口…','小声点啊…','绕开我的书…','塑料袋谁在拆？','谁喊我了？','别晃床啊…','耳机没电了？','再睡一分钟…','谁在外面？']
 people.forEach((p,i)=>p.mutter=mutters[i])
 function room(hero){return hero.room.map(i=>people[i])}
 function text(hero,value){
   if(!value||hero===heroes[0])return value
   return rename(room(hero).map(p=>p.name),value)
 }
 function rename(names,value){
   const words={'林学霸':0,'张水牛':1,'王老六':2,'学霸':0,'水牛':1,'老六':2}
   return value.replace(/林学霸|张水牛|王老六|学霸|水牛|老六/g,s=>names[words[s]])
     .replace('绣着牛字','绣着'+names[1][0]+'字')
 }
 function chapters(hero,entries){
   return entries.map(ch=>({...ch,stories:ch.stories.map((row,i)=>row.map((v,j)=>{
     if(j===0&&v==='我')return hero.name
     if(i===0&&j===3&&ch.id==='reunion')return v+' '+hero.goodnight
     if(i===0&&j===3&&ch.id==='noodles')return hero.line+' '+v
     if(['林学霸','张水牛','王老六'].includes(row[0])&&hero.sheet==='cast'&&[1,3,5].includes(hero.tile))v=v.replaceAll('他','她')
     return text(hero,v)
   })),result:g=>text(hero,ch.result(g)),create:()=>{
     const g=ch.create()
     g.role=hero.id
     if(g.reunion)g.goodnight=hero.goodnight
     g.mates=room(hero).map(p=>p.name)
     g.temper=room(hero).map(p=>['dream','detour'].includes(p.id)?.91:['study','rush'].includes(p.id)?1.06:1)
     if(g.role==='dream')g.stop+=12
     return g
   }}))
 }
 return {heroes,room,text,rename,chapters}
})()
if(typeof module!=='undefined')module.exports=DormCast
