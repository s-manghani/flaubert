function passages(book) {
 const entries=[]
 function add(key,group,obj,field){
  if(typeof obj[field]!=='string'||!obj[field].trim())return
  const original=obj[field]
  if(Object.hasOwn(edits,key))obj[field]=edits[key]
  entries.push({key,group,original,text:obj[field]})
 }
 for(const [name,o] of Object.entries(book.objects))
  for(const k of ['description','look','read','pov_look','takemsg','dropmsg','lockmessage','descprefix','drink','use','buy','move'])
   add(name+'.'+k,name+' · '+k,o,k)
 function walk(group,id){
  for(const [op,args,child,n] of book.blocks[id]){
   if(['msg','TextFX_Typewriter','PrintCentered'].includes(op))add('line-'+n,group,args,0)
   if(child)walk(group,child)
  }
 }
 for(const [name,id] of Object.entries(book.scripts))walk(name,id)
 return entries
}
// Editorial material, shared by the cover, HELP and the author's note.
const frontIntroduction = `<p class="front-intro">* Flaubert's <i>Bouvard &amp; Pécuchet</i> is rendered as a playable, non-linear reading, adopting the computer-based genre and formatting of text adventures (that peaked in interest in the 1980s). The notion of ‘adventure’ is intended as that of an uncertain undertaking, or exploration: It is an adventure of/through a dedicated text rather than merely a text-based adventure. The purpose is not a game but an open reading...</p><p class="front-start">To get started: {command:read novel:READ} the novel...<br>If you are unsure of what to do, type <b>{command:help:HELP}</b>. For more about this text adventure see {command:author note:Author's Note}</p>`
function layoutEpigraph(t){
 if(t.includes('front-intro'))return t
 const separate=q=>{const i=q.lastIndexOf(' - ');return i<0?q:q.slice(0,i)+'<span class="attribution">— '+q.slice(i+3)+'</span>'}
 const raw=t.replace(/^<blockquote>/i,'').replace(/<\/blockquote>$/i,'')
 const [first,second]=raw.split(/<br><br>/i)
 if(!second)return t
 const quote=first.startsWith('{random:')?'{random:'+first.slice(8,-1).split(':').map(separate).join(':')+'}':separate(first)
 return '<blockquote>'+quote+'</blockquote><blockquote>'+separate(second)+'</blockquote>'+frontIntroduction
}
chapter.objects.Start.description=layoutEpigraph(chapter.objects.Start.description)
const authorPage = `<div class="editorial-copy"><p><b><i>Bouvard and Pécuchet: Text Adventure, or Facsimile of Objects, Signs and Desires.</i> v.1.0.</b><br>A copying, editing and coding of Gustave Flaubert's <i>Bouvard and Pécuchet</i> (1881).</p><p>Concept, arrangement and compiling © Sunil Manghani, 2020, 2027</p><p>The text of Flaubert's <i>Bouvard and Pécuchet</i> is used directly, unabridged, based on the free-to-use manuscript available via <a href="https://www.gutenberg.org/files/25014/25014-h/25014-h.htm">Project Gutenberg</a>. Additional consultation has been made of the later translation: Gustave Flaubert, <i>Bouvard and Pécuchet</i>, trans. by Mark Polizzotti. Dalkey Archive Press, 2005. NB. Entries for the <i>Dictionary of Received Ideas</i> are sourced from Gustave Flaubert, <i>Bouvard and Pécuchet</i>, trans. by A. J. Krailsheimer. Penguin Books, 1976.</p><p>Type {command:help:HELP} at any time for an overview of commands and general guidance. At various points, if you are unsure what to do, you can use the command {command:hint:HINT} for contextual advice and prompts. To get started: {command:read novel:READ} the novel...</p><p>This is a rendering of the first chapter of Flaubert's novel, with the aim to develop the full novel in due course. All queries and feedback welcome via <a href="mailto:sh.manghani@outlook.com">email</a>.</p></div>`
const helpRows=[['LOOK','Describe your present location.'],['X (object)','Examine an object more closely.'],['TAKE (object)','Pick up an object.'],['READ (object)','Read a book, letter or document.'],['SPEAK TO (person)','Enter into conversation.'],['ASK … ABOUT …','Ask someone about a particular subject.'],['GO TO (place)','Move to another location.'],['WEAR / REMOVE','Put on or remove an item.'],['DROP / USE','Interact with an item.'],['I / INVENTORY','List the objects you are carrying.'],['WAIT','Allow time to pass.'],['HINT','Receive contextual guidance.'],['HELP','Return to this page.'],['SCORE','Check your reading progress.'],['SAVE / LOAD','Save or recover your reading position.']]
const helpNav=[['book','Contents / Chapter One','Navigate between the opening page and chapters of the novel.'],['save','Bookmark','Save your place or return to a previously saved position. Your current reading is also saved automatically in this browser.'],['type','Reading settings','Change the typeface, text size and background colour (cream, white or black).'],['restart','Restart','Begin a new reading of the novel.'],['menu','Commands and inventory','On smaller screens, open the side panel to view commands, objects, places and inventory.']]
// A full reading route. Each command is one turn; meet entries accommodate moving characters.
const solutionRoute=[
 ['The Boulevard Bourdon',['READ NOVEL','X CANAL','TALK TO PERSON',{hat:['TAKE HAT'],cap:['TAKE CAP']},'X CANAL','X QUAY','TALK','TALK']],
 ['The restaurant and washrooms',['RESTAURANT','TALK TO WAITER','WASHROOMS','WASHROOM',{door:true},'X MIRROR','RESTAURANT','TALK TO WAITER']],
 ['The coffee house and Rue St Martin',['COFFEE HOUSE','X BILLIARD TABLE','RUE ST MARTIN',{hat:['X PECUCHET'],cap:['X BOUVARD']},'X PILES','TAKE DICTIONARY','READ DICTIONARY','TALK']],
 ['The two lodgings',['RUE DE BETHUNE','TALK','X DAGUERREOTYPES','X PAINTING','RUE HAUTEFEUILLE','TALK',{meet:'Barberou'},{meet:'Dumouchel'},'ADMIRALTY','RUE HAUTEFEUILLE']],
 ['Excursions',['MUSEUM','TALK','CURIOSITY SHOPS','X FURNITURE','COUNTRYSIDE','TALK']],
 ['The inheritance',[{hat:['RUE HAUTEFEUILLE','READ LETTER','ADMIRALTY'],cap:['ADMIRALTY']},'READ LETTER','TALK','RUE HAUTEFEUILLE','READ REPLY','TALK','READ TARDIVEL','CONTINUE','TALK','RUE HAUTEFEUILLE',{hat:[],cap:['ADMIRALTY','RUE HAUTEFEUILLE']},{meet:'Barberou'}]],
 ['Preparations and farewells',['MUSEUM','CURIOSITY SHOPS','BOOKSHOP','CURIOSITY SHOPS','HORTICULTURAL SUPPLIERS','CURIOSITY SHOPS','MUSEUM','RUE HAUTEFEUILLE',{meet:'Barberou'},{meet:'Dumouchel'},'RUE DE BETHUNE','BALCONY','RUE DE BETHUNE']],
 ['Chavignolles',['RUE ST MARTIN','CONTINUE','TALK','CONTINUE','TALK','GARDEN','HOUSE','CONTINUE']]
]
function solutionSteps(hat,door){
 return solutionRoute.map(([title,steps])=>[title,steps.flatMap(x=>typeof x==='string'||x.meet?[x]:x.door?[door]:x[hat])])
}
function solutionSection([title,steps]){
 return '<li class="solution-section"><h4>'+title+'</h4><ol>'+steps.map(x=>{
  if(typeof x==='string')return '<li><code>'+x+'</code></li>'
  if(x.meet)return '<li>Check whether '+x.meet+' is present. If not, type <code>WAIT</code> repeatedly until they arrive (or until the name appears in “You can see:”). Then type <code>TALK TO '+x.meet.toUpperCase()+'</code>.</li>'
  if(x.door)return '<li>Type <code>LADIES</code>, <code>UNMARKED</code> or <code>GENTLEMEN</code> (choose one).</li>'
  return '<li class="solution-branch"><div>If you chose the hat (Bouvard): '+(x.hat.length?x.hat.map(c=>'<code>'+c+'</code>').join(' → '):'skip this step')+'</div><div>If you chose the cap (Pécuchet): '+(x.cap.length?x.cap.map(c=>'<code>'+c+'</code>').join(' → '):'skip this step')+'</div></li>'
 }).join('')+'</ol></li>'
}
const solutionPage='<div class="editorial-copy solution-copy"><p><strong>Spoilers — Chapter One</strong></p><p>This is one possible route to a full reading (90 points / 100%). Start from Contents and enter each command in order, pressing Enter after each one. The names of places may be typed on their own. Follow only the branch for your chosen character, and choose any washroom door.</p><p>Allow the timed text to finish before entering the next command. Use CONTINUE READING to reveal any text below the screen; when the story itself prompts you to continue, type CONTINUE. After taking a hat or cap, wait for the conversation to unfold. If a destination or letter has not yet appeared, allow the relevant timed passage to finish. For a reproducible route, pause about 12 seconds after each command with the reading area scrolled to the end. Choose your hat or cap promptly after speaking to the stranger, as the game may otherwise choose for you.</p><ol class="solution-sections">'+solutionRoute.map(solutionSection).join('')+'</ol><p>At the end, your reading progress should be 100%. Other routes and shorter readings are possible.</p><div class="sheet-actions"><button data-cmd="help">Back to Help</button><button data-cmd="!print">Print Solution</button></div></div>'
const helpPage=`<div class="editorial-copy"><p>This is an open reading of Flaubert's novel. You can explore locations, examine objects, read books and documents, and enter into conversation with your companion. There is no single sequence in which the text must be read.</p><h4>Reading and interaction</h4><p>Enter commands in the text box at the foot of the screen, pressing ENTER to submit them. Alternatively, select one of the commonly used commands from the commands panel.</p><p>Words in burgundy within the text are interactive. Select them to explore objects, people and places. The ‘You can see:’ list indicates what is currently available to examine or interact with.</p><p>Some passages and events unfold over time. Select CONTINUE READING when prompted. On entering a new location, the reading area is cleared; EARLIER READING allows you to return to the preceding text.</p><h4>Commands</h4><table class="help-commands"><tbody>${helpRows.map(([c,d])=>`<tr><th scope="row">${c}</th><td>${d}</td></tr>`).join('')}</tbody></table><p>Try speaking to your companion more than once: there is often more to be said.</p><h4>Navigation and reading settings</h4><dl class="help-nav">${helpNav.map(([i,n,d])=>`<div><dt><span data-help-icon="${i}" aria-hidden="true"></span>${n}</dt><dd>${d}</dd></div>`).join('')}</dl><h4>Reading progress</h4><p>The progress indicator records how much of the novel you have encountered. It is possible to complete a chapter without reading every passage. A full score indicates that you have encountered all of its scored passages and episodes.</p><p>To get started: {command:read novel:READ} the novel...</p><p>For a complete turn-by-turn route, see {command:solution:the Chapter One solution} (spoilers).</p><div class="sheet-actions"><button data-cmd="!print">Print Help Sheet</button></div></div>`
// The cover now supplies the guidance directly; do not start or run its old reminder.
chapter.blocks[chapter.scripts["Start.firstenter"]]=[]
chapter.blocks[chapter.scripts.Start_help]=[]
chapter.blocks[chapter.scripts.Acknowledgements][0][1][0]=authorPage
for(const field of ['look','read'])chapter.objects.footnote[field]=frontIntroduction
const catalogue=passages(chapter)
