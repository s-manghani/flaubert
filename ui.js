const $=q=>document.querySelector(q),input=$('#cmd'),page=$('article'),log=$('#log'),modal=$('dialog'),side=$('aside')
const icons={book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',save:'M5 3H19V21L12 16L5 21Z',restart:'M4 10A8.5 8.5 0 1 1 5 17M4 4V10H10',menu:'M3 5H21M3 12H21M3 19H21',quill:'M3 21L16 8M6 18Q6 5 22 2L18 11H14L15 13Q12 17 6 18',Look:'M1 12Q12 -4 23 12Q12 28 1 12ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12',Read:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',Speak:'M3 4H21V17H11L5 21V17H3ZM8 10H9M12 10H13M16 10H17',Take:'M5 11V21H19V11M12 2V15M7 10L12 15L17 10',Hint:'M9 18C9 14 5 14 5 9A7 7 0 0 1 19 9C19 14 15 14 15 18ZM10 21H14',Help:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M9 9C9 5 16 6 15 10C15 12 12 12 12 14M12 17H12.2',note:'M5 2H15L20 7V22H5ZM15 2V7H20M9 12H16M9 16H14',item:'M3 7L12 2L21 7V17L12 22L3 17ZM3 7L12 12L21 7M12 12V22',exit:'M4 21V3H20V21ZM15 12H16',person:'M16 7A4 4 0 1 1 8 7A4 4 0 1 1 16 7M4 21C4 11 20 11 20 21Z'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(x=>x.innerHTML=icon(x.dataset.icon))
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const btn=(t,c,i='',cl='')=>'<button class="'+cl+'" data-cmd="'+esc(c)+'">'+(i?icon(i):'')+esc(t)+'</button>'
$('#tools').innerHTML=['Look','Take','Read','Speak','Hint','Help'].map((t,i)=>btn(t,['look','+take ','+read ','+speak to ','hint','help'][i],t)).join('')
const key='bp.chapter1.v1'
function load(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
let game=Reader(chapter,load(key)),s=game.s,history=[],cursor=0,shown=0,shownScene=-1
function save(k=key){s.position=page.scrollTop;try{localStorage.setItem(k,JSON.stringify(s));return true}catch{return false}}
function dialog(title,html,editorial=false){
 modal.classList.toggle('editorial',editorial)
 $('#options').innerHTML='<h3 tabindex="-1" autofocus>'+esc(title)+'</h3>'+html
 modal.querySelectorAll('[data-help-icon]').forEach(x=>{x.innerHTML=x.dataset.helpIcon==='type'?'<span class="help-aa">Aa</span>':icon(x.dataset.helpIcon)})
 if(!modal.open)modal.showModal()
 const heading=$('#options h3')
 heading.focus({preventScroll:true})
 modal.scrollTop=0
 // Safari can scroll the dialog as it resolves initial focus; restore the top once.
 requestAnimationFrame(()=>{if(modal.open&&$('#options h3')===heading&&document.activeElement===heading)modal.scrollTop=0})
}
function printSheet(){
 if(!modal.open)return
 const sheet=$('#print-sheet')
 sheet.innerHTML='<div class="print-book-title">Bouvard &amp; Pécuchet · Text Adventure</div>'+$('#options').innerHTML
 sheet.querySelectorAll('.sheet-actions').forEach(el=>el.remove())
 sheet.querySelectorAll('button').forEach(b=>{const span=document.createElement('span');span.textContent=b.textContent;b.replaceWith(span)})
 document.body.classList.add('printing-sheet')
 window.print()
}
window.addEventListener('afterprint',()=>document.body.classList.remove('printing-sheet'))
const more=$('#more')
const prefs=load(key+'.prefs')||{theme:'cream',size:s.size===22?20:s.size===17&&load(key)?15:17,sans:!!s.sans}
function applyPrefs(){
 document.documentElement.dataset.theme=prefs.theme
 s.size=prefs.size;s.sans=prefs.sans
 try{localStorage.setItem(key+'.prefs',JSON.stringify(prefs))}catch{}
}
function overflowing(){return page.scrollHeight-page.scrollTop-page.clientHeight>3}
function updateMore(){more.hidden=!overflowing()}
function advance(){
 const step=Math.max(35,page.clientHeight-parseFloat(getComputedStyle(page).lineHeight)*1.5)
 page.scrollTop+=step;updateMore()
 if(more.hidden&&innerWidth>820)input.focus()
}
more.onclick=advance
page.addEventListener('scroll',updateMore)
new ResizeObserver(updateMore).observe(page)
new ResizeObserver(updateMore).observe(log)
page.addEventListener('load',updateMore,true)
function reset(state){game=Reader(chapter,state);s=game.s;shown=0;shownScene=-1;log.innerHTML='';applyPrefs();render();page.scrollTop=state?(state.position??page.scrollHeight):0;updateMore()}
function render(auto=false){
 let start=s.room==='Start'&&!s.pending
 $('#cover').hidden=!start
 $('#contents-label').textContent=start?'Contents':'Chapter One'
 chapterMenu.querySelector('[data-chapter="contents"]').hidden=start
 chapterMenu.querySelector('[data-chapter="1"]').setAttribute('aria-current',start?'false':'page')
 $('#pct').textContent=$('#bar').style.width=game.percent()+'%'
 document.documentElement.style.setProperty('--reading-size',s.size+'px');document.documentElement.style.setProperty('--reading-family',s.sans?'Arial,sans-serif':'var(--body)');
 page.style.setProperty('--size',s.size+'px');page.style.fontFamily=s.sans?'Arial,sans-serif':''
 const scene=Math.min(s.log.length,Math.max(0,s.sceneStart||0))
 const newScene=scene!==shownScene
 let first
 function entry(e,archived=false){
  let el=document.createElement('div');el.className='entry '+e.type
  if(e.type==='echo')el.textContent='> '+e.html
  else el.innerHTML=e.html
  if(archived){el.querySelectorAll('button[data-cmd]').forEach(b=>{const span=document.createElement('span');span.innerHTML=b.innerHTML;b.replaceWith(span)});return el}
  if(e.type==='typed'&&shown&&el.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){el.style.width='fit-content';el.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:1900,easing:'steps(24)'})}
  return el
 }
 if(newScene){
  log.innerHTML='';shown=scene;shownScene=scene
  if(scene){
   const past=document.createElement('details');past.className='earlier-reading'
   const summary=document.createElement('summary');summary.textContent='Earlier reading';past.append(summary)
   past.addEventListener('toggle',()=>{
    if(past.open&&past.childElementCount===1)for(const e of s.log.slice(0,scene))past.append(entry(e,true))
    updateMore()
   });log.append(past)
  }
 }
 for(const e of s.log.slice(shown)){const el=entry(e);log.append(el);first??=el}

 $('#choices').innerHTML=s.pending?btn('Continue','continue','','primary'):s.menu?['Ladies','Unmarked','Gentlemen'].map(n=>btn(n,n)).join(''):s.done?btn('Read again','restart'):start?'':game.exits().map(n=>btn('Go to '+game.label(n),'go to '+game.label(n))).join('')
 input.placeholder=s.pending?'Press Enter to continue':s.menu?'Choose a door…':start?'Try “read novel”…':'Type a command…'
 let list=''
 for(let [title,items] of [['You can see:',game.visibleThings()],['Places',game.exits()],['Inventory',game.inventory()]]){
  if(!items.length&&title==='Places')continue
  list+='<h2>'+title+'</h2>'+(items.length?items.map(n=>{
   let d=s.objects[n],name=game.label(n),person=!!chapter.scripts[n+'.speak'],verb=d.to?'go to ':person?'speak to ':chapter.scripts[n+'.look']?'look at ':chapter.scripts[n+'.read']||d.read?'read ':'look at '
   return btn(name[0].toUpperCase()+name.slice(1)+(d.worn?' (worn)':''),verb+(d.to?name:n),d.to?'exit':person?'person':n==='novel'||n==='dictionary'?'book':n==='note'||/letter|reply/.test(n)?'note':'item')
  }).join(''):'<p>'+(title==='Inventory'?'Empty':'Nothing in sight')+'</p>')
 }
 $('#list').innerHTML=list
 if(!s.pending&&!s.menu&&!s.done&&!start&&game.visibleThings().length)$('#choices').insertAdjacentHTML('afterbegin','<div class="here-items">You can see: '+game.visibleThings().map(n=>btn(game.label(n),chapter.scripts[n+'.speak']?'speak to '+n:chapter.scripts[n+'.look']?'look at '+n:chapter.scripts[n+'.read']||s.objects[n].read?'read '+n:'look at '+n,'','inline')).join(', ')+'</div>')
 if(newScene){page.scrollTop=0}
 else if(first&&shown&&!auto){let y=first.getBoundingClientRect().top-page.getBoundingClientRect().top+page.scrollTop-18
 page.scrollTop=Math.min(y,page.scrollHeight-page.clientHeight)}
 shown=s.log.length;updateMore();save()
}
function send(t){
 t=t.trim()
 if(t==='!print')return printSheet()
 if((!t||/^continue( reading)?$/i.test(t))&&overflowing()){input.value='';advance();return}
 if(!t&&!s.pending)return
 let keep=modal.open;if(keep)modal.close();side.classList.remove('open')
 if(t.startsWith('+')){input.value=t.slice(1);input.focus();return}
 input.value=''
 let q=t.toLowerCase()
 if(q==='restart')return dialog('Start a new reading?', '<p>Your current place will be lost. A manual save will remain available.</p>'+btn('Restart reading','!restart'))
 if(q==='!restart')return reset(null)
 if(q==='!chapter1'){reset(null);send('read novel');return}
 if(q==='bookmark')return bookmarks()
 if(q==='save')return bookmarks(save(key+'.bookmark')?'Place saved in this browser.':'Storage unavailable.')
 if(q==='load'||q==='restore'){let state=load(key+'.bookmark');return state?reset(state):bookmarks('No saved place. Use Save first.')}
 if(q==='settings')return settings()
 if(['help','author note','solution'].includes(q))return dialog(q==='help'?'Help':q==='solution'?'Chapter One · Solution':'Author’s note',game.paratext(q),true)
 if(/^(font (small|medium|large)|serif (on|off)|paper (white|cream|black))$/.test(q)){
  prefs.size=({'font small':15,'font medium':17,'font large':20})[q]||prefs.size
  if(q.startsWith('serif'))prefs.sans=q.endsWith('off')
  if(q.startsWith('paper'))prefs.theme=q.split(' ')[1]
  applyPrefs();render();if(keep)settings();return
 }
 if(s.pending)t='continue'
 history.push(t);cursor=history.length
 s.log.push({html:t,type:'echo'})
 if(q==='clear'&&!s.menu){shown=0;shownScene=-1;log.innerHTML=''}
 game.command(t);render()
 if(innerWidth>820)input.focus()
}
$('form').onsubmit=e=>{e.preventDefault();send(input.value)}
input.onkeydown=e=>{if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();cursor=Math.max(0,Math.min(history.length,cursor+(e.key==='ArrowUp'?-1:1)));input.value=history[cursor]||''}}
document.onclick=e=>{let b=e.target.closest('[data-cmd]');if(b){let t=b.dataset.cmd;if(b.closest('#list')&&input.value.endsWith(' '))t=input.value+t.replace(/^(go to|speak to|look at|read) /,'');send(t)}}
const contents=$('#contents'), chapterMenu=$('#chapter-menu')
function toggleContents(open){chapterMenu.hidden=!open;contents.setAttribute('aria-expanded',String(open))}
contents.onclick=()=>toggleContents(chapterMenu.hidden)
chapterMenu.onclick=e=>{
 let chapterButton=e.target.closest('[data-chapter]');if(!chapterButton)return
 toggleContents(false)
 if(chapterButton.dataset.chapter==='contents'){
  return dialog('Return to Contents?', '<p>This starts a new reading. Your manual bookmark will remain available.</p>'+btn('Return to Contents','!restart'))
 }
 if(s.room==='Start'&&!s.pending){send('read novel')}
 else{dialog('Return to Chapter One?', '<p>This starts the chapter again. Your manual bookmark will remain available.</p>'+btn('Go to Chapter One','!chapter1'))}
}
document.addEventListener('click',e=>{if(!e.target.closest('.brand'))toggleContents(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!chapterMenu.hidden){toggleContents(false);contents.focus()}})
$('#panel').onclick=()=>side.classList.toggle('open')
$('#restart').onclick=()=>send('restart')
$('#fonts').onclick=()=>send('settings')
$('#bookmark').onclick=()=>send('bookmark')
$('#close').onclick=()=>modal.close()
document.onkeydown=e=>{if(e.key==='Escape')side.classList.remove('open');if(e.key==='Enter'&&(s.pending||overflowing())&&[page,document.body].includes(e.target))send('continue')}
function bookmarks(message=''){
 const saved=load(key+'.bookmark')
 dialog('Bookmark',(message?'<p role="status">'+esc(message)+'</p>':'')+btn('Save place','save')+(saved?btn('Load saved place','load'):'<button disabled>Load saved place</button>')+(!saved?'<p>No manual bookmark saved yet.</p>':'<p>Your current reading is also saved automatically in this browser.</p>'))
}
function settings(){
 let group=(title,prefix,opts,active)=>'<p>'+title+'</p>'+opts.map(([t,v])=>btn(t,prefix+v,'',v===active?'selected':'')).join('')
 dialog('Reading settings',group('Paper','paper ',[['Cream','cream'],['White','white'],['Black','black']],prefs.theme)+group('Text size','font ',[['Small','small'],['Medium','medium'],['Large','large']],({15:'small',17:'medium',20:'large'})[prefs.size])+group('Typeface','serif ',[['Serif','on'],['Sans serif','off']],prefs.sans?'off':'on'))
}
const initialPosition=s.position
applyPrefs();render();if(shown>1)page.scrollTop=initialPosition??page.scrollHeight
updateMore()
setInterval(()=>{if(document.hidden||modal.open||overflowing()||side.classList.contains("open"))return;let n=s.log.length,p=s.pending;game.tick(250);if(n!==s.log.length||p!==s.pending||shownScene!==(s.sceneStart||0))render(true)},250)
window.addEventListener('pagehide',()=>save())
