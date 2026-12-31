// Run after building. Only this isolated browser context receives seeded wins.
const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--disable-webgl','--no-sandbox']})
 try{
  const p=await browser.newPage({viewport:{width:844,height:390},hasTouch:true})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.addInitScript(()=>{
   window.requestAnimationFrame=fn=>window.next=fn
   for(const key of ['','study-','dream-','feast-','spark-','detour-']){
     for(const chapter of ['noodles','delivery'])localStorage.setItem('dorm303-v1-'+key+chapter,'{"wins":1,"best":100}')
   }
  })
  await p.goto('file://'+process.cwd()+'/dist/303.html')
  await p.waitForSelector('#start:enabled')
  const count=await p.evaluate(()=>{
   let runs=0
   const click=s=>document.querySelector(s).click()
   for(const hero of DormCast.heroes){
    click('#start')
    click('[data-role="'+hero.id+'"]')
    click('#options .gold')
    for(let i=0;i<3;i++){
     click('[data-play="'+i+'"]')
     const actual=Array.from(document.querySelectorAll('.roommate'),el=>el.textContent)
     if(actual.join()!==DormCast.room(hero).map(p=>p.name).join()||!document.querySelector('#objective small').textContent.startsWith(hero.name))throw Error(hero.name+' '+i)
     click('#pause')
     const go=Array.from(document.querySelectorAll('#options button')).find(el=>el.textContent===(i===2?'主菜单':'选择关卡'))
     go.click()
     runs++
    }
   }
   return runs
  })
  assert.equal(count,18)
  await p.reload()
  await p.waitForSelector('#start:enabled')
  assert.match(await p.locator('#brand').textContent(),/许遥/)
  assert.deepEqual(errors,[])
  console.log('18 starts, return to lobby and restore selected profile passed')
 }finally{await browser.close()}
})()
