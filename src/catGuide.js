// Two lanes with transfer points just beyond the ends of the carts.
class CatGuide {
 constructor(){
   this.x=-24;this.z=4.03;this.state='door'
   this.lit=this.safe=this.panic=this.cool=this.scared=this.calls=this.stride=0
   this.target=null;this.path=[]
   this.yaw=Math.PI;this.attention=0;this.nuzzle=0
 }
 distance(g){return Math.hypot(g.x-this.x,g.z-this.z)}
 command(g,voice){
   if(['door','box','fear'].includes(this.state))return
   const d=this.distance(g)
   if(d>(voice?7:(g.gestureRange??3.6)))return g.tip('再靠近一点 · '+d.toFixed(1)+' m')
   if(voice){
     if(this.cool)return
     this.cool=72;this.calls++
     if(!g.roar)g.loud=true
     g.emit('轻唤',g.x,g.z,g.roar?.12:.56,'hum')
     this.target={x:g.x,z:Math.max(3.96,g.z)}
   }else{
     if(g.world.blocked(this.x,this.z,g))return g.tip('柜子挡住了手势，绕到另一侧或长按轻唤')
     this.target=null
   }
   this.state=voice||this.state==='wait'?'follow':'wait'
   this.attention=20
   g.gesture=28
   g.tip(this.state==='wait'?'学长蹲下了，等你招手。':'耳朵动了，它听懂了。')
   this.next=0
 }
 route(w,to){
   const pts=[this,to]
   for(const c of w.covers)for(const x of [c.x-.95,c.x+.95])
     for(const z of [3.96,5.15])if(Math.abs(x-this.x)<10)pts.push({x,z})
   const cost=pts.map(()=>Infinity),prev=[],seen=new Set()
   cost[0]=0
   for(;;){
     let i=-1
     for(let j=0;j<pts.length;j++)if(!seen.has(j)&&cost[j]<(cost[i]??Infinity))i=j
     if(i<0)return []
     if(i===1)break
     seen.add(i)
     const a=pts[i]
     pts.forEach((b,j)=>{
       if(seen.has(j)||w.blocked(b.x,b.z,a,.1))return
       const n=cost[i]+Math.hypot(b.x-a.x,b.z-a.z)+(w.sees((a.x+b.x)/2,(a.z+b.z)/2)?3:0)
       if(n<cost[j]){cost[j]=n;prev[j]=i}
     })
   }
   const path=[]
   for(let i=1;i;i=prev[i])path.unshift({x:pts[i].x,z:pts[i].z})
   return path
 }
 // Ear flick leads the turn. A frightened cat faces its escape route.
 step(g){
   const x=this.x,z=this.z
   if(this.attention)this.attention--
   if(this.nuzzle)this.nuzzle--
   this.advance(g)
   const moving=this.moving&&Math.hypot(this.x-x,this.z-z)>.001
   const aim=this.state==='box'?.35:this.state==='door'&&!g.met?Math.PI:
     moving?Math.atan2(this.x-x,this.z-z):Math.atan2(g.x-this.x,g.z-this.z)
   const delta=Math.atan2(Math.sin(aim-this.yaw),Math.cos(aim-this.yaw))
   if(this.attention<17)this.yaw+=Math.max(-.14,Math.min(.14,delta))
 }
 advance(g){
   const w=g.world
   this.moving=false
   if(this.cool)this.cool--
   if(this.state==='door'||this.state==='box')return
   const seen=w.sees(this.x,this.z)
   this.lit=seen?this.lit+1:0
   if(this.panic)this.panic--
   if(this.state!=='fear'&&!this.panic&&this.lit>=33){
     this.scared++;this.state='fear';this.panic=120;this.safe=0
     const cover=w.covers.map(c=>c.x).sort((a,b)=>Math.abs(a-this.x)-Math.abs(b-this.x))[0]
     this.target={x:this.x+Math.max(-2.5,Math.min(2.5,cover-this.x)),z:3.96}
     this.next=0
     g.emit('猫叫',this.x,this.z,.38,'cat')
     g.tip('学长怕光，靠近按 E 安抚。')
   }
   if(this.state==='fear'){
     this.safe=seen?0:this.safe+1
     if(this.safe>=(this.scared===1?90:180)){this.state='wait';this.target=null}
     if(this.panic>99||!this.target)return
   }
   if(this.state==='wait'||g.pet)return
   const d=this.distance(g)
   if(!this.target&&d>5.5){this.state='wait';g.tip('学长在回头找你。');return}
   const settling=g.box&&this.state==='follow'&&!this.target
   const to=settling?{x:-1.18,z:4.02}:this.target||{x:g.x,z:Math.max(3.96,g.z)}
   if(this.distance(to)<(this.target||settling?.06:1.08)){this.target=null;return}
   if(!this.next||g.time>=this.next){
     this.next=g.time+12;this.path=this.route(w,to)
     if(!this.path.length){this.state='wait';this.target=null;g.tip('绕到柜子另一边接它。');return}
   }
   const p=this.path[0]
   if(!p)return
   const len=this.distance(p),ds=Math.min(len,2.15/60)
   if(len>0){
     this.x+=(p.x-this.x)*ds/len;this.z+=(p.z-this.z)*ds/len
     this.stride+=ds*9;this.moving=true
   }
   if(len===ds)this.path.shift()
 }
}
if(typeof module!=='undefined')module.exports=CatGuide
