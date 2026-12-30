import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname} from 'node:path'
export async function serve(req,res) {
  const url=req.url.split('?')[0]
  const file=url==='/'?'/index.html':url
  if(!/^\/(index\.html|src\/audio\/[a-zA-Z]+\.(mp3|wav)|src\/stills\/[a-z]+\.webp|src\/[\w-]+\.(js|css)|node_modules\/three\/build\/three\.(module|core)\.js)$/.test(file)) return res.writeHead(404).end()
  try {
    const data=await readFile('.'+file)
    res.writeHead(200,{'Content-Type':({'.mp3':'audio/mpeg','.wav':'audio/wav','.webp':'image/webp','.css':'text/css','.js':'text/javascript','.html':'text/html'})[extname(file)]+'; charset=utf-8','Cache-Control':'no-store'}).end(data)
  } catch {res.writeHead(404).end()}
}
if(process.argv[1]?.endsWith('server.mjs')){
  const port=Number(process.env.PORT || 5173)
  const host=process.env.HOST || '127.0.0.1'
  http.createServer(serve).listen(port,host,()=>console.log('http://'+host+':'+port))
}
