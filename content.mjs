const project = {url:"https://dlxltuwecopwebitxfrk.supabase.co", publishableKey:"sb_publishable_Zugoj9SBggvznfsYll1QoA_6khOGtuT"}
const groups = [
 ['Commercial','Office furnishings','Reception desks|Executive desks|Task chairs'],
 ['Commercial','Storage solutions','Filing cabinets|Personal lockers|Credenzas'],
 ['Commercial','Workstations','Bench desks|Height-adjustable desks|Partitioned desks'],
 ['Commercial','Lounge spaces','Lounge chairs|Modular sofas'],
 ['Commercial','Cafeterias','Café tables|Counter stools'],
 ['Commercial','Conference rooms','Conference tables|Meeting chairs'],
 ['Commercial','Boardrooms','Boardroom tables|Executive chairs'],
 ['Commercial','Complete workspace customisation','Bespoke joinery|Acoustic partitions'],
 ['Residential','Kitchens','Modular kitchens|Kitchen islands'],
 ['Residential','Wardrobes','Sliding wardrobes|Hinged wardrobes'],
 ['Residential','Grocery units','Pull-out pantries|Tall cabinets'],
 ['Residential','TV units','Floating consoles|Media walls'],
 ['Residential','Sit-out furniture','Balcony chairs|Outdoor tables'],
 ['Residential','Dining sets','Four-seater sets|Six-seater sets'],
 ['Residential','Pooja units','Wall-mounted shrines|Prayer cabinets'],
 ['Residential','Living rooms','Sectional sofas|Coffee tables'],
 ['Residential','Foyer units','Shoe cabinets|Entry consoles'],
 ['Residential','Study units','Writing desks|Bookcases'],
 ['Residential','Home theatres','Recliners|Media cabinets'],
 ['Residential','Loose furniture','Side tables|Ottomans'],
 ['Residential','Chairs','Armchairs|Dining chairs'],
 ['Residential','Stools','Bar stools|Footstools']
]
const slug=s=>s.toLowerCase().replaceAll(' ','-')
export async function getContent(config=project,request=globalThis.fetch){
 const categories=groups.map(([sector,name,items])=>({id:slug(name),sector,name,children:items.split('|').map(title=>({id:slug(name+' '+title),title}))}))
 const scenes=[
 {image:'office',title:'Open-plan office',caption:'Timber workstations, glass partitions and linear lighting'},
 {image:'home',title:'Apartment living room',caption:'Soft upholstery and warm timber panelling'},
 {image:'meeting',title:'Executive boardroom',caption:'A shared table within a glazed meeting space'},
 {image:'kitchen',title:'Island kitchen',caption:'Fitted cabinetry with space for casual dining'}
 ].map(scene=>({...scene,id:scene.image,placeholder:true}))
 if(!config.url)return {categories,scenes}
 try{
  const url=new URL(config.url)
  if(url.protocol!=="https:" || !url.hostname.endsWith(".supabase.co") || !config.publishableKey.startsWith("sb_publishable_"))throw Error()
  const response=await request(url.origin+"/rest/v1/dms_categories?select=id,name,sector,children:dms_items(id,title)&order=position.asc&children.order=position.asc",{
   headers:{apikey:config.publishableKey},signal:AbortSignal.timeout(3500)
  })
  if(!response.ok)throw Error()
  const rows=await response.json()
  if(!Array.isArray(rows)||!rows.every(c=>["Commercial","Residential"].includes(c.sector)&&typeof c.name==="string"&&Array.isArray(c.children)&&c.children.every(p=>typeof p.title==="string")))throw Error()
  return {categories:rows,scenes}
 }catch{
  console.warn("Catalogue unavailable. Using the bundled catalogue.")
  return {categories,scenes}
 }
}


