const $=q=>document.querySelector(q),el=(tag,txt)=>{let a=document.createElement(tag); if(txt)a.textContent=txt;return a}
const {milestones,work,gallery,updated,latest,peoples}=window.CHRONICLE
const photo=(name,alt)=>{let img=el('img');img.alt=alt;img.src='assets/'+name+'.webp';img.loading='lazy';return img}
function choices(target,items,onSelect,initial=0){
 const frag=$(target)
 items.forEach((label,i)=>{let b=el('button',target==='#slides'?'':label);b.setAttribute('aria-label',label)
 b.setAttribute('aria-pressed',i===initial);b.onclick=()=>{for(let x of frag.children)x.setAttribute('aria-pressed',x===b);onSelect(i)}
 frag.append(b)})
}
const originalPlates=new Set(['human','elf','dwarf','cobalt','orc','goblin','demon','vampire','werewolf'])
const requestedLineage=new URLSearchParams(location.search).get('lineage')
let pairIndex=Math.max(0,peoples.findIndex(p=>p.toLowerCase()===requestedLineage))
const pairOptions=$('#pair-options')
function showPair(i){
 pairIndex=i
 const name=peoples[i],image=$('#pair-image')
 const slug=name.toLowerCase(),art=$('#pair-art')
 art.src='assets/'+(originalPlates.has(slug)?'atelier-':'lineage/art-')+slug+'.webp'
 art.alt=name+' woman and man in the paired outfit study'
 $('#pair-art-full').href=art.src
 $('#pair-share').href='?lineage='+slug+'#portraits'
 image.src='assets/last-window/pairs/'+slug+'.webp'
 image.alt=name+' man and woman in the character preview'
 $('#pair-full').href=image.src
 $('#pair-label').textContent=String(i+1).padStart(2,'0')+' / '+peoples.length+' · '+name
}
choices('#pair-options',peoples,showPair,pairIndex)
showPair(pairIndex)
$('#pair-prev').onclick=()=>pairOptions.children[(pairIndex+peoples.length-1)%peoples.length].click()
$('#pair-next').onclick=()=>pairOptions.children[(pairIndex+1)%peoples.length].click()
const studies=gallery.filter(g=>g[0].startsWith('study-'))
choices('#slides',studies.map(g=>g[1]),i=>{let [src,alt]=studies[i];$('#key').src='assets/'+src+'.webp';$('#key').alt=alt;$('#credit').textContent='Concept art  /  '+alt})
for(const [id,date,title,src,...notes] of milestones){
 let d=el('details'),s=el('summary'),a=el('article'),t=el('div')
 d.id='entry-'+id;d.open=id===milestones[0][0]
 s.append(el('time',date),el('span',title),el('small',['WINDOW','REST','FIELD','ROAD'].includes(id)?'Playtest':/^P\d/.test(id)?'Playtest '+id.slice(1):id.startsWith('ART')?'Art study':'Archive'))
 if(src)a.append(photo(src,title+' development study'))
 for(const n of notes)t.append(el('p',n))
 if(id==='ROAD'){
   const link=el('a','Compare the journey →')
   link.href='road.html'
   t.append(link)
 }
 if(id==='FIELD'){
   const link=el('a','Compare the two builds →')
   link.href='fieldbook.html'
   t.append(link)
 }
 if(id==='REST'){
   const link=el('a','Compare Wagon Rest →')
   link.href='index.html#wagon-rest'
   t.append(link)
 }
 a.append(t);d.append(s,a);$('#history').append(d)
}
const filters=['All',...new Set(work.map(item=>item[1]))]
let status='All'
function showWork(){
 let term=$('#search').value.trim().toLowerCase()
 let rows=work.filter(r=>(status==='All'||r[1]===status)&&r.slice(1).join(' ').toLowerCase().includes(term))
 $('#count').textContent=rows.length?rows.length+' of '+work.length+' entries':'No matches. Try another phrase or select All.'
 $('#work').replaceChildren()
 for(const [id,state,area,title,note] of rows){
  let d=el('details'),s=el('summary'),tag=el('span',state)
  d.id='plan-'+id;tag.className=state;s.append(tag,document.createTextNode(title));d.append(s,el('p',area+' · '+note));$('#work').append(d)
 }
}
choices('#filters',filters,i=>{status=filters[i];showWork()});$('#search').oninput=showWork;showWork()
const dlg=$('dialog'),media=$('#media'),under=$('#under')
const collections=[
 ['The Last Window',latest,'Five views from the private Linux playtest. These in-engine captures include staged scenes. Choose a frame to enlarge it.'],
 ['Earlier playtests',gallery.filter(g=>!studies.includes(g)),'Market Roads in an earlier build. Some locations, characters and menus have changed.'],
 ['Concept art',studies,'AI-generated concepts for the landscapes of Avarren. These illustrations explore possible settings.']
]
let pics=[],index=0,collection=0
function display(i){
 index=(i+pics.length)%pics.length
 let [src,label]=pics[index],img=photo(src,label);img.loading='eager';media.replaceChildren(img)
 if(!dlg.open){
 let prev=el('button','Previous'),next=el('button','Next'),labelEl=el('span');labelEl.setAttribute('aria-live','polite')
 prev.onclick=()=>display(index-1);next.onclick=()=>display(index+1)
 under.replaceChildren(prev,labelEl,next);dlg.showModal()
 }
 $('#under span').textContent=label+' · '+collections[collection][0]
}
function galleryTab(i){
 collection=i
 pics=collections[i][1]
 $('#explain').textContent=collections[i][2]
 $('#pictures').replaceChildren()
 pics.forEach(([file,title],i)=>{let b=el('button');b.append(photo(file,''),document.createTextNode(title));b.onclick=()=>display(i);$('#pictures').append(b)})
}
choices('#choices',collections.map(item=>item[0]),galleryTab);galleryTab(0)
$('#close').onclick=()=>dlg.close()
dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
dlg.onclose=()=>{media.replaceChildren();under.replaceChildren()}
dlg.onkeydown=e=>{if(e.key==='ArrowRight')display(index+1);if(e.key==='ArrowLeft')display(index-1)}
$('#date').textContent='Updated '+new Date(updated+'T12:00:00Z').toLocaleString('en-GB',{timeZone:'UTC',dateStyle:'long'})
function deepLink(){const target=document.getElementById(location.hash.slice(1));if(target?.tagName==='DETAILS'){target.open=true;target.scrollIntoView()}}
addEventListener('hashchange',deepLink);deepLink()


