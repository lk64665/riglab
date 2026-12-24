const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let running=false,shot=0,elapsed=0,last=0,frame,drift
const stage=$('stage'),camera=$('camera'),play=$('play')
$('shots').innerHTML=['Overview','Cooling','Desk'].map((n,i)=>'<button class=shot onclick="goShot('+i+')">'+n+'<i><u></u></i></button>').join('')
const shots=[...document.querySelectorAll('.shot')]
function goShot(n){
shot=n;elapsed=0;last=0
shots.forEach((b,i)=>{b.classList.toggle('active',i===n);b.setAttribute('aria-pressed',i===n);b.querySelector('u').style.transform='scaleX('+(n===i&&!running?1:0)+')'})
const small=false;camera.style.setProperty('--pin',n===0?1:n===1?.4:1/2.42);camera.dataset.shot=n
const moves=small?['scale(1)','translate(-96%,-28%) scale(2)','translate(-45%,-98%) scale(2.02)']:['scale(1)','translate(-147%,-54%) scale(2.50)','translate(-79%,-134%) scale(2.42)']
camera.style.transform=moves[n]
drift?.cancel()
if(!reduce.matches){drift=$('scene').animate([{scale:'1'},{scale:'1.018'}],{duration:13000,direction:'alternate',iterations:Infinity,easing:'ease-in-out'});if(!running)drift.pause()}
}
function step(t){
if(!running)return
if(last)elapsed+=Math.min(t-last,100)
last=t
shots[shot].querySelector('u').style.transform='scaleX('+Math.min(1,elapsed/10500)+')'
if(elapsed>=10500)goShot((shot+1)%3)
frame=requestAnimationFrame(step)}
function playback(){
cancelAnimationFrame(frame);last=0
play.innerHTML='<svg viewBox="0 0 24 24" style="fill:currentColor;stroke:none"><path d="'+(running?'M6 5h4v14H6zm8 0h4v14h-4z':'M7 4l13 8-13 8z')+'"/></svg>'
play.setAttribute('aria-label',running?'Pause cinematic tour':'Play cinematic tour')
if(running){drift?.play();frame=requestAnimationFrame(step)}else drift?.pause()
}
function toggleFilm(){running=!running;rotating=running;playback()}
function showDetails(){
 document.querySelector('.bar').scrollIntoView({behavior:reduce.matches?'instant':'smooth'})
}
function setWide(active){
 stage.classList.toggle('wide',active)
 const btn=$('zoom')
 btn.title=active?'Exit full screen':'Full screen'
 btn.setAttribute('aria-label',btn.title)
 btn.innerHTML=active?'<svg viewBox="0 0 24 24"><path d="M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6"/></svg>':icon('zoom')
 for(const node of document.querySelectorAll('.bar,main'))node.inert=active
}
function toggleWide(){
 const active=!stage.classList.contains('wide')
 setWide(active)
 if(active && document.fullscreenEnabled)document.documentElement.requestFullscreen().catch(()=>{})
 if(!active && document.fullscreenElement)document.exitFullscreen().catch(()=>{})
}
document.addEventListener('fullscreenchange',()=>setWide(!!document.fullscreenElement))
addEventListener('keydown',e=>{if(!box.open&&e.key==='Escape'&&stage.classList.contains('wide'))toggleWide()})
reduce.onchange=()=>{running=false;goShot(shot);playback()}
let size=innerWidth
addEventListener('resize',()=>{if(size!==innerWidth){size=innerWidth;goShot(shot)}})
function buildView(){stage.scrollIntoView({behavior:reduce.matches?'instant':'smooth'})}
const originalRender=render,originalPerf=drawPerf
let prev={},lastPrice=total(),priorTab=tab,oldParts={}
drawPerf=function(f){
originalPerf(f)
document.querySelectorAll('.game').forEach(row=>{
const key=row.firstChild.textContent,v=row.querySelector('.meter div'),from=prev[key]||'0%',to=v.style.width
if(!reduce.matches)v.animate([{width:from},{width:to}],{duration:600,easing:'cubic-bezier(.2,.7,.2,1)'})
const node=row.querySelector('strong').firstChild,n=Number(node.data.replace(/[^0-9]/g,''))
if(prev[key+'fps']!=null)count(node,prev[key+'fps'],n,v=>'~'+v+' ')
prev[key+'fps']=n
prev[key]=to})}
function hero(){
let names=[['Dream','desk'],['Gaming','desk'],['4K','creator'],['Starter','rig']]
let n=$('preset').value==='custom'?['My','setup']:names[s.id]
let title=n[0]+'<span>'+n[1]+'</span>'
if($('heroName').innerHTML!==title){
$('heroName').innerHTML=title;$('heroName').setAttribute('aria-label',n.join(' '))
if(!reduce.matches)$('heroName').animate([{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}],350)}
$('spec').innerHTML='<strong>'+part('gpu')[0]+'</strong>'+part('cpu')[0]+' · '+part('ram')[3]+'GB RAM'
$('rotors').style.fill=s.fx===2||s.fx===5?'#484848':s.rgb===6?'hsl('+s.hue+' 95% 70%)':colors[s.rgb]
}
render=function(){
const old=$('price').querySelector('.meter div').style.width
originalRender();hero()
count($('price').querySelector('.cost').firstChild,lastPrice,total(),money);lastPrice=total()

let bar=$('price').querySelector('.meter div')
if(!reduce.matches)bar.animate([{width:old},{width:bar.style.width}],450)
}
function count(node,a,b,format){
if(reduce.matches||a===b)return
let start=performance.now()
function tick(t){
if(!node.isConnected)return
let p=Math.min(1,Math.max(0,(t-start)/540))
node.data=format(Math.round(a+(b-a)*(1-(1-p)**4)))
if(p<1)requestAnimationFrame(tick)}
tick(start)}
const rotorControls=$('rotorToggle')
let rotating=!reduce.matches
function toggleRotor(){rotating=!rotating;rotorState()}
function rotorState(){
stage.classList.toggle('still',!rotating)
rotorControls.innerHTML=icon('fan')+'Fan motion'
rotorControls.setAttribute('aria-label',rotating?'Stop fan motion':'Start fan motion')
rotorControls.setAttribute('aria-pressed',String(rotating))}
$('rotors').innerHTML=[[1173,308,38,51],[1274,228,49,7],[1380,216,48,7],[1540,261,43,53],[1538,388,44,54],[1536,515,45,54],[1246,521,54,9],[1372,530,54,9]].map(([x,y,w,h])=>'<g transform="translate('+x+' '+y+') scale('+w/50+' '+h/50+')"><g>'+Array.from({length:9},(_,i)=>'<path transform="rotate('+i*40+')" d="M9 -4 Q30 -22 47 -7 Q48 4 42 11 Q28 -1 10 4Z"/>').join('')+'</g></g>').join('')
const normalPlayback=playback
playback=function(){normalPlayback();rotorState()}
rotorControls.hidden=reduce.matches;reduce.addEventListener('change',()=>rotorControls.hidden=reduce.matches)
const compareOriginal=compareBox
compareBox=function(idx){
compareOriginal(idx)
let rows=box.querySelectorAll('.comp')
rows.forEach((row,i)=>{
if(i<2||i>13)return
let spans=[...row.querySelectorAll('span')],ns=spans.map(el=>parseInt(el.innerText.slice(1)))
if(!ns.every(Number.isFinite))return
spans.forEach((el,j)=>{
let meter=document.createElement('div')
meter.className='meter';meter.style.margin='6px 0 0'
let bar=document.createElement('div')
bar.style.width=100*ns[j]/Math.max(...ns)+'%';bar.style.background=j?'#93998f':'#de5026'
meter.append(bar);el.append(meter)
if(!reduce.matches)bar.animate([{width:'0%'},{width:bar.style.width}],{duration:560,delay:i*25,fill:'backwards',easing:'ease-out'})
})})}
hero();;goShot(0);playback()
