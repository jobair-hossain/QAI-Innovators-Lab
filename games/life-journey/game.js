const $=id=>document.getElementById(id),panel=$('panel'),key='lifeJourney-v1'
const colors=['#ed4962','#eb8421','#dc4d92','#8652de','#158fe8','#41a641','#9b50cb']
const tints=['#ffc6c4','#ffe096','#ffbadf','#d7bcff','#9deaff','#caf48e','#f1c0fa']
const names=['Small Marks,<br>Deep Impact','Build Your Future','The Trust Bank','The Time Machine','The Ripple Effect','The Garden<br>of Habits','The Comparison<br>Trap']
const pos=[[11,57],[24,37],[36.5,63],[50,40],[63,65],[76,41],[89,62]]
const mobile=[[26,25],[73,34],[26,43],[73,52],[26,61],[73,70],[26,79]]
const tiny=matchMedia('(max-width:760px),(max-aspect-ratio:10/11)')
const icon=path=>`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`
const speaker='M3 9h4l5-5v16l-5-5H3z ',waves='M16 9q3 3 0 6M19 5q7 7 0 14'
const star=(on=true,size=32)=>`<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true"><path fill="${on?'#ffce29':'#e5edf4'}" stroke="${on?'#ed8f00':'#adc4d6'}" stroke-width="2" stroke-linejoin="round" d="M14 4Q16 0 18 4L21 10L28 11Q32 12 29 15L24 20L25 27Q25 31 21 29L16 26L10 29Q6 31 7 26L8 20L3 15Q0 12 4 11L11 10Z"/></svg>`
const sprite=(i,c='')=>`<i aria-hidden="true" class="sprite ${c}" style="--sx:${(i%4)*100/3}%;--sy:${i<4?0:100}%"></i>`
let saved={},sound=true,audio,id=0,ch,value,turn,last,round,score,order,choice,reading=false
try{saved=JSON.parse(localStorage.getItem(key))||{}}catch{}
const total=()=>Object.values(saved).reduce((a,b)=>a+b,0)
function ping(high=true){
 if(!sound)return
 try{audio??=new AudioContext();audio.resume()
 const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime
 o.frequency.value=high?659:392;o.frequency.setValueAtTime(high?880:330,t+.09)
 g.gain.value=.055;g.gain.exponentialRampToValueAtTime(.0001,t+.34)
 o.connect(g).connect(audio.destination);o.start();o.stop(t+.35)}catch{}
}
function soundIcon(){$('sound').innerHTML=icon(speaker+(sound?waves:'M16 9l6 6m0-6-6 6'));$('sound').setAttribute('aria-pressed',sound)}
function toggleSound(){sound=!sound;soundIcon();ping()}
function draw(){
 $('progress').innerHTML=star()+total()+' / 35'
 const points=tiny.matches?mobile:pos
 let d='M'+points[0].map(n=>n*10).join(' ')
 points.slice(1).forEach(([x,y],i)=>{
 const [a,b]=points[i]
 d+=tiny.matches?` C${a*10} ${(b+y)*5} ${x*10} ${(b+y)*5} ${x*10} ${y*10}`:` C${(a+x)*5} ${b*10} ${(a+x)*5} ${y*10} ${x*10} ${y*10}`
 })
 $('route').innerHTML=`<svg class="trail" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="#fffbed" stroke-width="7" stroke-linecap="round" stroke-dasharray="9 15" vector-effect="non-scaling-stroke"/></svg>`+chapters.map((c,i)=>`<button class="node" aria-label="Chapter ${i+1}, ${c.title}${i in saved?', completed':''}" onclick="openChapter(${i})" style="--x:${pos[i][0]}%;--y:${pos[i][1]}%;--mx:${mobile[i][0]}%;--my:${mobile[i][1]}%;--tone:${colors[i]};--pale:${tints[i]}"><span class="disc">${sprite(i)}<b class="num">${i+1}</b></span><span class="name">${i in saved?'✓ ':''}${names[i]}</span></button>`).join('')
}
tiny.addEventListener('change',draw);draw();soundIcon()
function stop(){reading=false;window.speechSynthesis?.cancel()}
function listen(){
 const b=$('listen')
 if(reading){stop();b.innerHTML=icon(speaker+waves)+' Listen';return}
 if(!window.speechSynthesis){b.textContent='Voice unavailable';return}
 const u=new SpeechSynthesisUtterance($('copy').innerText.replace(/\n+/g,'. '))
 u.lang='en-US';u.rate=.87;reading=true;b.textContent='Stop reading'
 u.onend=()=>{reading=false;b.innerHTML=icon(speaker+waves)+' Listen'}
 u.onerror=e=>{if(reading&&e.error!=='interrupted'&&e.error!=='canceled'){b.textContent='Voice unavailable';reading=false}}
 speechSynthesis.speak(u)
}
panel.onclose=stop
panel.addEventListener('click',e=>{if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}})
const btn=(label,fn,cls='primary')=>`<button class="${cls}" onclick="${fn}">${label}</button>`
const row=(...buttons)=>'<div class="row">'+buttons.join('')+'</div>'
function show(label,title,body,art=''){
 stop()
 panel.innerHTML=`<div class="bar">${btn(icon('M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2zM9 3v15m6-12v15')+' Map','panel.close()','')}<button id="listen" onclick="listen()">${icon(speaker+waves)} Listen</button></div><div id="copy">${art}<div class="kicker">${label}</div><h2 id="heading" tabindex="-1">${title}</h2>${body}</div>`
 if(!panel.open)panel.showModal()
 $('heading').focus({preventScroll:true});panel.scrollTop=0
}
function help(){
 show('Meet your guide','Hi, I’m Pip!',`<p>Pick any picture on the trail. Tap <b>Listen</b> to hear the words.</p><p>Try choices in the experiment. Repeat one a few times, then change it. What do you notice?</p><p>Play five stories to earn up to five stars. Try again whenever you like. Your best star score for each finished chapter stays in this browser when storage is available.</p>`+row(btn('Explore the map','panel.close()'),btn('For grown-ups','adults()','secondary')),sprite(7,'hero'))
}
function adults(){
 show('For grown-ups','Play side by side',`<p>For ages 6–8, read one story together. Ask your child to predict what happens before they tap. Let them act out a repair with you.</p><p>For ages 9–12, try two paths. Ask who else is affected and what missing information could change their answer. Try one small action this week and check back together.</p><p>The meters are pretend. Children aren’t responsible for adults’ feelings. It’s okay to say no to unwanted touch or an unsafe request and tell a trusted adult.</p><p>Stars count helpful solutions found, including retries. No names or written answers are collected. Listen uses your device’s speech service.</p>`+row(btn('How to play','help()')))
}
function collection(){
 show('My stars · '+total()+' / 35',Object.keys(saved).length===7?'Trail complete!':'My journey',`<div class="list">${chapters.map((c,i)=>btn(sprite(i,'small')+c.title+'<strong>'+(i in saved?saved[i]+' / 5 '+star(true,22):'Play')+'</strong>','openChapter('+i+')','')).join('')}</div>`)
}
function openChapter(i){
 id=i;ch=chapters[id];value=id===0?10:4;turn=0;last=null;ping()
 show('Chapter '+(id+1),ch.title,'<p>'+ch.intro+'</p><div class="talk">'+ch.tip+'</div>'+row(btn('Try the experiment','lab()'),btn('Play the stories','start()','secondary')),sprite(i,'hero'))
}
const good=[[1,3,4,7],[0,2,4,6],[0,2,4,6],[0,2,4,6],[0,2,4,6],[0,2,4,6],[0,2,4,6]]
function lab(){
 show('Chapter '+(id+1)+' · Experiment',ch.lab,`<div class="grid"><div class="stage"><div id="scene" class="scene" aria-hidden="true"></div><b id="metric"></b><div class="track"><i id="fill"></i></div><div id="note" aria-live="polite"></div></div><div class="actions">${ch.actions.map(([a],i)=>btn(a,'act('+i+')','choice')).join('')}</div></div>`+row(btn('Reset','resetLab()','secondary'),btn('Play 5 stories','start()')))
 update()
}
function resetLab(){value=id===0?10:4;turn=0;last=null;lab()}
function act(i){
 if(reading)listen()
 last=i;turn++
 if(id===3 && turn>4){turn=1;value=4}
 const up=good[id].includes(i)
 value=Math.min(10,Math.max(0,value+(up?1:id===0?-2:-1)))
 ping(up);update()
}
function update(){
 document.querySelectorAll('.actions button').forEach((b,i)=>b.classList.toggle('selected',last===i))
 $('metric').textContent=ch.meter+' · '+value+' / 10'
 $('fill').style.width=value*10+'%'
 $('note').textContent=last===null?ch.tip:ch.actions[last][1]
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const svg=s=>'<svg viewBox="0 0 300 150">'+s+'</svg>'
 const v=value
 let art
 if(id===0)art=svg(`<path d="M150 140 Q23 62 87 17 Q118 -2 150 32 Q183 -2 215 17 Q277 62 150 140" fill="#ff8491" stroke="#d33a60" stroke-width="4"/><path d="M150 32V137" stroke="#e65975" stroke-width="2" stroke-dasharray="5 3"/>`+repeat(10-v,i=>{const [x,y]=[[120,52],[177,80],[156,111],[192,36],[137,80],[95,44],[162,60],[205,60],[117,30],[144,99]][i];return `<path transform="translate(${x} ${y}) rotate(${i*29})" d="M-8 0l6 -7 -1 12 8 -10 -1 13 5 -6" stroke="#643755" stroke-width="4" stroke-linecap="round" fill="none"/>`}))
 if(id===1)art=svg(`<path fill="white" d="M0 133q10-40 39-23q20-44 55-2q27-6 45 29H0 M186 72q13-37 37-21q25-49 50-8q25-2 27 29Z"/><path d="M0 146H300" stroke="#5eb66c" stroke-width="10"/>`)+`<div style="position:absolute;width:64px;bottom:${v*5}%;left:${22+v*4}%">${sprite(1)}</div>`
 if(id===2)art=sprite(2)+svg(repeat(v,i=>`<rect x="35" y="${135-i*13}" width="72" height="12" rx="6" fill="#ffd23d" stroke="#d4820c" stroke-width="2"/>`))
 if(id===3)art=sprite(3)+`<div style="width:50%">Week ${turn} of 4<br>${repeat(4,i=>star(i<turn,23))}<br>${turn===4?'Show day!':'Practice time'}</div>`
 if(id===4)art=svg(repeat(10,i=>`<ellipse cx="150" cy="79" rx="${14+i*14}" ry="${6+i*6}" fill="none" stroke="${i<v?'#129cce':'#c6ddeb'}" stroke-width="4"/>`))+'<div style="position:absolute;width:69px;top:18%">'+sprite(4)+'</div>'
 if(id===5)art=svg('<path d="M0 140Q150 111 300 140V150H0Z" fill="#88bc4f"/>'+repeat(10,i=>`<g transform="translate(${17+i*29} 134)"><path d="M0 0v-${i<v?56+i%3*22:8}" stroke="#499344" stroke-width="5"/><path d="M0 -5Q-19 -6 -12 -18Q0 -16 0 -5" fill="#70b746"/>${i<v?`<g transform="translate(0 -${56+i%3*22})">${repeat(6,k=>`<ellipse transform="rotate(${k*60})" cy="-10" rx="6" ry="9" fill="${['#ffb92b','#fc7592','#9773fd'][i%3]}"/>`)}<circle r="7" fill="#80422c"/></g>`:''}</g>`))
 if(id===6)art='<div style="width:135px;filter:blur('+(10-v)*.7+'px)">'+sprite(6)+'</div>'+svg(repeat(10,i=>`<circle cx="${40+i%2*57}" cy="${19+Math.floor(i/2)*28}" r="11" fill="${i<v?'#75cced':'#bbc9d9'}"/>${i<v?`<path d="M${34+i%2*57} ${19+Math.floor(i/2)*28}l4 4 8-9" stroke="#134681" stroke-width="3" fill="none"/>`:''}`))
 $('scene').innerHTML=art
 if(id===3&&turn===4)$('note').textContent+=' '+(v>=6?'You feel ready to play the song!':v>=4?'Try a shorter tune for the show.':'Ask a friend to play along with you.')+' Tap a choice for a new month.'
 if(turn&&!matchMedia('(prefers-reduced-motion:reduce)').matches)$('scene').animate([{transform:'scale(.93)'},{transform:'scale(1)'}],{duration:300})
}
function start(){round=0;score=0;nextStory()}
function nextStory(){
 order=[1,3,5]
 for(let i=2;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
 question()
}
const stars=()=>'<div class="stars">'+Array.from({length:5},(_,i)=>star(i<score,36)).join('')+'</div>'
function question(){
 const s=ch.stories[round]
 show('Story '+(round+1)+' of 5 · '+ch.title,s[0],stars()+'<div class="picks">'+order.map((x,i)=>btn('<b>'+('ABC'[i])+'</b>'+s[x],'answer('+x+')','choice')).join('')+'</div>'+btn('Experiment','lab()','secondary'),sprite(id,'hero'))
}
function answer(x){
 const s=ch.stories[round],ok=x===1
 if(ok)score++
 ping(ok)
 show('Story '+(round+1)+' of 5',ok?'You found a way!':'What might happen?',stars()+'<div class="talk">You chose<br><b>'+s[x]+'</b></div><p>'+s[x+1]+'</p>'+row(ok?'':btn('Try again','question()'),btn(round===4?'See my score':'Next story','advance()',ok?'primary':'secondary')),sprite(7,'hero'))
}
function advance(){
 if(++round<5)return nextStory()
 saved[id]=Math.max(saved[id]||0,score)
 try{localStorage.setItem(key,JSON.stringify(saved))}catch{}
 draw();ping()
 show('Chapter '+(id+1)+' complete',score+' out of 5 stars',stars()+'<p>'+ch.end+'</p><div class="talk"><h3>Think it over</h3><p>'+ch.q1+'</p><p>'+ch.q2+'</p></div>'+row(btn('Play again','start()','secondary'),id<6?btn('Next chapter','openChapter(id+1)'):btn('My journey','collection()')),sprite(id,'hero'))
}
