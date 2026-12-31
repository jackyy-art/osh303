// Keep the cause independent of the noise trace. A flashlight is not a footstep.
function nightReport(g,entry,progress,gain,unlock,icon){
 const won=g.stage==='win',face=won||!(g.culprit>=0)?0:g.culprit+1
 const tenth=Math.round(g.time/6),time=Math.floor(tenth/600)+':'+String(Math.floor(tenth/10)%60).padStart(2,'0')+'.'+tenth%10
 const stat=(key,label,n,unit,tone='')=>'<div class="stat '+tone+'"><span>'+icon(key)+label+'</span><b>'+n+'</b><small>'+unit+'</small></div>'
 const stats=g.reunion?stat('timer','用时',time,'')+stat('wave','安静接应',g.quietPass,'次','good')+stat('alarm','受惊',g.guide.scared,'次')+stat('book','本夜遇见',g.memories.size,'则'):stat('timer','用时',time,'')+stat('wave','借声',g.covered,'次','good')+
  stat('alarm','预警',g.warnings,'次',g.warnings?'hot':'')+stat('book','本夜遇见',g.memories.size,'则')
 const rows=g.noiseTrace.map(({name,mask,i,amount})=>'<li><span>'+name+'</span><em class="'+(mask?'good':'hot')+'">'+icon(mask?'wave':'sound')+(mask?'借声':'未掩护')+'</em><span>'+(g.mates||['林学霸','张水牛','王老六'])[i]+'</span><b>+'+amount.toFixed(1)+'</b></li>').join('')
 const collected=entry.cards.size,total=entry.stories.length
 const pages=entry.stories.map((_,i)=>'<i'+(entry.cards.has(i)?' class="found"':'')+'></i>').join('')
 const score=won?'<div class="scoreline"><b>'+'★'.repeat(g.stars)+'☆'.repeat(3-g.stars)+'</b><strong>'+g.score+' 分</strong><span>'+(gain?'新纪录 +'+gain:'最佳 '+entry.best)+'</span><span>总积分 '+progress.total+'</span></div>':''
 const cause=(won?entry.result(g):g.reason)+(g.reunion?' · '+g.lastNoise:'')
 const title=won?g.ending:g.culprit===3?'被发现了！':g.culprit>=0?'室友醒了！':'行动中断！'
 return {title,body:'<div class="report '+(won?'pass':'miss')+'">'+
  '<span class="portrait p'+face+'"></span><div class="verdict">'+cause+'</div>'+score+
  '<div class="figures">'+stats+'</div><div class="recap"><div class="trace"><h3>动静回放<small>最近在前 · 警觉增量</small></h3>'+
  (rows?'<ul>'+rows+'</ul>':'<p>还没有发出动静</p>')+'</div><div class="folio"><h3>'+entry.label+' · 夜话册</h3><b>'+collected+'</b> / '+total+
  '<div>'+pages+'</div>'+(unlock?'<strong>解锁 '+unlock.label+' · '+unlock.title+'</strong>':'')+'</div></div></div>'}
}
if(typeof module!=='undefined')module.exports=nightReport
