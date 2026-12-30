// A schematic view stays north-up even when the 3D camera orbits.
class Lookout {
 constructor(canvas){
  this.el=canvas;this.ctx=canvas.getContext('2d')
  this.full=false
  canvas.onclick=()=>{this.full=!this.full}
 }
 draw(g,flat){
  const a=this.el,c=this.ctx,w=g.world,h=w.guard
  const full=flat||this.full
  a.classList.toggle('expanded',full)
  const height=full?470:138
  if(a.height!==height)a.height=height
  const X=x=>210+x*35,Z=z=>full?230+z*36:44+(z-3.5)*36
  const rect=(x,z,b,d,col)=>{c.fillStyle=col;c.fillRect(X(x),Z(z),b*35,d*36)}
  const dot=(x,z,r,col)=>{c.beginPath();c.arc(X(x),Z(z),r,0,Math.PI*2);c.fillStyle=col;c.fill()}
  const label=(text,x,y,col='#eff6ff',size=15)=>{c.fillStyle=col;c.font='bold '+size+'px system-ui';c.fillText(text,x,y)}
  c.fillStyle='#0c1932';c.fillRect(0,0,420,height)
  const status=['lights','sweep'].includes(g.stage)?'查寝':({patrol:'巡逻',listen:'倾听',inspect:'调查',search:'搜索'})[h.state]
  label('03F   /   '+status,13,23,w.exposure?'#ff8068':'#8fe8c9',17)
  label(w.exposure?'暴露 '+Math.ceil(100*w.exposure)+'%':w.hidden?'掩体后':w.light?'灯亮':'灯灭',168,23,w.light||w.exposure?'#ffbf67':'#c1d5fa')
  label(full?'收起  −':'全图  ＋',338,23)
  if(full){
   rect(-3.75,-5.05,7.5,1.55,'#345972');rect(1.05,-3.5,.8,2.36,'#385065')
   rect(-1.57,-1.16,3.14,4.2,'#3a5174');rect(-.68,3.04,1.36,.55,'#385065')
   rect(-.68,-1.74,1.36,.58,'#da9352');dot(-.3,-.91,21,'#b7694b')
   for(const x of [-3.3,1.72])for(const z of [-1.69,.83])rect(x,z,1.58,2.28,'#253958')
   for(const [id,x,z] of g.items.spots)if(!g.items.has(id))dot(x,z,4,'#98d8ea')
   dot(0,-4.85,7,'#ffcc65');dot(g.items.catX,g.items.catZ,5,'#ff805a')
   label('吊篮',222,63);label('阳台',103,83);label('小桌',193,184);label('床梯',275,326)
   label('303',118,267);label('浅蓝点 · 道具与室友',14,455,'#99d6ee')
  }
  rect(-5.5,3.9,11,1.75,w.light?'#735c42':'#2a405e')
  rect(-.68,3.49,1.36,.41,w.door>.74?'#7ce1af':'#c5825f')
  label('303',195,Z(3.84),'#10233d',13)
  for(const o of w.covers)rect(o.x-o.w,o.z-o.d,o.w*2,o.d*2,'#93adc7')
  if(!w.kicked)dot(1.1,5.2,3,'#91e5e3')
  rect(3.23,4.92,.74,.57,'#4582a3')
  if(!g.taken)dot(4.9,4.8,6,'#ffcc65')
  if(w.visitor)dot(5.05,3.82,5,'#f3a099')
  c.save();c.beginPath();c.rect(17,Z(3.86),386,65);c.clip()
  c.fillStyle='rgba(255,206,112,.36)';c.beginPath();c.moveTo(X(h.x),Z(h.z))
  for(let i=-12;i<=12;i++){
    let t=h.angle+i*h.half/12,r=.1
    while(r<h.range&&!w.blocked(h.x+Math.sin(t)*r,h.z+Math.cos(t)*r))r+=.11
    c.lineTo(X(h.x+Math.sin(t)*r),Z(h.z+Math.cos(t)*r))
  }
  c.fill();c.restore()
  dot(h.x,h.z,7,'#ff7d62')
  if(full||g.z>=3.45){dot(g.x,g.z,8,'#10192e');dot(g.x,g.z,5,'#6effd0')}
  if(full){label('● 我',295,455,'#6effd0');label('● 宿管',338,455,'#ff7d62')}
 }
}
