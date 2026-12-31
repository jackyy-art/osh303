const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--disable-webgl','--no-sandbox']})
try{
 const p=await b.newPage({viewport:{width:667,height:375},hasTouch:true})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.addInitScript(()=>{window.requestAnimationFrame=fn=>window.next=fn;localStorage.setItem('dorm303-v1-delivery','{"wins":1}')})
 await p.goto('file://'+process.cwd()+'/dist/303.html')
 await p.waitForSelector('#start:enabled')
 const result=await p.evaluate(()=>{
   ReunionNight=class extends ReunionNight{constructor(){super(()=>.03);window.g=this}}
   const click=s=>document.querySelector(s).click()
   click('#start');click('#options .gold');click('[data-play="2"]')
   let t=performance.now();performance.now=()=>t
   const step=()=>window.next(t+=1000/60+.0001)
   const key=(code,on=true)=>document.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code}))
   function walk(code,n){
     if(code)key(code)
     while(n-->0)step()
     if(code)key(code,false)
   }
   function press(code='Space'){key(code);key(code,false)}
   walk(null,48)
   for(let j=0;j<3;j++){
     for(let k=0;k<400&&g.beat!==37;k++)step()
     press();walk(null,48)
   }
   key('ShiftLeft')
   walk(null,12);walk('KeyA',75);press();walk(null,75);walk('KeyS',73);walk('KeyA',867)
   for(let n=0;n<2400&&!g.done&&g.phase==='search';n++){press();step()}
   if(g.phase!=='guide')return [g.stage,g.x,g.z]
   click('#options button')
   walk(null,23)
   key('ShiftLeft');press();key('KeyD')
   for(let i=0;i<825;i++){step();if(g.demo&&g.guide.state==='wait'&&g.guide.distance(g)<3)press()}
   key('KeyD',false);walk(null,65);press('KeyE');walk('KeyD',42);walk('KeyW',45);press();walk(null,85)
   return [g.stage,g.phase,g.x,g.z,g.guide.x,document.querySelector('#heading').textContent]
 })
 console.log(result,errors)
 if(result[0]==='win'){await p.evaluate(()=>document.querySelector('#options button').click()); console.log(await p.locator('#heading').textContent())}
 assert.deepEqual(errors,[]);assert.equal(result[0],'win')
}finally{await b.close()}})()
