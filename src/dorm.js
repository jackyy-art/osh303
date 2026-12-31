// World axes: +Y up, +Z toward the corridor. Animation groups are driven by pose().
function dorm({mark,lock,recline,box:b,ball:o,rod:r,line,part,lit},cast=[]){
 const lead=cast[3],coat=lead?.coat||"ef3926"
 const metal='263c61',trim='9fb9d3',wood='b77851',edge='e2a468',cream='fff0c8',ink='131931',gold='ffb63b',leaf='429179',red='ef3926',sky='85ccdf'
 const colors=['158e96','2868af','a03550','e13924'],book=['679799','ef9065','43618b','f2ce90','faf0cf','8f4d43']
 const cyl=(x,y,z,w,h,c,R=w,n=12)=>r([x,y-h/2,z],[x,y+h/2,z],w,c,R,n)
 const bulb=(x,y,z,s=.065)=>lit(2,()=>o(x,y,z,s,s*1.27,s,'ffdb71',8))
 const ring=(x,y,z,w,t,c)=>line(Array.from({length:25},(_,i)=>[x+w*Math.cos(i*Math.PI/12),y,z+w*Math.sin(i*Math.PI/12)]),t,c)
 function plant(x,y,z,s=1){
   cyl(x,y+.13*s,z,.13*s,.26*s,'d8804d',.19*s)
   cyl(x,y+.248*s,z,.2*s,.06*s,edge)
   for(let i=0;i<8;i++){
     const a=i*2.4,h=.48+.19*Math.sin(i*3.8)
     r([x,y+.24*s,z],[x+.26*s*Math.cos(a),y+h*s,z+.26*s*Math.sin(a)],.084*s,i%2?leaf:'85ba6b',.016,6)
   }
 }
 function stack(x,y,z,num=4){
   for(let i=0;i<num;i++)b(x+.03*Math.sin(i),y+i*.071+.035,z,.42,.066,.31,book[i%6],0,i*.18)
 }
 function bottle(x,y,z,c){
   cyl(x,y+.16,z,.089,.32,c)
   cyl(x,y+.34,z,.09,.05,c,.05)
   cyl(x,y+.395,z,.053,.07,cream)
   cyl(x,y+.19,z,.091,.09,'f6dd9c')
 }
 // Layered platform, flooring, wall panels, skirting.
 b(0,-.26,0,8.9,.43,7.03,'15263f',.12)
 b(0,-.12,0,8.85,.22,6.98,wood,.06)
 for(let i=0;i<19;i++)b(0,0,(i-9)*.36,8.63,.035,.349,i%3===0?'ab8068':'b88a71')
 for(let i=0;i<19;i++)for(let j=-1;j<2;j++)b(j*2.8+(i%3-1)*.82,.019,(i-9)*.36,.014,.003,.35,'71544a')
 part(54,()=>{
 b(0,2.11,-3.39,8.75,4.32,.21,'658497')
 })
 part(41,()=>{
 b(-4.28,2.1,0,.2,4.32,6.96,'57748a')
 b(-4.28,4.29,0,.25,.12,7,trim)
 })
 part(54,()=>{
 b(0,4.29,-3.39,8.77,.12,.27,trim)
 b(0,.61,-3.25,8.4,1.24,.1,'32516b')
 b(0,1.23,-3.21,8.4,.07,.16,edge)
 b(0,.11,-3.21,8.4,.2,.15,metal)
 // Night view, sliding glass, curtains and little lights.
 part(69,()=>{
 b(0,2.74,-3.24,3.72,2.59,.1,ink)
 lit(.83,()=>{
   b(0,2.74,-3.17,3.48,2.32,.06,'275096')
   o(.59,3.43,-3.126,.30,.30,.024,'ffefa7',26)
   o(.69,3.51,-3.10,.247,.247,.023,'2c549c',24)
   for(let i=0;i<13;i++){
     let x=(i-6)*.26,h=.45+Math.sin(i*8)*.21+(i%3)*.16
     b(x,1.6+h/2,-3.09,.255,h,.04,i%2?'1c2f59':'193862')
     for(let j=0;j<4;j++)if((i+j)%3&&h>.13+.19*j)b(x+.04,1.71+j*.19,-3.06,.07,.086,.016,i%4?'f6b858':'88b7e7')
   }
   for(let i=0;i<21;i++)o(1.49*Math.sin(i*4),2.72+(i*7%17)*.06,-3.1,.013,.014,.01,cream,5)
 })
 })
 for(let i=-1;i<=1;i++)part(i===0?17:54,()=>b(1.66*i,2.73,-3.01,.084,2.47,.125,trim))
 for(const y of [1.53,3.15,3.96])b(0,y,-3.01,3.5,.09,.12,trim)
 b(0,1.47,-2.99,3.86,.115,.55,edge,.035)
 for(let side of [-1,1])for(let i=0;i<5;i++){
   const x=side*(1.42+i*.12)
   const a=[x,4,-2.83],mid=[x+side*.16,2.22,-2.85]
   r(a,mid,.135,i%2?'3d7289':'325877',.079)
   r(mid,[x,1.46,-2.81],.08,i%2?'3d7289':'325877',.145)
   cyl(mid[0],2.2,-2.85,.09,.085,'db995e')
 }
 const wire=Array.from({length:25},(_,i)=>[(i-12)*.34,4.14-.43*Math.abs(Math.sin(i*.262)),-2.63])
 line(wire,.016,ink)
 wire.forEach(([x,y,z],i)=>{if(i%2)bulb(x,y-.062,z)})
 })
 part(41,()=>{
 // Framed mountain print on the west wall.
 b(-4.145,3.44,.06,.09,1.16,1.11,wood)
 b(-4.09,3.44,.06,.05,1.046,.998,cream)
 b(-4.058,3.44,.06,.028,.883,.87,'428d9d')
 o(-4.038,3.636,-.072,.014,.151,.151,gold)
 for(let j=0;j<5;j++)b(-4.034,3.165,.062+(j-2)*.163,.029,.206+.161*Math.cos(2*j),.165,'324580')
 })
 // Noticeboard, sticky notes, AC and wall clock.
 part(69,()=>{
 b(-3.1,3.31,-3.18,1.67,1.15,.12,wood,.035)
 for(let i=0;i<6;i++){
   const x=-3.58+i%3*.45,y=3.06+Math.floor(i/3)*.51
   b(x,y,-3.10,.34,.38,.018,book[(i+3)%6],0,0,Math.sin(i)*.16)
   b(x,y+.16,-3.08,.06,.05,.02,red)
 }
 b(3.02,3.62,-3.13,1.85,.59,.32,'dedfcb',.095)
 b(3.02,3.46,-2.961,1.58,.09,.04,metal)
 for(let i=0;i<3;i++)b(2.97,3.46+i*.028,-2.934,1.51,.01,.01,trim)
 lit(1,()=>b(3.72,3.69,-2.965,.09,.035,.02,'72ffbe'))
 })
 // Rug and nested woven stripes.
 b(.04,.036,.67,3.85,.038,3.45,'355572',.018)
 for(const i of [-1,1])for(const j of [0,.1]){
   b(.04,.057,.67+i*(1.58-j),3.61,.005,.028,'b8a995')
   b(.04+i*(1.79-j),.058,.67,.028,.005,3.2,'b8a995')
 }
 for(let j=0;j<16;j++)for(const i of [-1,1])b(-1.7+j*.23,.039,.67+i*1.78,.057,.025,.17,cream)
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
   const x=.04+.62*i,z=.67+.52*j
   b(x,.063,z,.145,.006,.145,(i+j)%2?'537990':'496988',0,.785)
 }
 // Broken moonlit bars and a stitched compass on the rug.
 for(let edge of [-1,1]){
   for(let k=0;k<3;k++)b(edge*1.29,.067,-.29+k*.145,.55,.008,.065,k===0?'e84a2a':'82a9cc',0,.42)
 }
 for(let k=0;k<8;k++){
   const a=k*Math.PI/4
   b(.04+.38*Math.sin(a),.071,.67+.38*Math.cos(a),.294,.009,.029,'85a8ca',0,a)
 }
 // Four loft beds with individual desks.
 for(let i=0;i<4;i++){
   const s=i%2?1:-1,x=s*3.15,z=i<2?-1.57:1.59
   const accent=cast[i]?.coat||colors[i]
   for(let u of [-.87,.87])for(let v of [-1.49,1.49]){
     b(x+u,1.38,z+v,.085,2.74,.085,metal)
     b(x+u,2.76,z+v,.107,.087,.107,edge)
     b(x+u,.11,z+v,.13,.19,.13,ink)
   }
   b(x,1.98,z,1.87,.18,3.08,metal,.03)
   b(x,2.085,z,1.8,.11,3.02,wood)
   b(x,2.203,z,1.68,.21,2.96,'f1dabc',.09)
   b(x,2.35,z-.95,1.34,.24,.72,cream,.11)
   for(let end of [-1,1]){
     b(x,2.48,z+end*1.5,1.75,.22,.073,wood)
     b(x,2.71,z+end*1.5,1.8,.07,.09,trim)
   }
   for(let k of [-1,1]){
     b(x+.88*k,2.67,z-.5,.068,.068,1.94,trim)
     for(let j=0;j<4;j++)b(x+.88*k,2.41,z-1.06+j*.5,.043,.54,.045,metal)
   }
   // highlighted ladder rails
   for(let h of [.55,1.27])r([s*1.92,.06,z+h],[s*2.26,2.28,z+h],.047,trim)
   for(let h of [.41,1.02,1.63]){
     b(s*(1.92+.15*h),h,z+.91,.195,.075,.76,edge,.02)
     b(s*(1.92+.15*h),h-.06,z+.91,.126,.055,.78,metal)
   }
   b(x+s*.23,.97,z,1.32,.12,2.93,edge,.025)
   b(x+s*.72,1.46,z,.13,.84,2.93,'986142')
   b(x,.48,z+1,.92,.9,.77,wood,.04)
   for(let d=0;d<3;d++){
     b(x,.24+d*.265,z+1.4,.8,.22,.042,'d69a69')
     b(x,.24+d*.265,z+1.43,.24,.042,.02,metal)
   }
   b(x,1.4,z-.32,.11,.52,1,ink,.035)
   lit(.8,()=>b(x-s*.063,1.4,z-.32,.02,.43,.91,i===2?'df8748':'468cac'))
   b(x-s*.31,1.04,z-.35,.27,.033,.74,ink)
   stack(x,1.04,z+1,3)
   for(let j=0;j<6;j++)b(x,1.21,z-1.31+j*.08,.32,.33+j%3*.06,.07,book[j])
   // chairs
   b(x-s*.82,.569,z-.44,.63,.127,.71,accent,.05)
   b(x-s*1.14,.92,z-.44,.09,.63,.68,accent,.033)
   for(let d of [-.26,.26])for(let q of [-.29,.29])b(x-s*.82+d,.288,z-.44+q,.05,.55,.05,metal)
   // Blanket ribbing, head, hair tufts, collars.
   part(4+i,()=>{
     b(x,2.52,z+.47,1.59,.46,1.84,accent,.215)
     b(x,2.655,z-.33,1.57,.25,.29,i===3?'ffdb82':'cbe1dc',.107)
     for(let j=0;j<2;j++)b(x,2.756,z+.68+j*.141,1.195,.017,j?.04:.092,i===3?'ffca57':'bcd3db')
     for(const side of [-1,1])for(let k=0;k<3;k++)
       r([x+side*.614,2.733,z+k*.33],[x+side*.318,2.746,z+k*.33+.1],.025,accent,.002,5)
     b(x,2.44,z+1.31,1.55,.46,.2,accent,.09)
   })
   // Bedside keepsakes, stitching and individual sleep reactions.
   for(let j=0;j<8;j++)b(x-.67+j*.19,2.47,z+1.54,.105,.018,.016,cream)
   b(x,2.53,z+1.545,.43,.136,.02,accent)
   for(let k=0;k<=i;k++)b(x+(k-i/2)*.078,2.53,z+1.562,.035,.078,.01,cream)
   if(i!==3)part(36+i,()=>{
     const side=i===1?-1:1
     r([x+side*.42,2.67,z-.38],[x+side*.5,2.96,z-.72],.1,accent)
     o(x+side*.5,2.99,z-.79,.093,.108,.134,'f5b28a',9)
     for(let j=0;j<2;j++)r([x+side*.387,2.814+j*.06,z-.55-j*.06],[x+side*.51,2.818+j*.06,z-.47-j*.06],.026,cream,.006,5)
     if(i===2)r([x+.53,3,z-.8],[x+.54,3.19,z-.82],.037,'ffbd89')
   })
   if(i!==3)part(i+1,()=>{
     const y=2.68,Z=z-.87
     recline(y,Z,()=>head(x,y,Z,i))
     // Eyelids follow the head via the shader's parent transform.
     part(42+i,()=>recline(y,Z,()=>eyes(x,y,Z,i)))
   })
 }
 function eyes(x,y,z,id){
   for(const s of [-1,1]){
     const X=x+s*.147,Y=y-.057,Z=z+.354
     o(X,Y,Z,.089,.059,.028,'fff6db',10)
     o(X,Y,Z+.023,.042,.058,.017,id===3?'99401f':'254763',10)
     o(X,Y+.009,Z+.038,.024,.038,.009,'100f24',8)
     lit(1,()=>o(X-.013,Y+.031,Z+.049,.013,.014,.006,'ffffff',6))
     // Iris crescent and a sharp outer lid.
     mark(id===3?'ffc458':'56e0de',[X-.029,Y-.024,Z+.044],[X,Y-.049,Z+.043],[X+.026,Y-.031,Z+.042])
     mark(ink,[X+s*.04,Y+.046,Z+.044],[X+s*.127,Y+.069,Z+.005],[X+s*.074,Y+.024,Z+.042])
     line([[X-s*.084,Y+.024,Z+.035],[X+s*.043,Y+.057,Z+.034],[X+s*.109,Y+.045,Z+.012]],.014,ink,5)
   }
 }
 function head(x,y,z,id=3,person=cast[id]){
   const style=person?.style
   const hair=person?.hair||['193658','642f27','2c1f48','e1eaf0','505366'][id]
   const shine=person?.shine||['4976a0','ed9551','a367bb','ffffff','c7d8e7'][id]
   const skin=['ffd3ae','e7a071','fac09c','ffc6a4','d08b60'][id]
   const guard=id===4
   o(x,y,z,id===1?.419:.384,.412,.367,skin,18)
   o(x,y+.111,z-.089,.418,.378,.398,hair,16)
   for(const s of [-1,1]){
     o(x+s*.378,y-.044,z,.067,.101,.069,skin,8)
     o(x+s*.222,y-.131,z+.284,.064,.026,.019,'dd7864',7)
     for(let j=0;j<3;j++){
       const u=.185+j*.024,v=.313-j*.016
       mark(guard?'8b493c':'ba555b',[x+s*u,y-.118,z+v],[x+s*(u+.01),y-.117,z+v],[x+s*(u-.012),y-.153,z+v+.002])
     }
     mark('ae5244',[x+s*.358,y-.008,z+.062],[x+s*.418,y-.03,z+.065],[x+s*.384,y-.1,z+.07])
     const X=x+s*.15
     r([X-s*.081,y+.037,z+.36],[X+s*.084,y+.077,z+.294],guard?.028:.016,guard?shine:ink,.01,6)
     if(id<3)line([[X-s*.075,y-.04,z+.361],[X,y-.068,z+.343],[X+s*.079,y-.043,z+.309]],.014,ink)
     if(id===0||person?.id==='rush'||!person&&id===3){
       const a=x+s*.412
       o(a,y-.018,z,.096,.187,.147,ink,10)
       o(a+s*.054,y-.018,z,.071,.144,.118,id===3?red:sky,10)
       b(a+s*.118,y-.02,z,.027,.128,.068,ink)
       b(a+s*.134,y-.02,z,.01,.074,.018,cream)
     }
     if(style==='band'||!person&&id===2)b(x+s*.17,y+.244,z+.31,.084,.027,.029,red,0,0,s*.33)
   }
   if(id>=3)lit(-1,()=>eyes(x,y,z,id))
   if(style==='bun'||style==='specs'||!person&&id===0)for(const s of [-1,1]){
     const X=x+s*.15
     line(Array.from({length:13},(_,k)=>[X+.124*Math.cos(k*.5236),y-.047+.09*Math.sin(k*.5236),z+.402]),.009,'26243a',5)
     r([x,y-.05,z+.401],[x+s*.038,y-.05,z+.401],.009,ink)
   }
   if(style==='band'||!person&&id===2){
     b(x,y+.24,z+.32,.595,.143,.05,ink,.022)
     for(let j=-1;j<=1;j++)b(x+j*.066,y+.24,z+.353,.034,.077,.02,'ff4052',0,0,-.45)
   }
   o(x,y-.146,z+.345,.022,.019,.021,'db845e',6)
   if(id===1)o(x,y-.217,z+.316,.074,.068,.029,'612235',10)
   else line([[x-.065,y-.216,z+.309],[x,y-.208,z+.323],[x+.065,y-.218,z+.309]],.009,'762f33',6)
   if(guard){
     for(const s of [-1,1])r([x,y-.175,z+.342],[x+s*.142,y-.218,z+.294],.038,shine,.006,7)
     return
   }
   // Layered fringe, with a broken band of painted highlights.
   for(let j=-4;j<=4;j++){
     const u=j/4,X=x+u*.355,dir=(id===2?-.115:id===3?-.1:.073)+.033*Math.sin(j*5)
     const tip=id===1?.18+.05*Math.sin(j*4):.112+.077*Math.sin(j*7.55+id)-.276*u**6
     const zf=z+.35-.165*u*u
     lock([[X-dir,y+.414-.14*u*u,zf-.21,.55],[X,y+.264-.066*u*u,zf,.99],[X+dir*.27,y+.182,zf+.032,.68],[X+dir,y+tip,zf+.042,.016]],.098,.061,hair)
     const mid=y+.264-.066*u*u
     const stroke=['101a38','4b1729','191432','819ac4'][id]
     mark(stroke,[X+.047,mid,zf+.055],[X+.067,mid-.019,zf+.048],[X+dir,y+tip,zf+.044])
     if(j%3!==0){
       const h=mid+.006*Math.sin(j*2)
       mark(shine,[X-.054,h,zf+.059],[X+.027,h+.016,zf+.059],[X+dir*.18,h-.044,zf+.071])
       mark(shine,[X+.03,h+.012,zf+.057],[X+.045,h+.02,zf+.051],[X+.031,h-.017,zf+.059])
     }
     if(j===-3||j===3||j===1){
       lock([[X,mid,zf+.017,.8],[X+dir*.71,y+.155,zf+.079,.53],[X+dir*1.28,y+tip-.055,zf+.051,.008]],.033,.018,hair)
     }
   }
   for(let k=0;k<14;k++){
     const a=k*Math.PI/13,X=Math.cos(a),Z=Math.sin(a)
     lock([[x+.25*X,y+.35,z-.23*Z,.68],[x+.393*X,y+.106,z-.392*Z,1],[x+.413*X,y-.043,z-.422*Z,.84],[x+.47*X+.044,y-.174+.083*Math.sin(k*8),z-.51*Z,.01]],.104,.084,hair)
   }
   // Accessories follow the same head transform in bed, on the ladder and outside.
   if(style==='bun'||style==='twin'){
     for(const side of style==='bun'?[0]:[-1,1]){
       const X=x+side*.346
       o(X,y+.42,z-.21,.188,.19,.192,hair,12)
       o(X,y+.33,z-.2,.17,.047,.18,side?red:gold)
       for(let j=-1;j<=1;j++)r([X+.09*j,y+.52,z-.09],[X+.05*j,y+.57,z-.15],.018,shine,.006)
     }
   }
   if(style==='mask'){
     for(const s of [-1,1]){
       o(x+s*.145,y+.285,z+.312,.176,.116,.081,'be9ae9',12)
       line([[x+s*.07,y+.29,z+.39],[x+s*.146,y+.266,z+.396],[x+s*.209,y+.292,z+.39]],.01,ink)
     }
   }
   if(style==='curl'||style==='mask')for(let j=-3;j<=3;j++)
     o(x+j*.104,y+.398-j*j*.014,z+.073,.136,.137,.181,hair,10)
   if(style==='long'||style==='bob'||person?.name==='钟晴'){
     const length=style==='long'?.68:.29
     for(let j=0;j<=10;j++){
       const a=j*Math.PI/10,X=Math.cos(a),Z=Math.sin(a)
       lock([[x+.32*X,y+.28,z-.28*Z,.55],[x+.41*X,y,z-.406*Z,1],[x+.416*X,y-length*.76,z-.416*Z,.9],[x+.456*X,y-length+.033*(j%3),z-.43*Z,.05]],.109,.09,hair)
     }
     if(style==='long')for(let j=0;j<2;j++)b(x+.301,y+.172+j*.058,z+.315,.151,.029,.04,'65fbd4',0,0,.32)
     if(style==='bob')for(let j=0;j<5;j++){
       const a=j*1.257
       r([x+.298,y+.181,z+.33],[x+.298+.115*Math.sin(a),y+.181+.115*Math.cos(a),z+.34],.043,gold,.004)
     }
   }
   if(style==='spike'||!person&&(id===1||id===3))for(let j=-1;j<=1;j++)r([x,y+.4,z],[x+.14*j+.09,y+.59-.066*j*j,z-.13],.077,hair,.003,7)
 }
 // Alternating planes of light and shade along compressed fabric.
 function folds(x,y,z,w,h,d,shade,light){
   for(const side of [-1,1]){
     const point=(u,v)=>[x+side*w*u,y+h*v,z+d*Math.sqrt(Math.max(0,1-u*u-v*v))+.01]
     for(const [u,v,du,dv] of [[.48,.63,-.23,-.42],[.77,.16,-.38,-.22],[.62,-.39,-.42,.14],[.43,-.63,-.26,.13]]){
       mark(shade,point(u,v),point(u-.11,v-.1),point(u+du,v+dv))
       mark(light,point(u,v),point(u-.1,v+.02),point(u+du*.84,v+dv*.79))
     }
   }
 }
 part(8,()=>{
   const x=2.87,z=1.02
   o(x,2.7,z,.384,.505,.31,coat)
   folds(x,2.7,z,.384,.505,.31,lead?.shade||'981635',lead?.light||'ff8042')
   cyl(x,3.025,z,.26,.069,cream)
   head(x,3.417,z)
   for(const s of [-1,1])r([x+s*.12,3,z+.237],[x+s*.097,2.81,z+.306],.017,cream)
   for(let s of [-1,1]){
     r([x+s*.28,2.92,z],[x+s*.227,2.79,z+.35],.133,coat)
     o(x+s*.216,2.79,z+.35,.106,.099,.104,'f8b480',8)
   }
   b(x,2.84,z+.426,.286,.328,.063,ink,.03)
   o(x-.079,2.939,z+.46,.028,.028,.009,sky,7)
   b(x,2.874,z+.46,.214,.023,.013,coat)
   lit(1,()=>b(x,2.84,z+.389,.24,.27,.013,sky))
 })
 // Player at the ladder.
 part(9,()=>{
   head(1.28,1.53,2.52)
   if(lead)for(const s of [-1,1]){
     if(['curl','bob'].includes(lead.style)){
       for(let j=0;j<2;j++)r([1.28+s*(.19+j*.055),1.196,2.58],[1.28+s*(.287+j*.05),1.098,2.69],.025,cream)
       b(1.436,1.01,2.756,.105,.104,.045,gold,.015)
     }else if(['long','bun'].includes(lead.style)){
       r([1.28+s*.17,1.18,2.69],[1.28,.93,2.805],.048,lead.style==='bun'?sky:leaf)
     }else if(lead.style==='mask')o(1.28+s*.22,1.105,2.41,.208,.162,.232,coat)
   }
   cyl(1.28,1.157,2.52,.28,.067,'e38e24')
   for(let i=0;i<3;i++)o(1.28,.8+i*.117,2.795,.023,.023,.019,cream,7)
   b(1.28,.871,2.254,.29,.216,.063,'f7d77b',.026)
   for(const side of [-1,1])b(1.28+.079*side,.89,2.211,.034,.061,.017,ink)
   o(1.28,.885,2.52,.36,.45,.275,coat)
   folds(1.28,.885,2.52,.36,.45,.275,lead?.shade||'891937',lead?.light||'ff8446')
   cyl(1.28,.597,2.52,.279,.07,ink)
   cyl(1.28,1.149,2.52,.317,.134,ink)
   b(1.28,.87,2.795,.037,.47,.029,ink)
   for(const s of [-1,1]){
     r([1.28+s*.12,1.18,2.77],[1.28+s*.11,.938,2.796],.015,cream)
     b(1.28+s*.153,.74,2.763,.149,.038,.027,ink,0,0,s*.37)
   }
   for(let s of [-1,1]){
     part(s<0?70:71,()=>{
     r([1.28+s*.27,1.06,2.52],[1.28+s*.37,.84,2.76],.12,coat)
     o(1.28+s*.37,.84,2.76,.117,.1,.11,'ffbc91')
     })
     part(s<0?10:11,()=>{
       r([1.28+s*.16,.68,2.52],[1.42+s*.22,.18,2.52],.128,metal)
       b(1.44+s*.22,.133,2.55,.26,.185,.38,cream,.07)
     })
   }
 })
 // Digital alarm clock, pencil pot, desk notes and controller
 b(-3.43,1.175,2.89,.49,.271,.185,metal,.041)
 b(-3.43,1.178,2.991,.42,.185,.02,ink)
 lit(1.1,()=>{for(let i=-1;i<=1;i++){
   const x=-3.43+i*.12
   for(let side of [-1,1]){
     b(x,1.18+.055*side,3.004,.07,.013,.01,'88ffc2')
     b(x+.034*side,1.18,3.004,.012,.105,.01,'88ffc2')
   }
 }})
 cyl(3.68,1.175,2.78,.12,.282,'558a91')
 for(let i=0;i<5;i++)r([3.68,1.19,2.78],[3.54+i*.071,1.5+.055*Math.cos(i*4),2.78+.07*Math.sin(i)],.018,book[i])
 for(let i=0;i<4;i++)b(2.94,1.074,2.53+i*.11,.31,.014,.083,book[i],0,.24)
 for(let side of [-1,1]){
   b(side*3.42,.09,3.32,1.14,.07,.33,wood,.021)
   for(let j=0;j<4;j++)b(side*3.42,.56+j*.046,3.405,.36,.019,.025,cream)
 }
 // Communal table, water dispenser, reading lamp and pantry.
 part(54,()=>{
 b(0,.958,-2.22,3.76,.161,1.39,wood,.056)
 b(0,1.04,-2.22,3.81,.085,1.42,edge,.035)
 for(let x of [-1.65,1.65])for(let z of [-2.73,-1.74])b(x,.48,z,.122,.96,.12,metal)
 b(1.4,1.47,-2.45,.735,.773,.69,'e0dec8',.08)
 b(1.4,1.398,-2.098,.54,.399,.071,'45586c')
 for(let s of [-1,1])b(1.4+s*.12,1.569,-2.033,.118,.105,.158,s<0?red:sky,.022)
 cyl(1.4,2.11,-2.45,.32,.541,'6fa6cc')
 cyl(1.4,2.36,-2.45,.33,.062,sky)
 })
 stack(-1.412,1.0825,-2.048,3)
 part(54,()=>plant(-1.29,1.541,-2.946,.93));part(54,()=>plant(.97,1.54,-2.96,.66))
 bottle(.758,1.0825,-2.561,'b24c37')
 cyl(-1.058,1.112,-2.49,.236,.075,metal)
 line([[-1.06,1.15,-2.49],[-1.25,1.68,-2.48],[-.8,2,-2.25]],.037,metal)
 cyl(-.8,1.92,-2.25,.32,.28,'ef9543',.12)
 part(18,()=>bulb(-.8,1.795,-2.25,.138))
 // Night two. Local origins let the same sealed parcel travel in the sling
 // or wait by the threshold, then follow the player back to the ladder.
 part(48,()=>{
   b(0,.24,0,.49,.48,.341,'e55030')
   b(0,.476,0,.516,.066,.36,gold)
   for(const z of [-.178,.178]){
     b(0,.269,z,.234,.237,.014,cream)
     b(0,.298,z*1.06,.16,.027,.012,red)
     b(0,.245,z*1.06,.092,.023,.012,wood)
   }
   for(const x of [-.14,.14])b(x,.582,0,.043,.17,.048,cream)
   b(0,.667,0,.321,.044,.048,cream)
 })
 part(49,()=>{
   b(0,0,0,.77,.078,.55,'226e7a')
   for(const side of [-1,1]){
     b(side*.36,.114,0,.058,.21,.55,'43aba3')
     for(let i=0;i<2;i++)b(0,.072+i*.107,side*.254,.729,.065,.043,'71dbbf')
     for(let i=-2;i<=2;i++)b(i*.141,.134,side*.254,.032,.202,.032,'2b8d83')
     r([side*.35,.196,0],[0,.806,0],.03,cream,.029,6)
   }
   b(0,.787,0,.139,.119,.117,red)
 })
 part(50,()=>{
   // A low cutaway threshold keeps the player visible from the courtyard.
   b(0,.044,3.51,2.26,.095,.84,'56677b')
   b(0,.105,3.21,2.11,.044,.09,edge)
   for(const side of [-1,1]){
     b(side*1.046,.539,3.532,.131,1.018,.19,'28606a')
     b(side*1.046,1.05,3.532,.167,.068,.212,trim)
   }
   b(-1.045,1.154,3.53,.389,.172,.312,ink)
   b(-1.045,1.256,3.53,.284,.041,.24,trim)
 })
 part(51,()=>lit(1.6,()=>{
   b(0,0,0,.305,.196,.268,'ff982a')
   b(0,.124,0,.205,.072,.168,'fff5a5')
 }))
 part(52,()=>{
   // Phone on the empty counter, with three pips for the knock code.
   b(0,1.121,-2,.37,.065,.608,ink)
   lit(.85,()=>{
     b(0,1.161,-2,.316,.014,.531,'4faac4')
     for(let i=-1;i<=1;i++)b(i*.085,1.178,-1.971,.046,.014,.083,cream)
     b(0,1.176,-2.15,.222,.012,.067,'ffcc48')
   })
 })
 part(53,()=>r([0,0,0],[0,-1,0],.035,cream,.035,6))
 // Cutaway service balcony and the continuous third-floor gallery.
 // Low walls preserve line of sight between the two exits and the bunks.
 part(55,()=>{
   b(0,2.08,-6.11,4.25,4.39,.147,'284675')
   b(0,4.294,-6.1,4.26,.119,.22,trim)
   b(0,.042,-5.805,8.543,.111,.566,metal)
   for(const side of [-1,1]){
     b(side*3.18,2.11,-6.09,2.39,4.32,.21,'658497')
     b(side*3.18,4.29,-6.09,2.42,.12,.27,trim)
     b(side*3.18,.31,-3.25,2.36,.62,.1,'32516b')
     b(side*3.18,.64,-3.21,2.36,.07,.16,edge)
     for(let i=0;i<3;i++){
       const x=side*(2.02+.115*i)
       r([x,4,-5.74],[x+side*.11,2.22,-5.74],.12,i%2?'4c9394':'336482',.056)
       r([x+side*.11,2.22,-5.74],[x,1.23,-5.74],.056,'3b8394',.11)
       cyl(x+side*.11,2.2,-2.98,.075,.083,gold)
     }
   }
   plant(-1.29,1.268,-3.19,.65)
   b(-.51,.955,-2.22,2.77,.161,1.39,wood,.056)
   b(-.51,1.04,-2.22,2.8,.085,1.42,edge,.035)
   for(const x of [-1.65,.77])for(const z of [-2.73,-1.74])b(x,.48,z,.122,.96,.12,metal)
   b(-.51,.596,-3.29,2.97,1.19,.15,'377277')
   b(-.51,1.19,-3.25,2.99,.149,.55,edge,.028)
   for(const x of [.93,1.96])b(x,.7,-3.31,.069,1.4,.17,trim)
   for(let j=0;j<4;j++)b(1.45,.041,-3.02-j*.149,.887,.04,.09,j%2?'5f91aa':'87b4b1')
   // Brushed deck planks, drain and breezeblock outer rail.
   b(0,-.233,-4.52,8.59,.434,2.26,'243a59',.08)
   for(let j=0;j<12;j++)b(0,.001,-3.497-j*.177,8.41,.04,.168,j%2?'69989c':'58828a')
   for(const x of [-4.13,4.13]){
     b(x,.46,-4.5,.107,.92,2.14,'426575')
     b(x,.94,-4.5,.142,.09,2.14,trim)
   }
   for(let side of [-1,1]){
     b(side*2.37,.152,-5.51,3.66,.28,.142,'345468')
     b(side*2.37,.913,-5.51,3.66,.091,.116,trim)
     for(let j=0;j<10;j++)b(side*(.61+j*.393),.574,-5.51,.055,.68,.066,j%3?metal:trim)
     for(const z of [-5.11,-4.77,-4.43])b(side*3.83,.027,z,.31,.014,.065,metal)
     plant(side*3.72,.044,-5.078,.83)
   }
   // A miniature skyline set beyond the rail, leaving a real opening for the tackle.
   for(let i=-8;i<=8;i++){
     if(Math.abs(i)<2)continue
     const x=i*.479,h=.61+.29*Math.cos(i*5.9)+.37*Math.sin(i*2.71)
     b(x,-.51+h/2,-5.84,.466,h,.379,i%2?'23375c':'1a2b52')
     lit(.9,()=>{for(let j=0;j<4;j++)if(h>.14+j*.21)b(x-.05,-.4+.212*j,-5.641,.127,.075,.013,(i+j)%3?'75a7d5':'f4bc69')})
   }
   part(87,()=>{
   // Winch, counterweight, brass sheave, return line and anchor.
   b(-.624,.149,-5.201,.33,.264,.36,metal,.033)
   b(-.624,1.38,-5.201,.103,2.69,.118,'338a87')
   r([-.624,2.23,-5.2],[0,2.79,-4.9],.045,edge)
   r([-.624,2.79,-5.2],[.133,2.79,-4.836],.074,metal)
   r([0,2.78,-5.011],[0,2.78,-4.792],.168,gold,.168,14)
   r([0,2.78,-4.79],[0,2.78,-4.752],.084,ink)
   line([[-.649,.769,-5.065],[-.622,2.83,-5.111],[0,2.912,-4.856]],.022,cream)
   for(let i=0;i<5;i++)r([-.648,.872,-5.228+i*.05],[-.648,.872,-5.177+i*.05],.154,i%2?wood:edge)
   })
   // Second, smaller laundry basket at the neighbouring window.
   cyl(2.9,.266,-4.841,.32,.444,'af523b',.439,12)
   cyl(2.9,.5,-4.841,.464,.08,edge)
   for(let i=0;i<5;i++)o(2.7+.093*i,.534+.047*Math.sin(i),-4.84,.108,.106,.18,book[i],8)
   line([[2.558,.488,-4.854],[2.88,1.07,-4.85],[3.24,.488,-4.85]],.028,cream)
   // Laundry is kept to one side of the pulley, clear of the player path.
   line([[-4.04,1.68,-5.37],[-2.84,1.54,-5.37],[-1.67,1.69,-5.37]],.017,cream)
   for(const x of [-4.04,-1.67])cyl(x,1.136,-5.37,.029,1.26,metal)
   for(let j=0;j<3;j++){
     const x=-3.746+j*.701
     b(x,1.337,-5.372,.443,.56,.058,book[j],.018)
     b(x,1.121,-5.333,.451,.057,.024,cream)
     for(const q of [-1,1])b(x+q*.16,1.605,-5.337,.042,.134,.084,gold,0,0,q*.177)
   }
 })
 // Each bay has an independent index range. Local detail stays behind the
 // cutaway line, leaving the full strip from z=3.9 to 5.65 traversable.
 const doors=['49637d','526c72','367b76','28736e','546f95','81595c','417879']
 const digits=[0x3f,6,91,79,102,109,125]
 function plaque(x,y,z,room){
   b(x,y,z,1.057,.431,.043,ink)
   for(let i=0;i<3;i++){
     const mask=digits[[3,0,room][i]],cx=x+(i-1)*.292
     for(let j=0;j<7;j++)if(mask&(1<<j)){
       const hor=j===0||j===3||j===6
       const dx=hor?0:j===1||j===2?.089:-.089
       const dy=hor?(j===0?.131:j===3?-.131:0):(j===1||j===5?.065:-.065)
       lit(.86,()=>b(cx+dx,y+dy,z+.032,hor?.167:.035,hor?.034:.119,.023,cream))
     }
   }
 }
 function washer(x){
   b(x,.635,4.42,1.097,1.196,.576,'d5d9c5',.047)
   b(x,1.235,4.42,1.09,.09,.584,'66818c')
   b(x,.999,4.72,.973,.161,.023,'446384')
   b(x-.2,1,4.746,.355,.066,.016,'89cdca')
   for(const dx of [.144,.29,.417])b(x+dx,1,4.743,.073,.051,.015,dx===.417?red:cream)
   for(const [q,col,d] of [[.37,'718996',0],[.301,ink,.034],[.247,'305578',.052]]){
     r([x,.551,4.697+d],[x,.551,4.742+d],q,col,q,14)
   }
   b(x-.061,.668,4.804,.213,.052,.02,'90b7d0',0,0,.38)
   line([[x+.421,1.274,4.321],[x+.494,1.403,4.054],[x+.533,1.406,3.719],[x+.533,1.609,3.719]],.041,trim,6)
   b(x+.533,1.631,3.706,.191,.073,.102,red)
 }
 function neighbour(i,x){
   const tone=doors[i],warm=i===2||i===4||i===5
   // A shallow section of the next dorm, including a bunk, desk and transom.
   b(x,-.225,.151,7.986,.438,6.711,'142942')
   for(let j=0;j<9;j++)b(x,.007,-3.035+j*.758,7.962,.038,.742,j%2?'6f6864':'766f69')
   b(x,1.478,-3.296,7.964,2.977,.144,'486379')
   b(x,2.993,-3.298,7.98,.092,.18,trim)
   b(x+Math.sign(x)*3.946,1.466,.047,.099,2.978,6.742,'485e74')
   b(x,1.875,-3.189,3.8,1.834,.102,metal)
   lit(.43,()=>b(x,1.875,-3.121,3.57,1.658,.036,warm?'54799e':'2b4c74'))
   for(let j=-1;j<=1;j++)b(x+j*.891,1.875,-3.09,.067,1.69,.048,trim)
   for(const side of [-1,1]){
     const bx=x+side*2.519
     b(bx,.783,-.447,1.847,.145,3.719,metal)
     b(bx,.949,-.44,1.704,.204,3.673,'c8cbbc')
     b(bx,1.126,-.047,1.663,.277,2.739,book[(i+(side>0?2:0))%6],.098)
     b(bx,1.153,-1.898,1.092,.232,.574,cream,.065)
     for(const dz of [-2.251,1.329])for(const dx of [-.862,.862])b(bx+dx,.754,dz,.076,1.497,.072,metal)
     b(bx,1.354,1.322,1.766,.092,.089,trim)
     for(let u=0;u<3;u++)b(bx,1.273,.64+u*.134,1.545,.019,.047,u===1?tone:trim)
     if((side===1)===(i%2===0)){
       // A low-poly sleeper in silhouette; the far beds never need a face rig.
       o(bx,1.344,-1.842,.31,.295,.302,'e7ac7a',8)
       o(bx,1.435,-1.932,.327,.267,.32,i%3?ink:'65413e',8)
       for(const q of [-1,1])b(bx+q*.128,1.418,-1.571,.083,.019,.042,ink,0,0,q*.16)
       b(bx,1.315,-.804,1.038,.21,.971,book[(i+(side>0?2:0))%6],.102)
     }else{
       b(bx+.11,1.299,-.657,.437,.054,.528,'dfbe8a',0,.22)
       b(bx+.11,1.334,-.657,.348,.027,.447,'eee2c8',0,.22)
     }
     const posterX=x+side*2.89
     b(posterX,2.041,-3.165,1.118,1.23,.051,cream)
     b(posterX,2.083,-3.128,.986,.891,.049,book[(i+2)%6])
     for(let k=0;k<3;k++)b(posterX-.298+k*.282,1.72+k*.076,-3.086,.269,.201+k*.141,.054,tone)
     for(let k=0;k<2;k++)b(posterX,1.582-k*.059,-3.084,.695-k*.159,.028,.038,ink)

   }
   b(x,.898,-2.353,2.786,.125,1.063,wood)
   for(const dx of [-1.251,1.251])b(x+dx,.45,-2.353,.102,.909,.84,metal)
   for(let k=0;k<4;k++)b(x+.637,1.017+.068*k,-2.287,.437,.069,.389,book[(k+i)%6],0,k*.13)
   b(x-.35,1.335,-2.47,.966,.666,.105,ink)
   lit(.76,()=>b(x-.35,1.35,-2.408,.852,.536,.031,warm?'528fb0':'223954'))
   // A tiled dado, frosted louvres, wiring and a common grey soil stack.
   for(const side of [-1,1]){
     const px=x+side*2.457
     b(px,1.467,3.487,3.071,2.934,.147,'889a9d')
     b(px,.524,3.576,3.072,1.02,.052,'456e77')
     b(px,1.043,3.605,3.072,.083,.059,cream)
     b(px,1.924,3.589,2.208,1.15,.079,metal)
     lit(warm?.66:.29,()=>b(px,1.929,3.638,2.093,1.012,.026,warm?'ffca82':'6591aa'))
     for(let k=-1;k<=1;k++)b(px+.518*k,1.936,3.667,.042,1.038,.045,'526377')
     for(let k=0;k<4;k++)b(px,1.536+k*.207,3.68,2.124,.041,.05,'425969')
     b(px,1.322,3.661,2.328,.089,.191,trim)
     if(warm)for(let k=0;k<3;k++)b(px+.14*k,1.55+k*.051,3.679,.103,.312+k*.101,.037,book[k])
   }
   b(x,2.917,3.529,7.981,.126,.27,trim)
   b(x,2.761,3.67,7.981,.045,.055,'49586d')
   b(x,1.433,3.482,1.892,2.864,.236,'213b51')
   b(x,1.263,3.607,1.718,2.476,.069,tone)
   for(let j=0;j<4;j++)b(x,.318+j*.185,3.658,1.416,.081,.047,'354f5e')
   b(x,2.697,3.628,1.693,.236,.048,'1f384a')
   for(let j=0;j<6;j++)b(x-.685+j*.273,2.697,3.659,.224,.157,.034,warm?'edbe77':'6694ac')
   plaque(x,2.109,3.67,i)
   b(x+.632,1.151,3.704,.267,.077,.133,gold)
   b(x+.689,1.109,3.657,.093,.272,.043,metal)
   b(x,.057,3.871,1.461,.038,.44,i%2?'ac7252':'426569')
   for(let j=0;j<5;j++)b(x-.508+.254*j,.08,3.863,.124,.009,.343,'c5a574')
   const pipe=x+3.654
   cyl(pipe,1.528,3.72,.081,3.088,'8894a2',.081,7)
   for(let k=0;k<3;k++)cyl(pipe,.263+k*1.278,3.72,.107,.088,'586379',.107,7)
   b(x-.985,2.54,3.725,.471,.284,.185,metal)
   lit(.94,()=>b(x-.985,2.547,3.825,.354,.16,.052,'f6dea0'))
   // Shoes under the window; laundry and a few hand-written slips.
   const rack=x-1.783
   for(let j=0;j<3;j++)b(rack,.099+j*.323,3.779,1.179,.057,.353,edge)
   for(const side of [-1,1])b(rack+side*.556,.429,3.779,.053,.72,.353,wood)
   for(let j=0;j<4;j++){
     b(rack-.38+.244*j,.208,3.802,.173,.162,.303,book[(i+j)%6],0,.095*j)
     b(rack-.38+.244*j,.156,3.81,.181,.053,.307,cream)
   }
   b(x-2.56,2.631,3.796,2.031,.032,.031,metal)
   for(let j=0;j<2;j++){
     const px=x-3.041+j*.838
     b(px,2.274,3.799,.498,.706,.049,book[(i+j)%6])
     for(const k of [-1,1])b(px+.292*k,2.469,3.798,.173,.285,.051,book[(i+j)%6],0,0,.416*k)
     b(px,2.596,3.833,.156,.073,.023,cream)
   }
   for(let j=0;j<3;j++)b(x+1.123,.88+j*.261,3.662,.258,.193,.022,book[(i+j)%6],0,0,.14*j)
   if(i===1)part(84,()=>washer(-18.4))
   else if(i!==3)washer(x+(i<3?-2.4:2.35))
 }
 for(let i=0;i<7;i++)part(74+i,()=>{
   const x=(i-3)*8
   b(x,-.238,4.743,8,.468,2.636,'1c344c')
   for(let j=0;j<12;j++)for(let k=0;k<4;k++)b(x+(j-5.5)*2/3,.008,3.777+.648*k,.658,.051,.636,(j+k)%2?'72929c':'678697')
   for(const z of [3.606,5.847])b(x,.041,z,8,.014,.087,'2e5268')
   // Outer parapet is cut down at the camera side to keep patrol cones visible.
   b(x,.121,6.005,8,.258,.138,'59717e')
   b(x,.264,6.001,8,.064,.18,'abbab6')
   for(let j=0;j<4;j++){
     b(x-3.892+2*j,.238,6.004,.194,.476,.178,'8a9ca1')
     b(x-3.892+2*j,.478,6.004,.232,.064,.205,trim)
   }
   if(i===3){
     for(const side of [-1,1]){
       b(side*2.476,.476,3.533,3.045,.95,.14,'316071')
       b(side*2.476,.937,3.533,3.05,.077,.187,trim)
       b(side*2.476,.107,3.616,3.05,.16,.046,metal)
       for(let j=0;j<4;j++)b(side*(1.227+j*.751),.524,3.618,.046,.732,.026,'59898b')
     }
   }else neighbour(i,x)
   if(i===0||i===6){
     const side=Math.sign(x)
     b(side*28.656,-.241,4.737,1.323,.516,2.62,'52717b')
     for(let j=0;j<8;j++){
       b(side*(29.418+j*.308),-.111-j*.176,4.764,.311,.252,2.491,'7a9093')
       b(side*(29.563+j*.308),.019-j*.176,4.764,.044,.031,2.486,'f5c56d')
     }
     for(const z of [3.585,5.958]){
       for(let j=0;j<4;j++)b(side*(29.385+j*.695),.462-j*.40,z,.083,1.02,.08,trim)
       r([side*29.322,.995,z],[side*31.644,-.343,z],.056,edge,.056,6)
     }
     b(side*28.572,1.331,3.554,1.142,2.66,.136,'496372')
     lit(1,()=>b(side*28.563,2.036,3.645,.967,.443,.054,'208865'))
     for(const k of [-1,1])b(side*28.792,2.036+.061*k,3.703,.226,.064,.031,cream,0,0,-side*k*.65)
     b(side*28.542,2.04,3.703,.533,.076,.022,cream)
   }
 })
 part(77,()=>{
   // A recessed red fire station with coiled hose and a wheeled housekeeping cart.
   b(-2.4,.759,4.42,1.113,1.47,.58,'af313b',.049)
   b(-2.4,.81,4.724,.92,1.096,.046,'672838')
   r([-2.44,.883,4.73],[-2.44,.883,4.77],.371,'e1ae84',.371,20)
   for(let j=0;j<3;j++)r([-2.44,.883,4.774+j*.02],[-2.44,.883,4.796+j*.02],.293-.081*j,j%2?cream:'974338',.293-.081*j,16)
   b(-2.011,.652,4.768,.073,.28,.1,gold,.014)
   for(let i=0;i<3;i++)b(-2.726+.287*i,1.44,4.717,.214,.045,.02,cream)
   for(const dx of [-.448,.448])for(const dz of [-.213,.213]){
     cyl(2.35+dx,.637,4.42+dz,.037,.978,metal)
     o(2.35+dx,.134,4.42+dz,.1,.099,.062,ink,8)
   }
   for(let j=0;j<3;j++)b(2.35,.236+j*.382,4.42,1.086,.078,.582,'468282',.021)
   for(let j=0;j<4;j++)b(2.157,1.078+j*.08,4.42,.544,.085,.431,j%2?'f7deb1':'f8f3cf',.035)
   for(let i=0;i<3;i++)b(2.365,.332+i*.093,4.42,.911,.085,.447,book[i+2],.02)
   bottle(2.683,1.039,4.414,'e1664d')
   for(let i=0;i<3;i++)b(2.036+.308*i,.803,4.42,.26,.31,.443,'f4a746')
   // Hazard props align with collision centres, including the slick sheen.
   part(72,()=>{
   r([.86,.143,5.21],[1.246,.143,5.18],.101,'4eac9c')
   r([1.246,.143,5.18],[1.354,.143,5.17],.052,gold)
   r([.972,.143,5.2],[1.08,.143,5.19],.105,cream)
   })
   lit(.54,()=>{
     o(3.6,.047,5.2,.517,.012,.35,'73c7d6',16)
     o(3.44,.048,5.4,.226,.014,.216,'73c7d6',10)
     for(let i=0;i<3;i++)b(3.413+i*.128,.063,5.109+i*.072,.249,.009,.027,'c3f1ee',0,-.13)
   })
   part(81,()=>{
   b(12.9,.079,4.8,1.07,.094,.844,'d19739',.033)
   b(12.9,.131,4.8,.894,.019,.68,'654339')
   for(let j=0;j<4;j++)b(12.549+j*.223,.146,5.097,.143,.018,.034,gold)
   })
 })
 // Hinged half-height door with a number plaque readable from outside.
 part(56,()=>{
   b(0,.678,3.541,1.85,1.317,.089,'28736e',.032)
   for(const x of [-.84,.84])b(x,.682,3.599,.065,1.255,.034,'69b7a8')
   b(0,.88,3.601,1.07,.429,.044,ink)
   for(const x of [-.303,0,.303]){
     for(let i=-1;i<=1;i++)if(x||i)b(x,.88+.127*i,3.631,.19,.036,.019,cream)
     for(const j of [-1,1])b(x?x+.085:.085*j,.88,3.638,.036,.275,.025,cream)
   }
   b(.699,.563,3.65,.226,.078,.121,gold,.021)
   for(let i=0;i<2;i++)b(-.932,.293+.7*i,3.577,.112,.167,.102,edge)
 })
 // The transom opens when a neighbour answers. Hands move independently.
 part(57,()=>{
   lit(1.2,()=>b(0,1.447,3.747,1.154,.897,.048,'ffd183'))
   b(0,1.394,3.792,1.056,.762,.056,'443a4e')
   head(0,1.588,3.941,1,null)
   o(-.339,1.071,3.971,.125,.101,.128,'fbb485',9)
   b(0,1.001,3.901,1.212,.093,.344,edge)
 })
 part(82,()=>{
   r([.37,1.055,3.966],[.464,1.368,4.085],.068,'f5b57a',.093,7)
   o(.464,1.4,4.085,.116,.136,.087,'fbb485',9)
   for(let j=0;j<3;j++)r([.405+.052*j,1.462,4.099],[.363+.083*j,1.59,4.103],.027,'ffbc83',.024,6)
 })
 part(58,()=>{
   b(-2.7,.075,-4.4,.186,.071,.41,'f4eed2',.028)
   b(-2.614,.073,-4.225,.292,.069,.158,'ffa643',.026)
   for(const z of [-4.55,-4.482])b(-2.7,.116,z,.189,.01,.031,'bf4564')
 })
 part(59,()=>{
   b(-.619,.869,-5.036,.47,.099,.098,wood,.02)
   r([-.84,.87,-5.036],[-.84,.87,-4.85],.05,red)
 })
 part(60,()=>{
   for(let j=0;j<3;j++)b(-1.38,.128+j*.075,.45,.476,.083,.377,j%2?'e9e0bd':'7ccac4',.034)
   for(const x of [-1.53,-1.46])b(x,.324,.45,.032,.011,.342,cream)
 })
 part(61,()=>{
   for(const s of [-1,1])b(-1.45+.032*s,.086,-4.4,.089,.073,.39,gold,.015,s*.23)
   r([-1.55,.107,-4.4],[-1.35,.107,-4.4],.038,metal)
 })
 part(62,()=>{
   b(1.4,.155,.8,.256,.172,.384,'f18f39',.033,.143)
   o(1.4,.243,.8,.081,.023,.082,cream,8)
   for(let i=0;i<3;i++)o(1.34+i*.054,.243,.694,.019,.014,.025,cream,6)
 })
 part(63,()=>{
   line(Array.from({length:13},(_,i)=>[-1.4+.172*Math.cos(i*.262),.127,-.6-.208*Math.sin(i*.262)]),.032,ink)
   for(const dx of [-.16,.16])o(-1.4+dx,.148,-.578,.078,.08,.115,sky,8)
 })
 part(64,()=>{
   b(1.45,.169,-.8,.425,.207,.45,'548ad3',.078)
   for(const z of [-.96,-.73])b(1.45,.27,z,.342,.024,.069,sky)
 })
 part(65,()=>{
   line(Array.from({length:15},(_,i)=>[1.45+.136*Math.cos(i*.449),.105,1.6+.23*Math.sin(i*.449)]),.036,wood)
   b(1.445,.123,1.822,.15,.072,.084,gold)
 })
 part(66,()=>{
   b(-1.4,.11,1.3,.381,.085,.281,trim,.025)
   cyl(-1.4,.29,1.3,.049,.36,metal)
   r([-1.4,.517,1.23],[-1.4,.517,1.36],.255,'3d8594',.255,18)
   part(73,()=>{
   for(let i=0;i<3;i++){
     const a=i*Math.PI*2/3
     b(-1.4+.09*Math.cos(a),.517+.09*Math.sin(a),1.371,.204,.074,.034,cream,.012,0,a)
   }
   })
   o(-1.4,.517,1.401,.058,.058,.028,gold,8)
 })
 part(67,()=>{
   b(.4,.145,-1.1,.34,.153,.23,'dc6e7b',.023)
   b(.4,.27,-1.1,.166,.133,.043,cream,0,0,.23)
 })
 // Noodle bowl and toppings.
 part(12,()=>{
   cyl(0,1.325,-2.014,.29,.48,'ea4329',.397,32)
   for(let j=0;j<18;j++){
     const a=j*Math.PI/9
     b(.335*Math.sin(a),1.245,-2.014+.335*Math.cos(a),.04,.09,.018,gold,0,a)
   }
   cyl(0,1.154,-2.014,.32,.041,gold,.32,28)
   cyl(0,1.54,-2.014,.414,.057,cream,.414,32)
   part(30,()=>{
   cyl(0,1.579,-2.014,.371,.02,'ad4523',.371,32)
   o(0,1.324,-1.666,.164,.131,.031,gold)
   for(let k=-1;k<=1;k++)b(k*.071,1.32,-1.625,.035,.12,.026,red,0,0,k*.21)
   for(let i=0;i<9;i++){
     const a=i*2.39,x=.21*Math.cos(a),z=-2.014+.21*Math.sin(a)
     o(x,1.601,z,.062,.035,.063,i%2?'91432c':'56a64c',8)
     const points=[]
     for(let j=0;j<10;j++)points.push([Math.sin(j*.76+i)*.159+x*.48,1.605+.023*Math.cos(j+i),-2.24+j*.052])
     line(points,.012,'ffbe51',5)
   }
   o(.192,1.62,-2.044,.139,.028,.116,cream)
   o(.192,1.652,-2.044,.077,.032,.066,gold)
   })
 })
 for(let i=0;i<2;i++)part(13+i,()=>{
   const x=-.58-i*.15
   b(x,1.106+i*.038,-1.848,.30,.036,.39,i?red:'fbc553',.014,i?.15:-.16)
   b(x,1.129+i*.038,-1.848,.2,.011,.16,cream,0,i?.15:-.16)
 })
 part(15,()=>r([.543,1.147,-1.764],[.917,1.147,-2.101],.066,'d43b2e'))
 part(16,()=>{
   for(let j=0;j<2;j++)r([.02+j*.071,1.561,-1.94],[.46+j*.129,2.2,-1.67],.016,wood,.031)
 })
 for(let i=0;i<7;i++)part(20+i,()=>o(0,0,0,.022,.076,.018,'ffe9c6',7))
 part(31,()=>r([1.28,1.53,-1.937],[1.28,1.19,-1.937],.034,'7ec9e5'))
 part(32,()=>{ // hands at the table
   for(const side of [-1,1]){
     r([side*.64,1.08,-.832],[side*.498,1.39,-1.303],.121,gold)
     o(side*.48,1.413,-1.407,.124,.132,.143,'ffb882')
     o(side*.394,1.46,-1.421,.065,.065,.085,'ffb882')
   }
 })
 // Suspended noodle strands lift with the chopsticks.
 part(35,()=>{
   for(let i=0;i<4;i++)line(Array.from({length:10},(_,j)=>[.036*i+Math.sin(j*.72+i)*.017,1.586+j*.052,-1.92+.052*Math.sin(i+j*.7)+j*.046]),.009,'ffcd61',6)
 })
 // Third night. Props are batched by corridor bay and only enabled together.
 part(83,()=>{
   // Reunion: the open passage is on the right. Keep the writing surface clear there.
   for(const x of [-1.96,.93])b(x,2.59,-3.31,.085,3.31,.108,trim)
   b(-.51,3.98,-3.31,2.94,.087,.12,trim)
   b(-.51,3.06,-3.31,2.86,.058,.093,'466e83')
   b(-.56,2.61,-3.31,.054,2.67,.079,'466e83')
   b(0,4.05,-3.19,4.54,.054,.062,metal)
   // Drawn curtains and a knotted tie at the balcony door.
   for(const side of [-1,1])for(let i=0;i<4;i++){
     const x=side*(1.64+i*.118),mid=x+side*.27
     const shade=i%2?'497e97':'284d72'
     r([x,4.05,-3.14],[mid,2.44,-3.1],.12,shade,.066,8)
     r([mid,2.44,-3.1],[x+side*.23,1.19,-3.12],.066,shade,.114,8)
     cyl(mid,2.44,-3.1,.076,.079,gold,.076,8)
   }
   const lights=Array.from({length:25},(_,i)=>[(i-12)*.17,4.03-.36*Math.abs(Math.sin(i*Math.PI/12)),-2.94])
   for(const x of [-2.04,0,2.04]){
     r([x,4.05,-3.21],[x,4.03,-2.94],.022,metal)
     cyl(x,4.03,-2.94,.038,.059,gold)
   }
   line(lights,.012,ink)
   lights.forEach(([x,y,z],i)=>{if(i%2)bulb(x,y-.055,z,.053)})
   // Pegged snapshots above the desk.
   for(const x of [-1.9,-.56]){
     r([x,2.35,-3.31],[x,2.35,-2.96],.019,metal)
     o(x,2.35,-2.96,.039,.039,.032,gold,7)
   }
   line([[-1.9,2.35,-2.96],[-1.23,2.17,-2.96],[-.56,2.35,-2.96]],.011,cream)
   for(let i=-1;i<=1;i++){
     const x=-1.23+i*.338,y=2.014+.088*Math.abs(i)
     b(x,y,-2.951,.277,.336,.016,cream,0,0,i*.08)
     b(x,y+.023,-2.936,.226,.218,.014,i===0?'ed9253':'4c819f')
     b(x,y+.166,-2.926,.037,.089,.038,wood)
     o(x,y+.012,-2.923,.059,.058,.01,i===0?gold:cream,7)
   }
   plant(.478,1.265,-3.217,.64)
   for(const x of [-1.69,.67]){
     b(x,1.155,-3.034,.06,.208,.062,metal)
     b(x,1.223,-3.07,.087,.071,.193,metal)
   }
   // Worn desk mat, signed notes, pencil cup and a saucer by the phone.
   b(-.392,1.086,-2.028,1.41,.006,.886,'275566')
   for(let i=0;i<2;i++){
     const x=-.75+i*.316
     b(x,1.094,-2.014,.311,.009,.485,'ffebc2')
     for(let j=0;j<5;j++)b(x,1.101,-2.132+j*.061,.184+j%2*.051,.004,.009,'8f806c')
   }
   b(-.658,1.11,-1.824,.408,.022,.026,'be3935',0,.12)
   cyl(-.41,1.207,-2.65,.115,.246,'427a93')
   for(let j=-2;j<=2;j++)r([-.41+j*.027,1.32,-2.65],[-.41+j*.061,1.51+.075*Math.sin(j*6),-2.65],.016,book[j+2],.012,6)
   cyl(.571,1.099,-1.903,.187,.032,cream)
   cyl(.571,1.155,-1.903,.109,.092,'db8456',.151)
   cyl(.571,1.202,-1.903,.129,.006,'673935')
   for(let i=0;i<6;i++)o(.57+.079*Math.cos(i),1.218,-1.903+.079*Math.sin(i),.024,.021,.033,gold,6)
   const paw=(x,y,z,wall=false)=>{
     const pad=(dx,dz,w)=>b(x+dx,y+(wall?dz:0),z+(wall?0:dz),w,wall?w:.009,wall?.009:w,wall?'ee6234':'75a9c4')
     pad(0,0,.085)
     for(let i=-1;i<=1;i++)pad(i*.059,.086-.024*Math.abs(i),.036)
   }
   for(let i=0;i<32;i++)paw(-1.6-i*.69,.035,5.06+.15*Math.sin(i*2))
   b(-1.18,.1,4.02,.96,.15,.64,wood)
   for(let s of [-1,1]){
     b(-1.18+s*.46,.21,4.02,.052,.39,.64,edge)
     b(-1.18,.18,4.02+s*.3,.92,.31,.044,'e6b06a')
   }
   b(-1.18,.245,4.02,.84,.19,.53,sky,.08)
   paw(-1.18,.178,4.348,true)
   b(-23.22,1.48,3.69,.48,.18,.04,cream)
   b(-15.06,1.5,3.72,.89,.71,.06,wood)
   b(-15.06,1.5,3.76,.78,.61,.04,sky)
   for(let j=-1;j<=1;j++){
     const x=-15.06+j*.225
     b(x,1.4,3.8,.201,.22,.02,metal)
     b(x,1.57,3.8,.14,.14,.02,'facba7')
     b(x,1.67,3.8,.22,.047,.03,ink)
   }
   b(-15.06,1.32,3.827,.2,.12,.015,gold)
   for(const i of [-1,1])for(const j of [-1,1]){
     const x=-18.4+i*.49,z=4.42+j*.237
     cyl(x,.6,z,.038,1.03,trim)
     o(x,.128,z,.102,.104,.062,ink,8)
   }
   for(const y of [.25,.87])b(-18.4,y,4.42,1.08,.081,.57,'368a93')
   for(let i=0;i<3;i++)b(-18.5,.36+i*.103,4.42,.66,.103,.46,book[i],.04)
   cyl(-18.4,1.015,4.42,.2,.185,cream,.29)
   cyl(-18.4,1.118,4.42,.302,.036,metal)
   cyl(-18.4,1.14,4.42,.27,.01,sky)
   // Draped cloth beside the drum
   b(-7,1.07,3.72,.68,1.18,.08,'6d9fbd')
   for(let i=-2;i<=2;i++)b(-7+i*.137,1.11,3.77,.076,1.09,.043,'9acece')
   b(-7,.64,3.81,.68,.054,.031,cream)
   part(85,()=>{
     b(-.45,.11,4.12,.39,.13,.38,cream,.042)
     b(-.45,.19,4.12,.37,.09,.36,'85d0ca',.04)
   })
 })
 // Cat perched on the sill.
 part(27,()=>{
   const x=.21,y=2.172,z=-2.692
   o(x,y-.32,z,.3,.34,.216,'f79f45')
   o(x,y,z,.35,.306,.265,'f5a344',15)
   for(let s of [-1,1]){
     r([x+s*.196,y+.136,z],[x+s*.26,y+.412,z],.144,'ec853e',.01)
     for(let j=0;j<2;j++)mark('a6492b',[x+s*.28,y+.05-j*.066,z+.17],[x+s*.305,y+.012-j*.066,z+.149],[x+s*.203,y+.009-j*.066,z+.228])
     o(x+s*.136,y,z+.238,.059,.078,.029,'433335')
     o(x+s*.136,y-.013,z+.261,.039,.045,.012,'84bc93')
     o(x+s*.136,y,z+.275,.017,.048,.008,ink)
     r([x+s*.066,y+.041,z+.263],[x+s*.211,y+.055,z+.227],.009,ink,.015)
     o(x+s*.201,y-.08,z+.223,.051,.017,.013,'e47d54')
     part(s<0?19:46,()=>o(x+s*.13,y-.52,z+.084,.096,.109,.129,cream))
     o(x+s*.06,y-.1,z+.247,.079,.059,.031,cream)
   }
   for(let side of [-1,1]){
     for(let i=0;i<3;i++)r([x+side*.1,y-.105,z+.27],[x+side*.418,y-.133+i*.057,z+.273],.007,cream,.003,5)
     o(x+side*.127,y+.017,z+.283,.014,.015,.012,cream,6)
     r([x+side*.19,y+.218,z+.077],[x+side*.258,y+.336,z+.052],.061,'f39689',.005)
   }
   for(let k=-1;k<=1;k++)r([x+k*.092,y+.24,z+.15],[x+k*.082,y+.13,z+.244],.032,'c16b32',.006)
   o(x,y-.07,z+.278,.04,.022,.02,'b54145')
 })
 part(39,()=>r([-2.8,2.86,.91],[-2.54,2.87,1.15],.062,red))
 part(40,()=>line([[.4,1.75,-2.78],[.66,1.82,-2.77],[.8,2.08,-2.76],[.69,2.22,-2.76]],.066,'de7835'))
 // Stool, slippers, school bag and a leafy floor plant.
 cyl(-.3,.56,-.91,.42,.136,'c65837')
 for(let s of [-1,1])for(let j of [-1,1])r([-.3+s*.285,.05,-.91+j*.27],[-.3+s*.213,.5,-.91+j*.213],.04,metal)
 plant(-3.46,.02,3.28,1.57)
 b(3.28,.49,3.12,.879,.954,.423,'32677b',.149)
 b(3.28,.356,3.364,.692,.384,.138,'558c99',.058)
 b(3.28,.676,3.347,.241,.123,.052,edge,.02)
 for(let s of [-1,1]){
   b(1.378+s*.205,.11,2.28,.315,.094,.609,'e5ac52',.044,-.212)
   b(1.4+s*.205,.2,2.195,.33,.149,.224,gold,.062,-.212)
 }
 part(29,()=>{
   head(0,1.851,4.243,4)
   cyl(0,2.247,4.24,.476,.172,metal)
   b(0,2.174,4.593,.67,.083,.391,ink,.04)
   o(0,1.147,4.24,.416,.536,.293,metal)
   folds(0,1.147,4.24,.416,.536,.293,'10142c','5684ac')
   mark(gold,[-.062,2.29,4.722],[.062,2.29,4.722],[0,2.19,4.722])
   cyl(0,.867,4.24,.379,.085,ink)
   b(0,.865,4.62,.14,.088,.026,gold)
   for(const s of [-1,1]){
     b(s*.172,1.383,4.487,.191,.087,.035,trim,0,0,s*.18)
     r([s*.25,1.45,4.22],[s*.414,1.414,4.22],.093,ink)
   }
   for(let j=0;j<3;j++)b(-.418+j*.068,.73,4.32,.032,.23-j*.03,.042,gold,0,0,j*.21)
   for(const x of [-.2,.2])part(x<0?33:34,()=>{
     cyl(x,.424,4.24,.15,.75,ink)
     b(x,.092,4.3,.311,.204,.404,'151a31',.07)
   })
   b(0,1.12,4.523,.042,.497,.03,ink)
   b(-.154,1.344,4.506,.134,.062,.026,gold)
   r([-.273,1.383,4.24],[-.411,.916,4.28],.139,metal)
   o(-.411,.905,4.28,.111,.129,.113,'eaa780')
   b(0,2.247,4.724,.11,.097,.026,gold)
   
   r([.244,1.268,4.31],[.621,1.385,4.478],.112,metal)
   r([.608,1.382,4.479],[.608,1.382,4.628],.123,ink,.165)
   bulb(.608,1.382,4.682,.114)
 })
}
if(typeof module!=='undefined')module.exports=dorm
