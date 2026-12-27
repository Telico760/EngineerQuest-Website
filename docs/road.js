'use strict'
const roster = [
  ["bastion", "dwarf", "Warrior", "Guardian"],
  ["fellhand", "human", "Warrior", "Berserker"],
  ["lantern", "elf", "Mage", "Fire Mage"],
  ["tempest", "myri", "Mage", "Battle Mage"],
  ["conduit", "demon", "Spellblade", "Spell Thief"],
  ["brand", "dragonkin", "Spellblade", "Enchanter"],
  ["assassin", "sileth", "Rogue", "Assassin"],
  ["duelist", "kitsune", "Rogue", "Duelist"],
  ["marksman", "werewolf", "Ranger", "Marksman"],
  ["hunter", "elf", "Ranger", "Hunter"],
  ["paladin", "orc", "Cleric", "Paladin"],
  ["priest", "harpy", "Cleric", "Priest"],
  ["warlock", "revenant", "Summoner", "Warlock"],
  ["invoker", "vampire", "Summoner", "Invoker"],
  ["sage", "kilnborn", "Scholar", "Sage"],
  ["runemaster", "dryad", "Scholar", "Rune Master"],
  ["engineer", "cobalt", "Artificer", "Engineer"],
  ["demolitionist", "human", "Artificer", "Demolitionist"],
  ["physician", "goblin", "Alchemist", "Physician"],
  ["grenadier", "demon", "Alchemist", "Grenadier"],
  ["keeper", "giantkin", "Druid", "Grove Keeper"],
  ["blight", "goblin", "Druid", "Blight Druid"],
  ["iron", "human", "Monk", "Iron Fist"],
  ["wind", "orc", "Monk", "Wind Walker"]
]
const chapters = {
  Riding: [
    ['horse','In the saddle','We brought Sable back to Wagon Rest. In the earlier build she traveled on foot. This time she has a saddle, reins and a chestnut horse named Rowan.','Sable stands on the north road on foot.','Sable sits upright on horseback.','human'],
    ['gallop','At a gallop','Sable sets off along the same stretch of road. The cameras follow each traveler, so you can see the distance Rowan gains.','Sable travels on foot.','Rowan breaks into a gallop.','human']
  ],
  Weapons: [
    ['quiver','A dozen arrows','Sable used to carry a small crossbow at her hip. Now she carries a yew bow in her right hand and draws arrows over her left shoulder.','Standing with a one-handed crossbow.','A leather quiver holds twelve fletched arrows.','human'],
    ['reach','Over the shoulder','As the Ranger reaches back, one arrow moves into her hand. Eleven stay on her back. Interrupt the shot before release and the arrow goes back.','The Ranger winds up a crossbow shot.','The Ranger reaches up to extract an arrow.','human'],
    ['draw','At full draw','The bow limbs bend as the hand comes back. Pierce sends a single arrow through enemies in a line.','The Ranger points a small crossbow down the road.','The Ranger raises a bent longbow with one arrow nocked.','human'],
    ['pull','Soul Link','At the gate, both Summoners cast Soul Link followed by Soul Bolt. The new tether interrupts the raider and draws him closer. The bolt still deals damage only once.','A raider closes in on the caster at the gate.','The tether between the Summoner and the staggered raider.','human'],
    ['guard','Shield break','Both Warriors brace before using Shield Bash. In the new build the impact travels across the ground and pushes ordinary soldiers back.','A close guard at the gate.','A braced shield hit sends a shock through the gate road.','human'],
    ['staff','The pilgrim’s staff','Orren’s old baton ended at his hip. His new ash staff extends above his head. The grip stays in his hand as the shaft changes length to suit each wearer.','The Monk holds a short metal baton.','A banded ash staff reaches higher than the Monk’s head.','human'],
    ['sweep','Chi Wave','The Monk turns through a full circle with the staff. Hold forward to travel with the sweep. Look at the ring on the ground.','The Monk swings a short baton across his body.','The Monk turns the full staff across his waist.','human']
  ],
  Classes: roster.map(([id,race,role,label])=>{
    const who = race[0].toUpperCase()+race.slice(1)
    return [id,label,who+' · '+role+'. Compare the face, hair, mantle and metalwork under the same light. The class picker covers all 24 playable specializations. Each can be paired with any of the 18 races.',who+' '+label+' before the material update.',who+' '+label+' in the latest field lighting.',race]
  }),
  Encounters: [
    ['maud','Maud at the bend','Maud holds up a hand beside the wreck. Look at her face in the shade and follow the trim down the edge of her coat.'],
    ['poacher','The poacher','Watch how the light falls across this Vampire’s cheek and the high collar.','A pale poacher in the trees.','The same Vampire poacher at the roadside.','vampire'],
    ['raider','Road raider','A sword and shield at the city wall. Look along the rim of the shield, the cuff and the guard on the sword.'],
    ['dragon','Cliff dragon','Follow the plates around the jaw and the light along the wing membranes.'],
    ['slime','Fen slime','The forest is visible through the edge of this creature. Look for the lighter shapes suspended inside.'],
    ['deer','At the edge of the field','A deer feeds just outside the settlement. Look at the change in color from shoulder to belly.'],
    ['fox','Under the trees','The fox stands across a slope with its tail out for balance. Compare the muzzle, legs and fur along its flank.']
  ],
  Interface: [
    ['hud','The north road','Sable sets out from Wagon Rest. Look along the lower edge for the Ranger’s available actions and the number of arrows she has left.','A road, a compass and two resource bars.','The same road with the Ranger’s ability bar and supplies.'],
    ['pin','One click on the map','We opened the Atlas and clicked the same patch of ground. The earlier build sent us straight back to the road. The new one lets us keep planning the route.','The road reappears immediately after a map click.','The Atlas remains open with a waypoint selected.']
  ]
}
const byId = id => document.getElementById(id)
const views = Object.entries(chapters).flatMap(([group,list]) =>
  list.map(([id,title,note,oldAlt,newAlt,art]) => ({group,id,title,note,oldAlt,newAlt,art})))
