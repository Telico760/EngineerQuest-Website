'use strict'
const {races,classes,fronts}=window.AVARREN
const get=id=>document.getElementById(id)
const el=(tag,text,style)=>{
  const node=document.createElement(tag)
  if(text) node.textContent=text
  if(style) node.className=style
  return node
}
if(['#fitting','#roadmap','#updates','#gallery','#studies','#game','#violence'].includes(location.hash)){
  location.replace('archive.html'+location.hash)
}

// Keep source order intact. Shared paths are numeric references to these arrays.
const ids=['from','race','side','job','path']
const selected=id=>get(id).selectedIndex
const populate=(id,names)=>get(id).replaceChildren(...names.map(n=>new Option(n)))
const branches=()=>{const c=classes[selected('job')];populate('path',[c.first,c.second])}
populate('race',races.map(x=>x.name))
populate('side',fronts.map(x=>x.name))
populate('job',classes.map(x=>x.name))
branches()
const initial=new URLSearchParams(location.search).get('hero')
if(initial&&/^\d{1,2}(-\d{1,2}){4}$/.test(initial)){
  initial.split('-').forEach((n,i)=>{
    const s=get(ids[i]);if(+n<s.options.length)s.selectedIndex=+n
    if(i===3)branches()
  })
}
fronts.forEach((f,i)=>{
  const box=get('houses').children[i]
  box.prepend(el('b',f.capital))
  box.append(el('b',f.banner))
})

// Historical paired plates preserve the short skirt and matching tunic silhouettes.
// The optional studies are loaded only by explicit selection for a supported race.
const originals=new Set(['human','elf','dwarf','cobalt','orc','goblin','demon','vampire','werewolf'])
const regalia=new Set(['cobalt','demon','dragonkin','elf','giantkin','goblin','orc','werewolf'])
let outfit='atelier'
let shownRace=''
const outfits=Array.from(get('outfits').querySelectorAll('button'))
const descriptions={
  atelier:'Original outfits · Woman and man · Four views each',
  art:'Travel outfits · Woman and man · Four views each',
  scout:'Woman · Scout kit · Four views',
  regalia:'Woman · Optional underwear study · Four views'
}
const buttons=races.map((r,i)=>{
  const button=el('button',r.name)
  button.type='button'
  button.onclick=()=>chooseRace(i)
  get('people').append(button)
  return button
})
function chooseRace(i){
  get('race').selectedIndex=(i+races.length)%races.length
  show()
}
function gallery(){
  const i=selected('race'), race=races[i], slug=race.name.toLowerCase()
  if(shownRace!==slug){
    outfit=originals.has(slug)?'atelier':'art'
    shownRace=slug
  }
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  outfits.forEach(b=>{
    b.hidden=(b.dataset.set==='regalia' && !regalia.has(slug)) || (b.dataset.set==='atelier' && !originals.has(slug))
    b.setAttribute('aria-pressed',String(b.dataset.set===outfit))
  })
  const src=(outfit==='atelier'?'assets/':'assets/lineage/')+outfit+'-'+slug+'.webp'
  get('lineage').textContent=race.name
  get('folio').textContent=String(i+1).padStart(2,'0')+' / '+races.length
  get('heritage').textContent=race.origin
  get('fig-label').textContent=race.name+' · '+descriptions[outfit]
  get('plate').alt=race.name+' adult character concept. '+descriptions[outfit]
  if(get('plate').getAttribute('src')!==src)get('plate').src=src
  get('enlarge').href=src
  get('zoom').href=src
}
get('prev').onclick=()=>chooseRace(selected('race')-1)
get('next').onclick=()=>chooseRace(selected('race')+1)
outfits.forEach(b=>b.onclick=()=>{outfit=b.dataset.set;gallery()})
function sharedURL(){
  const url=new URL(location.href)
  url.searchParams.set('hero',ids.map(selected).join('-'))
  return url
}
function show(){
  const r=races[selected('race')],f=fronts[selected('side')],c=classes[selected('job')]
  const k=selected('path')?'second':'first'
  const line=(label,txt)=>{const p=el('p');p.append(el('b',label+'　'),txt);return p}
  get('result').replaceChildren(el('div',f.name+' / '+c.name,'kicker'),el('h3',r.name+' · '+c[k]),
    el('p',r[get('from').value]),line('First encounter',f.opening),line('Frontier order',f.order),
    line('Personal stake',r[f.id]),line('Specialty',c[k+'_method']),line('In the field',c.fieldwork))
  get('copied').textContent=''
  if(initial&&location.protocol!=='file:')history.replaceState(null,'',sharedURL())
  gallery()
}
get('build').onchange=e=>{if(e.target.id==='job')branches();show()}
get('roll').onclick=()=>{
  for(const id of ids){
    if(id==='path')branches()
    const s=get(id)
    s.selectedIndex=Math.floor(Math.random()*s.length)
  }
  show()
}
get('share').onclick=async()=>{
  const url=sharedURL();url.hash='origins'
  try{await navigator.clipboard.writeText(url.href);get('copied').textContent='Hero link copied.'}
  catch{get('copied').textContent=url.href}
}
const trades=[
  'An academy gate has fallen. Lead families out through the hall or let volunteers from rival armies through the gate.',
  'A trader has paid for grain the army wants. Decide who eats first and who can still afford the next shipment.',
  'At Frostspine Pass, a furnace drake steals the heat from weapons. Three armies need the same forge.',
  'Treat the wounded on both sides of a contested road. One patrol recognizes a patient you promised to shelter.',
  'A buried city obeys a dead king. Take a place at the feast where the last citizens still speak.'
]
get('guild').onchange=()=>get('task').textContent=trades[selected('guild')]
get('guild').onchange()
show()

