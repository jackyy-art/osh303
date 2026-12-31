// A voiced onset needs energy above the measured room floor and periodicity.
// Sample values are used only in memory; there is no recording or speech service.
class HumGate {
 constructor(){this.reset()}
 reset(){this.awaitSilence=false;this.active=false;this.hot=this.quiet=this.cooldown=0}
 static voiced(samples,rate){
   // Work on the newest ~42 ms. Downsample before the correlation search.
   const stride=Math.max(1,Math.round(rate/6000)),limit=Math.floor(rate/75/stride)
   const start=Math.max(0,samples.length-3*limit*stride)
   let mean=0,n=0
   for(let i=start;i<samples.length;i+=stride){mean+=samples[i];n++}
   mean/=n
   for(let d=Math.ceil(rate/420/stride);d<=limit;d++){
     let cross=0,x2=0,y2=0
     for(let i=start+d*stride;i<samples.length;i+=stride){
       const x=samples[i]-mean,y=samples[i-d*stride]-mean
       cross+=x*y;x2+=x*x;y2+=y*y
     }
     if(cross>0&&cross*cross>.49*x2*y2&&x2>1e-7)return true
   }
   return false
 }
 tick(g,level,voiced){
   if(this.awaitSilence){
     this.quiet=voiced&&level>=5?0:this.quiet+1
     if(this.quiet>=6)this.reset()
     return
   }
   if(g.stage!=='signal'||g.wait||g.done){this.reset();return}
   if(this.cooldown){this.cooldown--;return}
   if(!this.active){
     if(g.held||!voiced||level<8){this.hot=0;return}
     if(++this.hot<4)return
     this.hot=0
     if(!g.snoring)return
     g.press()
     this.active=g.held
     this.quiet=0
   }else{
     this.quiet=voiced&&level>=5?0:this.quiet+1
     if(this.quiet>=4||g.signalTicks>=90){
       g.release();this.active=false;this.cooldown=8
     }
   }
 }
 cancel(g){if(this.active)g?.release(false);this.reset()}
}
if(typeof module!=='undefined')module.exports=HumGate
