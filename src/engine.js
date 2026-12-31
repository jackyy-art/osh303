// Shared mesh stream: world position, surface normal, sRGB albedo, motion index, glow.
const DormEngine=(()=>{
const {sin,cos,PI,hypot,max,min,abs}=Math
const sub=(a,b)=>a.map((x,i)=>x-b[i]), add=(a,b)=>a.map((x,i)=>x+b[i])
const unit=a=>a.map(x=>x/(hypot(...a)||1))
const dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0)
const cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u]
const axes=[[1,0,0],[0,1,0],[0,0,1]]
const mul=(a,f)=>a.map(x=>x*f)
const frame=(a,b)=>{
 const y=unit(sub(b,a)),x=unit(cross(y,abs(y[2])>.99?axes[0]:axes[2]))
 return [x,y,cross(x,y)]
}
const rot=(a,b,c,v)=>[a[0]*v[0]+b[0]*v[1]+c[0]*v[2],a[1]*v[0]+b[1]*v[1]+c[1]*v[2],a[2]*v[0]+b[2]*v[1]+c[2]*v[2]]
function build(generate){
 const pos=[],indices=[]
 let joint=0,glow=0,base=0
 let rgb
 function begin(color){
   const n=parseInt(color,16)
   rgb=[(n>>16)/255,((n>>8)&255)/255,(n&255)/255]
   base=pos.length/11
 }
 function v(p,n){pos.push(...p,...n,...rgb,joint,glow)}
 function face(a,b,c,d){indices.push(base+a,base+b,base+c,base+a,base+c,base+d)}
 function box(x,y,z,w,h,d,color,r=0,angle=0,tilt=0){
   const p=[x,y,z],s=[w/2,h/2,d/2]
   r=min(r,...s)*.98
   const at=([i,j,k])=>{
     const l=i*cos(tilt)-j*sin(tilt)
     return [l*cos(angle)+k*sin(angle),i*sin(tilt)+j*cos(tilt),k*cos(angle)-l*sin(angle)]
   }
   for(let a=0;a<3;a++)for(const sign of [-1,1]){
     const b=(a+1)%3,c=(a+2)%3
     const n=r?4:2
     begin(color)
     const offset=(axis,i)=>r?[-s[axis],-s[axis]+r,s[axis]-r,s[axis]][i]:i?s[axis]:-s[axis]
     for(let i=0;i<n;i++)for(let j=0;j<n;j++){
       let q=[],normal=[]
       q[a]=sign*s[a];q[b]=offset(b,i)*sign;q[c]=offset(c,j)
       if(r){
         const center=q.map((val,k)=>min(s[k]-r,max(-s[k]+r,val)))
         normal=unit(sub(q,center));q=add(center,mul(normal,r))
       }else normal=mul(axes[a],sign)
       v(add(p,at(q)),at(normal))
       const k=i*n+j
       if(i&&j)face(k-n-1,k-1,k,k-n)
     }
   }
 }
 function ball(x,y,z,w,h,d,color,n=12){
   begin(color)
   const m=Math.ceil(n*.65)
   for(let i=0;i<=m;i++)for(let j=0;j<=n;j++){
     const a=PI*i/m,b=PI*2*j/n
     const u=sin(a)*cos(b),t=cos(a),l=sin(a)*sin(b)
     v([x+w*u,y+h*t,z+d*l],unit([u/w,t/h,l/d]))
     const k=i*(n+1)+j
     if(i&&j)face(k-n-2,k-n-1,k,k-1)
   }
 }
 function rod(a,b,r,color,R=r,n=10){
   begin(color)
   const [x,y,z]=frame(a,b)
   for(let i=0;i<=n;i++){
     const angle=i*2*PI/n,p=add(mul(x,cos(angle)),mul(z,sin(angle)))
     const norm=unit(add(p,mul(y,(r-R)/hypot(...sub(a,b)))))
     const f=add(a,mul(p,r)),t=add(b,mul(p,R))
     v(f,norm);v(t,norm);v(f,mul(y,-1));v(t,y)
     const k=i*4
     if(i){face(k-4,k-3,k+1,k);if(i>1)indices.push(base+2,base+k-2,base+k+2,base+3,base+k+3,base+k-1)}
   }
 }
 const line=(pts,r,c,n=7)=>pts.slice(1).forEach((pt,i)=>rod(pts[i],pt,r,c,r,n))
 // Tapered painted facets share the rig but never inflate in the ink pass.
 function mark(color,a,b,c,normal=[0,0,1]){
   begin(color)
   const old=glow
   glow=3
   for(const point of [a,b,c])v(point,normal)
   indices.push(base,base+1,base+2)
   glow=old
 }
 function lock(points,width,depth,color){
   begin(color)
   points.forEach(([x,y,z,f],i)=>{
     for(let j=0;j<6;j++){
       const a=j*PI/3
       v([x+width*f*cos(a),y,z+depth*f*sin(a)],unit([cos(a),.12,sin(a)]))
       const k=i*6+j,l=i*6+(j+1)%6
       if(i)face(k-6,l-6,l,k)
     }
   })
 }
 function recline(y,z,fn){
   const first=pos.length
   fn()
   for(let i=first;i<pos.length;i+=11){
     const dy=pos[i+1]-y,dz=pos[i+2]-z,ny=pos[i+4]
     pos[i+1]=y+dz;pos[i+2]=z-dy
     pos[i+4]=pos[i+5];pos[i+5]=-ny
   }
 }
 generate({mark,lock,recline,box,ball,rod,line,part:(id,fn)=>{const old=joint;joint=id;fn();joint=old},lit:(e,fn)=>{const old=glow;glow=e;fn();glow=old}})
 // Static dorm, free actors and seven separately culled facade bays share a
 // single vertex stream. Only the index ranges change on camera movement.
 const mobile=new Set([9,10,11,29,33,34,48,57,70,71,82,19,27,40,46])
 const groups=Array.from({length:9},()=>[])
 for(let i=0;i<indices.length;i+=3){
   const id=pos[indices[i]*11+9]
   const slot=id===84?3:id===83&&pos[indices[i]*11+2]<0?1:id===83?Math.max(2,Math.min(8,5+Math.round(pos[indices[i]*11]/8))):mobile.has(id)?0:id>=74&&id<=80?id-72:id===81?7:1
   groups[slot].push(indices[i],indices[i+1],indices[i+2])
 }
 const ordered=new Uint32Array(indices.length),ranges=[]
 let start=0
 groups.forEach((group,slot)=>{
   if(!group.length)return
   const bay=slot-5
   const bounds=slot===0?null:slot===1?[0,1.9,0,4.6,2.6,6.28]:
      [bay*8+(Math.abs(bay)===3?Math.sign(bay)*1.85:0),1,1.35,Math.abs(bay)===3?5.96:4.07,2.55,4.85]
   ordered.set(group,start)
   ranges.push({start,count:group.length,bounds,slot})
   start+=group.length
 })
 return {vertices:new Float32Array(pos),indices:ordered,ranges}
}
// Conservative box / homogeneous clip-plane test. Includes the optical
// pan and zoom applied after camera(), including a small outline margin.
function visibleRanges(mesh,m){
 return mesh.ranges.filter(({bounds})=>{
   if(!bounds)return true
   const [x,y,z,w,h,d]=bounds
   for(let a=0;a<3;a++)for(let sign=-1;sign<=1;sign+=2){
     const A=1.012*m[3]+sign*m[a],B=1.012*m[7]+sign*m[4+a],C=1.012*m[11]+sign*m[8+a]
     const D=1.012*m[15]+sign*m[12+a]
     if(A*x+B*y+C*z+D+abs(A)*w+abs(B)*h+abs(C)*d<0)return false
   }
   return true
 })
}
// Camera uses a perspective projection, with an optical shift for the menu and HUD.
function camera([x,y,z,yaw,pitch,height,sx,sy],ratio){
 const q=[x,y,z],back=[sin(yaw)*cos(pitch),sin(pitch),cos(yaw)*cos(pitch)]
 const right=[cos(yaw),0,-sin(yaw)],up=cross(back,right)
 const dist=height*1.95
 const row=(dir,s)=>[...mul(dir,s),-dot(dir,q)*s]
 const w=row(back,-1);w[3]+=dist
 const X=add(row(right,3.9/ratio),mul(w,sx)),Y=add(row(up,3.9),mul(w,sy))
 const Z=mul(w,1.008);Z[3]-=.4016
 const m=[X,Y,Z,w]
 return new Float32Array(Array.from({length:16},(_,i)=>m[i%4][i>>2]))
}
function project(m,x,y,z){
 const a=i=>x*m[i]+y*m[i+4]+z*m[i+8]+m[i+12]
 return [50+50*a(0)/a(3),50-50*a(1)/a(3)]
}
const vertex=`precision highp float;
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 pigment;
layout(location=3) in vec2 motion;
uniform mat4 cameraMatrix;
uniform vec4 shift[88],pivot[88];
uniform vec2 outline;
out vec3 P,N,C;
out float E;
void main(){
 int id=int(motion.x);
 bool eyelid=id>=42 && id<=44;
 bool arm=id==70||id==71;
 int parent=arm?9:(eyelid?id-41:id);
 vec4 a=shift[parent], b=pivot[parent];
 if(eyelid)a.w=shift[id].w;
 vec3 p=position-b.xyz;
 float c=cos(b.w),s=sin(b.w);
 mat3 rot=mat3(c,s,0.,-s,c,0.,0.,0.,1.);
 // Small facial and body motions share the same pose in the ink pass.
 if(motion.y<0.) {
   float eyeY=id==8?3.36:id==9?1.473:1.794;
   p.y=eyeY-b.y+(p.y+b.y-eyeY)*shift[45].x;
 }
 if(arm){
   float angle=shift[id].x;
   mat2 pull=mat2(cos(angle),-sin(angle),sin(angle),cos(angle));
   vec2 joint=vec2(1.06,2.52)-b.yz;
   p.yz=joint+pull*(p.yz-joint);
 }
 if((id==9||arm) && position.z>2.80 && abs(position.x-1.28)>.19){
   p.y+=shift[47].y*(position.x>1.28?1.:-1.);
 }
 if(id==9||id==8){
   float neck=id==8?3.03:1.16;
   float dz=id==8?1.02:2.52;
   float angle=shift[45].y*smoothstep(neck,neck+.16,position.y);
   mat2 tilt=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
   vec2 origin=vec2(neck,dz)-b.yz;
   p.yz=origin+tilt*(p.yz-origin);
 }
 if(id==2 && position.y>2.965 && abs(position.x-3.15)<.105 && abs(position.z+2.223)<.09)
   p.z+=shift[45].z;
 P=rot*p*a.w+b.xyz+a.xyz;
 N=rot*normal;
 if((id>=9 && id<=11)||arm){
   float yaw=shift[47].x;
   vec2 center=vec2(1.28,2.52)+a.xz;
   mat2 turn=mat2(cos(yaw),-sin(yaw),sin(yaw),cos(yaw));
   P.xz=center+turn*(P.xz-center);
   N.xz=turn*N.xz;
 }
 if((id==19||id==27||id==40||id==46)&&shift[83].w>0.){
   if(id==27 && position.y>2.40){
     float ear=pivot[47].x*smoothstep(2.40,2.58,position.y);
     P.y-=ear*.12;
     P.x+=sign(position.x-.21)*ear*.085;
   }
   if(id==27){
     // Close only the iris and eyelid vertices. The skull keeps its silhouette.
     float dx=abs(position.x-.21);
     if(position.z> -2.47 && dx>.063 && dx<.218 && abs(position.y-2.172)<.082)
       P.y-=pivot[47].y*(position.y-2.172)*.75;
     P.z+=.14*pivot[47].z*smoothstep(1.8,2.14,position.y);
   }
   float yaw=shift[47].z;
   mat2 turn=mat2(cos(yaw),-sin(yaw),sin(yaw),cos(yaw));
   P.xz=b.xz+a.xz+turn*(P.xz-b.xz-a.xz);
   N.xz=turn*N.xz;
 }
 if(id==29||id==33||id==34){
   if(id==29){
     // Head checks the landing before the shoulders and flashlight turn.
     float look=shift[68].z*smoothstep(1.43,1.6,position.y);
     mat2 scan=mat2(cos(look),-sin(look),sin(look),cos(look));
     vec2 neck=vec2(0.,4.24)+shift[29].xz;
     P.xz=neck+scan*(P.xz-neck);
     N.xz=scan*N.xz;
     if(position.x<-.26&&position.y<1.41){
       float swing=shift[68].w*(1.-smoothstep(.94,1.42,position.y));
       P.z+=swing;P.y+=abs(swing)*.37;
     }
   }
   float yaw=shift[68].x;
   mat2 turn=mat2(cos(yaw),-sin(yaw),sin(yaw),cos(yaw));
   vec2 center=vec2(0.,4.24)+shift[29].xz;
   P.xz=center+turn*(P.xz-center);
   N.xz=turn*N.xz;
 }
 if(id==56){
   float angle=shift[68].y;
   mat2 swing=mat2(cos(angle),-sin(angle),sin(angle),cos(angle));
   vec2 hinge=vec2(-.925,3.541);
   P.xz=hinge+swing*(P.xz-hinge);
   N.xz=swing*N.xz;
 }
 C=pigment; E=motion.y==3.?.34:max(0.,motion.y);
 gl_Position=a.w==0.?vec4(0.,0.,2.,1.):cameraMatrix*vec4(P,1.);
 if(outline.x>0. && motion.y==3.)gl_Position=vec4(0.,0.,2.,1.);
 else if(outline.x>0. && a.w>0.){
   vec2 dir=(cameraMatrix*vec4(N,0.)).xy;
   float weight=(id==0||id==28||id==41||id==54||id==55||id>=20&&id<=26)?.55:1.;
   gl_Position.xy+=dir/max(.16,length(dir))*outline*weight*gl_Position.w;
   gl_Position.z+=.000047*gl_Position.w;
 }
}`
const fragment=`precision highp float;
in vec3 P,N,C;
in float E;
uniform vec4 event,patrol,sight;
uniform vec4 hallL,hallR;
bool cover(vec2 origin,vec2 delta,float x){
 vec2 offset=vec2(x,4.42)-origin;
 vec2 inv=1./mix(delta,vec2(.00001),lessThan(abs(delta),vec2(.00001)));
 vec2 a=(offset-vec2(.55,.29))*inv,b=(offset+vec2(.55,.29))*inv;
 vec2 nearT=min(a,b),farT=max(a,b);
 return max(0.,max(nearT.x,nearT.y))<=min(1.,min(farT.x,farT.y));
}
uniform vec2 outline;
out vec4 frag;
float sq(float x){return x*x;}
float pool(vec3 p){return 1./(1.+dot(p,p));}
vec3 lamp(vec3 p,vec3 n,vec3 col,float radius){
 vec3 l=p-P;
 return col*pool(l/radius)*(.28+.95*max(0.,dot(normalize(l),n)));
}
void main(){
 if(outline.x>0.){frag=vec4(.047,.056,.117,1.);return;}
 vec3 n=normalize(N);
 vec3 light=vec3(.26,.32,.53)+max(0.,dot(n,normalize(vec3(.35,1.,.42))))*vec3(.24,.27,.37);
 light+=vec3(.16,.26,.38)*max(0.,dot(n,normalize(vec3(-1.,.4,-.4))));
 light+=lamp(vec3(0.,3.5,-3.5),n,vec3(.17,.38,.89),2.3);
 light+=lamp(vec3(-.81,1.79,-2.08),n,vec3(1.43,.79,.25)*event.x,1.32);
 light+=lamp(vec3(2.8,2.8,1.2),n,vec3(1.38,.78,.32)*event.x,.95);
 light+=lamp(vec3(-3.55,1.36,1.77),n,vec3(.99,.47,.16),1.12);
 light+=lamp(vec3(-2.9,3.68,-2.65),n,vec3(1.02,.55,.2),.9);
 light+=lamp(vec3(3.52,1.31,-1.69),n,vec3(.18,.78,1.),1.);
 light+=event.y*vec3(.9,.43,.15)*exp(-sq((P.x-event.z)*.81));
 light+=event.w*vec3(.56,.77,.98)*exp(-sq((P.x-event.z)*1.14));
 float beam=0.;
 if(sight.x>0.){
   int section=clamp(int(floor((P.x+28.)/8.)),0,6);
   float strength=section<4?hallL[section]:hallR[section-4];
   float center=float(section-3)*8.;
   vec3 socket=vec3(center-1.04,section==3?1.39:2.54,3.77);
   light+=lamp(socket,n,vec3(2.1,1.25,.46)*strength,2.45);
   if(abs(P.x)>4.4&&P.z<3.9){
     light+=lamp(vec3(center+2.4,1.97,3.95),n,vec3(.62,.39,.12),1.16);
     light+=lamp(vec3(center-.35,1.63,-2.2),n,section%2==0?vec3(.42,.55,.91):vec3(.98,.49,.17),1.6);
   }
   light+=lamp(vec3(.16,2.55,-5.01),n,vec3(.25,.57,.88),1.88);
   if(P.z>=-1.16){
     vec2 d=P.xz-patrol.xy;
     float dist=max(.001,length(d)),facing=dot(d/dist,patrol.zw);
     bool through=P.z>=3.5;
     if(!through && sight.w>.08){
       float crossX=patrol.x+d.x*(3.5-patrol.y)/d.y;
       through=abs(crossX)<=.8&&crossX>=.8-1.6*sight.w;
     }
     if(through&&dist<sight.x&&!cover(patrol.xy,d,-2.4)&&!cover(patrol.xy,d,2.35)&&
        !cover(patrol.xy,d,center+(center<0.?-2.4:2.35))&&
        !cover(patrol.xy,d,center+8.+(center+8.<0.?-2.4:2.35))&&
        !cover(patrol.xy,d,center-8.+(center-8.<0.?-2.4:2.35))){
       float edge=smoothstep(sight.y-.015,sight.y+.012,facing);
       beam=max(edge,1.-smoothstep(.47,.51,dist))*(1.-smoothstep(sight.x-.14,sight.x,dist));
       beam*=1.-smoothstep(1.15,1.67,P.y);
       light+=vec3(1.3,1.09,.53)*beam;
     }
   }
 }
 float ao=1.;
 if(P.y<.09 && P.y>-.07){
   if(P.z>3.5){
     vec2 shade=(P.xz-patrol.xy)*vec2(1.99,3.41);
     ao-=.34*exp(-dot(shade,shade));
   }
   ao*=.97-.34*smoothstep(1.76,2.58,abs(P.x))-.18*smoothstep(1.6,2.78,-P.z);
   ao-=.32*pool((P-vec3(.0,0.,-1.02))*vec3(2.1,0.,2.1));
 }
 ao*=1.-.19*exp(-abs(abs(P.x)-4.13)*5.)-.14*exp(-abs(P.z+3.24)*5.);
 ao*=1.-.22*exp(-abs(P.y-2.06)*6.)*step(2.05,abs(P.x));
 if(abs(P.y-1.0825)<.002 && abs(P.x)<1.91){
   vec2 d=P.xz-vec2(.06,-1.986);
   ao*=.99-.59*exp(-dot(d,d)*7.1);
   d=P.xz-vec2(1.45,-2.38);
   ao*=1.-.56*exp(-dot(d,d)*3.8);
   d=P.xz-vec2(-1.124,-2.38);
   ao*=1.-.63*exp(-dot(d,d)*5.);
   d=P.xz-vec2(.774,-1.898);
   ao*=1.-.41*exp(-sq(d.x+d.y)*43.-sq(d.x-d.y)*5.);
   ao+=.016*sin(P.z*260.+sin(P.x*3.+P.z*57.));
 }
 if(P.y<.09){
   ao-=.28*exp(-sq((P.x-1.48)*2.)-sq((P.z-2.28)*2.4));
   ao-=.18*exp(-sq((abs(P.x)-1.98)*3.)-sq((P.z-2.44)*2.));
 }
 // Three value groups, cool shadows and moonlit rim.
 // Cast bands of window light across the cutaway.
 if(P.y<.08 && P.y>0. && abs(P.x)<4.2){
   float bar=P.x+.58*P.z;
   float moon=step(.12,abs(bar))*step(abs(bar),1.45)*step(P.z,2.14);
   light+=vec3(.067,.16,.29)*moon;
 }
 float value=dot(light,vec3(.34,.46,.2))*ao;
 float mid=smoothstep(.525,.546,value);
 float bright=smoothstep(.862,.892,value);
 vec3 hue=light/max(.35,value/ao);
 vec3 base=mix(vec3(dot(C,vec3(.28,.57,.15))),C,1.13);
 vec3 cel=mix(vec3(.32,.385,.67),vec3(.735,.79,.98),mid);
 cel=mix(cel,vec3(1.15,1.09,1.025),bright);
 vec3 result=base*cel*mix(vec3(1.),hue,.56)*(.82+.18*ao);
 float edge=smoothstep(.78,.805,dot(n,normalize(vec3(-.56,.41,-.68))));
 result+=edge*vec3(.12,.24,.31)*smoothstep(.04,.28,C.g);
 result+=smoothstep(.959,.975,dot(n,normalize(vec3(.38,.88,.25))))*vec3(.22,.185,.135);
 result=mix(result,C*1.14,min(E,1.));
 result+=max(E-1.,0.)*C*.2;
 // Desaturate neighbouring rooms while 303 remains the focal point.
 if(sight.x>0.){
   float peripheral=smoothstep(4.28,6.36,abs(P.x))*(1.-smoothstep(3.1,4.,P.z));
   result=mix(result,result*vec3(.48,.58,.74),peripheral*.84);
   if(P.z>3.66&&P.z<3.91&&P.y>2.45&&P.y<2.64&&abs(P.x)>4.){
     int bay=clamp(int(floor((P.x+28.)/8.)),0,6);
     float power=bay<4?hallL[bay]:hallR[bay-4];
     if(abs(P.x-8.*float(bay-3)+.985)<.18)result=mix(vec3(.26,.32,.39),vec3(1.,.89,.47),power);
   }
 }
 result+=vec3(.32,.239,.067)*beam;
 frag=vec4(result,1.);
}`
function render(canvas,mesh,T){
 const stride=44
 const data={cameraMatrix:new Float32Array(16),shift:new Float32Array(88*4),pivot:new Float32Array(88*4),event:new Float32Array(4),patrol:new Float32Array(4),sight:new Float32Array(4),hallL:new Float32Array(4),hallR:new Float32Array(4)}
 const attrs=['position','normal','pigment','motion']
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true})
 if(!gl)throw new Error('WebGL 2 不可用')
 if(T){
   const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
   function makeGeometry(mesh){
   const geometry=new T.BufferGeometry()
   const buf=new T.InterleavedBuffer(mesh.vertices,11)
   attrs.forEach((name,i)=>geometry.setAttribute(name,new T.InterleavedBufferAttribute(buf,i===3?2:3,i*3)))
   geometry.setIndex(new T.BufferAttribute(mesh.indices,1))
   return geometry
   }
   let geometry=makeGeometry(mesh)
   const material=new T.RawShaderMaterial({glslVersion:T.GLSL3,vertexShader:vertex,fragmentShader:fragment,side:T.DoubleSide,
     uniforms:Object.fromEntries(Object.entries(data).map(([k,value])=>[k,{value}]))})
   material.uniforms.outline={value:new T.Vector2()}
   const stroke=new T.RawShaderMaterial({glslVersion:T.GLSL3,vertexShader:vertex,fragmentShader:fragment,side:T.BackSide,
     uniforms:{...material.uniforms,outline:{value:new T.Vector2()}}})
   const hull=new T.Mesh(geometry,[stroke])
   hull.frustumCulled=false
   hull.renderOrder=1
   const model=new T.Mesh(geometry,[material])
   model.frustumCulled=false
   const scene=new T.Scene(),cam=new T.Camera()
   scene.add(model,hull)
   return {data,replace(next){
     geometry.dispose()
     mesh=next
     hull.geometry=model.geometry=geometry=makeGeometry(mesh)
   },draw(){
     geometry.clearGroups()
     for(const range of visibleRanges(mesh,data.cameraMatrix))geometry.addGroup(range.start,range.count,0)
     stroke.uniforms.outline.value.set(2.6/canvas.width,2.6/canvas.height);renderer.setViewport(0,0,canvas.width,canvas.height);renderer.render(scene,cam)}}
 }
 const program=gl.createProgram()
 for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
   const shader=gl.createShader(type)
   gl.shaderSource(shader,'#version 300 es\n'+src);gl.compileShader(shader)
   if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
   gl.attachShader(program,shader)
 }
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program)
 function buffer(type,arr){gl.bindBuffer(type,gl.createBuffer());gl.bufferData(type,arr,gl.STATIC_DRAW)}
 buffer(gl.ARRAY_BUFFER,mesh.vertices);buffer(gl.ELEMENT_ARRAY_BUFFER,mesh.indices)
 attrs.forEach((_,i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,i===3?2:3,gl.FLOAT,false,stride,i*12)})
 const u=Object.keys(data).map(k=>gl.getUniformLocation(program,k))
 const outline=gl.getUniformLocation(program,"outline")
 gl.enable(gl.DEPTH_TEST)
 return {data,replace(next){
   mesh=next
   gl.bufferData(gl.ARRAY_BUFFER,mesh.vertices,gl.STATIC_DRAW)
   gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,mesh.indices,gl.STATIC_DRAW)
 },draw(){
   gl.viewport(0,0,canvas.width,canvas.height)
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
   gl.uniformMatrix4fv(u[0],false,data.cameraMatrix)
   gl.uniform4fv(u[1],data.shift);gl.uniform4fv(u[2],data.pivot);gl.uniform4fv(u[3],data.event);gl.uniform4fv(u[4],data.patrol);gl.uniform4fv(u[5],data.sight)
   gl.uniform4fv(u[6],data.hallL);gl.uniform4fv(u[7],data.hallR)
   const active=visibleRanges(mesh,data.cameraMatrix)
   gl.uniform2f(outline,0,0)
   for(const range of active)gl.drawElements(gl.TRIANGLES,range.count,gl.UNSIGNED_INT,range.start*4)
   gl.enable(gl.CULL_FACE);gl.cullFace(gl.FRONT)
   gl.uniform2f(outline,2.6/canvas.width,2.6/canvas.height)
   for(const range of active)gl.drawElements(gl.TRIANGLES,range.count,gl.UNSIGNED_INT,range.start*4)
   gl.disable(gl.CULL_FACE)
 }}
}
return {build,camera,project,render,vertex,fragment,visibleRanges}
})()
if(typeof module!=='undefined')module.exports=DormEngine
