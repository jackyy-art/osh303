// Short filtered-noise foley. The microphone graph is never connected to output.
class Sound {
  muted=false
  token=0
  start(){
    try {
      if(!this.ctx){
        const c=this.ctx=new (window.AudioContext||window.webkitAudioContext)()
        this.out=c.createGain();this.out.connect(c.destination)
        this.noise=c.createBuffer(1,c.sampleRate*2,c.sampleRate)
        const data=this.noise.getChannelData(0)
        for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
      }
      this.ctx.resume().catch(()=>{})
      this.out.gain.value=this.muted?0:1
    }catch{}
  }
  play(id,length=1.3){
    const c=this.ctx
    if(!c||this.muted||!this.out)return
    const sound=(type,hz,end,dur,amp,delay=0)=>{
      const t=c.currentTime+delay
      const g=c.createGain(),noise=type==='noise'
      const src=noise?c.createBufferSource():c.createOscillator()
      const filter=noise?c.createBiquadFilter():src
      if(noise){
        src.buffer=this.noise;src.loop=true;filter.type='bandpass'
        filter.Q.value=.82;src.connect(filter)
      }else src.type=type
      filter.frequency.setValueAtTime(hz,t)
      filter.frequency.exponentialRampToValueAtTime(end,t+dur)
      filter.connect(g);g.connect(this.out)
      g.gain.setValueAtTime(0,t)
      g.gain.linearRampToValueAtTime(amp,t+dur*.17)
      g.gain.exponentialRampToValueAtTime(.0001,t+dur)
      src.start(t);src.stop(t+dur+.02)
    }
    switch(id){
      case 'snore':
        sound('noise',165,470,length,.55)
        sound('triangle',87,62,length,.086)
        sound('noise',310,108,length*.45,.42,length*.53);break
      case 'step': sound('sine',175,54,.32,.22);sound('noise',940,135,.22,.23);break
      case 'truck':case 'growl':sound('noise',70,280,2,.68);break
      case 'keys':for(let i=0;i<4;i++)sound('noise',4900,1830,.27,.1,i*.43);break
      case 'rip':sound('noise',2500,620,.56,.3);break
      case 'slurp':sound('noise',600,1800,.46,.17);break
      case 'warn':sound('triangle',371,210,.42,.19);break
      case 'oops':sound('triangle',297,44,.8,.2);sound('noise',150,44,.48,.33);break
      case 'win':sound('sine',610,990,.67,.15);break
      default:sound('sine',490,316,.13,.09)
    }
  }
  stopMic(){
    ++this.token
    this.stream?.getTracks().forEach(t=>t.stop())
    this.input?.disconnect()
    this.stream=this.input=this.analyser=null
  }
  async calibrate(update,lost){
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
      update('现在请对麦克风轻吹一下')
      if(this.level()>=6)return true
      await new Promise(r=>setTimeout(r,50))
    }
    throw Error('未识别到轻吹，请检查设备或使用手动模式。')
  }
  db(){
    this.analyser.getFloatTimeDomainData(this.samples)
    let sum=0
    for(const a of this.samples)sum+=a*a
    return Math.max(-60,10*Math.log10(sum/this.samples.length))
  }
  level(){return this.analyser?Math.max(0,this.db()-this.floor):0}
}
