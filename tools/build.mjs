import {cp, mkdir, readFile, writeFile, rm, readdir} from 'node:fs/promises'
import {existsSync} from 'node:fs'
export async function build(){
  await rm('dist',{recursive:true,force:true})
  await mkdir('dist')
  await cp('src','dist/src',{recursive:true})
  let html = await readFile('index.html','utf8')
  const stills={}
  for(const image of await readdir('src/stills')){
    if(image.endsWith('.webp'))stills[image.slice(0,-5)]='data:image/webp;base64,'+(await readFile('src/stills/'+image)).toString('base64')
  }
  const bank={}
  for(const file of await readdir('src/audio')){
    if(/\.(wav|mp3)$/.test(file))bank[file.split('.')[0]]=(await readFile('src/audio/'+file)).toString('base64')
  }
  const css=await readFile('src/style.css','utf8')
  const scripts=[]
  for(const tag of html.matchAll(/<script src="([^"]+)"><\/script>/g)){
    scripts.push(await readFile(tag[1],'utf8'))
  }
  const single=html.split('<script src=')[0].replace('<link rel="stylesheet" href="src/style.css">','<style>'+css+'</style>')+
    '<script>window.audioBank='+JSON.stringify(bank)+';window.stills='+JSON.stringify(stills)+';\n'+scripts.join('\n;\n')+'\nboot()</script></body></html>'
  await writeFile('dist/303.html',single)
  if(existsSync('node_modules/three/build/three.module.js')){
    await mkdir('dist/vendor')
    for (const name of ['three.module.js','three.core.js']) await cp('node_modules/three/build/'+name,'dist/vendor/'+name)
    await cp('node_modules/three/LICENSE','dist/vendor/three-LICENSE.txt')
    html=html.replace('./node_modules/three/build/','./vendor/')
    console.log('Three.js + WebGL 2')
  } else console.log('WebGL 2 standalone')
  await writeFile('dist/index.html',html)
}
if(process.argv[1]?.endsWith('build.mjs')) await build()
