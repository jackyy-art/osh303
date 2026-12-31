// North stays fixed. Both the strip and expanded plan sample the live world,
// independent of the camera. The inset reads the same occluders as patrol AI.
class Lookout {
 constructor(canvas){
  this.el=canvas;this.ctx=canvas.getContext('2d');this.full=false
  canvas.onclick=()=>{this.full=!this.full}
 }
 draw(g,flat){
  const w=g.world,h=visibleGuard(g),full=flat||this.full
  if(this.last===g&&this.expanded===full&&g.time-this.tick<4&&g.stage===this.stage)return
  this.last=g;this.tick=g.time;this.expanded=full;this.stage=g.stage
  const el=this.el,c=this.ctx,W=840,H=full?566:256
  el.classList.toggle('expanded',full)
  if(el.width!==W||el.height!==H){el.width=W;el.height=H}
  c.fillStyle='#0c172e';c.fillRect(0,0,W,H)
  const rect=(x,y,b,d,col)=>{c.fillStyle=col;c.fillRect(x,y,b,d)}
  const dot=(x,y,r,col)=>{c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fillStyle=col;c.fill()}
  const text=(t,x,y,col='#e6edf9',size=28,align='left')=>{
   c.fillStyle=col;c.textAlign=align;c.font='bold '+size+'px system-ui';c.fillText(t,x,y)
  }
  const mint='#86f7ce',gold='#ffd06b',red='#ff886a',ink='#0c172e'
  const status=['lights','sweep'].includes(g.stage)?'查寝':w.checkingDoor?'查门':({observe:'驻足',patrol:'巡逻',listen:'倾听',inspect:'调查',search:'搜索'})[h.state]
  text('3F  /  '+status,24,42,w.exposure?red:mint,35)
  text(w.exposure?'暴露 '+Math.ceil(100*w.exposure)+'%':w.hidden?'掩体后':g.region==='hall'?'近 '+(300+w.section(g.x))+' 室':g.region==='balcony'?'303 阳台':'303 室',420,42,w.exposure?red:'#d4e4ff',32,'center')
  text(full?'收起  −':'全层  ＋',817,42,mint,32,'right')
  const X=x=>420+13.2*x
  for(let i=0;i<7;i++){
   const x=X(8*(i-3))
   rect(x-50,59,100,55,i===3?'#2b625c':'#253657')
   text(300+i,x,98,i===3?mint:'#cfdbed',32,'center')
   rect(x-17,111,34,6,i===3&&w.door>.74?mint:'#8e9fbc')
   rect(x-52.8,122,106,full?47:72,'#273952')
   const brightness=i===3&&status==='查寝'?1:w.lights[i]
   if(brightness){c.globalAlpha=.42*brightness;rect(x-52.8,122,106,full?47:72,gold);c.globalAlpha=1}
  }
  for(const xx of [8,782])for(let n=0;n<5;n++)rect(xx+n*9,76,6,38-n*4,'#819aba')
  const sy=full?145:160
  rect(36,sy,768,2,'#819aba')
  const me=(x,y)=>{dot(x,y,15,ink);dot(x,y,10,mint)}
  if(!g.taken&&g.ordered){rect(X(12.9)-10,sy-12,20,24,gold)}
  dot(X(h.x),sy,12,red)
  if(g.region==='hall')me(X(g.x),sy-11)
  else me(420,sy-25)
  if(!full){
   const offset=h.x-g.x
   text((offset<0?'◀ ':'▶ ')+Math.abs(offset).toFixed(1)+' m',24,236,red,30)
   text(g.taken?'返回 303':g.ordered?'取餐架  304 / 305':'宿舍楼 · 三层',815,236,gold,30,'right')
   return
  }
  const room=g.region!=='hall',center=room?0:Math.max(-22,Math.min(22,g.x))
  const sx=room?46:54,sz=room?28:116
  const px=x=>420+(x-center)*sx,py=z=>room?332+z*sz:222+(z-3.5)*sz
  c.save();c.beginPath();c.rect(13,181,814,329);c.clip()
  rect(13,181,814,330,'#111f36')
  const box=(x,z,b,d,col)=>rect(px(x),py(z),b*sx,d*sz,col)
  if(room){
   box(-3.75,-5.05,7.5,1.55,'#335871');box(1.05,-3.5,.8,2.36,'#42657e')
   box(-1.57,-1.16,3.14,4.2,'#385678');box(-.68,3.04,1.36,.8,'#354e68')
   box(-.68,-1.74,1.36,.58,'#cb8753');dot(px(-.3),py(-.91),15,'#ba7152')
   for(const x of [-3.3,1.72])for(const z of [-1.69,.83])box(x,z,1.58,2.28,'#253958')
   for(const [id,x,z] of g.items.spots)if(!g.items.has(id))dot(px(x),py(z),6,'#a6dbee')
   dot(px(0),py(-4.85),8,gold);dot(px(g.items.catX),py(g.items.catZ),6,'#fc905b')
   text('阳台',120,218);text('吊篮',439,217);text('小桌',260,302);text('床梯',540,406)
  }
  for(let i=0;i<7;i++){
   const x=8*(i-3)
   box(x-4,3.9,8,1.75,w.lights[i]>.12?'#765c3d':'#293e5f')
   box(x-.68,3.49,1.36,.41,x===0&&w.door>.74?mint:'#d29b76')
   if(!room)text(300+i,px(x),py(3.77),ink,24,'center')
  }
  for(const o of w.covers)box(o.x-o.w,o.z-o.d,o.w*2,o.d*2,'#96adc5')
  if(!w.kicked)dot(px(1.1),py(5.2),5,'#91e5e3')
  box(3.23,4.92,.74,.57,'#4582a3')
  if(!g.taken)dot(px(12.9),py(4.8),9,gold)
  if(w.visitor)dot(px(8),py(3.82),6,'#f3a099')
  if(Math.abs(h.x-center)<14){
   c.save();c.beginPath();c.rect(px(-29),py(-1.16),58*sx,6.96*sz);c.clip()
   c.fillStyle='rgba(255,206,112,.42)';c.beginPath();c.moveTo(px(h.x),py(h.z))
   for(let i=-12;i<=12;i++){
     const t=h.angle+i*h.half/12,dx=Math.sin(t),dz=Math.cos(t)
     let r=.1
     while(r<h.range&&h.z+dz*r>=-1.16&&h.z+dz*r<=5.8&&!w.blocked(h.x+dx*r,h.z+dz*r,h))r+=.14
     c.lineTo(px(h.x+dx*r),py(h.z+dz*r))
   }
   c.fill();c.restore();dot(px(h.x),py(h.z),10,red)
  }
  me(px(g.x),py(g.z));c.restore()
  text('● 自己',25,548,mint,26);text('● 宿管',171,548,red,26)
  text(room?'浅蓝点 · 物件与室友':'金色 · 取餐架　灰蓝 · 掩体',812,548,'#a2d4ed',25,'right')
 }
}
