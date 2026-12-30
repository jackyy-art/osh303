// The shared simulation owns navigation, noise, warnings, and the final inspection.
// Route actions use their own counters so cancelling a press never awards progress.
class DeliveryNight extends (typeof module==='undefined'?Night:require('./game.js')) {
  constructor(random=Math.random){
    super(random)
    this.delivery=true
    this.route=null
    this.food=false
    this.taken=false
    this.lamp=this.tension=this.hums=this.doorFrames=this.haulFrames=0
    this.lastHum=-Infinity
    this.clean=true
  }
  get ending(){return this.route==='door'?'走廊幽灵':'空中接单员'}
  get lift(){return this.haulFrames/300}
  press(alt=false){
    if(this.done||this.wait||this.held||this.move)return
    switch(this.stage){
      case 'walk':
        if(alt){
          if(this.byMint&&!this.mint){
            this.mint=true
            this.memories.add(0)
            this.tip('便签：灯快亮就停。吊绳拉紧要松手。')
          }
        }else if(this.near)this.goto('route')
        else this.tip('去窗边桌台看取餐消息')
        return
      case 'route':
        this.route=alt?'basket':'door'
        this.goto(alt?'signal':'hall')
        return
      case 'signal':
        if(alt||this.time-this.lastHum<24)return
        this.lastHum=this.time
        this.sound('hum')
        if(!this.snoring){
          this.clean=false
          this.noise('哼错暗号',25,[.7,1.15,.45])
          if(!this.done)this.tip('等呼噜响起再轻哼')
          return
        }
        this.sound('signalOK')
        this.noise('轻哼',12,[.7,1,.5])
        if(!this.done&&++this.hums===3)this.goto('haul',15)
        return
      default: super.press(alt)
    }
  }
  receive(){
    if(this.route==='door'){this.x=0;this.z=2.6;this.facing=0}
    this.taken=true
    this.memories.add(this.route==='door'?1:2)
    this.perfect=this.clean
    this.goto('return',18)
    this.tip('拿到了！把外卖藏进被窝。')
  }
  step(mic=0){
    const before=this.stage,waiting=this.wait
    super.step(mic)
    // The first night's sweep story does not belong to this chapter.
    if(before==='sweep'&&this.stage==='win')this.memories.delete(4)
    if(waiting||this.done||before!==this.stage)return
    if(before==='hall'){
      // The sensor cools while stopped. A snore masks most of the bolt's rattle.
      this.lamp=Math.max(0,Math.min(1,this.lamp+(this.held?(this.snoring?.002:.013):-.009)))
      if(this.lamp>=1)return this.fail('走廊灯亮了！松手等灯值回落，再借呼噜拉门。',3)
      if(this.lamp>.8)this.clean=false
      if(!this.held)return
      if(++this.doorFrames%60===0){
        this.sound('door')
        this.noise('门轴',19,[1.35,.7,.45])
        if(!this.done&&this.doorFrames===240)this.receive()
      }
    }else if(before==='haul'){
      this.tension=Math.max(0,Math.min(1,this.tension+(this.held?.009:-.014)))
      if(this.tension>=1)return this.fail('绳结松了，外卖摔了！分几次拉，松手能卸力。')
      if(this.tension>.8)this.clean=false
      if(!this.held)return
      if(++this.haulFrames%75===0){
        this.sound('rope')
        this.noise('吊绳摩擦',12,[.9,.6,.5])
        if(!this.done&&this.haulFrames===300)this.receive()
      }
    }
  }
  deliveryUI(){
    switch(this.stage){
      case 'route':return {title:'外卖到了，怎么拿？',hint:'正门快，怕亮灯 · 阳台要对三声暗号',primary:'走正门',secondary:'走阳台',meter:0,readout:'选取餐路线'}
      case 'hall':return {title:'轻拉门缝取餐',hint:'借呼噜拉门 · 松手降灯值，满格就暴露',primary:'按住拉门',meter:this.lamp,readout:'灯值 '+Math.round(this.lamp*100)+'% · 开门 '+Math.floor(this.doorFrames/2.4)+'%'}
      case 'signal':return {title:'给楼下三声暗号',hint:'呼噜响时轻点，每声间隔至少 0.4 秒',primary:this.time-this.lastHum<24?'等一等':'哼一声',meter:this.hums/3,readout:'暗号 '+this.hums+' / 3'}
      case 'haul':return {title:'别把绳子拉断了',hint:'分段提篮 · 张力高就松手，篮子不会掉',primary:'按住提篮',meter:this.tension,readout:'张力 '+Math.round(this.tension*100)+'% · 高度 '+Math.floor(this.lift*100)+'%'}
      default:return null
    }
  }
}
if(typeof module!=='undefined')module.exports=DeliveryNight
