// Interpreter for the data blocks exported by convert.py
function Reader(data, saved, random=Math.random){
 const {objects:defs,scripts,blocks,times,routes,commands}=data
 const s=saved||{pov:'player',room:'Start',objects:JSON.parse(JSON.stringify(defs)),flags:{},seen:{},awards:{},visited:{},timers:{},log:[],turn:0,size:17}
 const O=s.objects
 O.Start.description=defs.Start.description
 if(O.footnote)for(const k of ['look','read'])O.footnote[k]=defs.footnote[k]
 const names=Object.keys(O), flag=(n,k)=>s.flags[n+'.'+k], set=(n,k,v)=>s.flags[n+'.'+k]=v
 const here=n=>O[n].parent===s.room&&O[n].visible!==false&&n!==s.pov&&!O[n].room
 const inventory=()=>names.filter(n=>O[n].parent===s.pov&&O[n].visible!==false)
 const visibleThings=()=>things(s.room==='Rue St Martin')
 const exits=()=>names.filter(n=>here(n)&&O[n].to)
 const things=(hidden=false)=>names.filter(n=>here(n)&&!O[n].to&&(hidden||!O[n].scenery))
 const friend=()=>s.pov==='Bouvard'?'Pecuchet':'Bouvard'
 const label=n=>O[n].to||O[n].alias||n.replace(/ 1$/,'')
 const score=()=>Object.values(s.awards).reduce((a,b)=>a+b,0)
 const percent=()=>Math.min(100,Math.round(score()*100/90))
 const once=k=>!s.seen[k]&&(s.seen[k]=true)
 function format(t,id){
  let i=0
  t=t.replace(/\{game.progress2\}/g,percent())
  while(/\{[^{}]*\}/.test(t))t=t.replace(/\{([^{}]*)\}/g,(_,z)=>{
   let [kind,...a]=z.split(':'),key=id+'#'+i++
   if(kind==='once')return once(key)?a.join(':'):''
   if(kind==='random')return a[Math.floor(random()*a.length)]
   if(kind==='command')return '<button class="inline" data-cmd="'+a.shift()+'">'+a.join(':')+'</button>'
   if(kind==='colour')return a[1]
   return z
  })
  return t.replace(/<a href=(?![\"']mailto:)/gi,'<a target="_blank" rel="noopener noreferrer" href=').replace(/http:\/\/www.gutenberg/g,'https://www.gutenberg').replace(/^(?:\s*<br\s*\/?>)+|(?:<br\s*\/?>\s*)+$/gi,'').replace(/(<br\s*\/?>\s*){3,}/gi,'<br><br>')
 }
 if(saved){
  delete s.timers.Start_help
  // Upgrade an existing cover without changing its selected quotation or reading progress.
  for(const e of s.log)if(e.type==='epigraph'){
   const i=e.html.indexOf('<p class="front-intro">')
   e.html=i>=0?e.html.slice(0,i)+format(frontIntroduction,'Start'):format(layoutEpigraph(e.html),'Start')
  }
  const removed=e=>e.type==='text'&&e.html.includes('If you are unsure of what to do you can type')&&e.html.includes('Or, you can just type')&&e.html.includes('READ NOVEL')
  let oldScene=s.sceneStart||0
  let oldLog=s.log
  s.sceneStart=oldScene-oldLog.slice(0,oldScene).filter(removed).length
  s.log=oldLog.filter(e=>!removed(e))
 }
 function paratext(q){return format(q==='help'?helpPage:q==='solution'?solutionPage:blocks[scripts.Acknowledgements][0][1][0],q)}
 function say(t,id=t,type='text'){if(typeof t!=='string')return;let html=format(t,id);if(html.trim())s.log.push({html,type})}
 function run(k){
  if(k==='Gender'){
   // The chosen door establishes the pronouns of both clerks.
   const suffix=flag('washroom','female')?'f':flag('washroom','unmarked')?'nb':'m'
   for(const [n,prefix] of [['Bouvard','B'],['Pecuchet','P']])
    for(const g of ['m','f','nb'])set(n,prefix+g,g===suffix)
   return
  }
  if(scripts[k])execute(scripts[k])
 }
 function check(e){
  e=e.trim().slice(1,-1)
  let neg=e.startsWith('not ');if(neg)e=e.slice(4)
  let m=e.match(/^GetBoolean\((.+), "(.+)"\)$/),v
  if(m)v=flag(m[1],m[2])
  else if(e.startsWith('game.pov'))v=(e.includes('.parent')?s.room:s.pov)===e.split(' = ')[1]
  else if(e.startsWith('ListContains'))v=here(e.split(', ')[1].slice(0,-1))
  else if(e.startsWith('Got'))v=inventory().includes(e.slice(4,-1))
  else if(e.startsWith('Random'))v=random()<.5
  else if(e.startsWith('game.progress'))v=percent()>=100
  else throw Error(e)
  return neg?!v:!!v
 }
 function describe(){
  let n=s.room,d=O[n]
  if(n==='Start'){say(d.description,n,'epigraph');return}
  say((d.descprefix||'You are in')+' '+(d.alias||n)+(/[.!?]$/.test(d.alias||n)?'':'.'),n+'title','place')
  if(n==='washrooms')say('<img class="doors" src="doors.png" alt="Ladies, unmarked door, gentlemen">')
  say(d.description,n);run(n+'.description')
 }
 let outputStart=s.log.length
 function move(n,to){
  if(!O[n]||!O[to])throw Error(n+' to '+to)
  if(n!==s.pov){O[n].parent=to;return}
  if(to===s.room)return
  if(flag('Bouvard','dizzy'))return say('You need a moment to steady yourself.')
  const from=s.room
  run(from+'.onexit');
  // Keep the transcript, but start a fresh page at each arrival. Include the chapter heading on first entry.
  const heading=from==='Start'?s.log.findIndex(e=>e.type==='chapter'):-1
  s.sceneStart=heading>=0?heading:Math.min(outputStart,s.log.length)
  s.room=to;O[n].parent=to
  let first=!s.visited[to];s.visited[to]=1
  if(to==='Journey')set('Tardivel letter','read',false)
  if(first)run(to+'.beforefirstenter')
  run(to+'.beforeenter');describe();if(first)run(to+'.firstenter');run(to+'.enter')
 }
 function wear(n,v){O[n].worn=v;run(n+(v?'.onafterwear':'.onafterremove'))}
 function execute(key,result){
  let branch=false
  for(let [op,[a,b],child,id] of blocks[key]){
   switch(op){
    case 'if':branch=check(a);if(branch)execute(child);break
    case 'firsttime':branch=once(id);if(branch)execute(child);break
    case 'otherwise':case 'else':if(!branch&&(!a||check(a.slice(3)))){branch=true;execute(child)}break
    case 'switch':execute(child,a.includes('Random')?1+Math.floor(random()*3):result);break
    case 'case':if(String(result)===a.replace(/[()"]/g,''))execute(child);break
    case 'ShowMenu':s.menu=child;say('Which door do you want to take?');break
    case 'wait':
     // The chapter heading and first scene share the scrolling reading transcript.
     // Other narrative waits remain under the reader's control.
     if(s.room==='Start'&&s.log.at(-1)?.type==='chapter')execute(child)
     else s.pending=child
     break
    case 'msg':case 'PrintCentered':case 'TextFX_Typewriter':say(a,id,op==='msg'?'text':op==='PrintCentered'?'chapter':'typed');break
    case 'IncreaseScore':s.awards[id]=Number(a);break
    case 'ChangePOV':s.pov=a;break
    case 'MoveObject':move(a,b);break
    case 'MoveObjectHere':move(a,s.room);break
    case 'AddToInventory':O[a].parent=s.pov;break
    case 'SetObjectFlagOn':case 'SetObjectFlagOff':set(a,b,op.endsWith('On'));break
    case 'MakeExitVisible':case 'MakeExitInvisible':case 'MakeObjectVisible':case 'MakeObjectInvisible':O[a].visible=!op.endsWith('Invisible');break
    case 'UnlockExit':O[a].locked=false;break
    case 'EnableTimer':if(!times[a])throw Error(a);s.timers[a]??=times[a]*1000;break
    case 'DisableTimer':delete s.timers[a];break
    case 'SetTimeout':s.timers['#'+child]=a*1000;break
    case 'WearGarment':case 'RemoveGarment':wear(a,op==='WearGarment');break
    case 'ShowRoomDescription':describe();break
    case 'SetFontSize':s.size=+a+6;break
    case 'SetFontName':s.sans=a==='Arial';break
    case 'finish':s.done=true;s.timers={};break
    case 'ClearScreen':case 'CalProgress':case 'HidePreviousTurnOutput':break
    default:if(!scripts[op])throw Error(op);run(op)
   }
  }
 }
 function tick(ms){
  while(ms>0&&!s.pending&&!s.menu&&!s.done){
   let k=Object.keys(s.timers).sort((a,b)=>s.timers[a]-s.timers[b])[0]
   if(!k)return
   let d=Math.min(ms,s.timers[k]);ms-=d
   for(let n in s.timers)s.timers[n]-=d
   if(s.timers[k]<=0){outputStart=s.log.length;delete s.timers[k];if(k[0]==='#')execute(k.slice(1));else run(k)
    if(k==='Ch1_cook'&&s.room==='House'&&!flag('Pecuchet','garden'))s.timers[k]=7000
   }
  }
 }
 function patrol(){
  if(!flag("CHAPTER 1","npc_patrol")&&!flag("Dumouchel","farewell")&&!flag("Barberou","farewell"))return
  for(let [n,path] of Object.entries(routes)){
   let d=O[n];if(!d.visible)continue
   let was=here(n);d.step=((d.step??-1)+1)%path.length;d.parent=path[d.step]
   if(was!==here(n))say(n+(was?' has just left.':' has just arrived.'),n,'event')
  }
 }
 const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[.’'!?]/g,'').replace(/[-\s]+/g,' ').replace(/^(the|a|an|my) /,'').trim()
 function match(q,list){
  if(!q)return
  const aliases=n=>[n,label(n),...(O[n].alt||[])].map(norm)
  return list.find(n=>aliases(n).includes(q))||list.find(n=>aliases(n).some(x=>(' '+x+' ').includes(' '+q+' ')))||list.find(n=>aliases(n).some(x=>x.startsWith(q)))
 }
 function hint(){
  let has=n=>exits().some(x=>O[x].to===n)
  if(s.room==='Journey')return 'Speak to your companion about the journey.'
  if(s.room==='House')return has('garden')?'Go to the garden.':'Speak to your companion.'
  if(s.room==='garden')return 'Go back to the house.'
  if(s.room==='washrooms')return 'Go to the washroom to choose a door.'
  if(s.room==='restaurant')return has('coffee house')?'Go to the coffee house.':flag('Waiter','order')?'Ask the waiter about the menu.':has('washrooms')?'Go to the washrooms.':'Speak to the waiter.'
  if(s.room==='coffee house')return has('Rue St Martin')?'Go to Rue St Martin.':'Look at the billiard table.'
  if(flag('Pecuchet','finally')&&!flag('Barberou','farewell'))return 'Go to Rue St Martin to depart for Chavignolles.'
  if(flag('Barberou','rescue')||flag('Barberou','farewell')||flag('Dumouchel','farewell')){
   let n=flag('Barberou','rescue')||flag('Barberou','farewell')?'Barberou':'Dumouchel'
   return here(n)?'Speak to '+n+'.':'Look for '+n+' at '+O[n].parent+'. You can also wait in Rue Hautefeuille.'
  }
  if(flag('Bouvard','retired')||flag('Tardivel letter','forgotten_B'))return 'Return to Rue Hautefeuille.'
  if(flag('Tardivel letter','forgotten_P'))return 'Go to the Admiralty.'
  if(flag('letter','three')||flag('notary reply','seen'))return 'Speak to your companion.'
  if(flag('letter','two')&&s.pov==='Bouvard'&&!here('Pecuchet'))return 'Go to the Admiralty.'
  for(let n of ['Tardivel letter','notary reply'])if(O[n].visible&&!flag(n,'read')&&!flag(n,'forgotten'))return here(n)||inventory().includes(n)?'Read the '+n+'.':'Return to Rue Hautefeuille for your post.'
  if(Object.keys(s.timers).length&&flag('player','hints'))return 'Wait for news, then check your post at Rue Hautefeuille.'
 }
 function action(q){
  if(q==='take book'&&here('novel'))q='take novel'
  if(q==='progress')q='score'
  if(q==='hint'&&hint())return say(hint())
  if(q==='help'){say(helpPage,q);return}
  if(q==='clear'){s.log=[];s.sceneStart=0;return describe()}
  if(q==='call friend'&&flag('Pecuchet','letter'))return say('Pécuchet is at the Admiralty.')
  if(Object.hasOwn(commands,q)){run(commands[q]);if(q==='call friend'&&s.pov!=='player')say(label(friend())+' is here.');return}
  if(/^(i|inv|inventory)$/.test(q))return say('You are carrying '+(inventory().map(label).join(', ')||'nothing')+'.')
  if(/^(look|look around|l)$/.test(q))return describe()
  if(/^(wait|z)$/.test(q)){let t=Object.values(s.timers);if(t.length)tick(Math.min(...t));else say('Time passes.');return}
  if(q==='read book'&&s.room==='Start')q='read novel'
  if(q==='read'&&s.room==='Start')q='read novel'
  if(q==='brush shoes')q='use shoe brush'
  if(q==='drink')q='drink liqueur service'
  if(q==='talk'||q==='speak')q='speak to friend'
  let m=q.match(/^(go to|go into|go|enter|visit|walk to|return to|look at|look in|look|x|examine|inspect|search|speak to|speak with|talk to|talk with|speak|talk|read|take off|take|pick up|get|wear|put on|remove|drop|use|drink|buy|move|ask|tell|give|open) (.+)$/)
  let v=m?.[1]||'go',obj=norm(m?.[2]||q)
  if(/^(go|enter|visit|walk|return)/.test(v)){
   if(s.room==='washrooms'&&['door','washrooms','doors'].includes(obj))obj='washroom'
   if(s.room==='restaurant'&&obj==='washroom')obj='washrooms'
   let dest=match(obj,exits().map(n=>O[n].to)),e=exits().find(n=>O[n].to===dest)
   if(!e)return say(m?'You cannot go there from here.':'Try LOOK, SPEAK TO someone, or type HELP.')
   if(O[e].locked)return say(O[e].lockmessage)
   if(dest==='Rue St Martin'&&flag('Pecuchet','finally')&&flag('Barberou','farewell'))return say('You still have to say farewell to Barberou.')
   if(scripts[e+'.script'])return run(e+'.script')
   return move(s.pov,dest)
  }
  if(/^(look|x|inspect|examine|search)/.test(v))v='look'
  if(/^(talk|speak)/.test(v))v='speak'
  if(v==='get'||v==='pick up')v='take'
  if(v==='take off')v='remove'
  if(v==='put on')v='wear'
  if(/^(me|self|myself|yourself)$/.test(obj))return say(O[s.pov].pov_look||'Look in a mirror.')
  if(obj==='friend'||obj==='companion'||obj==='stranger')obj=s.pov==='player'?'person':norm(friend())
  if(v==='ask'||v==='tell'){let [person,topic]=obj.split(' about ');obj=person;v=norm(topic||'').replace('washrooms','washroom')}
  if(v==='give'&&obj.match(/^letter to (pecuchet|friend)$/)&&inventory().includes('letter')&&here('Pecuchet'))return run('Notary_Letters')
  if(v==='use')obj=obj.split(/ on | with /)[0]
  if(obj==='letter'&&O['Tardivel letter'].visible&&!flag('Tardivel letter','forgotten'))obj='tardivel'
  else if(obj==='letter'&&flag('notary reply','arrived'))obj='reply'
  let n=match(obj,[...things(true),...inventory()]);if(!n)return say('You cannot see that here. Try LOOK.')
  let d=O[n],held=d.parent===s.pov,k=n+'.'+v
  if(['init','ontake','onafterwear','onafterremove'].includes(v))return say('Try another action.');if(scripts[k])return run(k)
  if(typeof d[v]==='string'&&['look','read','use','move','buy','drink','speak'].includes(v))return say(d[v])
  if(v==='take'){
   if(held)return say('You already have it.')
   if(n==='person')return say('Perhaps you could speak to the person.');if(!d.take)return say(d.takemsg||'You cannot take that.')
   if(!['cap','hat'].includes(n))say(d.takemsg||'Taken.')
   run(n+'.ontake');if(d.visible!==false)d.parent=s.pov;return
  }
  if(v==='drop'&&held){if(d.drop===false||/letter|reply/.test(n))return say(d.dropmsg||'You keep it for now.');wear(n,false);d.parent=s.room;return say('Dropped.')}
  if(['wear','remove'].includes(v)&&held&&['hat','cap','nightshirt'].includes(n)){wear(n,v==='wear');return say(v==='wear'?'You put it on.':'You take it off.')}
  say(v==='look'?'You see nothing unusual.':'You cannot do that here.')
 }
 function command(raw){
  let q=norm(raw),before=s.log.length
  outputStart=before
  if(s.pending){let b=s.pending;s.pending=null;execute(b);return}
  if(s.menu){
   let door=/^(1|left|ladies|lady|female)$/.test(q)?'Ladies':/^(2|middle|unmarked|non binary)$/.test(q)?'Unmarked':/^(3|right|gentlemen|gentleman|male)$/.test(q)?'Gentleman':null
   if(!door)return say('Choose Ladies, Unmarked or Gentlemen.')
   let b=s.menu;s.menu=null;execute(b,door);return
  }
  if(s.done&&!['score','progress','author note','help','settings'].includes(q))return say('Chapter One is complete. Choose Restart to read again.')
  action(q)
  if(before===s.log.length&&!Object.keys(s.timers).length)say(q==='hint'?'There are no hints at present.':'Nothing further happens.')
  if(!s.done&&!s.pending&&!s.menu)patrol()
 }
 if(!saved){for(let n of names)run(n+'.init');describe();run('Start.firstenter')}
 return {s,command,tick,things,visibleThings,inventory,exits,label,score,percent,flag,friend,paratext}
}
