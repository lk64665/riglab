const zones=[
['desk','Desk',0,68,100,32,84,80],
['tower','PC tower',66,14,33,58,82,28],
['screen','Monitor',24,16,41,49,45,38],
['second','Second display',2,37,23,34,12,52],
['camera','Webcam',40,9,12,12,46,16],
['light','Lighting',0,3,17,30,8,23],
['audio','Headset',5,71,23,19,18,80],
['keys','Keyboard',38,70,28,14,55,77],
['mouse','Mouse',66,68,9,12,69,74],
['gpu','Graphics card',71,40,16,11,78,46],
['fan','Cooling',87,31,10,30,92,44],
['cpu','Processor',73,30,9,10,77,35],
['ram','Memory',81,27,6,14,84,34],
['board','Motherboard',67,31,6,24,70,43]]
const pins=$('pins')
pins.innerHTML=zones.map(([k,n,x,y,w,h,c,d])=>'<button aria-label="Change '+n+'" class="target '+k+'" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%;--x:'+(c-x)/w*100+'%;--y:'+(d-y)/h*100+'%" onclick="area(\''+k+'\')"><span class=pin>'+icon('plus')+'<span class=tip>'+n+'</span></span></button>').join('')
function hidePins(){let off=pins.classList.toggle('clean');$('pinMode').textContent=off?'Show markers':'Hide markers'}
function halt(){if(running){running=false;playback()}}
function area(k){
halt()
if(k==='tower')catalog('PC tower')
else if(k==='fan')catalog('Cooling')
else pick(k)}
const sections={
 'PC components':['cpu','gpu','board','ram','ssd','drive','psu'],
 'Case & cooling':['tower','cool','fan','cables'],
 'Displays':['screen','second','third','mount'],
 'Gaming':['keys','switches','caps','mouse','controller','racing'],
 'Audio & streaming':['audio','mic','speakers','camera','capture','streamdeck'],
 'Desk & room':['desk','light','decor','chair','mat','ups','hub']
}
const aliases={cpu:'cpu',gpu:'gpu',board:'mobo',tower:'cabinet chassis',psu:'psu smps',ram:'ram',ssd:'ssd',audio:'headset headphones',screen:'display',cool:'aio heatsink',ups:'ups',capture:'hdmi',light:'rgb',fan:'fans'}
function searchable(str){return str.toLowerCase().replace(/[^a-z0-9]/g,'')}
function catalog(title='All parts'){
 halt()
 const groups=title==='PC tower'?Object.entries(sections).slice(0,2):title==='Cooling'?[['Cooling',['cool','fan','tower']]]:Object.entries(sections)
 const count=groups.flatMap(g=>g[1]).reduce((a,k)=>a+db[k].length-1,0)
 modal(title,`<div class=summary><span>${count} choices</span><strong>${money(total())} total</strong></div>
 <input type=search id=findRig placeholder="Search parts, brands or specs" aria-label="Search all parts">
 <div id=sectionList></div>`)
 function show(){
 const q=searchable($('findRig').value)
 $('sectionList').innerHTML=groups.map(([label,items])=>{
 const rows=items.map(k=>{
 const all=db[k].slice(1),matches=all.filter(a=>searchable(a[0]+detail(k,a)).includes(q))
 const category=searchable(db[k][0]+label+(aliases[k]||'')).includes(q)
 if(!category&&!matches.length)return ''
 return `<button class=part data-key="${k}" data-filter="${!category}"><span><small>${db[k][0]} · ${category?all.length:matches.length+' found'}</small><b>${category?part(k)[0]:matches[0][0]}</b></span><span class=right>${money(category?cost(k):matches[0][1])}</span>${icon('chev')}</button>`
 }).join('')
 return rows?'<h3 class=category>'+label+'</h3>'+rows:''
 }).join('')||'<p>No parts found. Try a shorter name.</p>'
 }
 $('findRig').oninput=show
 $('sectionList').onclick=e=>{let b=e.target.closest('[data-key]');if(b)pick(b.dataset.key,title,b.dataset.filter==='true'?$('findRig').value:'')}
 show()
}
function pick(k,parent='All parts',query=''){
 halt()
 const old=total(),issues=facts().issues
 const items=db[k].slice(1).map((a,i)=>{
 const t={...s,a:{...s.a,[k]:i}},bad=facts(t).issues.filter(x=>!issues.includes(x)),selected=i===s.a[k],price=selected?cost(k):a[1],diff=price-cost(k),sum=old+diff
 const info=detail(k,a),delta=selected?'Selected':(diff>0?'+':diff<0?'−':'')+money(Math.abs(diff))+' overall'
 const speed=['gpu','cpu','ram'].includes(k)&&!facts(t).issues.length?' · ~'+fps(s.game,t)+' FPS':''
 return {i,price,sum,bad,match:searchable(a[0]+info),html:`<button aria-pressed="${selected}" class="part choice ${selected?'on':''}" onclick="selectItem('${k}',${i})"><span>${a[0]}<small>${info}</small><small>${delta}${speed}</small>${bad.length?'<small class=warn>'+bad[0]+'</small>':''}</span><span class=right>${money(price)}<small class="${sum>s.budget?'warn':''}">${money(sum)} total</small></span></button>`}
 })
 modal(db[k][0],`<div class=summary><button class=bare onclick="catalog('${parent}')">‹ ${parent}</button><strong>${money(old)} total</strong></div>
 <div class=shopTools><input id=findRig type=search placeholder="Search ${items.length} options" aria-label="Filter options"><select id=sortRig aria-label="Sort choices"><option>Suggested</option><option>Price ↑</option><option>Price ↓</option><option>Name A–Z</option></select></div>
 <div class=filters><label><input type=checkbox id=limitRig> Within budget</label><label><input type=checkbox id=matchRig> No new conflicts</label><span id=foundRig></span></div>
 <details class=quoteRig><summary>Edit price · ${part(k)[0]}</summary><form onsubmit="event.preventDefault();applyQuote('${k}')"><div class=group><input aria-label="Your price in rupees" type=number id=quote min=0 max=9999999 required value=${cost(k)}><button>Apply</button></div></form></details>
 <div id=rigResults></div><p class=foot>Planning prices in INR. Check local availability, dimensions, connectors and mounting before buying. FPS estimates use your game settings.</p>`)
 $('findRig').value=query
 function filter(){
 const q=searchable($('findRig').value),order=$('sortRig').selectedIndex
 let list=items.filter(o=>o.match.includes(q)&&(!$('limitRig').checked||o.sum<=s.budget)&&(!$('matchRig').checked||!o.bad.length))
 list.sort((a,b)=>order===1?a.price-b.price:order===2?b.price-a.price:order===3?a.match.localeCompare(b.match):Number(b.i===s.a[k])-Number(a.i===s.a[k]))
 $('foundRig').textContent=list.length+' / '+items.length
 $('rigResults').innerHTML=list.map(o=>o.html).join('')||'<p>No matches. Change the search or filters.</p>'
 }
 for(const id of ['findRig','limitRig','matchRig','sortRig'])$(id).oninput=filter
 filter()
}
function applyQuote(k){let was=total();s.price[k]=+ $('quote').value;finish();notifyCost(k,was)}
function selectItem(k,i){let was=total();if(s.a[k]===i){box.close();return}swap(k,i);notifyCost(k,was)}
function notifyCost(k,was){let n=total()-was;flash(part(k)[0]+' · '+(n>0?'+':n<0?'−':'')+money(Math.abs(n))+' · '+money(total())+' total')}
const oldModal=modal
modal=function(t,html){oldModal(t,html);box.scrollTop=0;box.querySelector('button')?.focus({preventScroll:true})}
box.addEventListener('click',e=>{if(e.target!==box)return;let r=box.getBoundingClientRect();if(e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()})
$('allParts').insertAdjacentHTML('afterbegin',icon('plus'))
const oldShot=goShot
goShot=function(i){oldShot(i);pins.querySelectorAll('.target').forEach(b=>{let k=b.classList[1];let extra=['board','cpu','ram'].includes(k);b.hidden=i===0?extra:i===1?!['tower','gpu','cpu','fan','ram','board'].includes(k):!['desk','keys','mouse'].includes(k)})}
goShot(0)
const budgetLabel=document.createElement('span');budgetLabel.id='budgetStatus'
$('pinMode').before(budgetLabel)
function updateBudget(){let d=s.budget-total();budgetLabel.textContent=money(Math.abs(d))+(d>=0?' left':' over budget');budgetLabel.classList.toggle('warn',d<0)}
const touchedRender=render
render=function(){touchedRender();updateBudget()}
updateBudget()
