const $=s=>document.querySelector(s)
const paths={
 trailPaw:'<path fill="currentColor" d="M5 17Q12 4 19 17Q21 23 12 20Q3 23 5 17Z"/><circle cx="4" cy="10" r="1.6"/><circle cx="9" cy="5" r="1.7"/><circle cx="15" cy="5" r="1.7"/><circle cx="20" cy="10" r="1.6"/>',
 nest:'<path d="M4 10v9l8 3 8-3v-9M4 7l8 3 8-3-8-3zM4 7l-3 4 8 3 3-4 3 4 8-3-3-4m-8 3v12"/>',
 dormDoor:'<path d="M2 21h20M5 21V3h14v18M15 12h1"/>',
 cup:'<path d="M6 3h12v7a6 6 0 1 1-12 0ZM6 5H2q0 7 5 7m11-7h4q0 7-5 7M12 16v5m-5 0h10"/>',
 sliders:'<path d="M3 6h4m5 0h9M3 17h9m5 0h4"/><circle cx="9" cy="6" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',
 timer:'<circle cx="12" cy="14" r="8"/><path d="M9 2h6m-3 0v4m6 2 2-2m-8 4v4l3 2"/>',
 wave:'<path d="M2 11v2m4-6v10m4-14v18m4-14v10m4-8v6m4-5v4"/>',
 alarm:'<path d="M12 3 1.5 21h21L12 3Zm0 6v5m0 3v.3"/>',
 sleep:'<path d="M3 12h7l-7 8h7m2-16h9l-9 10h9"/>',
 ear:'<path d="M4 10a8 8 0 1 1 14 5c-2 2-2 7-7 7-2 0-4-2-4-4m1-8a4 4 0 1 1 7 3l-2 3"/>',

 book:'<path d="M3 4h7l2 2 2-2h7v15h-7l-2 2-2-2H3zM12 6v15M6 9h3m6 0h3"/>',
 moon:'<path fill="currentColor" stroke="none" d="M20 15A9 9 0 0 1 9 3a9.6 9.6 0 1 0 11 12M17 1l1.2 3.8L22 6l-3.8 1.2L17 11l-1.2-3.8L12 6l3.8-1.2Z"/>',
 sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8q3 4 0 8M19 5q6 7 0 14"/>',
 mute:'<path d="M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9 9c0-4 7-4 6 0 0 2-3 2-3 5m0 3v.1"/>',
 full:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',
 pause:'<path stroke-width="4" d="M8 6v12m8-12v12"/>',
 phone:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M18 11v2"/>',
 mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v1a7 7 0 0 0 14 0v-1m-7 7v4m-3 0h6"/>',
 bowl:'<path d="M2 12h20q-3 9-10 9T2 12M8 21h8M3 15h18M5 9q-2-1 0-3T5 3m5 6q-2-1 0-3t0-3M14 11l7-8m-5 8 7-5" stroke-width="1.55"/>',
 play:'<path fill="currentColor" d="M6 3 21 12 6 21Z"/>'
}
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+paths[k]+'</svg>'
document.querySelectorAll('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon))
// Portrait index, inner monologue, action, contextual cue, alternative.
const stageText={
 stairs:[0,'饿得睡不着…','轻踩床梯',''],
 walk:[0,'窗边还有一桶面','拆封',''],
 tear:[1,'塑料袋的声音？','撕料包','慢撕更轻 · 呼噜里能藏住快撕声'],
 water:[0,'汤可别漫出来','按住接水',''],
 window:[0,'要不要透透气？','掩好窗','风能吹凉面，也会招来学长','推开窗'],
 cool:[0,'这也太烫了！','按住轻吹','再用点力会更快，红区会翻桶'],
 calm:[2,'嗯？谁在吹风…','按住安抚','呼噜断了 · 轻拍 1.8 秒'],
 cat:[5,'喵？见者有份！','分给学长',''],
 eat:[0,'再来一大口','吸溜','慢慢吃最轻 · 呼噜里能藏住吸面声'],
 friend:[3,'好香…有我的份吗','分给老六','一根火腿肠，换个望风的？'],
 crush:[0,'空桶可不能留','按住压桶','闷雷能盖住压桶声 · 需要两秒'],
 return:[0,'得赶在查寝前回去','抓住床梯',''],
 climb:[0,'床架别再响了','轻攀床梯',''],
 lights:[4,'303 还亮着灯？','关灯盖被','走廊里有钥匙声！'],
 sweep:[4,'里面有人醒着吗','屏住呼吸','手电还没走 · 嘘…']
}
const stories=[
 ['我','一口刚好','听说五十到五十六度最香。','半夜两点，连最后一口汤都舍不得剩。'],
 ['林学霸','降噪实验','两包调料，能都藏进呼噜里吗？','他以为耳机降噪开着。其实耳机早没电了。'],
 ['张水牛','梦里的风','呼噜停了，他等着谁来哄？','轻拍两下，他又梦见了暑假的空调房。'],
 ['王老六','串通一气','他愿意替一根火腿肠望风。','第二天，他把值夜费写进了寝室公约。'],
 ['李大爷','平安无事','等最后一束光移开。','巡查簿上写着，303 全员熟睡。旁边画了碗面。'],
 ['橘猫学长','深夜投喂','窗台的访客也爱吃火腿肠。','学长叼走夜宵，留下了一枚油乎乎的爪印。']
]
function nightSky(){
 const c=$('#sky'),ctx=c.getContext('2d')
 c.width=innerWidth;c.height=innerHeight
 let seed=303
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let i=0;i<190;i++){
   let x=rand()*c.width,y=rand()*c.height,s=rand()*1.6+.36
   ctx.fillStyle='rgba(204,224,255,'+(rand()*.42+.12)+')'
   ctx.beginPath();ctx.arc(x,y,s,0,6.29);ctx.fill()
   if(i%15===0){ctx.fillRect(x-.6,y-s*4,1.2,s*8);ctx.fillRect(x-s*3,y-.6,s*6,1.2)}
 }
}
function boot(T){
 const canvas=$('#world'), action=$('#action'),alt=$('#alt'),shade=$('#shade')
 const snd=new Sound(),E=DormEngine
 let game=null,paused=false,mode='manual',renderer,cam,shown='',lost=false,token=0
 let prev=performance.now(),acc=0,t=0,pointer=null,origin=0,space=false
 const ratio=()=>canvas.width/canvas.height
 const visible=()=>!shade.hidden
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const ms=n=>(Math.max(0,n)/60).toFixed(1)+' 秒'
 const set=(sel,val)=>{const el=$(sel);if(el.textContent!==val)el.textContent=val}
 const hum=new HumGate()
 const lookout=new Lookout($('#lookout'))
 const start=$('#start')
 function activateAudio(){snd.start()}
 window.addEventListener('pointerdown',activateAudio,{capture:true})
 window.addEventListener('keydown',activateAudio,{capture:true})
 document.addEventListener('click',e=>{
   const b=e.target.closest('button')
   if(!b||b.disabled||['action','alt','target','audio','pause','album'].includes(b.id))return
   snd.play(b.dataset.play!==undefined||b.id==='start'?'select':b.textContent.includes('主菜单')?'back':'tap')
 },true)
 function mixer(){
   const labels={music:'配乐',air:'环境与心跳',fx:'动作与界面',cues:'风险与提示'}
   dialog('303   /   AUDIO','声音设置',Object.entries(labels).map(([k,v])=>'<label style="display:flex;align-items:center;justify-content:space-between;margin:.7em 0">'+v+'<input aria-label="'+v+'" style="width:60%;accent-color:#ffcf60" type="range" min="0" max="100" value="'+Math.round(snd.levels[k]*100)+'" data-mix="'+k+'"></label>').join(''),[['完成',()=>game?interrupt():resume()]])
   document.querySelectorAll('[data-mix]').forEach(el=>{
     el.oninput=()=>snd.volume(el.dataset.mix,+el.value/100)
     el.onchange=()=>snd.play(el.dataset.mix==='cues'?'ready':'tap')
   })
 }
 $('#mix').onclick=mixer
 if(window.stills?.album)document.documentElement.style.setProperty('--album','url("'+window.stills.album+'")')
 const chapters=createChapters(stories)
 let storage
 try{storage=window.localStorage}catch{}
 const profiles=new Map()
 const profile=h=>{
   if(!profiles.has(h.id))profiles.set(h.id,new NightProgress(DormCast.chapters(h,chapters),storage,h.id))
   return profiles.get(h.id)
 }
 let last
 try{last=storage?.getItem('dorm303-hero')}catch{}
 let hero=DormCast.heroes.find(h=>h.id===last)||DormCast.heroes[0]
 let mates=DormCast.room(hero),progress=profile(hero)
 const roomMesh=()=>E.build(api=>dorm(api,[...mates,hero]))
 let mesh=roomMesh()
 const local=value=>DormCast.text(hero,value)
 const tile=p=>'var(--'+p.sheet+') '+(p.tile%3*50)+'% '+(p.tile<3?0:100)+'% / 300% 200%'
 for(const id of ['cast','neighbors'])document.documentElement.style.setProperty('--'+id,'url("'+(window.stills?.[id]||new URL('src/stills/'+id+'.webp',document.baseURI).href)+'")')
 function dress(){
   ;[hero,...mates].forEach((p,i)=>document.documentElement.style.setProperty('--face'+i,tile(p)))
   document.querySelectorAll('#watch [role=meter]').forEach((el,i)=>{
     el.setAttribute('aria-label',mates[i].name+'警觉')
     el.querySelector('.roommate').textContent=mates[i].name
   })
   set('#start span','选择主角')
   set('#brand strong','303　/　'+hero.name)
 }
 function roster(){
   if(game)return
   let pending=hero
   const cards=DormCast.heroes.map(h=>'<button data-role="'+h.id+'"><i style="background:'+tile(h)+'"></i><b>'+h.name+'</b><small>'+h.title+'</small></button>').join('')
   dialog('303　 /　夜行档案','今晚，谁还没睡？','<div class="roster"><div class="lineup">'+cards+'</div><div id="bio"></div></div>',[['选择关卡',()=>{
     if(hero!==pending){
       hero=pending;mates=DormCast.room(hero);progress=profile(hero);active=progress.entries[0]
       mesh=roomMesh();renderer?.replace(mesh);dress();tally()
     }
     try{storage?.setItem('dorm303-hero',hero.id)}catch{}
     choose()
   }],['主菜单',home]])
   function preview(h){
     pending=h
     for(const el of document.querySelectorAll('[data-role]'))el.setAttribute('aria-pressed',String(el.dataset.role===h.id))
     const save=profile(h),wins=save.entries.filter(e=>e.wins).length
     const hasProgress=wins>0||save.entries.some(e=>e.cards.size>0)
     const saveStatus=save.saved?(hasProgress?'本地存档':'暂无存档'):'仅本次有效'
     const status='<div class="roster-progress"><span>通关 '+wins+'/'+save.entries.length+' 夜</span><span>'+saveStatus+'</span></div>'
     $('#bio').innerHTML='<small>'+h.name+'</small><h3>'+h.title+'</h3><q>'+h.line+'</q><strong>'+h.perk+'</strong><div class="bunks">'+DormCast.room(h).map((p,i)=>'<div><i style="background:'+tile(p)+'"></i>'+p.name+'<small>'+['听声','打鼾','望风'][i]+'</small></div>').join('')+'</div>'+status
   }
   document.querySelectorAll('[data-role]').forEach((b,i)=>b.onclick=()=>preview(DormCast.heroes[i]))
   preview(hero)
 }
 let active=progress.entries[0]
 let flashUntil=0
 const tally=()=>set('#album span',progress.entries.reduce((n,e)=>n+e.cards.size,0)+' / '+chapters.reduce((n,e)=>n+e.stories.length,0))
 tally()
 function collect(){
   for(const id of game.memories){
     if(!progress.unlock(active,id))continue
     tally();snd.play('story',null,.16)
     flashUntil=game.time+150
     $('#souvenir').innerHTML='<span class="portrait p'+(active.portraits?.[id]??id)+'"></span>夜话入册　'+active.stories[id][1]
   }
   $('#souvenir').hidden=game.time>=flashUntil||game.done
 }
 function album(wasMic=mode==='mic',chapter=active,stats=false){
   if(game?.done)return
   snd.setScene('album');snd.play('page')
   const playing=!!game
   if(wasMic){++token;snd.stopMic();mode='manual'}
   const cards=chapter.stories.map(([name,title,clue,story],i)=>{
     const found=chapter.cards.has(i)
     return '<article class="'+(found?'found':'locked')+'"><button class="portrait p'+(chapter.portraits?.[i]??i)+'" aria-label="查看'+name+'的夜话" data-card="'+i+'" '+(found?'':'disabled')+'></button><div><small>'+name+'</small><h3>'+(found?title:'未收录')+'</h3>'+ (found?story:clue)+'</div></article>'
   }).join('')
   const back=[[playing?'继续潜行':'合上册子',resume]]
   if(wasMic&&(!game.delivery||game.stage==='signal'))back.push(['重新开麦',()=>mic(true)])
   const tabs=progress.entries.map((e,i)=>'<button data-night="'+i+'" aria-pressed="'+(chapter===e)+'">'+e.label+'　'+e.cards.size+' / '+e.stories.length+'</button>').join('')
   const scores=progress.entries.map((e,i)=>'<button class="nightRow" data-night="'+i+'"><span>'+e.label+' · '+e.title+'</span><strong>'+e.best+' 分</strong><small>'+ (e.wins?'通关 '+e.wins+' 次　'+(e.stars?'★'.repeat(e.stars):'')+(e.fastest?'　最快 '+ms(e.fastest):''):'还没有通关')+'　夜话 '+e.cards.size+' / '+e.stories.length+'　›</small></button>').join('')
   const body=stats?'<div class="scores">'+scores+'</div>每夜只取最高分，刷新纪录时计入差额。':
     (chapters.length>1?'<div class="tabs">'+tabs+'</div>':'')+'<div class="cards">'+cards+'</div>点亮的头像可以打开故事。'
   dialog(stats?hero.name+'　/　夜行积分':hero.name+'　/　'+chapter.label+'　/　'+chapter.title,stats?progress.total+' 分':'夜话册',
     body+(!progress.saved?' 存储不可用，进度仅本次有效。':'')+(wasMic?' 麦克风已释放。':''),[...back,[stats?'夜话册':'夜行积分',()=>album(wasMic,chapter,!stats)]])
   for(const tab of document.querySelectorAll('[data-night]'))tab.onclick=()=>album(wasMic,progress.entries[Number(tab.dataset.night)])
   for(const button of document.querySelectorAll('.found button')){
     button.onclick=()=>{
       snd.play('page');const id=Number(button.dataset.card)
       const [name,title,,story]=chapter.stories[id]
       dialog('303 夜话册　/　'+name,title,'<div class="spread"><span class="portrait p'+(chapter.portraits?.[id]??id)+'"></span><p>'+story+'</p></div>',[['翻回夜话册',()=>album(wasMic,chapter)]])
     }
   }
 }
 $('#album').onclick=()=>album()
 function resize(){
   const scale=Math.min(devicePixelRatio||1,1.75,Math.sqrt(2600000/(innerWidth*innerHeight)))
   canvas.width=Math.max(1,Math.round(innerWidth*scale))
   canvas.height=Math.max(1,Math.round(innerHeight*scale))
   nightSky();cam=null;shown=''
 }
 const orbit=new Orbit(), fingers=new Map()
 function resetView(){orbit.reset();fingers.clear()}
 const surface=$('#app')
 const center=()=>{const [a,b]=fingers.values();return b?[(a.x+b.x)/2,(a.y+b.y)/2,Math.hypot(a.x-b.x,a.y-b.y)]:[a.x,a.y,0]}
 surface.addEventListener('pointerdown',e=>{
   if(!renderer||!game||paused||e.target.closest('button,#lookout,#stick,#shade,header')||fingers.size>=2)return
   surface.setPointerCapture(e.pointerId)
   fingers.set(e.pointerId,{x:e.clientX,y:e.clientY})
 })
 surface.oncontextmenu=e=>{if(game)e.preventDefault()}
 surface.addEventListener('pointermove',e=>{
   if(!fingers.has(e.pointerId))return
   const [x,y,d]=center()
   fingers.set(e.pointerId,{x:e.clientX,y:e.clientY})
   const [u,v,l]=center()
   const dx=(u-x)/innerWidth,dy=(v-y)/innerHeight
   if(d>0||e.buttons===2){
     if(d>3)orbit.zoom(l/d,x*2/innerWidth-1,1-y*2/innerHeight)
     orbit.pan(dx*2,-dy*2)
   }else orbit.rotate(-dx*4,dy*2.3)
 })
 for(const event of ['pointerup','pointercancel','lostpointercapture'])
   surface.addEventListener(event,e=>fingers.delete(e.pointerId))
 surface.addEventListener('wheel',e=>{
   if(!game||paused||!renderer)return
   e.preventDefault()
   orbit.zoom(Math.exp(-Math.sign(e.deltaY)*.16),e.clientX*2/innerWidth-1,1-e.clientY*2/innerHeight)
 },{passive:false})
 $('#reset').onclick=resetView
 $('#plus').onclick=()=>orbit.zoom(1.3)
 $('#minus').onclick=()=>orbit.zoom(1/1.3)
 const keys=new Set(), stick=$('#stick')
 const mobile=navigator.maxTouchPoints>0||matchMedia('(pointer: coarse)').matches
 let finger=null,jx=0,jz=0
 function resetStick(){
   jx=jz=0;finger=null
   stick.querySelector('b').style.transform=''
 }
 function joystick(e){
   if(e.pointerId!==finger)return
   const r=stick.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,z=e.clientY-r.top-r.height/2
   const d=Math.max(r.width*.34,Math.hypot(x,z))
   jx=x/d;jz=z/d
   if(Math.hypot(jx,jz)<.14)jx=jz=0
   stick.querySelector('b').style.transform='translate('+jx*r.width*.34+'px,'+jz*r.height*.34+'px)'
 }
 stick.onpointerdown=e=>{
   if(finger!==null)return
   finger=e.pointerId;stick.setPointerCapture(finger);joystick(e)
 }
 stick.onpointermove=joystick
 stick.onpointerup=stick.onpointercancel=stick.onlostpointercapture=e=>{if(e.pointerId===finger)resetStick()}
 function steer(){
   const down=(a,b)=>Number(keys.has(a)||keys.has(b))
   const x=jx+down('KeyD','ArrowRight')-down('KeyA','ArrowLeft')
   const z=jz+down('KeyS','ArrowDown')-down('KeyW','ArrowUp')
   const soft=down('ShiftLeft','ShiftRight')||finger!==null&&Math.hypot(x,z)<.75
   const yaw=game.walkingStage&&renderer?(game.usesFloor&&Math.abs(orbit.yaw)<.005?0:cam?.[3]||0):0
   game.steer(x*Math.cos(yaw)+z*Math.sin(yaw),z*Math.cos(yaw)-x*Math.sin(yaw),soft)
 }
 function clear(){
   hum.cancel(game);keys.clear();resetStick();fingers.clear()
   game?.steer(0,0)
   if(game)game.release(false)
   pointer=null;space=false;action.classList.remove('down')
 }
 function dialog(label,title,body,choices){
   clear()
   paused=true
   shade.hidden=false
   $('#shade section').scrollTop=0
   set('#eyebrow',label);set('#heading',title)
   $('#copy').innerHTML=body
   const list=$('#options');list.replaceChildren()
   choices.forEach(([text,fn],i)=>{
     const b=document.createElement('button')
     b.textContent=text;b.onclick=fn;if(!i)b.className='gold'
     list.append(b)
   })
   list.firstChild?.focus({preventScroll:true})
 }
 function resume(){
   if(lost)return
   const pausedBefore=snd.scene==='pause'
   snd.setScene(game?active.id:'lobby',game?.phase);if(pausedBefore&&game)snd.play('resume')
   shade.hidden=true;paused=false;prev=performance.now();acc=0
   if(game){game.wait=Math.max(game.wait,22);snd.start()}
   document.activeElement?.blur()
 }
 function showScreen(playing){
   $(playing?'nav':'#archive').prepend($('#album'))
   for(const id of ['#mix','#brand','#record','#home'])$(id).hidden=playing
   for(const id of ['#clock','#watch','#pause','#hud'])$(id).hidden=!playing
 }
 function record(){set('#record span',progress.total.toLocaleString('zh-CN'))}
 $('#record').onclick=()=>album(false,active,true)
 function choose(){
   home()
   const rows=progress.entries.map((e,i)=>{
     const open=progress.available(e)
     const status=!open?'通关'+progress.entries[i-1].label+'解锁':e.wins?'★'.repeat(e.stars)+'　'+e.best+' 分':i?'已解锁':'开始潜行'
     return '<button class="ticket" data-play="'+i+'" '+(open?'':'disabled')+'><img class="shot" alt=""><small>'+e.label+'　 /　0'+(i+1)+'</small><b>'+e.title+'</b><span>'+e.summary+'</span><strong>'+status+(open?'　›':'')+'</strong></button>'
   })
   dialog(hero.name+'　 /　夜间行动','选择关卡','<div class="tickets">'+rows.join('')+'</div>'+(progress.saved?'':'进度仅在本次打开期间保留。'),[['主菜单',home]])
   const voice=document.createElement('button')
   voice.id='mic';voice.innerHTML='<i>'+icon('mic')+'</i>第一夜 · 真声模式'
   voice.onclick=()=>{active=progress.entries[0];mic()}
   $('#options').append(voice)
   document.querySelectorAll('[data-play]').forEach(b=>{
     const e=progress.entries[+b.dataset.play],img=b.querySelector('.shot')
     const asset=id=>window.stills?.[id]||'src/stills/'+id+'.webp'
     img.onerror=()=>{img.onerror=null;img.src=asset(e.image)}
     img.src=asset(hero.id!=='rush'?'night-'+e.id:e.id==='reunion'&&!progress.available(e)?'sweep':e.cover||e.image)
     b.onclick=()=>launch(e)
   })
   const next=progress.entries.findIndex(e=>progress.available(e)&&!e.wins)
   $('[data-play="'+(next<0?progress.entries.indexOf(active):next)+'"]').focus({preventScroll:true})
 }
 function launch(entry){
   if(!progress.available(entry))return
   active=entry
   play()
 }
 function home(){
   ++token;clear();snd.stopMic();game=null;resetView();cam=null;mode='manual';showScreen(false);record();resume()
 }
 function play(mic=false){
   clear()
   if(!mic)snd.stopMic()
   mode=mic?'mic':'manual'
   resetView();snd.start();game=active.create();if(!game.usesFloor)game.world=new DormWorld();cam=null;lookout.full=false;$('#hud').classList.toggle('nightTwo',!!game.usesFloor);set('#clock small',active.label);set('#mint',game.delivery?'✦ 看便签':'✦ 猫薄荷');game.sound=id=>{
     if(id==='hum'&&mode==='mic'&&game.delivery)return
     if(id==='win'||id==='oops')snd.setScene('end')
     snd.play(id,game,id==='signalOK'?.19:0)
     if(id==='warn'&&game.warn.some(Boolean))snd.play('turn',game,.1)
   }
   flashUntil=0;game.wait=42;shown=''
   showScreen(true);resume();hud()
 }
 function interrupt(help=false,why=''){
   const playing=game&&!game.done
   if(playing){snd.setScene('pause');snd.play('pause')}
   const wasMic=mode==='mic'
   ++token;snd.stopMic();mode='manual'
   const choices=[[playing?'继续潜行':'知道了',resume]]
   if(playing){
     choices.push(['声音设置',mixer],['选择关卡',choose],['夜话册',()=>album(wasMic)],['主菜单',home],['重新开始',()=>play()])
     if(game.reunion)choices.push([(game.tapCall?'关闭':'开启')+'点按轻唤',()=>{game.tapCall=!game.tapCall;resume()}])
     if(wasMic||game.delivery&&game.stage==='signal')choices.push([wasMic?'重新开麦':'开麦哼暗号',()=>mic(true)])
   }
   dialog('DORM 303   /   '+(game?active.label:'潜行指南'),help?'潜行指南':'夜深了，歇一会儿',
   (help&&game&&active.help?active.help:help?'<strong>呼噜响时动，室友翻身就停。</strong>\n金色节拍能盖住声音。按住慢撕、慢吃，轻点可抢时间。警觉满格就会吵醒室友。\n\n拖动画面旋转，滚轮或双指缩放，右键或双指平移，R 复位。移动方向跟随镜头。\nWASD 或方向键移动，Shift 潜行。摇杆轻推慢走，推满快走。梯上向下或向上，松开停住。靠近目标后空格或点击操作，按 E 选第二项。吹面时向上拖动或按 Shift 加力。Esc 暂停。\n\n真声模式下可用轻吹降温，其他操作仍用按键。手电扫窗时保持安静。':'')+
   (why?'\n'+why:'')+(wasMic?'\n麦克风已释放，直接继续将使用手动模式。':''),choices)
 }
 function pause(){
   if(game&&!game.done&&!visible())interrupt()
 }
 async function mic(continuing=false){
   const code=!!(continuing&&game?.delivery)
   if(code&&game.stage!=='signal')return
   snd.setScene('calibrate')
   const id=++token
   const fallback=()=>{++token;snd.stopMic();mode='manual';continuing?resume():play()}
   if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia){
     const download=location.protocol==='file:'?'可在支持麦克风的浏览器中使用 localhost 或 HTTPS。':'<a class="offlineLink" href="303.html" download="303.html">下载离线版</a>，用浏览器打开后再试，或使用 HTTPS / localhost。'
     dialog('真声模式','当前浏览器无法开麦',download+'<br>本局可继续用按键或触控。离线文件与局域网存档分开保存。',[['手动继续',fallback],['主菜单',home]])
     return
   }
   dialog('真声模式',code?'校准轻哼':'麦克风校准','仅在本机分析音量与节奏，不录音、不上传。\n建议佩戴耳机，减少外放干扰。\n<strong id="level">请允许麦克风访问</strong>',[['改用手动模式',fallback],['主菜单',home]])
   try{
     const ok=await snd.calibrate(msg=>set('#level',msg),()=>{
       if(id===token){
         if(game)interrupt(false,'麦克风已断开。')
         else home()
       }
     },code)
     if(ok&&id===token){
       mode='mic'
       if(code)hum.awaitSilence=true
       if(continuing)resume();else play(true)
     }
   }catch(e){
     if(id!==token)return
     snd.stopMic()
     snd.setScene('pause')
     dialog('真声模式','暂时无法开麦',e.name==='NotAllowedError'?'未获麦克风权限，手动模式同样可以通关。':e.name==='Error'?e.message:'当前麦克风不可用，请检查设备或浏览器权限。',[['使用手动模式',fallback],['主菜单',home]])
   }
 }
 function finish(){
   collect()
   snd.stopMic()
   const g=game,won=g.stage==='win'
   if(won&&g.reunion&&!g.epilogue&&!reduced){
     g.epilogue=true
     const close=()=>{
       if(game!==g||g.epilogue!==true)return
       g.epilogue='seen';finish()
     }
     dialog('303　/　次日清晨','他一直知道','<img class="towel" alt="学长睡在纸箱里的旧衣上，旁边多了条干毛巾">李大爷：“明早别忘了换干的。”',[['查看通报',close]])
     $('.towel').src=window.stills?.towel||'src/stills/towel.webp'
     setTimeout(close,3500)
     return
   }
   if(!won&&!reduced&&!g.reacted){
     g.reacted=true
     $('#hud').hidden=true
     const caption=document.createElement('div')
     caption.className='reaction'
     caption.textContent=['林学霸：这道题，叫半夜加餐？','张水牛：谁把我叫醒了？','王老六：又踩我床架！','李大爷：303，还没睡？'][g.culprit]||(g.usesFloor?g.reason:'哗啦！面汤洒了！')
     caption.textContent=local(caption.textContent)
     $('#app').append(caption)
     setTimeout(()=>{caption.remove();if(game===g)finish()},940)
     return
   }
   const next=progress.entries[progress.entries.indexOf(active)+1]
   const unlocked=won&&next&&!progress.available(next)
   if(unlocked)snd.play('unlock',null,1.45)
   const gain=progress.finish(active,g)
   const again=()=>mode==='mic'&&!g.usesFloor?mic():play()
   const report=nightReport(g,active,progress,gain,unlocked?next:null,icon)
   dialog('303 夜巡社　/　'+active.label+(won?' · 通关纪要':' · 违纪通报'),report.title,report.body,[...(!won&&g.checkpoint?[['从 300 接应',()=>{g.retry();$('#hud').hidden=false;lookout.tick=-100;resetView();resume();hud()}]]:[]),...(won&&next&&progress.available(next)?[['进入'+next.label,()=>launch(next)]]:[]),['重新开始',again],['选择关卡',choose],['主菜单',home]])
 }
 function begin(e,secondary=false){
   if(!game||paused||game.wait||game.done||game.move)return
   if(e?.pointerId!==undefined){
     if(pointer!==null||e.button!==0)return
     e.preventDefault()
     pointer=e.pointerId;origin=e.clientY
     e.currentTarget.setPointerCapture(pointer)
   }
   if(hum.active)hum.cancel(game)
   const reading=game.delivery&&!game.ordered
   game.press(secondary)
   if(game.message){
     game.message=false
     dialog('02:36　/　300','昨晚的照片','<div class="keepsake"><img alt="毕业那天，学长在他怀里睡着了"><div>“我上车了。<br>它还去敲门的话，麻烦带它回纸箱。”<p>它还在等你开门呢。</p></div></div>',[['接它回家',resume]])
     $('.keepsake img').src=window.stills?.graduation||'src/stills/graduation.webp'
   }
   if(reading&&game.ordered){
     const reply=mode=>()=>{game.reply(mode);resume()}
     dialog('02:17   /   尾号 303','骑手发来消息','<div class="message">我在楼下了。放在 304 和 305 之间的取餐架，还是老地方挂篮？<br>看见宿管了，回我个消息。</div>先回一句，出门后仍能换路。',[
       ['请别出声',reply('quiet')],['帮扶吊篮',reply('basket')],['先保温',reply('wait')]])
   }
 }
 function end(e,cancel=false){
   if(e&&e.pointerId!==pointer)return
   if(hum.active)return
   pointer=null
   if(!paused&&game&&!game.done){
     game.release(!cancel)
     if(game.done)finish()
     else collect()
   }
 }
 const target=$('#target'), mint=$('#mint')
 mint.onclick=()=>{
   if(game&&!paused&&!game.done&&game.stage==='walk'){
     if(game.byMint)game.press(true)
     else game.tip(game.delivery?'窗台左边有张字条。':'窗台左边，是学长最爱的猫薄荷。')
   }
 }
 target.onpointerdown=e=>{
   const task=game?.reunion&&game.floorUI()
   if(task?.nest&&!task.knock)return
   begin(e,!!task?.knock)
 }
 action.onpointerdown=e=>begin(e)
 alt.onpointerdown=e=>begin(e,true)
 window.addEventListener('pointerup',e=>end(e))
 window.addEventListener('pointercancel',e=>end(e,true))
 window.addEventListener('pointermove',e=>{
   if(game?.held&&game.stage==='cool'&&e.pointerId===pointer)
     game.force=Math.min(1,Math.max(0,.48+(origin-e.clientY)/Math.min(210,innerHeight*.38)))
 })
 function callCat(){
   if(game?.reunion&&game.phase==='guide'&&!game.held&&!game.pet&&!paused&&!game.done)game.guide.command(game,true)
 }
 $('#callCat').onclick=callCat
 document.addEventListener('keydown',e=>{
   if(e.repeat||e.ctrlKey||e.metaKey||e.altKey)return
   if(e.code==='KeyR')resetView()
   if(e.code==='KeyQ')callCat()
   if(e.code==='KeyM'&&game?.usesFloor&&!paused)lookout.full=!lookout.full
   if(e.code==='Escape'){
     if(visible()&&!lost&&!game?.done){if($('#level')){if(game?.delivery){++token;snd.stopMic();mode='manual';resume()}else home()}else resume()}
     else pause()
     return
   }
   if(visible()||innerHeight>innerWidth)return
   if(e.code==='Enter'&&!game&&document.activeElement===document.body){e.preventDefault();start.click();return}
   if(game&&/^(Key[WASD]|Arrow.*|Shift.*)$/.test(e.code)){
     e.preventDefault();keys.add(e.code)
   }
   if(e.code==='Space'&&game){
     e.preventDefault()
     space=true;begin(null,e.shiftKey&&game.stage==='cool')
   }
   if(e.code==='KeyE'&&!alt.hidden&&game&&!game.held){begin(null,true);end()}
   if(e.key==='Shift'&&game?.held&&game.stage==='cool')game.force=.8
 })
 document.addEventListener('keyup',e=>{
   keys.delete(e.code)
   if(e.code==='Space'&&space){space=false;end()}
   if(e.key==='Shift'&&game?.held)game.force=.48
 })
 $('#audio').onclick=()=>{
   snd.muted=!snd.muted;snd.start()
   $('#audio').innerHTML='<i>'+icon(snd.muted?'mute':'sound')+'</i>'
   $('#audio').title=snd.muted?'开启声音':'关闭声音'
   $('#audio').setAttribute('aria-label',$('#audio').title)
 }
 $('#help').onclick=()=>interrupt(true)
 $('#pause').onclick=pause
 $('#voiceCode').onclick=()=>{
   if(!game?.usesFloor||game.stage!=='signal'||paused)return
   if(mode==='mic'){hum.cancel(game);snd.stopMic();mode='manual';game.tip('麦克风已关闭，仍可用按键。')}
   else mic(true)
 }
 start.onclick=roster
 $('#full').hidden=!document.fullscreenEnabled
 $('#full').onclick=()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{})}
 window.addEventListener('resize',()=>{resize();if(innerHeight>innerWidth)pause()})
 window.addEventListener('blur',pause)
 function suspend(){
   if($('#level')){if(game?.delivery)interrupt(false,'校准已取消。');else home()}else pause()
   snd.stopMic()
   snd.ctx?.suspend().catch(()=>{})
 }
 window.addEventListener('pagehide',suspend)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend()})
 const bars=['林学霸','张水牛','王老六'].map((name,i)=>{
   const div=document.createElement('div')
   div.setAttribute('role','meter');div.setAttribute('aria-label',name+'警觉')
   div.setAttribute('aria-valuemin','0');div.setAttribute('aria-valuemax','100')
   div.innerHTML='<span class="portrait p'+(i+1)+'"></span><strong class="roommate">'+name+'</strong><span class="sense"></span><output></output><i><b></b></i>'
   $('#watch').append(div)
   return div.querySelector('b')
 })
 function showHint(text,el=$('#hint')){
   if(el.dataset.line===text)return
   el.dataset.line=text
   el.replaceChildren()
   const parts=text.split(/(WASD|Shift|[WASDE]|空格|方向键|[↑↓]|[0-9]+(?:[.]\d+)? 秒|轻点两次|轻点一次|长按|按住|松手|松开|摇杆|轻推|向上推|向下推|向左推|向右推|短哼|长哼)/)
   for(const [index,part] of parts.entries()){
     if(!part)continue
     if(index%2){
       const tag=document.createElement(/^(WASD|Shift|[WASDE]|空格|方向键|[↑↓])$/.test(part)?'kbd':'mark')
       tag.textContent=part;el.append(tag)
     }else el.append(part)
   }
 }
 function hud(){
   const g=game,s=g.stage
   if(g.done)return
   snd.update(g);collect()
   let [speaker,title,button,hint,second]=stageText[s]||[0,'','','']
   const travel=s==='signal'||s==='haul'||g.walkingStage||s==='stairs'||s==='climb'
   stick.hidden=!(travel&&mobile)
   $('#controls').classList.toggle('travel',travel&&mobile)
   $('#controls').classList.toggle('moving',travel)
   if(g.walkingStage&&!g.usesFloor){
     if(!g.near)button=g.soft?'潜行中':mobile?'轻推潜行':'Shift 潜行'
     hint=g.near?(s==='walk'?'红烧牛肉面，还没过期！':'终于摸到床梯了'):(mobile?'摇杆':'WASD / 方向键')+' · '+(s==='walk'?'窗前的红凳有点碍事':'床梯旁有双拖鞋')
     if(g.walking&&!g.near)hint=g.soft?'地毯上几乎没有声音':'脚步声有点重…'
     if(g.byMint&&!g.mint){second='撒猫薄荷';hint='窗边这盆，学长最喜欢了'}
     if(s==='walk'&&g.mint)hint=g.near?'学长不会扒窗了 · 轮到我的夜宵了':'面桶还在窗前小桌上'
   }
   if(s==='stairs'||s==='climb'){
     const up=s==='climb'
     hint=g.ladder===0?(mobile?'摇杆':up?'W / ↑':'S / ↓')+(up?' 上攀':' 下爬')+' · 呼噜能盖住脚步声':
       g.snoring?'现在，轻一点…':'嘘，床架还在晃…'
   }
   if(s==='water')hint='绿线 '+g.waterTarget+'–'+(g.waterTarget+10)+'% · 松手停水'
   if(s==='cat')hint=g.pounce?'爪子抬起来了！扒窗前只剩 1.5 秒':'等它走，火腿肠就能留给老六'
   const cool=s==='cool',ready=cool&&g.temp<=58
   if(ready){button='开吃';hint='最香的一口 · 50–56°C'}
   else if(cool&&mode==='mic')hint='对麦克风轻吹，或按住控温'
   if(cool&&ready&&g.held)hint='松开，再轻点开吃'
   if(s==='lights'&&g.lightOff){button='藏好了';hint='脚步声越来越近…'}
   if(s==='friend'&&!g.food){button='等室友睡着';hint='火腿肠给学长了，等室友翻身吧'}
   const task=g.floorUI?.()||g.deliveryUI?.()
   $('#voiceCode').hidden=!(g.delivery&&s==='signal')
   if(g.delivery&&s==='signal'){
     set('#voiceCode',mode==='mic'?'关麦 · '+Math.round(snd.level())+' dB':'开麦哼暗号')
     const voice=mode==='mic',key=voice||mobile?'':'空格 '
     task.hint=g.hums<2?'呼噜时 '+key+(voice?'短哼': '轻点')+(g.hums?'一次':'两次'):
       g.held&&g.signalTicks>=33?(voice?'现在停声':'现在松开')+' · 确认暗号':
       '呼噜时 '+(voice?'长哼':key+'长按')+' 0.55 秒'
   }
   $('#callCat').hidden=!(g.reunion&&g.phase==='guide'&&g.tapCall)
   if(g.reunion&&s==='stairs')hint='306 敲了一下，左边没有回音。'
   if(s==='stairs')title=hero.opening[g.reunion?2:g.delivery?1:0]
   $('#lookout').hidden=$('#kit').hidden=!g.usesFloor
   if(g.usesFloor){
     $('#hud').classList.toggle('touch',mobile)
     lookout.draw(g,!renderer)
     const gear=g.items?.names||[]
     const kit=$('#kit'),trail=g.reunion&&g.phase!=='search'
     kit.classList.toggle('trail',!!trail)
     if(trail){
       const step=g.phase==='home'?'door':task?.lit?'light':task?.knock?'tap':g.guide.state==='fear'?'fear':'lead'
       if(kit.dataset.line!==step){
         kit.dataset.line=step
         kit.innerHTML=icon('trailPaw')+'<b>›</b>'+icon('nest')+'<b>›</b>'+icon('dormDoor')+'<strong>303</strong>'
       }
       kit.setAttribute('aria-label',step==='door'?'学长已安顿，回寝关门':'先带学长到旧纸箱，再回寝')
     }else{
       kit.removeAttribute('aria-label')
       showHint(g.reunion?'300 ←　303　→ 306':(gear.length?'随身 · '+gear.join(' / '):mobile?'靠近物件 · 点副动作':'靠近物件 · E 互动')+(g.ally?'　室友望风':''),$('#kit'))
     }
     if(g.delivery&&s==='stairs')hint=g.ladder===0?(mobile?'向下推摇杆':'按 S 下梯')+' · 去桌边看手机':hint
   }
   if(g.reunion&&g.phase==='guide'&&(g.pet||g.guide.state==='fear'||g.guide.state==='wait'))speaker=5
   if(task){title=task.title;button=task.primary;second=task.secondary;hint=task.hint}
   if(speaker===5&&g.reunion&&!task?.knock)title=g.pet?'呼噜噜…':g.guide.state==='fear'?'喵！':'等你招手'
   const amount=({stairs:3,climb:3,tear:2,eat:5})[s]
   const portrait=$('#objective span')
   if(portrait.className!=='portrait p'+speaker)portrait.className='portrait p'+speaker
   set('#objective small',progress.entries[0].stories[speaker][0]+(speaker===0?'　/　心声':''))
   set('#objective h2',local(title))
   set('#objective div',(amount?'◆'.repeat(g.count)+'◇'.repeat(amount-g.count)+'　':'')+(g.reunion?(g.phase==='search'?'楼层群 · 寻找学长':g.phase==='home'?'回寝 · 关门':task?.knock?'安顿学长':'303 门左 · 旧纸箱'):g.delivery?(g.taken?'完好 '+Math.round(g.integrity)+'% · 温热 '+g.warmth+'%':g.ordered?'订单 303 · '+({hall:'走廊',balcony:'阳台',dorm:'寝室'}[g.region]||'取餐中'):'订单 303 · 待查看'):mode==='mic'?'麦克风 +'+Math.round(snd.level())+' dB':g.food?'火腿肠 × 1':g.ally?mates[2].name+'在望风':'学长吃饱了'))
   const warning=g.warn.findIndex(Boolean)
   const line=warning>=0?mates[warning].name[0]+'：'+mates[warning].mutter+'  ·  停手 '+ms(150-g.quiet):''
   set('#toast',line|| (g.idle>=780?'肚子要叫了！':g.noticeTime?g.notice:''))
   set('#clock span','02:'+String((Math.floor(g.time/3600)+(g.reunion?36:g.delivery?17:0))%60).padStart(2,'0'))
   bars.forEach((bar,i)=>{
     const person=bar.parentElement.parentElement
     person.classList.toggle('alert',g.warn[i])
     person.classList.toggle('rustle',g.rustle===i&&g.rustleTicks>0)
     bar.style.width=g.alert[i]+'%'
     const state=g.warn[i]?'alarm':g.alert[i]>0?'ear':'sleep'
     if(person.dataset.state!==state){
       person.dataset.state=state
       person.querySelector('.sense').innerHTML=icon(state)
     }
     const level=String(Math.floor(g.alert[i]))
     if(person.getAttribute('aria-valuenow')!==level){
       person.setAttribute('aria-valuenow',level)
       person.querySelector('output').textContent=level+'%'
       person.title=person.getAttribute('aria-label')+' '+level+'%'
     }
   })
   $('#heat').classList.toggle('delivery',!!task)
   $('#heat').classList.toggle('danger',!!task&&task.meter>.75&&s!=='signal')
   $('#heat').hidden=!cool&&(!task||!task.readout)
   if(task){
     set('#heat div',task.readout)
     set('#heat small',local(task.detail||''))
     $('#heat meter').value=(task.meter||0)*100
   }
   if(cool){
     set('#heat div',g.temp.toFixed(1)+'°C')
     set('#heat small','香味  '+Math.round(g.scent)+'%')
     $('#heat meter').value=g.scent
   }
   let label=g.snoring?'呼噜中':'等呼噜',fill=0,color='#ffcb57',pin=g.beat/g.period,
     track='linear-gradient(90deg,#395175 '+3600/g.period+'%,#db9f3b 0 '+100*g.stop/g.period+'%,#395175 0)'
   if(s==='water'){
     label='水位 '+Math.floor(g.progress*100)+'%'
     pin=g.progress;track='linear-gradient(90deg,#5888b9 '+g.waterTarget+'%,#69ce9c 0 '+(g.waterTarget+10)+'%,#ff7446 0)'
   }else if(cool&&!ready){
     label=g.truck?'车声掩护':g.blow>=.91?'快停！':g.blow>=.69?'猛吹':g.blow>=.28?'轻吹':'吹到 58°C'
     pin=g.blow||0;track='linear-gradient(90deg,#38506c 28%,#51c39b 28% 69%,#ffcb57 69% 91%,#dc514b 91%)'
   }else if(['friend','cat','lights','sweep','calm'].includes(s)){
     const duration=s==='cat'?g.catTime:s==='friend'?150:s==='lights'&&!g.ally?120:180
     label=ms(duration-g.age);fill=s==='calm'?g.progress:1-g.age/duration;pin=fill
     track='#395175';color='#67d4be'
   }else if(g.held&&!cool&&!task){
     label='进行中 '+Math.floor(g.progress*100)+'%';pin=fill=g.progress;track='#395175'
   }else if(g.thunder){label='雷声掩护';track='#db9f3b';pin=(g.age-48)/150}
   else if(g.snoring)label='呼噜 '+ms(g.stop-g.beat)
   $('#tempo').classList.toggle('masked',g.reunion&&g.region==='hall'?g.roar:Boolean(g.cover)&&!['calm','friend','cat','water','sweep','lights','cool'].includes(s))
   if(g.reunion&&g.region==='hall'){
     label=g.pet?'安抚':g.held?'轻唤':g.drum?(g.roar?'轰鸣掩护':'滚筒'):'手电曝光'
     pin=fill=Math.min(1,g.pet?1-g.pet/39:g.held?g.hold/27:g.drum?(g.drum-1)%480/480:g.world.exposure)
     track=g.drum&&!g.held?'linear-gradient(90deg,#395175 15%,#58d9bf 15% 40%,#395175 40%)':'#395175'
     color=g.drum?'#ffffff33':'#ff725a'
   }
   set('#tempo strong',label)
   $('.track').style.background=track
   $('.track b').style.background=color
   $('.track b').style.width=100*fill+'%'
   $('.track span').style.left=Math.min(99,pin*100)+'%'
   if(!mobile){
     hint=hint.replaceAll('副键',' E ').replaceAll('主动作','空格')
     if(s==='haul')hint='A / D 稳篮 · 松手后按 S 离开'
     if(s==='walk'&&g.delivery&&!g.ordered&&!g.action()&&!g.world.checkingDoor&&!g.world.caughtSight&&g.region==='dorm')hint='WASD 移动 · 去窗前看手机'
     if(g.walkingStage&&!g.usesFloor&&!g.near&&!second)hint='WASD 移动 · 按住 Shift 慢走'
   }
   showHint(local(hint))
   action.querySelector('kbd').hidden=mobile||s==='sweep'||(!g.usesFloor&&g.walkingStage&&!g.near)||s==='lights'&&g.lightOff
   set('#action span',local(button))
   alt.querySelector('kbd').hidden=mobile
   alt.classList.toggle('knock',!!task?.knock&&!task.lit)
   alt.hidden=!second
   if(second)set('#alt span',local(second))
   action.hidden=!g.usesFloor&&mobile&&g.byMint&&!g.mint&&!g.near
   action.classList.toggle('down',g.held)
   const block=g.walkingStage&&!g.near&&!g.usesFloor||g.wait>0||g.move>0||s==='sweep'||s==='lights'&&g.lightOff||s==='friend'&&!g.food
   action.style.opacity=block?.73:1
 }
 function draw(dt){
   let s=game?.stage||'title'
   if(game?.done)s=game.lastStage||'sweep'
   const goal=viewFor(s,ratio(),game)
   if(game){goal[3]+=orbit.yaw;goal[4]=Math.min(1.55,goal[4]+orbit.pitch)}
   if(s==='title'&&!reduced)goal[3]+=Math.sin(t*.34)*.022
   if(!cam||reduced||s==='title')cam=goal
   else cam=cam.map((x,i)=>x+(goal[i]-x)*(1-Math.exp(-dt*(s==='tear'?4.8:9))))
   const dot=$('#dot')
   dot.hidden=game?.usesFloor||!game?.walkingStage||!!renderer
   if(!dot.hidden){
     dot.style.left=50+game.x*6+'%'
     dot.style.top=46+game.z*9+'%'
     dot.style.transform='rotate('+(Math.PI-game.facing)+'rad)'
   }
   if(!renderer){
     $('#ripple').hidden=true
     target.hidden=mint.hidden=$('#cue').hidden=true
     const image=game?.reunion?'reunion':game?.delivery?'delivery':({route:'stairs',signal:'stairs',haul:'stairs',hall:'sweep',walk:'stairs',return:'stairs',eat:'cool',crush:'cool',window:'cool',climb:'stairs',lights:'sweep'})[s]||s
     if(canvas.dataset.still!==image){
       canvas.dataset.still=image
       canvas.style.backgroundImage='url("'+(window.stills?.[image]||'src/stills/'+image+'.webp')+'")'
     }
     return
   }
   const d=renderer.data
   d.cameraMatrix.set(E.camera(cam,ratio()))
   if(game)orbit.apply(d.cameraMatrix)
   pose(d,game,t,reduced)
   if(cam[3]<-.24)d.shift[41*4+3]=0
   renderer.draw()
   const ripple=$('#ripple'),foot=game?.foot
   ripple.hidden=!foot||game.time-foot.at>24||game.done
   if(!ripple.hidden){
     const [x,y]=E.project(d.cameraMatrix,foot.x,.035,foot.z)
     const pct=(game.time-foot.at)/24
     ripple.style.cssText='left:'+x+'%;top:'+y+'%;opacity:'+(1-pct)+';width:'+((foot.soft?2:4.4)*(.3+pct)*orbit.scale)+'vw;border-color:'+(foot.soft?'#86f7d9':game.world.lightAt(game.x)>.1?'#ff7659':'#ffcc65')
   }
   mint.hidden=game?.usesFloor||s!=='walk'||game.mint||game.done
   if(!mint.hidden){
     const [x,y]=E.project(d.cameraMatrix,-1.29,2.25,-2.946)
     mint.hidden=x<10||x>93||y<14||y>75
     mint.style.left=x+'%';mint.style.top=y+'%'
     mint.classList.toggle('near',game.byMint)
   }
   const routeUI=game?.floorUI?.()||game?.deliveryUI?.()
   const point=routeUI?routeUI.point:game&&({
     window:[0,2.78,-3],walk:[0,1.45,-1.85],return:[2.1,.55,2.45],stairs:[2.12,[1.64,1.02,.41][game.count],2.49],
     tear:[-.58-game.count*.15,1.15,-1.85],
     water:[1.28,1.56,-2.03],climb:[2.12,.41,2.49],
     cool:[0,1.4,-1.66],eat:[.06,1.73,-1.98],crush:[0,1.38,-1.66],
     calm:[3.15,2.77,-1.38],friend:[-3.15,2.75,1.15],cat:[.21,1.68,-2.52],lights:[0,1.8,3.6]
   })[s]
   target.hidden=!point||game.wait>0||game.move>0||game.held||game.done||game.lightOff||s==='friend'&&!game.food
   const cue=$('#cue')
   cue.hidden=true
   if(!target.hidden){
     const [x,y]=E.project(d.cameraMatrix,...point)
     const off=x<4||x>96||y<10||y>85
     target.hidden=off
     target.style.left=x+'%';target.style.top=y+'%'
     const note=routeUI?routeUI.pointLabel:{walk:game.delivery?'外卖订单':game.near?'红烧牛肉面':'窗前小桌',return:'床梯',window:'窗栓',tear:'调料包',water:'热水机',cool:'泡面 · '+game.temp.toFixed(1)+'°C',eat:'还剩 '+(5-game.count)+' 口',cat:game.pounce?'学长抬爪了！':'学长来讨食',friend:'王老六在看你',calm:'张水牛停鼾了',lights:'李大爷来了',crush:'空面桶'}[s]
     if(note||off){
       cue.hidden=false
       const dx=point[0]-game.x
       cue.textContent=off&&game.usesFloor&&game.region==='hall'&&Math.abs(dx)>2
         ?(dx<0?'← ':'→ ')+note+' · '+Math.abs(dx).toFixed(1)+' m'
         :off?'目标在画外 · 复位视角':local(note)
       cue.style.left=Math.min(81,Math.max(19,x+(s==='walk'||x>56?12:-12)))+'%'
       cue.style.top=Math.min(65,Math.max(20,y+3))+'%'
     }
     target.disabled=!!routeUI?.nest&&!routeUI.knock
     target.setAttribute('aria-label',routeUI?.nest?(routeUI.knock?'轻敲箱沿':'旧纸箱'):$('#action span').textContent)
   }
   $('#fx').hidden=!(s==='title'||s==='stairs')
   if(!$('#fx').hidden)Array.from($('#fx').children).forEach((el,i)=>{
     const [x,y]=E.project(d.cameraMatrix,i===1?3.46:-3.52,3.27,i===2?.79:-2.38)
     el.style.left=x+'%';el.style.top=y+'%'
     el.hidden=game?.warn[i]||i===1&&game&&!game.snoring
   })
 }
 function frame(now){
   requestAnimationFrame(frame)
   const dt=(now-prev)/1000;prev=now
   if(lost||document.hidden||innerHeight>innerWidth)return
   if(!paused){
     if(dt>2&&game){pause();return}
     t+=Math.max(0,dt)
     if(game&&!game.done){
       acc+=Math.min(.15,dt)
       steer()
       const input=snd.level()
       const hearing=game.delivery&&game.stage==='signal'&&mode==='mic'
       const voiced=hearing&&input>4&&snd.samples&&HumGate.voiced(snd.samples,snd.ctx.sampleRate)
       while(acc>=1/60&&!game.done){
         if(!game.usesFloor)game.world.ambientStep()
         if(hearing)hum.tick(game,input,voiced)
         game.step(game.usesFloor?0:input);acc-=1/60
       }
       if(game.delivery&&mode==='mic'&&game.stage!=='signal'){
         hum.cancel(game);snd.stopMic();mode='manual'
       }
       if(game.done)finish()
       else hud()
     }
   }
   if(!paused||shown!=='paused')draw(Math.max(0,Math.min(.1,dt)))
   shown=paused?'paused':''
 }
 canvas.addEventListener('webglcontextlost',e=>{
   e.preventDefault();lost=true;suspend()
 })
 canvas.addEventListener('webglcontextrestored',()=>{renderer=E.render(canvas,mesh,T);lost=false;shown=''})
 resize()
 try{renderer=E.render(canvas,mesh,T);draw(0)}
 catch(error){
   console.warn('简化画面',error)
   renderer=null
   $('#lens').hidden=true
   $('#simple').hidden=false
   $('#fx').hidden=target.hidden=true
   canvas.classList.add('flat')
   draw(0)
 }
 start.disabled=false;dress()
 showScreen(false);record();requestAnimationFrame(frame)
}
