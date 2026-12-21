import test,{after} from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {once} from 'node:events'
import {createPreview} from './server.mjs'
import {getContent} from './content.mjs'
const server=createPreview().listen(0,'127.0.0.1')
await once(server,'listening')
after(()=>server.close())
const get=path=>fetch('http://127.0.0.1:'+server.address().port+'/'+path)
const {categories,scenes}=await getContent({})
test('Catalogue records',()=>{
 assert.equal(categories.length,22)
 assert.equal(categories.filter(c=>c.sector==='Commercial').length,8)
 const children=categories.flatMap(c=>c.children)
 assert.ok(children.length>=45)
 assert.equal(new Set(children.map(c=>c.id)).size,children.length)
 assert.ok(scenes.every(s=>s.placeholder))
})
test('Navigation and sections',async()=>{
 const html=await (await get('')).text()
 for(const [,id] of html.matchAll(/href="#([^"]+)"/g))assert.ok(html.includes('id="'+id+'"'))
 assert.ok(html.includes('Exceptional Spaces.'))
 assert.ok(html.includes('temporary AI-generated illustrations'))
})
for(const file of ['manrope.woff2','inter.woff2','style.css','app.js','content.mjs','dark-matter-studio-logo.png',...['office','meeting','home','chair','storage','desk','kitchen','materials'].flatMap(n=>[n+'.png',n+'.webp',n+'-small.webp'])]){
 test(file,async()=>{
 const response=await get(file)
 assert.equal(response.status,200)
 const bytes=Buffer.from(await response.arrayBuffer())
 if(file.endsWith('.png'))assert.equal(bytes.toString('hex',0,8),'89504e470d0a1a0a')
 if(file.includes('logo'))assert.equal(createHash('sha256').update(bytes).digest('hex'),'ccbf2a616258e7b21e22558b8f05cd9a07db0eff9d18c8f7f1fa31a9226f89c5')
 })
}
test('private files excluded',async()=>assert.equal((await get('server.mjs')).status,404))

test('Supabase catalogue and fallback',async()=>{
 const config={url:'https://example.supabase.co',publishableKey:'sb_publishable_test'}
 const remote=categories.slice(0,1)
 const result=await getContent(config,async()=>Response.json(remote))
 assert.deepEqual(result.categories,remote)
 const fallback=await getContent(config,async()=>new Response(null,{status:503}))
 assert.deepEqual(fallback.categories,categories)
 assert.deepEqual((await getContent(config,async()=>Response.json([]))).categories,[])
})

