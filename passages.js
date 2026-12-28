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
const catalogue=passages(chapter)
for(const field of ['look','read'])chapter.objects.footnote[field]+='<br><br>Find out more in the {command:author note:author’s note}.'