const cinema=get('cinema'),film=get('film')
const movies={
  game:['The Last Window','assets/last-window/pier.webp','In-game footage · 36 seconds · Edited with game audio'],
  concept:['The second summons','assets/avarren-poster.jpg','Illustrated prologue · 36 seconds · Original score']
}
let activeFilm='game'
for(const trigger of document.querySelectorAll('a[data-film]')){
  trigger.onclick=event=>{
    if(typeof cinema.showModal!=='function'||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
    event.preventDefault()
    const choice=trigger.dataset.film
    const [title,poster,note]=movies[choice]
    get('film-title').textContent=title
    get('film-note').textContent=note
    get('film-link').href=trigger.href
    if(activeFilm!==choice){
      film.pause()
      film.poster=poster
      const source=film.querySelector('source')
      const track=film.querySelector('track')
      source.src=trigger.href
      track.src=trigger.href.replace(/\.mp4$/,'.en.vtt')
      film.load()
      activeFilm=choice
    }
    cinema.showModal()
    if(film.ended)film.currentTime=0
    film.play().catch(()=>{}) // Browser may require an additional gesture.
  }
}
get('close').onclick=()=>cinema.close()
cinema.onclick=event=>{if(event.target===cinema)cinema.close()}
cinema.onclose=()=>film.pause()

const places={
  pier:['Shipwright Row','A traveler walks along the lamp-lit pier toward a winch beside a sailing ship.'],
  cart:['Greywind Mill','A freight wagon under the sign of a white heron stands in the rain.'],
  seal:['Squall seal','Gold claws hold a blue seal in the pommel on the weapon inspection screen.'],
  snow:['Rimewatch','A traveler meets an innkeeper in the snow outside the timber lodge.']
}
for(const button of get('places').querySelectorAll('button')){
  button.onclick=()=>{
    const key=button.dataset.place
    const [label,description]=places[key]
    const url='assets/last-window/'+key+'.webp'
    get('scene').alt=description
    get('scene').src=url
    get('larger').href=get('field-image').href=url
    get('location').textContent=label+' · In-game capture'
    for(const b of get('places').querySelectorAll('button'))b.setAttribute('aria-pressed',String(button===b))
  }
}

// Matched captures from the private build. Keep full frames available on phones.
const restNotes={
  wagon:['Wagon and roadside','Look for the torn cover, tipped basket and trail of fruit in the grass.'],
  face:['Human traveler in daylight','Look at the hazel irises and the shadow under Sable’s jaw.'],
  body:['Green and gold traveling outfit','Compare the green skirt and belt, then look at the line of the shoulders against the original drawing.'],
  angle:['Three-quarter view of the traveler','Look for the gold leaves on the gathered sleeves and the light along the lower collar.'],
  side:['Traveler in profile','Trace the line from the ponytail to the collar and the curve of the shoulder.'],
  back:['Traveler from behind','Compare the silhouette of the ponytail against the shoulders.'],
  track:['Wheel ruts at the roadside','Follow the wheel marks through the grass between the broken rails and the cart.']
}
const split=get('rest-split')
function moveDivider(){
  get('rest-compare').style.setProperty('--split',split.value+'%')
  split.setAttribute('aria-valuetext',split.value+'% before, '+(100-split.value)+'% after')
}
split.addEventListener('input',moveDivider)
moveDivider()
const viewButtons=document.querySelectorAll('[data-rest]')
for(const button of viewButtons){
  button.addEventListener('click',()=>{
    const key=button.dataset.rest
    const [title,note]=restNotes[key]
    for(const b of viewButtons)b.setAttribute('aria-pressed',String(b===button))
    for(const side of ['before','after']){
      const img=get('rest-'+side)
      const url='assets/wagon-rest/'+key+'-'+side+'.webp'
      img.alt=title+' '+side+' the art update'
      get(side==='before'?'old-view':'new-view').href=url
      img.src=url
    }
    get('rest-note').textContent=note
    get('rest-link').href='?view='+key+'#wagon-rest'
  })
}
const restView=new URLSearchParams(location.search).get('view')
for(const button of viewButtons)if(button.dataset.rest===restView)button.click()
