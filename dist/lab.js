const breeze='<svg viewBox="0 0 24 24"><path d="M2 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 0-3-3M5 16h8a3 3 0 1 1-3 3"/></svg>'
let dim=read('dimDesk',false)
function room(init=false){
if(!init){dim=!dim;write('dimDesk',dim)}
$('night').innerHTML=icon('light')+(dim?'Brighten':'Dim lights')
$('scene').classList.toggle('dimmed',dim)
}
room(true)
$('air').innerHTML=breeze+'Airflow'
$('undo').innerHTML='<svg viewBox="0 0 24 24"><path d="M9 4 3 10l6 6M3 10h10a7 7 0 0 1 7 7v2"/></svg>'
let historyStack=[],previous=structuredClone(s)
function undoBuild(){if(!historyStack.length)return;s=historyStack.pop();previous=structuredClone(s);render();flash('Last change undone')}
function record(){
if(JSON.stringify(previous)!==JSON.stringify(s)){historyStack.push(previous);if(historyStack.length>40)historyStack.shift();previous=structuredClone(s)}
$('undo').disabled=!historyStack.length}
function dial(label,val,ratio,color,fn){return '<button class=readout onclick="'+fn+'" style="--ring:'+color+'"><svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20"/><circle cx="24" cy="24" r="20" stroke-dasharray="126" stroke-dashoffset="'+(126*(1-Math.min(1,ratio)))+'"/></svg><span><small>'+label+'</small><strong>'+val+'</strong></span></button>'}
function refreshLab(){
record()
const f=facts(),n=fps(s.game)
$('telemetry').innerHTML=dial(games[s.game][0],f.issues.length?'Check build':'~'+n+' FPS',n/part('screen')[3],'#dbac7e','lab()')+dial('Est. peak',f.power+' W',f.power/part('psu')[2],'#a1bba6','powerInfo()')+dial('Cooling',f.fans+' fans',f.fans/part('tower')[3],'#9badbf','airMode()')+'<button class=launch onclick="lab()">'+icon('chart')+'Upgrade lab</button>'
}
const labRender=render
render=function(){labRender();refreshLab();if(!$("wind").hidden)airMode()}
refreshLab()
function powerInfo(){
const f=facts()
modal('Power estimate','<p>'+f.power+' W estimated peak on a '+part('psu')[2]+' W supply. Suggested minimum '+f.need+' W.</p><div class=labrow><label>Hours per day<input type=number id=hours min=0 max=24 step=0.5 value=3></label><label>₹ per kWh<input id=rate type=number min=0 value=8 step=.1></label></div><h2 id=bill></h2><p>30 days at the estimated peak, assuming 90% PSU efficiency. Actual usage varies. Display and accessories excluded.</p><button onclick="pick(\'psu\')">Change power supply</button>')
function bill(){let h=$('hours').valueAsNumber,r=$('rate').valueAsNumber;$('bill').textContent=h>=0&&h<=24&&r>=0?money(h*30*f.power*r/900)+' per month':'Check hours and rate'}
$('hours').oninput=$('rate').oninput=bill;bill()}
function wheel(x,y,r,c){return '<g transform="translate('+x+' '+y+')"><circle r="'+r+'" fill="#24282c" stroke="'+c+'" stroke-width="2"/><g class=fanWheel fill="'+c+'">'+Array.from({length:7},(_,i)=>'<path transform="rotate('+i*360/7+')" d="M4 0Q12 -17 23 -6Q19 6 6 3Z"/>').join('')+'</g><circle r="5" fill="#defbff"/></g>'}
function stream(d,c){return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="6" opacity=".15"/><path d="'+d+'" stroke="'+c+'" fill="none" stroke-width="3" stroke-linecap="round" class="current"/>'}
function airMode(){
halt()
let panel=$('wind'),f=facts(),n=f.fans,blue='#86bcb5',pink='#ddaa7a',flow=''
const top=Math.min(3,part('cool')[2]),ex=Math.min(4,Math.max(top,Math.round(n*.38))),out=Math.min(n,ex),intake=n-out
if(n<=10){
for(let i=0;i<intake;i++){
let side=i<3,x=side?483:237+82*(i-3),y=side?104+77*i:295
flow+=wheel(x,y,29,blue)+stream(side?'M522 '+y+' H640':'M'+x+' 360 V329',blue).replace('M522 '+y+' H640','M640 '+y+' H522')
}
for(let i=0;i<out;i++){
let up=i<top||i>=top+1,x=up?237+(i>top?i-1:i)*82:155,y=up?66:113
flow+=wheel(x,y,28,pink)+stream(up?'M'+x+' 34 V0':'M122 113 H5',pink)
}
if(intake&&out)flow+=stream('M441 168 C339 165 367 129 278 118',blue)+stream('M278 118 Q228 110 203 111',pink)
}
panel.hidden=false;stage.classList.add('airOpen')
panel.innerHTML='<button onclick="leaveAir()">Close</button><svg viewBox="0 0 650 365" role=img aria-label="Illustrative fan layout"><rect x="114" y="26" width="415" height="311" rx="22" fill="#17191b" stroke="#62666b" stroke-width="2"/><rect x="152" y="194" width="275" height="50" rx="8" fill="#35383a"/><g font-size="21" font-family="Arial"><text x="288" y="226" text-anchor="middle" fill="#f2f1ec">GPU</text><text x="10" y="165" fill="'+pink+'">'+out+' out</text><text x="548" y="213" fill="'+blue+'">'+intake+' in</text></g>'+flow+'</svg><p>'+n+' fans · '+(n>part('tower')[3]?'Exceeds case capacity':'Suggested airflow only · verify mounting positions')+'</p>'
panel.querySelector('button').focus({preventScroll:true})
}
function leaveAir(){$('wind').hidden=true;stage.classList.remove('airOpen');$('air').focus({preventScroll:true})}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('wind').hidden){e.stopImmediatePropagation();leaveAir()}},true)
let goal=120,choices=[]
function tryBuild(j){let t=choices[j];if(t){s=structuredClone(t);finish();flash('Applied · '+money(total())+' total')}}
function lab(){
halt()
const target=goal,current=fps(s.game),fits=t=>!facts(t).issues.length
choices=[]
let ui='<div class=labrow>'+field('game','Game',games.map(g=>g[0])).replace('setOpt(\'game\',this.value)','setOpt(\'game\',this.value);lab()')+'<label>FPS target<select onchange="goal=+this.value;lab()">'+[60,90,120,144,165,180,240,360].map(n=>'<option '+(n===goal?'selected':'')+'>'+n+'</option>').join('')+'</select></label></div>'
if(!fits(s)){modal('Upgrade lab',ui+'<p>'+facts().issues.join(' ')+'</p><button onclick="catalog()">Review parts</button>');return}
let upgrades=[],settings=[]
for(let cpu=0;cpu<db.cpu.length-1;cpu++)for(let gpu=0;gpu<db.gpu.length-1;gpu++){
let t=structuredClone(s),diff=[]
for(let k of ['cpu','gpu']){let v=k==='cpu'?cpu:gpu;if(v!==s.a[k]){t.a[k]=v;delete t.price[k];diff.push(part(k,t)[0])}}
if(!diff.length||part('cpu',t)[4]<part('cpu')[4]||part('gpu',t)[3]<part('gpu')[3]||part('gpu',t)[4]<part('gpu')[4]||part('gpu',t)[5]<part('gpu')[5])continue
if(part('psu',t)[2]<facts(t).need){
let p=db.psu.slice(1).findIndex(a=>a[2]>=facts(t).need)
if(p===-1)continue;t.a.psu=p;delete t.price.psu;diff.push(part('psu',t)[0])}
if(!fits(t)||fps(s.game,t)<=current)continue
upgrades.push({t,name:diff.join(' + '),n:fps(s.game,t)})}
for(let q=s.quality;q>=0;q--)for(let scale=s.scale;scale<3;scale++)for(let rt=s.rt;rt>=0;rt--){
let t={...s,quality:q,scale,rt},n=fps(s.game,t)
if(n>current)settings.push({t,n,name:['Low','Medium','High','Ultra'][q]+' · '+['Native','Quality upscaling','Balanced upscaling'][scale]+(rt!==s.rt?' · RT off':''),loss:(s.quality-q)*3+(scale-s.scale)*2+s.rt-rt})}
function best(arr,rank){let good=arr.filter(a=>a.n>=target);return good.length?good.sort((a,b)=>rank(a)-rank(b))[0]:arr.sort((a,b)=>b.n-a.n||rank(a)-rank(b))[0]}
function option(item,label){
if(!item||choices.some(t=>JSON.stringify(t)===JSON.stringify(item.t)))return ''
let i=choices.push(item.t)-1,n=item.n,p=total(item.t),delta=p-total()
return '<button class=laboption onclick="tryBuild('+i+')"><div class=row><strong>'+label+'</strong><b>~'+n+' FPS</b></div><small>'+item.name+'</small><div class=meter><div style="width:'+Math.min(100,n/target*100)+'%"></div></div><small>+'+(n-current)+' FPS · '+(delta===0?'No extra cost':(delta>0?'+':'−')+money(Math.abs(delta)))+' · '+money(p)+' total</small>'+(p>s.budget?'<small class=warn>'+money(p-s.budget)+' over budget</small>':'')+'</button>'}
ui+='<h2>~'+current+' FPS at '+['1080p','1440p','4K'][s.res]+'</h2><p>'+(current>=target?'Target already reached.':target-current+' FPS short of target.')+' '+(target>part('screen')[3]?'Target exceeds the screen refresh rate.':'')+'</p>'
let cheap=best(upgrades.filter(a=>total(a.t)<=s.budget),a=>total(a.t)),bestAll=best(upgrades,a=>total(a.t))
ui+=option(best(settings,a=>a.loss),'Tune settings')+option(cheap,cheap?.n>=target?'Lowest cost to target':'Fastest within budget')+option(bestAll,bestAll?.n>=target?'Lowest cost to target':'Highest estimate')
ui+='<p>'+(choices.length?'Tap an option to apply it. Undo restores the previous build.':'No faster option found.')+' Estimates use your selected resolution and streaming mode. Hardware options use basic compatibility checks and include PSU changes when needed. Confirm fit before ordering.</p>'
modal('Upgrade lab',ui)}

const panorama=$('pan')
function centerDesk(){
 const range=panorama.scrollWidth-panorama.clientWidth
 panorama.scrollLeft=range*(shot===0?.57:.5)
}
const changeView=goShot
goShot=function(i){
 changeView(i)
 panorama.scrollTo({left:(panorama.scrollWidth-panorama.clientWidth)*(i===0?.57:.5),behavior:reduce.matches?'instant':'smooth'})
}
centerDesk()
new ResizeObserver(centerDesk).observe(panorama)
function fitDesk(){
 const fit=stage.classList.toggle('fitted')
 $('fitView').textContent=fit?'Fill':'Fit'
 $('fitView').setAttribute('aria-pressed',fit)
 centerDesk()
}
