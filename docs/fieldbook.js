'use strict'
const el = id => document.getElementById(id)
const people = window.CHRONICLE.peoples
const names = people.map(name => name.toLowerCase())
const portraits = [
  ['dwarf-studio', 'The dwarf’s beard', 'In the fitting room, the lower bands used to follow the chest. Now the braid and its clasps turn with the head. Switch to the field view to see the same fix with a shield raised.', 'dwarf'],
  ['sable-studio', 'Human · Fitting room', 'Compare the highlights on the cheekbones, the lips and the parting in the hair. The preview uses its own lights and costume.', 'human'],
  ['human-studio', 'Human man · Fitting room', 'Follow the curls over the brow. Compare the shadows under his eyes and the fabric on each shoulder.', 'human'],
  ['kilnborn-studio', 'Kilnborn · Fitting room', 'The Kilnborn share the same braided beard. Look at the rings under the chin.', 'kilnborn'],
  ['dwarf', 'Dwarf · Field stance', 'Follow the line of the beard from the chin to the lowest gold band. Both shots show the ready stance, where the shoulders turn away from the face.', 'dwarf'],
  ['sable-angle', 'Sable in profile', 'Look along the brow, the loose strands at the temple and the edge of the cheek in daylight.', 'human'],
  ['sable', 'Sable at Wagon Rest', 'Compare the shadows across the eyelids and the transition from skin to hair at the forehead.', 'human'],
  ['dwarf-angle', 'Dwarf in profile', 'Watch where the lower rings sit against the collar when the shoulders turn.', 'dwarf'],
  ...people.flatMap((name,i) => names[i] === 'dwarf' ? [] : [[names[i], name+' · Man',
    'Compare the '+name+' design with the fighter on the north road. Both game views use the same time of day, field clothing and stance.',names[i]]])
]
const places = [
  ['lake', 'Mirror Tarn', 'Follow the light past the rowboat into deeper water. Compare the band of foam along the bank and the clouds above the ridge.'],
  ['shore', 'At the water’s edge', 'Follow the shallows as they curve along the shore.'],
  ['road', 'North of Dunlin', 'Trace the wheel marks from the signpost into the forest. Watch how the grass gives way to the road.'],
  ['pass-south', 'Down from the pass', 'Look across the grass on either side of the path and follow the changing color of the slope.'],
  ['pass', 'At the North Gate', 'Compare stone, packed ground and grass in the shadow of the tower.']
]
const practice = [
  ['mage-43','Fireball · Gathering','Watch the orange curls gather around the wand before the mage releases the spell.'],
  ['mage-54','Fireball · Release','The bolt has just left the wand. Follow the arc of the arm and the spinning trail behind the projectile.'],
  ['mage-71','Fireball · Impact','Watch the rightmost target where the bolt lands.'],
  ['warrior-15','Strike · Downswing','The sword is halfway through its arc. Compare the stance, the shield and the edge of the blade.'],
  ['warrior-20','Strike · Contact','Check the moment the sword meets the practice target.']
]
const groups = {Portraits:portraits,Landscape:places,Combat:practice}
const entries = Object.values(groups).flat()
const buttons = new Map()
for(const label of Object.keys(groups)){
  const button = document.createElement('button')
  button.textContent = label
  button.onclick = () => show(groups[label][0][0])
  buttons.set(label,button)
  el('chapters').append(button)
}

function plate(panel,src,alt){
  const link=el(panel).querySelector('a'), image=link.querySelector('img')
  link.href=image.src='assets/'+src+'.webp'
  image.alt=alt
  link.setAttribute('aria-label',alt+' · full image in a new tab')
}
function show(key,write=true){
  const entry=entries.find(row=>row[0]===key) || portraits[0]
  const [id,title,note,person]=entry
  const chapter=Object.keys(groups).find(label=>groups[label].includes(entry))
  const rows=groups[chapter]
  for(const [label,button] of buttons)button.setAttribute('aria-pressed',label===chapter)
  const menu=el('choose')
  if(menu.dataset.chapter!==chapter){
    menu.replaceChildren(...rows.map(([key,name])=>new Option(name,key)))
    menu.dataset.chapter=chapter
  }
  menu.value=id
  el('art').hidden=!person
  el('spread').classList.toggle('has-art',!!person)
  if(person){
    const n=names.indexOf(person)
    plate('art',(n<9?'atelier-':'lineage/art-')+person,people[n]+' woman and man · original design')
  }
  plate('earlier','fieldbook/'+id+'-before',title+' · earlier game capture')
  plate('now','fieldbook/'+id+'-after',title+' · revised game capture')
  el('folio').textContent=chapter+'　/　'+String(rows.indexOf(entry)+1).padStart(2,'0')+' of '+rows.length
  el('title').textContent=title
  el('note').textContent=note
  document.title=title+' · War of the Hollow Throne'
  const href='?view='+id+'#compare'
  el('share').href=href
  if(write)history.replaceState(null,'',href)
}
function step(by){
  const menu=el('choose')
  show(menu.options[(menu.selectedIndex+by+menu.length)%menu.length].value)
}
el('prev').onclick=()=>step(-1)
el('next').onclick=()=>step(1)
el('choose').onchange=e=>show(e.target.value)
show(new URLSearchParams(location.search).get('view'),false)
