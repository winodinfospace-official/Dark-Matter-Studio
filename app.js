import {getContent} from './content.mjs'
const {categories,scenes}=await getContent()
const $=selector=>document.querySelector(selector)
const all=selector=>Array.from(document.querySelectorAll(selector))
const dialog=$('dialog'),panel=$('#panel')
function menu(open){
 $('#nav').classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
 $('#menu').textContent=open?'×':'☰'
}
$("#menu").onclick=()=>{const open=!$("#nav").classList.contains("open");menu(open);if(open)$("#nav a").focus()}
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener("keydown",e=>{if(e.key==="Escape" && $("#nav").classList.contains("open")){menu(false);$("#menu").focus()}})
const links=all('nav a')
function highlight(){
 const visible=links.filter(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.36)
 const active=visible.sort((a,b)=>$(b.hash).offsetTop-$(a.hash).offsetTop || Number(b.hash===location.hash)-Number(a.hash===location.hash))[0]
 links.forEach(a=>a.classList.toggle('active',a===active))
}
addEventListener('scroll',highlight,{passive:true})
addEventListener('hashchange',highlight)
highlight()
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let slide=0
for(const s of scenes.slice(1,3)){
 const img=new Image()
 img.alt='Concept · '+s.caption
 img.fetchPriority='low'
 img.sizes='(max-width:850px) 100vw,55vw'
 img.srcset=s.image+'-small.webp 780w,'+s.image+'.webp 1600w'
 img.src=s.image+'.webp'
 img.setAttribute('aria-hidden','true')
 $('#slides').append(img)
}
function advance(direction){
 slide=(slide+direction+3)%3
 all('#slides img').forEach((img,j)=>{
 img.classList.toggle('current',slide===j)
 img.setAttribute('aria-hidden',String(slide!==j))
 })
 $('#pager b').textContent='0'+(slide+1)
 $('#pager i').style.setProperty('--pos',slide*100+'%')
}
let timer
function play(enabled){
 clearInterval(timer)
 $('#pause').textContent=enabled?'Ⅱ':'▷'
 $('#pause').setAttribute('aria-label',enabled?'Pause slideshow':'Play slideshow')
 $('#pager').setAttribute('aria-live',enabled?'off':'polite')
 if(enabled)timer=setInterval(()=>{
 if(!document.hidden&&!dialog.open&&$('.hero').getBoundingClientRect().bottom>150)advance(1)
 },8500)
 else timer=null
}
$('#pause').onclick=()=>play(!timer)
all('#arrows button:not(#pause)').forEach((btn,i)=>btn.onclick=()=>{
 play(false)
 advance(i?1:-1)
})
play(!reduced.matches)
reduced.onchange=()=>play(!reduced.matches)
function openPanel(title){
 $('#title').textContent=title
 dialog.showModal()
 dialog.scrollTop=0
}
function enquire(title,sector){
 dialog.close()
 $('#brief select').value=sector?sector+' interiors':'Furniture'
 const field=$('textarea')
 if(!field.value.includes(title))field.value+= (field.value?'\n':'')+title+' — '
 location.hash='contact'
 field.focus({preventScroll:true})
}
function catalogue(term='',sector=''){
 panel.innerHTML='<input type="search" aria-label="Search catalogue" placeholder="Search furniture and rooms"><select aria-label="Filter by space"><option value="">All spaces</option><option>Commercial</option><option>Residential</option></select><div id="results"></div>'
 const search=$('#panel input'),filter=$('#panel select')
 search.value=term
 filter.value=sector
 function render(){
 const results=$('#results')
 results.replaceChildren()
 const query=search.value.toLowerCase().trim()
 for(const c of categories){
 if(filter.value && c.sector!==filter.value)continue
 const items=c.children.filter(item=>(c.name+' '+item.title).toLowerCase().includes(query))
 if(!items.length)continue
 const group=document.createElement('details')
 group.open=!!query
 const summary=document.createElement('summary')
 summary.textContent=c.name+' · '+c.sector+' ('+items.length+')'
 group.append(summary)
 for(const item of items){
 const btn=document.createElement('button')
 btn.textContent=item.title+' — Enquire ↗'
 btn.onclick=()=>enquire(c.name+' / '+item.title)
 group.append(btn)
 }
 results.append(group)
 }
 if(!results.children.length)results.textContent='No matches. Try another room or product.'
 }
 search.oninput=filter.onchange=render
 render()
 openPanel('Furniture catalogue')
 search.focus()
 search.select()
}
for(const c of categories){
 const btn=document.createElement('button')
 btn.textContent=c.name
 btn.onclick=()=>catalogue(c.name,c.sector)
 $('#'+c.sector.toLowerCase()+' .links').append(btn)
}
all('[data-search]').forEach(b=>b.onclick=()=>catalogue(b.dataset.search))
for(const scene of scenes){
 const button=document.createElement('button')
 const photo=document.createElement('img')
 photo.alt=scene.caption
 photo.loading='lazy'
 photo.sizes='(max-width:850px) 100vw, 56vw'
 photo.srcset=scene.image+'-small.webp 780w,'+scene.image+'.webp 1600w'
 photo.src=scene.image+'.webp'
 const tag=scene.placeholder?'Concept · ':''
 button.append(photo,tag+scene.title+' ↗')
 button.onclick=()=>{
 panel.replaceChildren(photo.cloneNode(),scene.caption)
 const quote=document.createElement('button')
 quote.className='btn'
 quote.textContent='Enquire about a similar space ↗'
 quote.onclick=()=>enquire(scene.title,['office','meeting'].includes(scene.id)?'Commercial':'Residential')
 panel.append(quote)
 openPanel(tag+scene.title)
 }
 $('#projects .grid').append(button)
}
$('#brief').onsubmit=e=>{
 e.preventDefault()
 const data=Array.from(new FormData(e.target),([key,value])=>key+': '+value.trim()).join('\n')
 const url=URL.createObjectURL(new Blob([data],{type:'text/plain;charset=utf-8'}))
 const link=document.createElement('a')
 link.href=url
 link.download='interior-enquiry.txt'
 link.click()
 setTimeout(()=>URL.revokeObjectURL(url),5000)
 $('output').textContent='Enquiry prepared locally. No message was sent.'
}