const proofs=[
 ['Woman','three-woman','portrait-human','The courier','Watch her glance shift before the turn. The third portrait changes the lids, hair strands, collar and bodice. The original playable Human is the comparison for both designs.','woman'],
 ['Man','three-man','portrait-human','The watchman','Compare the jaw, skin tone and stubble as he turns into the light. The reaction now starts with the eyes.','man'],
 ['Equipment','guard','battle-guard','Holding the line','Both guards brace behind the pointed shield. The first pass showed the equipment on a table. The playtest Warrior carries a round sun shield.','equipment'],
 ['Classroom','lesson','exploration','A lesson for two','One flame for each student. As soon as both are alight the brass rings respond. The first study focused on the professor.','classroom']
]
let selection=0,comparison=0
function changeStudy(i){
 const [label,key,shot,title,desc,previous]=proofs[i],proof=$('#proof')
 selection=i
 proof.pause()
 proof.poster='assets/proof-'+key+'.webp';proof.src='assets/proof-'+key+'.mp4'
 proof.setAttribute('aria-label',title+' · silent Blender study')
 $('#shot').src='assets/'+(comparison?'proof-'+previous:shot)+'.webp'
 $('#shot').alt=label+(comparison?' · previous Blender study':' · Market Roads baseline')
 $('#shot-label').textContent=comparison?'Prior design  /  Blender':'Market Roads  /  Godot capture'
 $('#shot-link').href=$('#shot').src
 $('#study-title').textContent=title;$('#study-copy').textContent=desc
 $('#study-full').href=proof.poster
 $('#study-full').setAttribute('aria-label','Open still for '+title)
}
choices('#study-options',proofs.map(x=>x[0]),changeStudy)
choices('#compare-source',['Market Roads','Prior art pass'],i=>{comparison=i;changeStudy(selection)})
changeStudy(0)
const fits=['Human','Elf','Dwarf','Cobalt','Orc','Goblin','Demon','Vampire','Werewolf']
const roles=['Spellblade','Mage','Rogue','Cleric','Warrior','Alchemist','Druid','Summoner','Monk']
for (const f of fits)$('#fit-list').append(el('option',f))
let bodyIndex=0,viewIndex=0,pendingAngle=null
const turn=$('#fit-clip'), directions=['front','left profile','back','right profile']
const quarterKeys=[...document.querySelectorAll('#quarters button')]
const actions=['Walk','Cast','March','Idle','Brace','Flick','Surge','Walk','Ready']
// Front centres and the boundary between adult designs in each sheet.
const cuts=[[.140,.139,.477],[.129,.129,.456],[.138,.134,.494],[.14,.132,.454],[.134,.132,.458],[.131,.133,.47],[.148,.145,.466],[.133,.131,.46],[.128,.126,.468]]
function frameArt(img,race,male,angle=0){
 const [woman,man,split]=cuts[race],h=male?1-split:split
 const x=[male?man:woman,.375,.625,.87][angle]
 const offset=Math.min(1-h/2,Math.max(0,x-h/4))
 img.style.height=(100/h)+'%'
 img.style.width=(200/h)+'%'
 img.style.transform='translate('+(-100*offset)+'%,'+(male?-100*split:0)+'%)'
}
function alignSheet(index){
 const s=$('#sheet')
 frameArt(s,$('#fit-list').selectedIndex,bodyIndex,index)
 s.alt=fits[$('#fit-list').selectedIndex]+' '+(bodyIndex?'man':'woman')+' concept, '+directions[index]
 quarterKeys.forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
}
function trackAngle(){
 if(viewIndex===2&&!turn.paused)alignSheet(Math.round(turn.currentTime*2)%4)
}
turn.addEventListener('timeupdate',trackAngle)
turn.addEventListener('loadedmetadata',()=>{
 if(pendingAngle!==null){turn.currentTime=pendingAngle;pendingAngle=null}
})
function changeView(i){
 viewIndex=i;showFit()
}
choices('#fit-toggle',['Woman','Man'],i=>{bodyIndex=i;showFit()})
choices('#view-toggle',['Outfit','Face','360° turn','Action'],changeView)
function showFit(){
 const i=$('#fit-list').selectedIndex,kind=fits[i].toLowerCase(),person=kind+(bodyIndex?'-man':''),src='assets/stage-'+person
 const v=turn,face=viewIndex===1?'-face':''
 v.pause();v.hidden=viewIndex<2;$('#fit-full').hidden=!v.hidden
 $('#sheet-link').href=$('#open-sheet').href=$('#sheet').src='assets/atelier-'+kind+'.webp'
 alignSheet(0)
 $('#live-full').href=$('#live-shot').src='assets/portrait-'+kind+'.webp'
 $('#previous-full').href=$('#previous-shot').src='assets/prior-'+person+face+'.webp'
 $('#fit-full').href=$('#fit-shot').src=src+face+'.webp'
 $('#fit-label').textContent=['Outfit study','Portrait study','Full turn','Action · '+actions[i]][viewIndex]
 $('#fit-info').textContent=$('#fit-shot').alt=fits[i]+(bodyIndex?' man':' woman')+' · '+roles[i]+' · Study IV'
 $('#wear-note').textContent=bodyIndex?'Look for the jawline, brow, shoulders and the way the belt moves against the hips. The equipment follows the hand sockets during each rehearsal.':'A short pleated skirt moves over a fitted, embroidered underlayer. '+(kind==='werewolf'?'The legs keep their natural fur. ':'Gold bands edge the thigh-high stockings. ')+'Watch the hem respond to the crosswind in the action clip.'
 v.setAttribute('aria-label',$('#fit-info').textContent)
 v.poster=src+'.webp'
 pendingAngle=null
 if(!v.hidden){v.src=src+(viewIndex===3?'-action':'')+'.mp4';$('#proof').pause();v.playbackRate=viewIndex===2 ? .5 : 1;v.play().catch(()=>{})}
}
quarterKeys.forEach((key,i)=>key.onclick=()=>{
 if(viewIndex!==2)$('#view-toggle').children[2].click()
 turn.pause();let t=Number(key.dataset.frame)/24
 if(turn.readyState>=1)turn.currentTime=t
 else pendingAngle=t
 alignSheet(i)
})
$('#fit-list').onchange=showFit;showFit()
$('#violence').ontoggle=()=>{
 const slot=$('#impact-slot')
 if(!$('#violence').open){slot.replaceChildren();return}
 const v=el('video');v.controls=true;v.loop=true;v.muted=true;v.playsInline=true
 v.setAttribute('aria-label','Mature effects preview with blood and creature dismemberment')
 v.preload='none';v.poster='assets/proof-impact.webp';v.src='assets/proof-impact.mp4';slot.replaceChildren(v)
}
