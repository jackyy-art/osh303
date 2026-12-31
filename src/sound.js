// Audio clocks never feed the simulation. No microphone connection to speakers.
class Sound {
  muted=false
  token=0
  cache=new Map()
  loops=new Map()
  shots=new Set()
  levels={music:.55,air:.45,fx:.82,cues:.86}
  scene='lobby'
  start(){
    try{
      if(!this.ctx){
        const c=this.ctx=new (window.AudioContext||window.webkitAudioContext)()
        const limiter=c.createDynamicsCompressor()
        limiter.threshold.value=-9;limiter.knee.value=7;limiter.ratio.value=9
        limiter.attack.value=.003;limiter.release.value=.15
        this.out=c.createGain();this.out.connect(limiter);limiter.connect(c.destination)
        this.buses={}
        try{
          const data=JSON.parse(localStorage.getItem('303-mix')||'{}')
          for(const k in this.levels)if(data[k]>=0&&data[k]<=1&&typeof data[k]==='number')this.levels[k]=data[k]
        }catch{}
        for(const k in this.levels){
          const b=this.buses[k]=c.createGain();b.gain.value=this.levels[k];b.connect(this.out)
        }
        this.setScene(this.scene)
        for(const id of ['snore','keys','ladder','tap','warn','stepWood','stepRug','stepSoft'])this.load(id)
      }
      this.ctx.resume().catch(()=>{})
      this.gain(this.out,this.muted||this.scene==='calibrate'?0:1,.012)
    }catch(e){console.warn('音频不可用',e)}
  }
  gain(node,v,time=.09){
    if(!node||!this.ctx)return
    const t=this.ctx.currentTime
    node.gain.cancelScheduledValues(t)
    node.gain.setTargetAtTime(v,t,time)
  }
  volume(k,v){
    this.levels[k]=Math.max(0,Math.min(1,v))
    this.gain(this.buses?.[k],this.levels[k],.02)
    try{localStorage.setItem('303-mix',JSON.stringify(this.levels))}catch{}
  }
  load(id){
    if(this.cache.has(id))return this.cache.get(id)
    const ext=['lobby','album','reunion','homeward','noodles','delivery','danger','dorm','hall','balcony'].includes(id)?'mp3':'wav'
    const task=(async()=>{
      const raw=window.audioBank?.[id]
      let bytes
      if(raw)bytes=Uint8Array.from(atob(raw),c=>c.charCodeAt(0)).buffer
      else{
        const r=await fetch('src/audio/'+id+'.'+ext)
        if(!r.ok)throw Error(r.status)
        bytes=await r.arrayBuffer()
      }
      return this.ctx.decodeAudioData(bytes)
    })().catch(e=>{console.warn('无法载入 '+id,e);this.cache.delete(id);return null})
    this.cache.set(id,task)
    return task
  }
  loop(slot,id,bus,level,fade=.28){
    if(!this.ctx)return
    const old=this.loops.get(slot)
    if(old&&old.id===id){
      if(old.level!==level){old.level=level;this.gain(old.node,level,fade)}
      return
    }
    if(old){
      this.gain(old.node,0,fade)
      old.src?.stop(this.ctx.currentTime+fade*6)
      this.loops.delete(slot)
    }
    if(!id)return
    const rec={id,level}
    this.loops.set(slot,rec)
    this.load(id).then(buf=>{
      if(this.loops.get(slot)!==rec)return
      if(!buf){this.loops.delete(slot);return}
      const c=this.ctx,src=rec.src=c.createBufferSource(),node=rec.node=c.createGain()
      src.buffer=buf;src.loop=true;node.gain.value=0
      src.connect(node);node.connect(this.buses[bus]);src.start()
      this.gain(node,rec.level,fade)
    })
  }
  reunionTheme(phase){
    this.loop('theme',phase==='search'?'reunion':'homeward','music',phase==='home'?.78:.69,.5)
  }
  setScene(scene,phase='search'){
    const changed=this.scene!==scene
    this.scene=scene
    if(changed)this.duck=0
    if(!this.ctx)return
    const quiet=['pause','calibrate','end'].includes(scene)
    if(scene==='reunion')this.reunionTheme(phase)
    else this.loop('theme',quiet?null:scene,'music',scene==='lobby'?.9:.66,.22)
    this.loop('room',scene==='calibrate'?null:'dorm','air',quiet?.19:.65)
    this.loop('pulse',null,'air',0,.12)
    this.loop('hands',null,'fx',0,.022)
    this.previous=null
    if(changed||quiet||scene==='lobby'){
      for(const s of this.shots)if(!['tap','select','back'].includes(s.key))s.stop()
    }
    this.gain(this.buses.music,this.levels.music)
    this.gain(this.out,this.muted||scene==='calibrate'?0:1,.02)
  }
  async play(id,game=null,delay=0){
    const c=this.ctx
    if(!c||this.muted||!id||this.scene==='calibrate')return
    if(game?.reunion&&game.region==='hall'&&id==='snore')return
    const t=c.currentTime,scene=this.scene
    const cue=['warn','safe','keys','snore','win','oops','story','unlock','dangerPing','ready','signalOK'].includes(id)
    const vol={pawstep:.29,boxNest:.5,snore:.74,keys:.92,tap:.31,stepRug:.41,stepSoft:.29,stepWood:.5,ladder:.52,cat:.35,hum:.31,story:.46,warn:.58,ready:.39,dangerPing:.41,turn:.59,select:.42,safe:.35,signalOK:.31,phone:.36,thunder:.53,truck:.5}
    const pos={snore:.53,cat:-.28,scratch:-.32,keys:-.46,door:-.23,slipper:.44,turn:[-.52,.53,-.48][game?.warn?.findIndex(Boolean)]}
    const patrol=id==='patrolStep'
    const dx=(game?.world?.guard.x??0)-(game?.x??0)
    const source=game?.reunion?({pawstep:game.guide.x,boxNest:-1.18,purr:game.guide.x,cat:game.guide.x,scratch:-24,drum:-10.4,keys:game.world.guard.x,tap:game.knock>10?-1.18:24})[id]:null
    const pan=Number.isFinite(source)?Math.max(-.9,Math.min(.9,(source-game.x)/6)):patrol?Math.max(-.92,Math.min(.92,dx/7)):pos[id]??Math.max(-.5,Math.min(.5,(game?.x||0)*.24))
    const span=id==='snore'&&game?(game.stop-36)/60:0
    if(['snore','keys','warn','dangerPing','phone'].includes(id))this.duck=t+(span||1.2)
    const b=await this.load(patrol?'stepWood':id)
    if(!b||(scene!==this.scene&&!['tap','select','back'].includes(id))||this.muted||c.currentTime-t>.38)return
    const src=c.createBufferSource(),g=c.createGain()
    src.key=id;src.buffer=b
    const vary=/^(step|ladder|slurp|tear|rope|door|turn|pat|hum)/.test(id)
    src.playbackRate.value=span?b.duration/span:vary?.95+Math.random()*.1:1
    if(patrol)src.playbackRate.value=.74
    g.gain.value=patrol?(game.region==='hall'?.57:.21)/(1+.13*dx*dx):vol[id]??.64
    if(id==='pawstep')g.gain.value/=1+.18*(source-game.x)**2
    if(this.analyser&&game?.delivery)g.gain.value*=.22
    src.connect(g)
    const dest=this.buses[cue?'cues':'fx']
    if(c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan;g.connect(p);p.connect(dest)}
    else g.connect(dest)
    if(this.shots.size>=14)this.shots.values().next().value.stop()
    this.shots.add(src);src.onended=()=>this.shots.delete(src)
    src.start(c.currentTime+delay)
  }
  update(g){
    if(!this.ctx||g.done)return
    const s=g.stage,p=this.previous||{},risk=Math.max(g.world?.exposure||0,g.balance||0,g.tension||0,g.lamp||0)
    const threat=g.warn.some(Boolean)||s==='lights'||s==='sweep'||risk>.72
    const region=s==='hall'||s==='lights'||s==='sweep'?'hall':s==='signal'||s==='haul'||g.open?'balcony':g.region||'dorm'
    if(g.reunion){
      this.reunionTheme(g.phase)
      const cat=g.guide
      if(g.phase==='guide'&&cat.moving&&Math.hypot(cat.x-g.x,cat.z-g.z)<4&&g.world.clock>=(p.nextPaw??0)){
        this.play('pawstep',g)
        p.nextPaw=g.world.clock+74
      }
    }
    this.loop('room',region,'air',g.reunion?.46:.64)
    this.loop('pulse',threat?'danger':null,'air',.75,.14)
    const hands=g.held&&s==='water'?'pour':s==='cool'&&g.blow>0?'blow':null
    this.loop('hands',hands,'fx',hands==='blow'?.23+.24*g.blow:.47,.019)
    if(g.world){
      const h=g.world.guard,distance=Math.abs(h.x-g.x)
      const stride=Math.floor(g.world.clock/32)
      if(distance<9&&s!=='lights'&&s!=='sweep'&&p.stride!==undefined&&p.stride!==stride&&Math.abs(h.x-p.guardX)>.0001)this.play('patrolStep',g)
      if(distance<8&&h.state==='listen'&&p.guard!=='listen')this.play('keys',g)


    }
    if(p.s!==s){
      const hit={route:'phone',cat:'cat',friend:'turn',calm:'turn',sweep:'blanket'}
      if(p.s==='water')this.play('waterStop',g)
      if(p.s==='window')this.play('window',g)
      if(hit[s])this.play(hit[s],g)
    }
    if(p.temp>58&&g.temp<=58)this.play('ready')
    if(p.alert&&!g.warn.some(Boolean))this.play('safe')
    if(risk>.75&&!p.high)this.play('dangerPing')
    if(s==='calm'&&g.held&&!p.held)this.play('pat',g)
    if(p.food&&!g.food)this.play(p.s==='cat'?'purr':'bag',g)
    if(g.mint&&!p.mint&&!g.delivery)this.play('clip',g)
    if(g.taken&&!p.taken)this.play('bag',g)
    const duck=threat?.22:this.ctx.currentTime<this.duck?(g.reunion?.55:.37):g.reunion&&g.held?.63:1
    const mix=duck*this.levels.music*(this.analyser?.18:1)
    if(p.mix!==mix)this.gain(this.buses.music,mix,mix<p.mix?.035:.32)
    this.previous={s,nextPaw:p.nextPaw,stride:Math.floor((g.world?.clock||0)/32),guardX:g.world?.guard.x,time:g.time,guard:g.world?.guard.state,visitor:g.world?.visitor,temp:g.temp,alert:g.warn.some(Boolean),high:risk>.75,held:g.held,food:g.food,mint:g.mint,taken:g.taken,mix}
  }
  stopMic(){
    ++this.token
    this.stream?.getTracks().forEach(t=>t.stop())
    this.input?.disconnect()
    this.stream=this.input=this.analyser=null
  }
  async calibrate(update,lost,hum=false){
    this.stopMic()
    this.start()
    const token=this.token
    if(!this.ctx||!navigator.mediaDevices?.getUserMedia)throw Error('请使用 localhost 或 HTTPS 并允许浏览器访问麦克风。')
    const pending=navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:false,autoGainControl:false}}).then(s=>{
      if(token!==this.token){s.getTracks().forEach(t=>t.stop());return null}
      return s
    })
    const stream=await Promise.race([pending,new Promise((_,reject)=>setTimeout(()=>reject(Error('授权超时，请使用手动模式。')),8000))])
    if(token!==this.token||!stream)return false
    this.stream=stream
    stream.getAudioTracks()[0].onended=()=>{if(this.token===token)lost()}
    this.input=this.ctx.createMediaStreamSource(stream)
    const analyser=this.analyser=this.ctx.createAnalyser()
    analyser.fftSize=4096
    this.samples=new Float32Array(analyser.fftSize)
    this.input.connect(analyser)
    const levels=[]
    for(let i=0;i<60;i++){
      await new Promise(r=>setTimeout(r,50))
      if(this.token!==token)return false
      levels.push(this.db())
      update('请保持安静 · '+Math.ceil((60-i)/20)+' 秒')
    }
    this.floor=levels.sort((a,b)=>a-b)[30]
    for(let i=0;i<80;i++){
      if(this.token!==token)return false
      update(hum?'现在轻哼一声「嗯」':'现在请对麦克风轻吹一下')
      if(this.level()>=(hum?8:6)&&(!hum||HumGate.voiced(this.samples,this.ctx.sampleRate)))return true
      await new Promise(r=>setTimeout(r,50))
    }
    throw Error(hum?'未听到稳定的哼声，请重试或手动继续。':'未识别到轻吹，请检查设备或使用手动模式。')
  }
  db(){
    this.analyser.getFloatTimeDomainData(this.samples)
    let sum=0
    for(const a of this.samples)sum+=a*a
    return Math.max(-60,10*Math.log10(sum/this.samples.length))
  }
  level(){return this.analyser?Math.max(0,this.db()-this.floor):0}
}