const pathFor = (id,side) => 'assets/road/'+id+'-'+side+'.webp'
const chip = (text,choose) => {
  const btn = document.createElement('button')
  btn.type = 'button'
  btn.textContent = text
  btn.addEventListener('click',choose)
  return btn
}
const selected = (node,on) => node.setAttribute('aria-pressed',String(on))
let active
for(const group of Object.keys(chapters)){
  const btn = chip(group,()=>show(views.find(view=>view.group===group)))
  byId('subjects').append(btn)
}
function show(view){
  const rebuild = active?.group !== view.group
  active = view
  const {group,id,title,note,art} = view
  const index = views.indexOf(view)
  if(rebuild){
    const strip = byId('strip')
    const restore = strip.contains(document.activeElement)
    strip.replaceChildren()
    for(const tab of byId('subjects').children) selected(tab,tab.textContent === group)
    for(const candidate of views.filter(item => item.group === group)){
      const thumb = chip(candidate.title,()=>show(candidate))
      const img = new Image(1280,720)
      img.alt = ''
      img.loading = 'lazy'
      img.src = pathFor(candidate.id,'after')
      thumb.prepend(img)
      thumb.dataset.view = candidate.id
      strip.append(thumb)
    }
    strip.hidden = strip.childElementCount < 2
    if(restore) strip.firstChild.focus({preventScroll:true})
  }
  for(const tab of byId('strip').children) selected(tab,tab.dataset.view === id)
  for(const [side,link,alt] of [['before','old',view.oldAlt],['after','new',view.newAlt]]){
    const plate = byId(side)
    const src = pathFor(id,side)
    plate.href = byId(link).href = src
    plate.firstElementChild.alt = alt || title+' in the '+(side==='before'?'previous':'current')+' playtest.'
    plate.firstElementChild.src = src
  }
  byId('heading').textContent = title
  byId('note').textContent = note
  byId('counter').textContent = (index+1)+' / '+views.length
  byId('cast-pick').hidden = group !== 'Classes'
  if(group === 'Classes') byId('class-view').value = id
  byId('strip').hidden = group === 'Classes' || byId('strip').childElementCount < 2
  const concept = byId('art')
  concept.hidden = !art
  if(art){
    const first = ['human','elf','dwarf','cobalt','orc','goblin','demon','vampire','werewolf']
    concept.href = 'assets/'+(first.includes(art)?'atelier-':'lineage/art-')+art+'.webp'
    concept.textContent = art[0].toUpperCase()+art.slice(1)+' concept art ↗'
  }
  byId('share').href = '?view='+id+'#compare'
  const url = new URL(location.href)
  if(url.searchParams.get('view') || index) url.searchParams.set('view',id)
  history.replaceState(null,'',url)
}
const step = n => show(views[(views.indexOf(active)+n+views.length)%views.length])
byId('prev').onclick = () => step(-1)
byId('next').onclick = () => step(1)
byId('compare').onkeydown = event => {
  if(event.target.matches('input, select') || event.altKey || event.ctrlKey || event.metaKey) return
  if(event.key === 'ArrowRight' || event.key === 'ArrowLeft'){
    event.preventDefault()
    step(event.key === 'ArrowRight'?1:-1)
    if(byId('strip').contains(document.activeElement)) byId('strip').querySelector('[aria-pressed=true]').focus({preventScroll:true})
  }
}
function layout(overlay){
  byId('plates').classList.toggle('split',overlay)
  byId('reveal').hidden = !overlay
  selected(byId('wipe'),overlay)
  selected(byId('pair'),!overlay)
  for(const node of [byId('before'),byId('after')]) node.tabIndex=overlay?-1:0
}
byId('pair').onclick = () => layout(false)
byId('wipe').onclick = () => layout(true)
byId('reveal').oninput = event => {
  const amount = event.target.value+'%'
  byId('plates').style.setProperty('--pos',amount)
  event.target.setAttribute('aria-valuetext',amount+' of the earlier view')
}
for(const [id,race,role,label] of roster){
  byId('class-view').add(new Option(role+' · '+label+' · '+race[0].toUpperCase()+race.slice(1),id))
}
byId('class-view').onchange = event => show(views.find(item => item.id===event.target.value))
const requested = new URLSearchParams(location.search).get('view')
show(views.find(view=>view.id===requested)||views[0])
