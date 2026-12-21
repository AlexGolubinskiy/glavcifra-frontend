const sets={
 rooms:['living-original|Кухня-гостиная','kitchen|Кухня','room-sofa|Комната с диваном','room-second|Вторая комната','bedroom-third|Третья комната'],
 yard:['terrace-owner|Вид с террасы','terrace-house|Выход из дома','facade-original|Двор сегодня'],
 plans:['plan-main|Жилой этаж','plan-lower|Цоколь','basement-garage|Гаражные ворота','basement-engineering|Коммуникации в цоколе'],
 winter:[4,1,2,3,5,6].map((n,i)=>'winter-'+n+'|'+['Из гостиной в кухню','Кухня','Прихожая','Комната с ёлкой','Обеденная зона','Гостиная'][i]),
 ideas:['Двор с бассейном','Вид на фасад','Основная спальня','Вторая спальня','Детская'].map((x,i)=>'v'+(i+1)+'|'+x)
}
const hero=['facade-real-owner|Фасад вечером',sets.yard[0],sets.rooms[0],sets.yard[1]]
const all=[...new Set([...hero,...sets.rooms,...sets.yard,...sets.plans,'bathroom-entry|Вход в санузел'])]
const $=s=>document.querySelector(s), box=$('dialog'),scene=$('#scene')
let group,index,pos=0
function photo(entry){const [f,title]=entry.split('|');return ['media/'+f+'.jpg',title]}
function count(i,list){return [i+1,list.length].map(n=>String(n).padStart(2,'0')).join(' / ')}
function display(list,i){group=list;index=(i+list.length)%list.length
const [url,text]=photo(group[index]),im=$('dialog img')
im.className='';im.src=url;im.alt=text;$('dialog p').textContent=(list===sets.ideas?'Визуализация — ':list===sets.winter?'Новогоднее оформление — ':'')+text
$('dialog output').textContent=count(index,list)
if(!box.open)box.showModal();box.scrollTo(0,0)}
for(const el of document.querySelectorAll('[data-set]')){
const list=sets[el.dataset.set]
list.forEach((item,i)=>{const [url,text]=photo(item),b=document.createElement('button')
b.innerHTML='<img loading="lazy" alt="" src="'+url+'">'+(list===sets.ideas?'<i>Визуализация</i>':'')+text
b.onclick=()=>display(list,i);el.append(b)})}
$('#album').onclick=()=>display(all,pos)
$('#close').onclick=()=>box.close()
$('dialog img').onclick=e=>e.target.classList.toggle('zoom')
for(const [selector,d] of [['.prev',-1],['.next',1]]){
$('dialog '+selector).onclick=()=>display(group,index+d)
$('.pager '+selector).onclick=()=>{pos=(pos+d+hero.length)%hero.length;[scene.src,scene.alt]=photo(hero[pos]);$('.pager output').textContent=count(pos,hero)}}
box.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key))display(group,index+(e.key==='ArrowRight'?1:-1))}
let x
box.ontouchstart=e=>x=e.touches[0].clientX
box.ontouchend=e=>{let dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>70&&!$('.zoom'))display(group,index+(dx>0?1:-1))}
new IntersectionObserver(([entry])=>$('.call').classList.toggle('visible',!entry.isIntersecting)).observe($('#home'))
