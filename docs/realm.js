'use strict'
const {races,classes,fronts}=window.AVARREN
const get=id=>document.getElementById(id)
const el=(tag,txt,style)=>{let x=document.createElement(tag);x.textContent=txt;if(style)x.className=style;return x}
const banners=['#c26248','#a3c281','#b0a1eb']
fronts.forEach((f,i)=>{
 let box=el('div','','house')
 box.style.setProperty('--bar',banners[i])
 box.append(el('b',f.capital),el('h3',f.name),el('p',f.goal),el('p',f.loss),el('b',f.banner))
 get('houses').append(box)
})
const ids=['from','race','side','job','path']
const selected=id=>get(id).selectedIndex
const populate=(id,names)=>get(id).replaceChildren(...names.map(n=>new Option(n)))
populate('race',races.map(x=>x.name));populate('side',fronts.map(x=>x.name));populate('job',classes.map(x=>x.name))
const branches=()=>{let c=classes[selected('job')];populate('path',[c.first,c.second])}
branches()
const initial=new URLSearchParams(location.search).get('hero')
if(initial&&/^\d{1,2}(-\d{1,2}){4}$/.test(initial)){
 initial.split('-').forEach((n,i)=>{const s=get(ids[i]);if(+n<s.options.length)s.selectedIndex=+n;if(i===3)branches()})
}
function show(){
 let r=races[selected('race')],f=fronts[selected('side')],c=classes[selected('job')],k=selected('path')?'second':'first'
 const line=(label,txt)=>{let p=el('p','');p.append(el('b',label+'　'),txt);return p}
 get('result').replaceChildren(el('div',f.name+' / '+c.name,'kicker'),el('h3',r.name+' · '+c[k]),el('p',r.origin+' '+r[get('from').value]),line('First order',f.order),line('Personal stake',r[f.id]),line('Specialty',c[k+'_method']),line('In the field',c.fieldwork))
 get('copied').textContent=''
 if(location.search.includes('hero=') && location.protocol!=='file:'){let u=new URL(location.href);u.searchParams.set('hero',ids.map(selected).join('-'));if(u.href!==location.href)history.replaceState(null,'',u)}
}
get('build').onchange=e=>{if(e.target.id==='job')branches();show()}
get('roll').onclick=()=>{for(const id of ids){if(id==='path')branches();let s=get(id);s.selectedIndex=Math.floor(Math.random()*s.length)}show()}
get('share').onclick=async()=>{let u=new URL(location.href);u.searchParams.set('hero',ids.map(selected).join('-'));u.hash='origins'
 try{await navigator.clipboard.writeText(u.href);get('copied').textContent='Path copied.'}catch{get('copied').textContent=u.href;get('copied').style.overflowWrap='anywhere'}}
const trades=['An academy gate has fallen. Lead families out through the hall or let volunteers from a rival army through the gate.','A trader has paid for grain the army wants. Work out who eats first and who can still afford the next shipment.','On Frostspine Pass, a furnace drake takes the heat from weapons. Three armies want the same forge.','Treat the wounded on both sides of a contested road. One patrol recognizes a patient you promised to shelter.','A buried city obeys a dead king. Take a place at the feast where the last citizens still speak.']
get('guild').onchange=()=>get('task').textContent=trades[selected('guild')]
get('guild').onchange();show()
if(['#fitting','#roadmap','#updates','#gallery','#studies','#game','#violence'].includes(location.hash))location.replace('archive.html'+location.hash)
