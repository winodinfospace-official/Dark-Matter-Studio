// Replace this local content provider with ordered Supabase queries.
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
export async function getContent(){
 const categories=groups.map(([sector,name,items])=>({id:slug(name),sector,name,children:items.split('|').map(title=>({id:slug(name+' '+title),title}))}))
 const scenes=[
 {image:'office',title:'Open-plan office',caption:'Timber workstations, glass partitions and linear lighting'},
 {image:'home',title:'Apartment living room',caption:'Soft upholstery and warm timber panelling'},
 {image:'meeting',title:'Executive boardroom',caption:'A shared table within a glazed meeting space'},
 {image:'kitchen',title:'Island kitchen',caption:'Fitted cabinetry with space for casual dining'}
 ].map(scene=>({...scene,id:scene.image,placeholder:true}))
 return {categories,scenes}
}
