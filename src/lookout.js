// North stays fixed. Both the strip and expanded plan sample the live world,
// independent of the camera. The inset reads the same occluders as patrol AI.
class Lookout {
 constructor(canvas){
  this.el=canvas;this.ctx=canvas.getContext('2d');this.full=false
  canvas.onclick=()=>{this.full=!this.full;canvas.blur()}
  canvas.onkeydown=e=>{
   if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();if(!e.repeat)canvas.click()}
  }
 }
 draw(g,flat){
  const w=g.world,h=visibleGuard(g),full=flat||this.full
  if(this.last===g&&this.expanded===full&&g.time-this.tick<4&&g.stage===this.stage)return
  this.last=g;this.tick=g.time;this.expanded=full;this.stage=g.stage
  const el=this.el,c=this.ctx,W=840,H=full?514:199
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
  const icon=(path,x,y,color,size=38)=>{
   c.save();c.translate(x-size/2,y-size/2);c.scale(size/24,size/24)
   c.strokeStyle=color;c.lineWidth=2.25;c.lineCap=c.lineJoin='round'
   c.stroke(new Path2D(path));c.restore()
  }
  const eye='M2 12Q12 -2 22 12Q12 26 2 12ZM15 12A3 3 0 1 0 9 12A3 3 0 1 0 15 12'
  const duty={
   巡逻:'M3 8H20L15 3M21 16H4L9 21',
   驻足:'M7 4V20M17 4V20',
   倾听:'M5 10a7 7 0 1 1 12 5c-3 3-2 7-7 7-2 0-3-1-3-3M9 10a3 3 0 1 1 5 2l-2 3',
   搜索:'M16 16L22 22M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10',
   调查:eye,查寝:eye,查门:'M4 21V3H19V21ZM14 12H15'
  }
  el.setAttribute('aria-expanded',String(full))
  el.title='3F · '+status+' · '+(w.caughtSight?'暴露':w.hidden?'掩体后':'宿管 '+Math.abs(h.x-g.x).toFixed(1)+' m')+(flat?'':' · M 切换地图')
  el.setAttribute('aria-label',el.title)
  text('3F',22,44,mint,38)
  icon(duty[status]||eye,110,29,red,39)
  text((h.x<g.x?'◀ ':'▶ ')+Math.abs(h.x-g.x).toFixed(1)+' m',150,41,red,32)
  if(w.exposure||w.hidden){
    icon(w.exposure?eye:'M12 2L21 6V12Q20 19 12 22Q4 19 3 12V6Z',448,29,w.exposure?red:mint)
    if(w.exposure){rect(482,24,200,10,'#4c3745');rect(482,24,200*w.exposure,10,red)}
  }
  if(g.reunion&&g.phase==='guide')icon('M4 10V19L12 22L20 19V10M4 7L12 10L20 7L12 4ZM4 7L1 11L9 14L12 10L15 14L23 11L20 7M12 10V22',383,29,gold,46)
  if(!flat)icon(full?'M3 9H9V3M15 3V9H21M3 15H9V21M15 21V15H21':'M3 9V3H9M15 3H21V9M3 15V21H9M15 21H21V15',800,29,mint,40)
  const X=x=>420+13.2*x
  for(let i=0;i<7;i++){
   const x=X(8*(i-3))
   rect(x-50,59,100,55,i===w.section(g.x)?'#2b625c':'#253657')
   text(300+i,x,98,i===w.section(g.x)?mint:'#cfdbed',32,'center')
   rect(x-17,111,34,6,i===3&&w.door>.74?mint:'#8e9fbc')
   rect(x-52.8,122,106,full?47:72,'#273952')
   const brightness=i===3&&status==='查寝'?1:w.lights[i]
   if(brightness){c.globalAlpha=.42*brightness;rect(x-52.8,122,106,full?47:72,gold);c.globalAlpha=1}
  }
  for(const xx of [8,782])for(let n=0;n<5;n++)rect(xx+n*9,76,6,38-n*4,'#819aba')
  const sy=full?145:160
  rect(36,sy,768,2,'#819aba')
  const me=(x,y)=>{
    c.save();c.translate(x,y);c.rotate(Math.PI-g.facing)
    const arrow=new Path2D('M0 -19L14 14L0 9L-14 14Z')
    c.lineWidth=6;c.strokeStyle=ink;c.stroke(arrow);c.fillStyle=mint;c.fill(arrow);c.restore()
  }
  const guard=(x,y)=>{
    dot(x,y,16,ink);icon(eye,x,y,red,33)
  }
  const paw=(x,y)=>{
    dot(x,y,10,'#ff943b')
    for(const i of [-1,0,1])dot(x+i*10,y-16+4*Math.abs(i),4,'#ffbf72')
  }
  if(g.reunion)paw(X(g.guide.x),sy+12)
  if(!g.taken&&g.ordered){rect(X(12.9)-10,sy-12,20,24,gold)}
  guard(X(h.x),sy)
  if(g.region==='hall')me(X(g.x),sy-11)
  else me(420,sy-25)
  const goal=g.reunion?(g.phase==='search'?-24:g.phase==='guide'?-1.18:0):g.taken?0:g.ordered?12.9:null
  if(goal!==null)rect(X(goal)-17,113,34,5,gold)
  if(!full)return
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
   if(!g.reunion){
   for(const [id,x,z] of g.items.spots)if(!g.items.has(id))dot(px(x),py(z),6,'#a6dbee')
   dot(px(0),py(-4.85),8,gold);dot(px(g.items.catX),py(g.items.catZ),6,'#fc905b')
   icon('M2 9H22L19 21H5ZM6 9L11 3M18 9L13 3',420,212,gold,32)
   }
  }
  for(let i=0;i<7;i++){
   const x=8*(i-3)
   box(x-4,3.9,8,1.75,w.lights[i]>.12?'#765c3d':'#293e5f')
   box(x-.68,3.49,1.36,.41,x===0&&w.door>.74?mint:'#d29b76')
   if(!room)text(300+i,px(x),py(3.77),ink,24,'center')
  }
  for(const o of w.covers)box(o.x-o.w,o.z-o.d,o.w*2,o.d*2,'#96adc5')
  if(g.reunion){
   box(-1.57,3.91,.78,.38,gold);paw(px(g.guide.x),py(g.guide.z))
  }else{
  if(!w.kicked)dot(px(1.1),py(5.2),5,'#91e5e3')
  box(3.23,4.92,.74,.57,'#4582a3')
  if(!g.taken)dot(px(12.9),py(4.8),9,gold)
  }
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
   c.fill();c.restore();guard(px(h.x),py(h.z))
  }
  me(px(g.x),py(g.z));c.restore()
 }
}
