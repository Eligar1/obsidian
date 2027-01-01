const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const sections=all('section'),motion=matchMedia('(prefers-reduced-motion: reduce)')
let en=false,paused=motion.matches,active=0,paint=0,finish=0,wheel=0,tire=0,seat=0,roof=0
const t=(ru,eng)=>en?eng:ru
const arrow='<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 12h18m-8-8 8 8-8 8"/></svg>'
const colors=['#d41020','#ff5621','#ee9635','#efcc39','#94bd37','#16834f','#197575','#1cadda','#1462d5','#3433a4','#663597','#f4f4f4','#a9adb5','#555961','#151619']
const labels=[
['Тюнинг-ателье','Сделай свою мечту','Придаём автомобилю твой характер. От индивидуальной отделки салона до глубокой доработки двигателя.'],
['Кузов','Цвет и фактура','Сравни оттенки на изгибах кузова. Перед работой подготовим пробный выкрас или образец плёнки.'],
['Колёса','Твой контакт с дорогой','Подберём диски под подвеску и тормоза, а шины — под твой стиль езды.'],
['Обвесы','Характер в деталях','Примерим бампер и пороги, выровняем зазоры и настроим свет фар.'],
['Двигатель','Мощность под капотом','Снимем график мощности на стенде. Вместе выберем отклик на газ для города и трассы.'],
['Салон','Посадка и отделка','Изменим профиль кресел, подберём кожу и строчку. Встроим подсветку в новую обивку потолка.'],
['Контакты','Обсудим проект','Укажи модель автомобиля, выбери услугу и расскажи, что хочешь изменить.'],
['FAQ','Частые вопросы','']]
const english=[
['Custom tuning studio','Make your dream real','Your character, built into your car. From bespoke upholstery to a complete engine upgrade.'],
['Paint & wrap','Colour and finish','See how light moves across the bodywork. We prepare a paint sample or wrap swatch before fitting.'],
['Wheels','Choose your grip','We match the wheels to your suspension and brakes, and the tyres to the way you drive.'],
['Exterior','Character in the details','We trial-fit the bumper and side skirts, align the gaps and aim the headlights.'],
['Engine','Power under the hood','We measure power on the dyno, then tune throttle response for city streets and open roads.'],
['Interior','Fit and finish','We shape the seats, match the leather and stitching, and integrate lighting into the new headliner.'],
['Contact','Plan your build','Choose a service and tell us about your car and the changes you have in mind.'],
['FAQ','Common questions','']]
const faq=[
['С чего начать проект?','Привези автомобиль на осмотр и покажи примеры того, что нравится. Мы предложим варианты доработок и составим смету.','How do we start?','Bring your car in for an inspection and show us a few references. We’ll suggest options and prepare an estimate.'],
['Можно заказать одну услугу?','Да. Например, можно заменить только диски, оклеить кузов или перешить сиденья.','Can I book a single service?','Yes. You can order wheels, a wrap or seat upholstery separately.'],
['Сколько времени займёт работа?','Срок зависит от объёма работ и наличия деталей. После осмотра согласуем график и дату выдачи.','How long will it take?','Timing depends on the work and parts availability. We agree on a schedule and collection date after inspection.'],
['Как узнать стоимость?','Пришли комплектацию, фотографии и список пожеланий. В смете отдельно укажем материалы, детали и работу.','How do I get a quote?','Send your trim level, photos and wish list. The estimate will list materials, parts and labour separately.'],
['Цвет и детали будут точно как на экране?','Визуализация показывает идею. Оттенок выбираем по живому образцу, совместимость деталей проверяем по VIN и комплектации.','Will the result match the screen?','The visuals illustrate a concept. We confirm colour with physical samples and check parts against your VIN and trim.']]
function menu(open){$('#burger').setAttribute('aria-expanded',open);$('header').classList.toggle('open',open)}
$('#burger').onclick=()=>menu(!$('header').classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape' && $('header').classList.contains('open')){menu(false);$('#burger').focus({preventScroll:true})}})
document.addEventListener('click',e=>{if(!e.target.closest('#burger'))menu(false)})
document.addEventListener('focusin',e=>{
 if($('header').classList.contains('open')&&!e.target.closest('header'))menu(false)
})
const dialog=$('#booking'),form=dialog.querySelector('form')
function bookingLabels(){
 const data=en?english:labels
 all('.demo-tag').forEach(el=>el.textContent=t('Демо-режим','Demo mode'))
 $('.request').innerHTML=t('Перейти к заявке','Start a request')+arrow
 $('.contacts p').textContent=t('Данные остаются в браузере. Визит не бронируется.','Your details stay in this browser. No visit is booked.')
 $('#bookTitle').textContent=t('Твой проект','Your project')
 $('#notice').textContent=t('Это демонстрация. Данные не отправляются, время не бронируется.','This is a demo. No data will be sent and no appointment will be booked.')
 $('.dismiss').ariaLabel=t('Закрыть','Close')
 all('#booking label span').forEach((el,i)=>el.textContent=(en?['Car model','Service','Notes (optional)']:['Модель автомобиля','Услуга','Пожелания (необязательно)'])[i])
 const services=[t('Выбери услугу','Choose a service'),...data.slice(1,6).map(x=>x[0])]
 $('#service').replaceChildren(...services.map((label,i)=>new Option(label,i?String(i):'')))
 $('.submit').textContent=t('Проверить заявку','Preview request')
 $('.done').textContent=t('Готово','Done')
 const closing=$('#faq .copy')
 closing.querySelector('.label').insertAdjacentHTML('beforeend','<small class="chapter">08/08</small>')
 closing.querySelector('p').textContent=t('Твой автомобиль. Твои правила.','Your car. Your rules.')
 closing.insertAdjacentHTML('beforeend','<div class="final-actions"><a class="faq-back glass" href="#booking" aria-haspopup="dialog">'+t('Обсудить проект','Discuss your project')+arrow+'</a><a href="#home">'+t('К началу','Back to top')+' ↑</a></div>')

}
function openBooking(){
 menu(false)
 if(dialog.open)return
 dialog.showModal()
 if(active>=1&&active<=5)$('#service').value=String(active)
 $('#model').focus()
}
$('.request').onclick=openBooking
$('.dismiss').onclick=$('.done').onclick=()=>dialog.close()
dialog.onclose=()=>{
 form.reset();form.hidden=false;$('.result').hidden=true
 $('.result p').textContent='';form.querySelector('[role=alert]').textContent=''
 for(const field of form.elements)field.removeAttribute('aria-invalid')
}
form.onsubmit=e=>{
 e.preventDefault()
 const model=$('#model').value.trim(),service=$('#service')
 const message=form.querySelector('[role=alert]')
 const invalid=!/[\p{L}\p{N}]/u.test(model)?$('#model'):!service.value?service:null
 for(const field of form.elements)field.removeAttribute('aria-invalid')
 if(invalid){
  invalid.setAttribute('aria-invalid','true')
  message.textContent=invalid===service?t('Выбери услугу.','Choose a service.'):t('Укажи модель автомобиля.','Enter a car model.')
  invalid.focus();return
 }
 message.textContent=''
 form.hidden=true;$('.result').hidden=false
 $('.result p').textContent=[t('Тестовая заявка готова','Demo request ready'),model+' · '+service.selectedOptions[0].textContent,$('#notes').value.trim(),t('Ничего не отправлено. Запись не создана.','Nothing was sent. No appointment was made.')].filter(Boolean).join('\n\n')
 $('.done').focus()
}
function switchLanguage(english){
 if(en===english)return
 // Keep the first readable question under the header when translated lines reflow.
 const top=$('header').getBoundingClientRect().bottom+6
 const index=active===7?all('#questions summary').findIndex(el=>{
  const r=el.getBoundingClientRect()
  return r.bottom>top&&r.top<innerHeight
 }):-1
 const y=index<0?0:Math.max(top,all('#questions summary')[index].getBoundingClientRect().top)
 en=english
 render()
 if(index<0)return
 const question=all('#questions summary')[index]
 const offset=question.getBoundingClientRect().top-$('#faq').getBoundingClientRect().top
 scrollTo({top:Math.max(0,offset-y),behavior:'instant'})
 update()
}
function render(){
 delete $('.controller').dataset.section
 const expanded=all('#questions details').map(el=>el.open)
 document.documentElement.lang=en?'en':'ru'
 const data=en?english:labels
 document.title='OBSIDIAN — '+data[0][0]
 $('#nav').ariaLabel=t('Разделы','Sections')
 $('.language').setAttribute('role','group')
 $('.language').ariaLabel=t('Язык','Language')
 $('#burger').ariaLabel=t('Меню','Menu')
 $('meta[name=description]').content=t('OBSIDIAN — интерактивное портфолио тюнинг-ателье. Примерь цвет, диски, обвесы и интерьер Audi A7.','OBSIDIAN — an interactive tuning studio portfolio. Explore paint, wheels, styling and interior options for the Audi A7.')
 $('#nav').innerHTML=sections.slice(1).map((s,i)=>'<a href="#'+s.id+'">'+data[i+1][0]+'</a>').join('')
 all('[data-lang]').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.lang===document.documentElement.lang);b.onclick=()=>{switchLanguage(b.dataset.lang==='en')}})
 const booking=t('Записаться','Book a visit')+arrow
 $('.book').innerHTML=booking
 $('#nav').insertAdjacentHTML('beforeend','<a class="menu-book glass" aria-haspopup="dialog" href="#booking">'+booking+'</a>')
 $('.explore').innerHTML=t('Изучить услуги','Explore services')+arrow
 $('.scroll span').textContent=t('Листай вниз','Scroll down')
 $('.scroll .swipe').textContent=t('Свайп вверх','Swipe up')
 $('.script').textContent=data[0][1]
 $('.label').textContent=data[0][0]
 $('#home p').textContent=data[0][2]
 sections.slice(1).forEach((s,j)=>{
 const [l,h,p]=data[j+1]
 s.querySelector('.copy').innerHTML='<div class="label">'+l+'</div><h2>'+h+'</h2><p>'+p+'</p>'
 })
 $('.right').innerHTML='<h3>'+t('Точная настройка','Fine tuning')+'</h3><p>'+t('Доработаем впуск, охлаждение и выпуск. Откалибруем блок управления и сравним графики момента до и после.','We upgrade intake, cooling and exhaust, calibrate the ECU and compare torque curves before and after.')+'</p>'
 $('#questions').innerHTML=faq.map(q=>'<details><summary>'+q[en?2:0]+'</summary><p>'+q[en?3:1]+'</p></details>').join('')
 all('#questions details').forEach((el,i)=>el.open=!!expanded[i])
 $('footer').textContent=t("Является выдуманной организацией","A fictional organisation")
 $('.palette').ariaLabel=t('Цвет кузова','Body colour')
 $('.palette').innerHTML=colors.map((c,i)=>'<button aria-label="'+paintNames[+en][i]+'" style="--angle:'+i*360/colors.length+'deg;--c:'+c+'"></button>').join('')
 $('.finish').ariaLabel=t('Покрытие','Finish')
 $('.finish').innerHTML=(en?['Gloss','Matte','Satin','Wrap']:['Глянец','Матовый','Сатин','Плёнка']).map(n=>'<button>'+n+'</button>').join('')
 for(const name of ['palette','finish'])all('.'+name+' button').forEach((b,i)=>b.onclick=()=>{if(name==='palette')paint=i;else finish=i;reset(1,10000);coat()})
 for(const [id,key] of [['wheels','wheel'],['wheels','tire'],...kitKeys.map(k=>['body',k]),['interior','seat'],['interior','roof']]){
 const row=document.createElement('div');row.className='selector';row.innerHTML='<span id="option-'+key+'"></span><button aria-label="'+t('Назад','Previous')+'">'+arrow+'</button><button aria-label="'+t('Вперёд','Next')+'">'+arrow+'</button>'
 {
  const title=id==='wheels'?(key==='wheel'?t('Диски','Wheels'):t('Шины','Tyres')):id==='body'?kitTitle(key):key==='seat'?t('Сиденья','Seats'):t('Потолок','Headliner')
  row.setAttribute('role','group')
  row.setAttribute('aria-label',title)
  row.querySelector('span').setAttribute('aria-live','polite')
  row.querySelectorAll('button').forEach(button=>button.ariaLabel=title+' · '+button.ariaLabel)
 }
 $('#'+id+' .copy').append(row)
 row.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{change(key,i?1:-1);reset({wheel:2,tire:2,bumper:3,lights:3,sills:3,seat:5,roof:5}[key],10000)})
 }
 for(const id of ['paint','wheels','body','interior']){
  const status=document.createElement('span')
  status.className='mode'
  $('#'+id+' .label').append(status)
  const hint=document.createElement('span')
  hint.className='control-hint'
  hint.textContent=id==='paint'?t('Выбери цвет и покрытие','Select a colour and finish'):t('Выбирай стрелками','Use the arrows')
  $('#'+id+' .label').append(hint)
 }
 for(const [key,value] of Object.entries(visibleChoice))option(key,value)
 bookingLabels()
 $('.prev').ariaLabel=t('Предыдущий раздел','Previous section');$('.next').ariaLabel=t('Следующий раздел','Next section')
 $('.prev').innerHTML=$('.next').innerHTML=arrow
 coat();variants();pauseState();remeasure();update()
}
const paintNames=[
 ['Красный','Оранжевый','Янтарный','Жёлтый','Лаймовый','Зелёный','Бирюзовый','Голубой','Синий','Индиго','Фиолетовый','Белый','Серебристый','Графитовый','Чёрный'],
 ['Red','Orange','Amber','Yellow','Lime','Green','Teal','Sky blue','Blue','Indigo','Violet','White','Silver','Graphite','Black']
]
const shot=$('.paint-shot'),factory=shot.firstElementChild
let requestedPaint=shot.dataset.id
function paintShot(id){
 if(requestedPaint===id)return
 requestedPaint=id
 if(shot.dataset.id===id)return
 const photo=id==='14-0'?factory:new Image()
 if(photo!==factory){
  photo.alt=''
  photo.decoding='async'
  photo.src='assets/paint/'+id+'.webp'
 }
 photo.decode().then(()=>{
  if(requestedPaint!==id)return
  let prev=shot.firstElementChild
  // Capture an interrupted fade once, keeping only two layers during playback.
  if(shot.children.length>1){
   const current=shot.lastElementChild
   const canvas=document.createElement('canvas')
   canvas.width=photo.naturalWidth;canvas.height=photo.naturalHeight
   const ctx=canvas.getContext('2d',{alpha:false})
   ctx.drawImage(prev,0,0)
   ctx.globalAlpha=Number(getComputedStyle(current).opacity)
   ctx.drawImage(current,0,0)
   current.getAnimations().forEach(a=>a.cancel())
   prev=canvas
  }
  shot.dataset.id=id
  showPaint()
  if(motion.matches){shot.replaceChildren(photo);return}
  shot.replaceChildren(prev,photo)
  const returning=shot.parentElement.classList.contains('returning')
  const fade=photo.animate([{opacity:0},{opacity:1}],{duration:returning?245:3000,easing:'ease-in-out'})
  fade.onfinish=()=>{if(shot.lastElementChild===photo&&shot.firstElementChild===prev)prev.remove()}
 }).catch(error=>{
  if(requestedPaint===id)requestedPaint=''
  console.error('Paint '+id,error)
 })
}
function coat(){
 paintShot(paint+'-'+finish)
 showPaint()
}
function showPaint(){
 const [color,coating]=shot.dataset.id.split('-').map(Number)
 $('.swatch-name').textContent=paintNames[+en][color]
 $('.palette').style.setProperty('--color',colors[color])
 for(const name of ['palette','finish'])all('.'+name+' button').forEach((b,i)=>b.setAttribute('aria-pressed',i===(name==='palette'?color:coating)))
}
const kits=$('.kits')
const kitParts={
 bumper:[336,464,832,460,['Бампер','Стандарт','Хром','Двойные лопасти','Боковые накладки','Сплиттер'],['Bumper','Standard','Chrome','Twin fins','Side extensions','Splitter']],
 lights:[352,382,816,240,['Фары','Стандарт','Световая линия','Три секции','Три акцента','Янтарная линия'],['Lights','Standard','Light strip','Three segments','Triple accent','Amber strip']],
 sills:[1296,610,412,230,['Пороги','Стандарт','Хром','Графит','Изогнутый профиль','Широкий профиль'],['Side skirts','Standard','Chrome','Graphite','Swept profile','Wide profile']]
}
const kitKeys=Object.keys(kitParts),kitChoice={bumper:0,lights:0,sills:0}
const kitWords=k=>kitParts[k][en?5:4],kitTitle=k=>kitWords(k)[0]
const car=document.createElement('div')
car.className='kit-car'
car.innerHTML='<img class="show" src="assets/kit-base.webp" alt="">'
kits.append(car)
const kitLayers={}
for(const key of kitKeys){
 const [x,y,w,h]=kitParts[key]
 const group=document.createElement('div')
 group.style.cssText='position:absolute;left:'+100*x/1920+'%;top:'+100*y/1080+'%;width:'+100*w/1920+'%;height:'+100*h/1080+'%'
 group.dataset.part=key
 car.append(group)
 kitLayers[key]=group
}
// Keep the request separate from what has actually decoded on screen.
const visibleChoice={wheel:0,tire:0,seat:0,roof:0,bumper:0,lights:0,sills:0}
function option(key,index){
 visibleChoice[key]=index
 const el=$('#option-'+key)
 const kit=kitKeys.includes(key)
 const names=kit?kitWords(key).slice(1):key==='wheel'?rimNames:key==='tire'?tyres:key==='seat'?seatNames[+en]:roofNames[+en]
 const count=names.length
 const label=el.parentElement.getAttribute('aria-label')+' · '+names[index]
 if(el.textContent===label)return
 const counter=el.parentElement.querySelector('.ordinal')||document.createElement('small')
 counter.className='ordinal'
 counter.textContent=[index+1,count].map(n=>String(n).padStart(2,'0')).join(' / ')
 if(!counter.parentElement)el.after(counter)
 const split=label.indexOf('·')
 const value=document.createElement('strong')
 if(el.firstChild&&!motion.matches&&parked>=0)value.className='picked'
 value.textContent=label.slice(split+1).trimStart()
 el.replaceChildren(label.slice(0,label.length-value.textContent.length),value)
}
function showKitParts(){
 for(const k of kitKeys){
  const n=kitChoice[k],group=kitLayers[k]
  if(group.dataset.choice===String(n))continue
  group.dataset.choice=n
  if(!n){option(k,0);for(const img of group.children)img.classList.remove('show');continue}
  let img=group.querySelector('[data-id="'+n+'"]')
  if(!img){
   img=new Image();img.alt='';img.dataset.id=n
   img.src='assets/kit-'+k+'-'+n+'.webp'
   group.append(img)
  }
  img.decode().then(()=>{
   if(kitChoice[k]!==n)return
   option(k,n)
   for(const node of group.children)node.classList.toggle('show',node===img)
  }).catch(()=>{group.dataset.choice='';console.error('Kit asset unavailable',img.src)})
 }
}
const cabin=$('.seats')
let requestedCabin=''
function showCabin(){
 const id=seat===roof?String(seat):seat+'-'+roof
 if(id===requestedCabin)return
 requestedCabin=id
 if(cabin.dataset.pair===id)return
 const photo=new Image()
 photo.alt=''
 photo.decoding='async'
 photo.src='assets/cabin-'+id+'.webp'
 photo.decode().then(()=>{
  if(requestedCabin!==id)return
  const old=cabin.lastElementChild
  cabin.replaceChildren(...(old?[old]:[]),photo)
  cabin.dataset.pair=id
  option("seat",seat);option("roof",roof)
  photo.className='show'
  if(!old)return
  old.getAnimations().forEach(a=>a.cancel())
  if(motion.matches){old.remove();return}
  const fast=cabin.classList.contains('returning')
  const fade=photo.animate([{opacity:0},{opacity:1}],{duration:fast?245:1450,easing:'ease-in-out'})
  fade.onfinish=()=>old.remove()
 }).catch(error=>{
  if(requestedCabin===id)requestedCabin=''
  console.error('Cabin '+id,error)
 })
}

const rimNames=['Split Y','Five Spoke','Y-Spoke','Turbine','Split Five','Mesh','Ten Spoke','Double Six','Blade','Multi Spoke','Star']
function change(key,d){
 if(key==='wheel')wheel=(wheel+d+rimNames.length)%rimNames.length
 if(key==='tire')tire=(tire+d+tyres.length)%tyres.length
 if(kitKeys.includes(key))kitChoice[key]=(kitChoice[key]+d+5)%5
 if(key==='seat')seat=(seat+d+4)%4
 if(key==='roof')roof=(roof+d+4)%4
 variants()
}
const tyres=['Pilot Sport 4 S','P Zero','SportContact 7','Eagle F1 Asymmetric 6','Potenza Sport']
const seatNames=[['Чёрная кожа','Бордо','Светлая кожа','Ковши'],['Black leather','Bordeaux','Ivory','Bucket seats']]
const roofNames=[['Алькантара','Звёзды','Панорама','Контурный свет'],['Alcantara','Starlight','Panoramic','Ambient light']]
function variants(){
 showKitParts()
 showCabin()
 showWheel(wheel,tire,option)
}
// Only a settled camera can start a showcase. Leaving discards the selection.
const layers={1:$('.profile'),2:$('.rim'),3:$('.kits'),5:$('.seats')}
const due={}
let parked=-1,quietUntil=0,manual=-1
function reset(n,delay=6000){
 if(delay===10000){
  manual=n
  layers[n].classList.remove('returning')
 }
 due[n]=performance.now()+delay
 showMode()
}
function standard(n){
 if(n===1){paint=colors.length-1;finish=0;coat();return}
 if(n===2)wheel=tire=0
 if(n===3)for(const k of kitKeys)kitChoice[k]=0
 if(n===5)seat=roof=0
 variants()
}
function park(idx,inTransit,r){
 const distance=inTransit?1:Math.max(0,r.top,innerHeight-r.bottom)/innerHeight
 if(manual!==-1 && (idx!==manual || distance>=.055)){
  if(manual!==parked)standard(manual)
  manual=-1
 }
 const next=layers[idx]&&distance<.055?idx:-1
 if(parked===next)return
 if(parked!==-1){
  const layer=layers[parked]
  layer.classList.add('returning')
  standard(parked)
 }
 parked=next;showMode()
 if(next!==-1){
  layers[next].classList.remove('returning')
  if(manual!==next)reset(next,1000)
 }
}
addEventListener('scroll',()=>{quietUntil=performance.now()+180},{passive:true})
setInterval(()=>{
 const now=performance.now()
 if(manual!==-1 && manual!==parked && now>=due[manual]){
  standard(manual)
  manual=-1
 }
 if(deck.state!=='idle'||$('#booking').open||paused||document.hidden||parked<0||now<quietUntil||now<due[parked])return
 manual=-1
 if(parked===1){paint=(paint+1)%colors.length;finish=(finish+1)%4;coat()}
 if(parked===2){tire=(tire+1)%5;change('wheel',1)}
 if(parked===3){for(const k of kitKeys)kitChoice[k]=(kitChoice[k]+1)%5;variants()}
 if(parked===5){
  // Traverse all sixteen pairs, changing one feature at each step.
  const end=seat%2===0?3:0
  if(roof===end)change('seat',1)
  else change('roof',seat%2===0?1:-1)
 }
 reset(parked)
},100)
function showMode(){
 for(const el of all('.mode')){
  const index=sections.indexOf(el.closest('section'))
  const status=paused?t('Пауза','Paused'):manual===index?t('Ручной выбор','Manual selection'):t('Автопоказ','Auto preview')
  if(el.textContent!==status)el.textContent=status
  el.classList.toggle('manual',manual===index)
 }
}
function pauseState(){
 showMode()
 syncHero()
 document.body.classList.toggle('paused',paused)
 $('#pause').ariaLabel=paused?t('Воспроизвести','Play'):t('Приостановить','Pause')
 $('#pause').innerHTML=paused?'▶':'<i></i>'
}
$('#pause').onclick=()=>{paused=!paused;pauseState();if(manual!==active)reset(active)}
motion.onchange=()=>{
 paused=motion.matches
 // These image fades use Web Animations, so disabling CSS transitions alone leaves them running.
 if(motion.matches){
  for(const entry of clips.values())dispose(entry)
  staged='';preloadTicket++;warm.clear()
  for(const image of [shot.lastElementChild,cabin.lastElementChild]){
   if(image)for(const fade of image.getAnimations())fade.finish()
  }
 }
 pauseState()
 remeasure()
}
$('.next').onclick=()=>deck.go((deck.state==='idle'?deck.index:deck.to)+1,true)
$('.prev').onclick=()=>deck.go((deck.state==='idle'?deck.index:deck.to)-1,true)
const clamp=x=>Math.min(1,Math.max(0,x))
// Both orthographic cameras share the same world axes. Track the front hub
// using the measured focal widths (metres), not viewport breakpoints.
const travel=$('.travel'),sideView=$('.side-view'),closeView=$('.close-view'),hub=$('.hub')
const startSlot=$('.side-slot'),endSlot=$('.hub-slot')
const kitView=$('.kit-view'),kitSlot=$('.kit-slot'),bodySection=$('#body')
let rig=[],lastOffset
function moveCamera(offset){
 if(lastOffset===offset)return
 lastOffset=offset
 const [bounds,side,end,box,target]=rig.map(r=>({...r,top:r.top-offset,bottom:r.bottom-offset}))
 const h=innerHeight,live=bounds.bottom>0&&bounds.top<h
 travel.classList.toggle('running',live)
 if(!live)return
 const boundary=geometry[2].top-offset
 const smooth=v=>clamp(v)**2*(3-2*clamp(v))
 const t=clamp(1-boundary/h),k=smooth(t)
 const x0=side.left+side.width*(.5-1.471/5.28)
 const y0=side.top+side.height/2+side.width*(.68-.354)/5.28
 const x1=end.left+end.width/2,y1=end.top+end.height/2
 const d0=side.width*.72/5.28,d1=end.width
 let d=d0*Math.pow(d1/d0,k)
 let x=x0+(x1-x0)*k
 let y=y0+t*h+((y1-(1-t)*h)-(y0+t*h))*k
 function position(el,atX,atY,scale){
  el.style.transform='translate3d('+(atX-bounds.left)+'px,'+(atY-bounds.top)+'px,0) scale('+scale+')'
 }
 const reduced=motion.matches
 // Pull back along the moving axle before the three-quarter shot takes over.
 const u=reduced?0:clamp(1-box.top/h),turn=smooth(u)
 const leave=reduced?0:clamp((h-box.bottom)/h)
 const axleX=target.width*.60,axleY=target.height*.586
 const size=target.height*.35
 if(u>0){
  x+=(target.left+axleX-x)*turn
  y+=u*h+(target.top+axleY-Math.max(0,box.top)-y-u*h)*turn
  d*=Math.pow(size/d,turn)
 }
 const showKit=reduced?1:smooth((u-.34)/.34)

 const kitScale=reduced?1:Math.min(2.6,d/size)*(1+leave*(compact.matches?0:.46))
 kitView.style.width=target.width+'px'
 position(kitView,reduced?target.left:x-axleX*kitScale,
          reduced?target.top:y-axleY*kitScale+leave*(compact.matches?0:.09)*h,kitScale)
 kitView.style.opacity=showKit*clamp(1.35-leave*1.62)
 kitView.style.visibility=showKit?'visible':'hidden'
 travel.classList.toggle('departing',u>.31)
 travel.classList.toggle('at-body',reduced||u>.84)
 travel.style.setProperty('--kit-copy',reduced?1:smooth((u-(compact.matches ? .82:.74))/(compact.matches ? .16:.23)))
 position(sideView,reduced?x0:x,reduced?y0:y,reduced?1:d/d0)
 position(closeView,reduced?x1:x,reduced?y1:y,reduced?1:d/d1)
 position(hub,reduced?x1:x,reduced?y1:y,reduced?1:d/d1)
 hub.style.opacity=1-smooth((u-.22)/.23)
 const fade=smooth((t-.43)/.34)
 sideView.style.opacity=reduced?1:1-fade
 closeView.style.opacity=reduced?1:fade*(1-smooth((u-.22)/.23))
 travel.classList.toggle('approaching',!reduced&&t>.38)
 travel.classList.toggle('arrived',reduced||t>.59)
 travel.style.setProperty('--opening',reduced?1:1-smooth((t-.06)/.3))
 travel.style.setProperty('--arrival',reduced?1:smooth((t-.59)/.32)*(1-smooth((u-.04)/.29)))
}
// Inclusive sample numbers. Original Cycles stills are mapped through multiplier().
const sequence = [
 [['01-night',2,240]],
 [['02-side',480,720]],
 [['03-wheel',360,600]],
 [['04-hood',360,600]],
 [['05-bay',600,712],['05-cabin',712,840]],
 [['06-glass',840,924],['06-front',924,1080]],
 [['07-pass',1080,1248]]
]
const multiplier=dir=>dir==='02-side'?4:2
const split=[0,0,0,0,.5,.385,0]
const stage=document.createElement('div')
stage.className='route'
stage.hidden=true
stage.setAttribute('aria-hidden','true')
const screenFrame=document.createElement('canvas')
screenFrame.width=1920
screenFrame.height=1080
const ctx=screenFrame.getContext('2d',{alpha:false})
const film=document.createElement('div')
film.className='film'
const sides=document.createElement('div')
sides.className='film-sides'
const metal=new Image()
metal.className='film-metal'
metal.alt=''
function preloadMetal(){if(!metal.hasAttribute('src'))metal.src='assets/shade.png'}
film.append(screenFrame,metal,sides)
stage.append(film)
document.querySelector('.scroll-track').after(stage)

const cache=new Map(),loading=new Set(),failed=new Map()
const frameKey=(dir,n)=>dir+'/'+String(n).padStart(4,'0')
const warm=new Map()
let goal=null,painted='',work=[],clearTimer=0
// Each clip contains the same composition and frame numbers as its Full HD stills.
const shots=sequence.flat()
const clips=new Map()

// Single-track H.264 exports from encode-scrub.ps1: one mdat, no B frames.
// The build verifies those constraints. Keep compressed neighbours, decode only the active shot.
function unpack(buffer,count){
 const b=new Uint8Array(buffer),v=new DataView(buffer),u=p=>v.getUint32(p)
 function box(name){
  const tag=[...name].reduce((a,c)=>a*256+c.charCodeAt(0),0)
  for(let i=4;i<b.length-4;i++)if(u(i)===tag)return i+4
  throw Error(name)
 }
 const av=box('avcC'),description=b.subarray(av,av+u(av-8)-8)
 const codec='avc1.'+[...description.slice(1,4)].map(x=>x.toString(16).padStart(2,'0')).join('')
 const sz=box('stsz'),sync=box('stss')
 if(u(sz+8)!==count||u(sz+4))throw Error('sample count')
 const keys=Array.from({length:u(sync+4)},(_,i)=>u(sync+8+4*i)-1)
 let pos=box('mdat')
 const samples=Array.from({length:count},(_,i)=>b.subarray(pos,pos+=u(sz+12+i*4)))
 return {config:{codec,description,optimizeForLatency:true},keys,samples}
}
let stream=null,preparedKey=null,decoderStalls=0
function releaseStream(){
 if(!stream)return
 const {decoder,frames}=stream
 stream=null
 if(decoder.state!=='closed')decoder.close()
 for(const f of frames.values())f.close()
}
function startStream(entry){
 releaseStream()
 const frames=new Map(),waiting=new Set()
 const fail=()=>{
  if(stream?.decoder!==decoder)return
  releaseStream()
  entry.data=null
  fallbackVideo(entry)
  queue()
 }
 const decoder=new VideoDecoder({error:fail,output:f=>{
  if(stream?.decoder!==decoder){f.close();return}
  const i=f.timestamp
  waiting.delete(i)
  frames.get(i)?.close()
  frames.set(i,f)
  if(i===0&&!goal&&stage.hidden&&deck.state==='idle'&&entry.dir===sequence[deck.index]?.[0][0]){
   ctx.drawImage(f,0,0,1920,1080)
   preparedKey=frameKey(entry.dir,entry.start)
  }
  if(goal?.dir===entry.dir)queue()
 }})
 stream={decoder,entry,frames,waiting,direction:1,last:-1,next:-1}
 try{decoder.configure(entry.data.config)}catch{fail()}
}
function scrub(entry,n){
 if(stream?.entry!==entry)startStream(entry)
 if(!stream)return
 const s=stream,{decoder,frames,waiting}=s,{keys,samples,config}=entry.data
 const i=n-entry.start
 if(s.last<0&&i>samples.length/2)s.direction=-1
 if(s.last>=0&&s.last!==i)s.direction=Math.sign(i-s.last)
 s.last=i
 const dir=s.direction
 // Leave room in the hardware decoder surface pool for the compositor.
 const span=compact.matches?7:8
 for(const [k,f] of frames){
  const d=(k-i)*dir
  if(d< -1||d>span-3){frames.delete(k);f.close()}
 }
 let best=-1,gap=painted?Math.abs(Number(painted.slice(-4))-n):Infinity
 for(const k of frames.keys()){
  if(Math.abs(k-i)<gap){best=k;gap=Math.abs(k-i)}
 }
 if(goal&&best>=0)paintFrame(frames.get(best),entry.start+best)
 let want=i
 while(want>=0&&want<samples.length&&(frames.has(want)||waiting.has(want)))want+=dir
 if(want<0||want>=samples.length||Math.abs(want-i)>span-3)return
 const key=keys.findLast(k=>k<=want)
 if(waiting.size&&Math.abs(i-s.next)>span+5&&!waiting.has(i)){
  decoder.reset();decoder.configure(config);waiting.clear();s.next=-1
 }
 if(waiting.size+frames.size>=8)return
 const first=s.next>=key&&s.next<=want?s.next:key
 const last=Math.min(first+7-waiting.size-frames.size,dir<0?want:Math.min(samples.length-1,i+span-3,want+4))
 for(let k=first;k<=last;k++){
  decoder.decode(new EncodedVideoChunk({type:keys.includes(k)?'key':'delta',timestamp:k,data:samples[k]}))
  waiting.add(k);s.next=k+1
 }
}
let neighbourReady=Promise.resolve(),staged='',preloadTicket=0
const fromDisk=location.protocol==='file:'
function slowConnection(){return !fromDisk&&(decoderStalls>=3||heroLite()||!window.VideoDecoder)}
function dispose(entry){
 entry.abort.abort()
 if(stream?.entry===entry)releaseStream()
 if(entry.video){entry.video.pause();entry.video.removeAttribute('src');entry.video.load();entry.video.remove()}
 clips.delete(entry.dir)
}
function fallbackVideo(entry,rev=deck.direction<0,hd=fromDisk){
 if(entry.abort.signal.aborted||entry.video)return
 if(stream?.entry===entry)releaseStream()
 entry.data=null
 entry.lateSince=0
 entry.hd=hd
 const video=entry.video=document.createElement('video')
 entry.reverse=rev
 video.playsInline=true;video.muted=true;video.preload='auto'
 // Keep native decoders attached. Chromium may suspend presentation of
 // detached media after a few seconds, even while its clock is advancing.
 video.setAttribute('aria-hidden','true')
 video.tabIndex=-1
 video.style.cssText='position:fixed;top:0;left:0;width:2px;height:2px;pointer-events:none;z-index:1;opacity:.001'
 document.body.append(video)
 // Native presentation timestamps, in seconds. currentTime alone can advance
 // without presenting a new image. Lite files contain every other source frame.
 entry.pts=0
 if(video.requestVideoFrameCallback){
  const presented=(_,m)=>{
   if(entry.abort.signal.aborted||entry.blocked||entry.video!==video)return
   entry.pts=m.mediaTime
   if(goal?.dir===entry.dir)queue()
   video.requestVideoFrameCallback(presented)
  }
  video.requestVideoFrameCallback(presented)
 }
 video.onloadeddata=()=>{if(goal?.dir===entry.dir)queue()}
 video.onerror=()=>{if(goal?.dir===entry.dir)queue()}
 video.src=(hd?'assets/hd/':'assets/lite/')+entry.dir+(rev?'-r':'')+'.mp4'
}
function playNative(entry,leg){
 const v=entry.video
 if(!v||v.readyState<2||goal?.dir!==entry.dir)return
 const cut=split[leg],share=cut?(sequence[leg][0][0]===entry.dir?cut:1-cut):1
 if(!Number.isFinite(v.duration)||v.duration<=0)return
 const len=entry.end-entry.start
 const target=entry.reverse?entry.end-goal.n:goal.n-entry.start
 const seconds=len/60
 // Align once when recovering in the middle. Never seek on each tick.
 if(!entry.aligned){
  entry.aligned=true
  if(target>3){v.currentTime=target/60;return}
 }
 if(v.seeking)return
 const elapsed=v.requestVideoFrameCallback?entry.pts:v.currentTime
 const offset=v.ended?len:Math.min(len,entry.hd?Math.round(elapsed*60):2*Math.round(elapsed*30))
 const n=entry.reverse?entry.end-offset:entry.start+offset
 if(!painted||(n-Number(painted.slice(-4)))*deck.direction>0)paintFrame(v,n)
 if((target<=0&&!(leg===0&&!entry.reverse&&deck.progress>=.018))||v.ended||document.hidden)return
 if(offset>target+3){v.pause();return}
 const rate=seconds/(deck.durations[leg]*.001*(leg===0?.8215:.685)*share)
 // Avoid racing past the opening while the compositor wakes up.
 const waking=!!v.requestVideoFrameCallback&&!entry.pts&&target<8
 const speed=waking?(v.currentTime>.032?.125:.85):Math.max(.4,Math.min(4,rate*(1+(target-offset)*.055)))
 if(Math.abs(speed-v.playbackRate)>.05)v.playbackRate=speed
 if(v.paused&&!entry.pendingPlay){
  entry.pendingPlay=true
  v.play().catch(()=>{if(entry.video===v)entry.blocked=true}).finally(()=>{if(entry.video===v)entry.pendingPlay=false})
 }
}
async function bytes(entry,part){
 const r=await fetch('assets/joined/'+entry.dir+'.'+part,{signal:entry.abort.signal,priority:part==='head'?'low':'high'})
 if(!r.ok)throw Error('Missing clip')
 return new Uint8Array(await r.arrayBuffer())
}
function prepareClip(shot,preview=false,reverse=deck.direction<0){
 if(!shot||motion.matches||document.hidden)return null
 const [dir,start,end]=shot
 let e=clips.get(dir)
 if(e?.video&&(e.reverse!==reverse||e.used&&goal?.dir!==dir)){dispose(e);e=null}
 if(!e){
  e={dir,start,end,abort:new AbortController()}
  clips.set(dir,e)
  if(fromDisk||slowConnection())fallbackVideo(e,reverse)
  else e.head=bytes(e,'head').then(data=>{
   if(e.abort.signal.aborted||e.video)return
   const info=unpack(data.buffer,end-start+1)
   info.samples.length=24
   e.data=info
   if(goal?.dir===dir)queue()
   return data
  }).catch(()=>fallbackVideo(e))
 }else{clips.delete(dir);clips.set(dir,e)}
 if(clips.size>3)dispose(clips.values().next().value)
 if(!preview&&!e.full&&!e.video){
  e.full=e.head.then(async head=>{
   if(!head||e.abort.signal.aborted)return
   const tail=await bytes(e,'tail')
   const data=new Uint8Array(head.length+tail.length)
   data.set(head);data.set(tail,head.length)
   if(e.abort.signal.aborted||e.video)return
   e.data=unpack(data.buffer,end-start+1)
   if(goal?.dir===dir)queue()
  }).catch(()=>{if(stream?.entry===e)releaseStream();fallbackVideo(e)})
 }
 return e
}
function stageNext(index){
 if(index===staged||motion.matches||document.hidden)return
 staged=index
 const ticket=++preloadTicket
 const shot=sequence[index]?.[0]
 if(index===1||index===2||index===3)preloadMetal()
 if(!fromDisk&&(!shot||navigator.connection?.saveData))return
 neighbourReady=(async()=>{
  if(index===0)await $('.night img').decode().catch(()=>{})
  await new Promise(resolve=>setTimeout(resolve,130))
  if(ticket!==preloadTicket||deck.state!=='idle'||document.hidden)return
  if(fromDisk){
   // A file URL cannot fetch byte ranges via JS. Let the browser preload
   // the actual MP4 and decode the first frame in each direction instead.
   const back=sequence[index-1]?.at(-1)
   if(shot)prepareClip(shot,true,false)
   if(back)prepareClip(back,true,true)
   return
  }
  prime(shot)
  if(slowConnection()){prepareClip(shot,true,false);return}
  const e=prepareClip(shot,true)
  await e?.head
  if(e?.data&&ticket===preloadTicket&&!goal&&deck.state==='idle'&&!document.hidden&&!motion.matches){
   try{scrub(e,e.start)}catch{fallbackVideo(e)}
  }
 })()
}
function paintFrame(source,n){
 const key=frameKey(goal.dir,n)
 if(painted===key)return
 if(painted&&deck.direction*(n-Number(painted.slice(-4)))<0)return
 if(preparedKey!==key)ctx.drawImage(source,0,0,1920,1080)
 preparedKey=null
 painted=key
 const media=clips.get(goal.dir)
 if(media)media.lateSince=0
 stage.hidden=false
 if(!document.body.classList.contains('travelling')&&lastView!==null){lastView=null;queue()}
}
function drawLatest(){
 if(!goal)return
 const {dir,n}=goal
 let best=cache.get(frameKey(dir,n)),at=n
 let gap=painted?Math.abs(Number(painted.slice(-4))-n):Infinity
 if(!best){
  for(const [key,image] of cache){
   if(!key.startsWith(dir+'/'))continue
   const frame=Number(key.slice(-4))
   if(Math.abs(frame-n)<gap){at=frame;best=image;gap=Math.abs(frame-n)}
  }
 }
 if(best)paintFrame(best,at)
}
// WebP fallbacks retain original frame numbering.
function stillURL(key){
 const dir=key.split('/')[0],source=frameKey(dir,Number(key.slice(-4))/multiplier(dir))
 return 'assets/joined/'+source+'.webp'
}
function pump(){
 while(loading.size<3&&work.length){
  const key=work.shift()
  if(cache.has(key)||loading.has(key)||failed.get(key)>Date.now())continue
  loading.add(key)
  const image=new Image()
  image.decoding='async'
  image.src=stillURL(key)
  image.decode().then(()=>{
   if(!goal||!key.startsWith(goal.dir+'/')||clips.get(goal.dir)?.data)return
   cache.set(key,image)
   const limit=compact.matches?4:6
   while(cache.size>limit){
    let victim,max=-1
    for(const k of cache.keys()){
     const d=k.startsWith(goal.dir+'/')?Math.abs(Number(k.slice(-4))-goal.n):Infinity
     if(d>max){victim=k;max=d}
    }
    cache.delete(victim)
   }
   queue()
  }).catch(()=>{
   failed.set(key,Date.now()+5000)

  }).finally(()=>{loading.delete(key);pump()})
 }
}
function prime([dir,start,end],backward=false){
 const key=frameKey(dir,backward?end:start)
 if(cache.has(key)||loading.has(key)||warm.has(key))return
 const image=new Image()
 image.decoding='async'
 image.fetchPriority='low'
 warm.set(key,image)
 if(warm.size>2)warm.delete(warm.keys().next().value)
 image.src=stillURL(key)
 image.decode().catch(()=>warm.delete(key))
}
function requestFrame(leg,shot,n){
 const [dir,start,end]=shot
 const entering=goal?.dir!==dir
 if(goal?.dir!==dir){
  clips.get(goal?.dir)?.video?.pause()
  if(stream?.entry.dir!==dir)releaseStream()
  painted='';cache.clear();work=[]
  clearTimeout(clearTimer)
  for(const [key,img] of warm)if(key===frameKey(dir,n)&&img.naturalWidth){
   cache.set(key,img);warm.delete(key)
  }
 }
 goal={dir,n,leg}
 const entry=prepareClip(shot)
 if(!entry)return
 entry.used=true
 if(entering)entry.lateSince=0
 // Network wait is not a decoder stall. Start the deadline only after that
 // sample has arrived (including the first request beyond the preview).
 const available=!!entry.data&&n-start<entry.data.samples.length
 if(entry.available!==available){entry.available=available;entry.lateSince=0}
 if(!painted&&!available&&!(entry.video?.readyState>=2)&&cache.has(frameKey(dir,n)))drawLatest()
 if(available){
  work=[]
  try{scrub(entry,n)}catch{fallbackVideo(entry)}
 }
 if(entry.video&&!entry.video.error&&!entry.blocked)playNative(entry,leg)
 // A previous draw proves neither current availability nor decoder health.
 const lag=painted?deck.direction*(n-Number(painted.slice(-4))):Infinity
 const now=performance.now()
 if(lag<=0||document.hidden)entry.lateSince=0
 else if(!entry.lateSince)entry.lateSince=now
 const late=entry.lateSince?now-entry.lateSince:0
 if(!entry.video&&late>(available?215:1600)){
  if(available)decoderStalls++
  fallbackVideo(entry)
  return
 }
 const video=entry.video
 if(video&&late>1800&&!entry.blocked){video.pause();entry.blocked=true}
 if(entry.hd&&(video?.error||entry.blocked)){
  video.pause()
  video.onerror=video.onloadeddata=null
  video.removeAttribute('src');video.load();video.remove()
  entry.video=null
  entry.blocked=entry.aligned=entry.pendingPlay=false
  fallbackVideo(entry,entry.reverse,false)
  return
 }
 if(video?.error||entry.blocked){
  // Sparse emergency stills. The last interval may be shorter than a stride.
  const step=multiplier(dir)*3
  const base=start+step*Math.floor((n-start)/step)
  const next=Math.min(end,base+step)
  const target=deck.direction>0?(n-base<next-n?base:next):(n-base<=next-n?base:next)
  work=[target,target+deck.direction*step,target+deck.direction*step*2]
    .filter(k=>k>=start&&k<=end&&(k===end||(k-start)%step===0))
    .map(k=>frameKey(dir,k))
  pump()
  drawLatest()
 }else if(!painted){
  work=[frameKey(dir,deck.direction>0?start:end)]
  pump()
  drawLatest()
 }
}
// Cap the distance between the camera clock and the last delivered image.
// While held, update() continues servicing the same goal on every frame.
function starved(media){
 if(!painted)return true
 const gap=deck.direction*(goal.n-Number(painted.slice(-4)))
 const sparse=media.blocked||media.video?.error
 if(sparse)return gap>multiplier(goal.dir)*1.5
 if(media.video&&gap>0&&media.video.readyState<2)return true
 if(goal.n===media.start||goal.n===media.end)return gap>0
 return gap>2
}
// Calculate endpoint boxes in resting section coordinates, even on a deep link.
// Every stop uses one matte in source coordinates, shared by the static
// container and its two neighbouring shots. Only recompute on layout changes.
let mattes=[],frameWidth=0
// One 2048 x 1 alpha ramp per distinct axis. Cache both polarities for
// resting images and film. No per-frame readbacks, filters or rasterisation.
const strips=new Map()
function alphaStrip(range,vertical,inverse){
 const key=[...range,vertical,inverse].join(',')
 if(strips.has(key))return strips.get(key).url
 const [a,b,c,d]=range
 const strip=document.createElement('canvas'),len=2048
 strip.width=vertical?1:len
 strip.height=vertical?len:1
 const ctx=strip.getContext('2d')
 const image=ctx.createImageData(strip.width,strip.height)
 for(let i=0;i<len;i++){
  const p=100*(i+.5)/len
  const t=clamp(p<b?(p-a)/(b-a):p>c?(d-p)/(d-c):1)
  const opacity=t*t*(3-2*t)
  image.data[4*i+3]=Math.round(255*(inverse?1-opacity:opacity))
 }
 ctx.putImageData(image,0,0)
 const imageSource=new Image()
 imageSource.src=strip.toDataURL()
 imageSource.decode().catch(()=>{})
 const url='url("'+imageSource.src+'")'
 strips.set(key,{url,imageSource})
 return url
}
function measureMattes(){
 // Transforms also affect getBoundingClientRect during a resize.
 frameWidth=parseFloat(getComputedStyle(film).width)
 const aspect=innerWidth/innerHeight
 const narrow=frameWidth*9/16<innerHeight*1.04

 const night=compact.matches&&!(innerHeight<=560&&innerWidth>620&&aspect>1)
 const stops=[
  [$('.night'),night?[0,14,100,100]:[10,54,100,100],night?[.6,22,77,99.4]:[.5,26,71,99.5]],
  [$('.profile'),[.35,3.8,97.6,99.65],[.5,20,78,99.5]],
  [$('.close-view img'),[7,22,55,72],aspect<1?[12,18,83,94]:[1,17,83,99]],
  [car,[18.95,29,86,94.69],[2.8,17,77,94]],
  [$('.motor'),[.5,13,87,99.5],[.6,17,79,99.4]],
  [$('.seats'),[.5,12,88,99.5],[.5,10,81,99.5]],
  [$('.front'),[.5,19,81,99.5],[.6,14,82,99.4]]
 ]
 function matte(x,y,inverse){
  const gradients=[]
  for(const [range,axis] of [[x,'right'],[y,'bottom']]){
   if(!range)continue
   gradients.push(alphaStrip(range,axis==='bottom',inverse))
  }
  return gradients.join(',')||'none'
 }
 mattes=stops.map(([node,x,y])=>{
  styleValue(node,'mask-image',matte(x,y,false))
  return matte(x,y,true)
 })
 // Protect the edge before a shrinking shot exposes its bounds.
 styleValue(film,'--vertical',matte(null,narrow?[.8,16,79,99.2]:[.8,12,81,99.2],true))
 styleValue(film,'--horizontal',matte([.6,8,92,99.4],null,true))
 film.removeAttribute('data-edge')
}

function measureRig(origin){
 measureMattes()
 lastOffset=null
 rig=[travel,startSlot,endSlot,bodySection,kitSlot].map(el=>{
  const r=el.getBoundingClientRect()
  return {left:r.left,width:r.width,height:r.height,top:r.top-origin,bottom:r.bottom-origin}
 })
 const elements=[$('.night'),startSlot,endSlot,kitSlot,$('.motor'),$('.seats'),$('.front')]
 anchors=elements.map((el,i)=>{
  let left=0,top=0,width=el.offsetWidth,height=el.offsetHeight
  for(let parent=el;parent&&parent!==sections[i];parent=parent.offsetParent){
   left+=parent.offsetLeft;top+=parent.offsetTop
  }
  if(i===0){
   // During a flight the scene may be transformed, so use its layout box.
   const style=getComputedStyle(el)
   width=parseFloat(style.width)
   height=width*9/16
   left=innerWidth-width
   top=parseFloat(style.top)-height/2
  }
  // The actual CSS boxes retain subpixels lost in offsetLeft/offsetWidth.
  if(i>0&&i<=3){
   const b=el.getBoundingClientRect()
   const section=sections[i].getBoundingClientRect()
   const style=getComputedStyle(el)
   width=parseFloat(style.width);height=parseFloat(style.height)
   left=b.left;top=b.top-section.top
  }
  if(i===2){left-=width*.5;top-=width*.2378472;width*=2.5;height=width*9/16}
  if(i===3){left-=width*.25;top-=height*.03;width*=1.32;height=width*9/16}
  
  return {left,top,width,height}
 })
}
function styleValue(el,name,value){
 const str=String(value)
 if(el.style.getPropertyValue(name)!==str)el.style.setProperty(name,str)
}
// Ease velocity only at the two ends. Retain the timing and position of both internal cuts.
function ramp(x){
 const edge=.095
 const end=Math.min(x,1-x)
 if(end>=edge)return x
 const v=end/edge
 const eased=edge*v*v*(2-v)
 return x<.5?eased:1-eased
}
// The factory rim has five identical pairs of spokes. Settle on the nearest pair
// while the return-to-stock layers are visible, before the dissolve begins.
function settleRim(){
 const spins=all('.hub .spin')
 const running=spins[0]?.getAnimations().find(a=>a.animationName==='spin')
 const angle=-360*(running?.effect.getComputedTiming().progress||0)
 const aligned=72*Math.round(angle/72)
 for(const layer of spins){
  const correction=layer.animate([{transform:'rotate('+angle+'deg)'},{transform:'rotate('+aligned+'deg)'}],
    {duration:255,easing:'ease-in-out',fill:'forwards'})
  correction.onfinish=()=>{if(deck.index!==2||deck.state==='idle')correction.cancel()}
  deck.settling.push(correction)
 }
}
function landingImages(i){
 return [
  ()=>[$('.night img')],
  ()=>[factory,...all('.small-wheel img')],
  ()=>[$('.close-view img'),$('.brake-disc img'),$('.caliper'),$('.rubber img'),$('.spokes img')],
  ()=>[$('.kit-car > img')],
  ()=>[$('.motor img')],
  ()=>[cabin.querySelector('img[src$="/cabin-0.webp"]')||cabin.lastElementChild],
  ()=>[$('.front img')],
  ()=>[]
 ][i]()
}
function prepareLanding(to){
 const task={ready:false,images:landingImages(to)}
 Promise.all(task.images.map(async img=>{
  if(!img)throw Error('Missing visual for section '+to)
  if(img.loading==='lazy')img.loading='eager'
  try{await img.decode()}catch{
   if(img.naturalWidth)return
   // The aligned end frame is also the fallback for a missing standalone photo.
   if([0,3,4,5,6].includes(to)){
    const [dir,start,end]=to?sequence[to-1].at(-1):sequence[0][0]
    img.src=stillURL(frameKey(dir,to?end:start))
    await img.decode()
   }else throw Error('Image failed: '+img.src)
  }
 })).then(()=>{
  requestAnimationFrame(()=>{task.ready=true;queue()})
 }).catch(error=>{
  console.warn(error)
  task.ready=true
  queue()
 })
 return task
}
// The moving part ends at .8425. Keep the opaque canvas above the
// parked controls until the camera is stationary, in either direction.
// The underpass has its own earlier fade to the FAQ.
function filmOnly(leg,p){
 if(leg<0||stage.hidden||motion.matches)return false
 return p>(leg===0?.056:.15)&&p<(leg===6?.72:.85)
}
function travelMovie(leg,progress){
 const active=!motion.matches&&leg>=0&&(deck.direction<0?progress>(leg===0?.006:.07):progress<.93)
 document.body.classList.toggle('travelling',active&&filmOnly(leg,progress))
 if(!active){
  if(goal){
   clips.get(goal?.dir)?.video?.pause();releaseStream()
   goal=null;painted='';work=[];stage.hidden=true
   clearTimer=setTimeout(()=>cache.clear(),1800)
  }
  return
 }
 const smooth=x=>clamp(x)**2*(3-2*clamp(x))
 const edge=Math.min(progress,1-progress)
 const fade=Math.min(.065,180/deck.durations[leg])
 // Night footage already eases into motion. Start on the moving loop,
 // leaving the existing end interval for the profile and configurator.
 const raw=leg===0?clamp((progress-.021)/.8215):clamp((progress-.1575)/.685)
 const travel=leg===0&&raw<.5?raw:ramp(raw)
 const cut=split[leg],second=cut&&travel>=cut?1:0
 if(cut&&Math.abs(travel-cut)<.22){
  const next=sequence[leg][second?0:1]
  prime(next,!!second)
  if(second===(deck.direction<0?1:0))prepareClip(next)
 }
 const shot=sequence[leg][second]
 const local=cut?(second?clamp((travel-cut)/(1-cut)):clamp(travel/cut)):travel
 const frame=Math.round(shot[1]+(shot[2]-shot[1])*local)
 const slot=progress<.5?leg:leg+1
 const night=leg===0&&slot===0
 const blend=1-smooth(night?(progress-.054)/.3085:(edge-.1575)/.205)
 styleValue(metal,'opacity',slot===2?1-smooth((edge-.1575)/.032):0)
 const w=innerWidth,h=innerHeight,full=frameWidth
 let scale=1,dx=0,dy=0
 if(blend&&slot<anchors.length){
  const r=anchors[slot]
  const y=r.top+r.height/2-(slot===deck.index?deck.origin:deck.landing)
  scale+=(r.width/full-1)*blend
  dx=(r.left+r.width/2-w/2)*blend
  dy=(y-h/2)*blend
 }
 // The city extends to the viewport edges even on wide displays.
 if(leg===0&&full<w)scale+=((w+4)/full-1)*(1-blend)
 if(leg===4)scale*=1+.34*(second?1-smooth(local/.082):smooth((local-.52)/.36))
 styleValue(film,'transform','translate3d('+dx+'px,'+dy+'px,0) scale('+scale+')')
 // Static gradients live on a separate compositor layer, never on a decoded frame.
 const edgeId=blend?String(slot):''
 if(film.dataset.edge!==edgeId){
  film.dataset.edge=edgeId
  styleValue(film,'--stop',blend&&mattes[slot]||'none')
 }
 // Fully cover a shrinking edge before retiring the previous gradient.
 // The night shot reaches both sides, even on a portrait screen.
 const moving=1-smooth((blend-.48)/.52)
 styleValue(film,'--edge',slot===0&&full*9/16>=h?smooth(blend):smooth(blend/.48))
 styleValue(film,'--moving',leg===0&&full*9/16>=h?moving*smooth((progress-.32)/.22):moving)
 styleValue(sides,'opacity',leg===0?moving*smooth((progress-.42)/.19):moving)
 let opacity=smooth((edge-.07)/fade)
 if(night){
  opacity=smooth((progress-(deck.direction>0?.024:.007))/(deck.direction>0?.024:.033))
  if(deck.direction<0&&heroPlaying&&heroFrames===deck.heroBase&&!heroAwaitGesture)opacity=1
 }
 styleValue(stage,'opacity',opacity)
 // The underpass gives way to the FAQ as the car clears the lens.
 if(leg===6&&progress>.72)styleValue(stage,'opacity',1-smooth((progress-.72)/.115))
 requestFrame(leg,shot,frame)
}

const story=$('main')
const track=$('.scroll-track')
let geometryVersion=0,anchors=[],geometry=[],lastY,lastView
const footer=$('footer')
history.scrollRestoration='manual'
const sectionForHash=hash=>sections.findIndex(el=>'#'+el.id===hash)
const deck={
 state:'idle',settling:[],index:Math.max(0,sectionForHash(location.hash)),leg:-1,
 direction:1,started:0,progress:0,hiddenAt:0,
 // Total wall time, including the two stationary dissolves.
 durations:[3350,3100,3250,3550,3500,3400,2850],
 read(i){return Math.max(0,geometry[i].bottom-geometry[i].top-innerHeight)},
 layout(y){
  const atRest=this.leg<0
  const read=atRest?this.read(this.index):0
  track.style.height=innerHeight+read+'px'
  footer.hidden=!atRest||this.index!==sections.length-1
  if(y!==undefined)scrollTo({top:y,behavior:'instant'})
 },
 go(to,explicit=false,historyEvent=false){
  if(!sections[to])return
  if(this.state!=='idle'&&!explicit)return
  if(!historyEvent&&sectionForHash(location.hash)!==to){
   history.pushState(null,'','#'+sections[to].id)
  }
  if(this.state!=='idle'){
   this.nextRequest=to===this.to?null:{to,explicit}
   return
  }
  const delta=to-this.index
  if(!delta){if(explicit)scrollTo({top:0,behavior:'instant'});return}
  staged='';preloadTicket++
  this.to=to
  this.direction=Math.sign(delta)
  this.origin=scrollY
  this.landing=delta<0&&!explicit?this.read(to):0
  this.state='playing'
  this.leg=Math.min(this.index,to)
  this.progress=delta<0?1:0
  this.waited=this.clock=0;this.started=this.lastTick=performance.now()
  this.hiddenAt=0
  if(motion.matches||Math.abs(delta)>1){
   this.leg=-1
   // Non-adjacent navigation skips intervening stops.
   const jump=()=>{this.finish();update()}
   if(!motion.matches&&document.startViewTransition){
    const transition=document.startViewTransition(jump)
    transition.finished.finally(()=>this.unlock())
   }else{jump();this.unlock()}
   return
  }
  if(this.leg===1||this.leg===2)preloadMetal()
  if(to===0&&heroMode==='idle'&&!paused){
   heroVideo.preload='auto'
   heroMode=heroLite()?'720p':'1080p'
   heroVideo.src=heroMode==='720p'?'assets/drive-lite.mp4':'assets/drive.mp4'
  }
  this.visual=prepareLanding(to)
  this.heroBase=heroFrames
  if(to===0&&heroVideo.readyState>=1&&!paused){
   // Align once under the opaque travel layer, never seek during playback.
   heroVideo.currentTime=0
  }
  if(this.index===2)settleRim()
  document.body.classList.add('in-flight')
  this.layout(0)
  const shots=sequence[this.leg]
  const shot=delta>0?shots[0]:shots.at(-1)
  prime(shot,delta<0)
  prepareClip(shot)
  prime(delta>0?shots.at(-1):shots[0],delta>0)
  queue()
 },
 finish(){
  this.state='finishing'
  this.index=this.to
  this.leg=-1
  this.layout(Math.min(this.landing,this.read(this.index)))
  lastView=null
 },
 unlock(){
  this.state='idle'
  for(const adjustment of this.settling.splice(0))adjustment.cancel()
  document.body.classList.remove('in-flight')
  this.visual=null
  this.leg=-1
  for(const [i,s] of sections.entries())s.inert=i!==this.index
  const next=this.nextRequest
  this.nextRequest=null
  lastView=null
  if(next)queueMicrotask(()=>this.go(next.to,next.explicit,true))
  queue()
 },
 sample(){
  let position=geometry[this.index].top+Math.min(scrollY,this.read(this.index))
  if(this.leg>=0){
   const now=this.hiddenAt||performance.now()
   // A GPU stall must not jump over the entire handoff. Only discard time
   // when no frame could be presented for more than six refresh intervals.
   if(now-this.lastTick>100)this.started+=now-this.lastTick-33
   this.lastTick=now
   const elapsed=now-this.started
   const duration=this.durations[this.leg]
   let f=motion.matches?1:clamp(elapsed/duration)
   // Keep the final aligned film frame fully opaque until the still is decoded.
   // Hold a decoded frame, never race past an unavailable chunk.
   const media=clips.get(goal?.dir)
   // A cached poster cannot complete the handoff. Keep the loop playing
   // through the first decoded change, even on a delayed native start.
   const awaitingNight=this.leg===0&&this.direction>0&&this.clock>=duration*.024&&
    goal?.dir==='01-night'&&(!painted||Number(painted.slice(-4))<=2)&&!media?.blocked&&!media?.video?.error
   if(!motion.matches&&media&&(awaitingNight||(f>=.07||this.leg===0)&&starved(media))){
    const dt=Math.max(0,elapsed-this.clock)
    this.waited+=dt
    if(this.waited>14000){
     // All sources unavailable. Return to the visible origin instead of
     // completing a fictitious trip across a frozen frame.
     this.to=this.index
     this.landing=this.origin
     if(!this.nextRequest)history.replaceState(null,'','#'+sections[this.index].id)
     this.finish();this.unlock()
     return this.sample()
    }
    this.started+=dt;f=clamp(this.clock/duration)
   }
   this.clock=now-this.started
   if(this.leg===0&&this.direction<0&&heroPlaying&&!heroAwaitGesture&&heroFrames===this.heroBase&&f>.959&&!motion.matches){
    f=.959
    this.started=now-duration*f
    this.clock=duration*f
   }
   if(!motion.matches&&!this.visual.ready&&f>.846){
    f=.846
    this.started=performance.now()-duration*f
   }
   if(f>=1){
    this.finish()
    position=geometry[this.index].top+Math.min(this.landing,this.read(this.index))
    this.unlock()
   }else{
    // The last dissolve belongs to this gesture, including its inertial tail.
    if(f>=.945)this.state='finishing'
    this.progress=this.direction>0?f:1-f
    const u=clamp((f-.21)/.58)
    const start=geometry[this.index].top+this.origin
    position=start+(geometry[this.to].top+this.landing-start)*u*u*(3-2*u)
    queue()
   }
  }
  if(this.leg<0&&compact.matches){
   const remaining=this.read(this.index)-scrollY
   $('.controller').classList.toggle('reading',remaining>1)
  }else $('.controller').classList.remove('reading')
  if(position!==lastY)story.style.setProperty('--story-y',-position+'px')
  lastY=position
  return {leg:this.leg,progress:this.progress}
 }
}
function measureStory(){
 geometryVersion++
 const origin=story.getBoundingClientRect().top
 geometry=sections.map(el=>{
  const r=el.getBoundingClientRect()
  return {top:r.top-origin,bottom:r.bottom-origin}
 })
 measureRig(origin)
 if(deck.leg>=0){
  deck.origin=Math.min(deck.origin,deck.read(deck.index))
  deck.landing=Math.min(deck.landing,deck.read(deck.to))
 }
 deck.layout()
}
function canRead(dir){
 if(dir<0)return scrollY>1
 const end=deck.read(deck.index)+(footer.hidden?0:footer.offsetHeight)
 return scrollY<end-1
}
function localScroll(target){
 if(!target.closest)return false
 if(target.closest('dialog,[role="dialog"],[data-native-scroll],textarea,select,[contenteditable="true"],header.open'))return true
 for(let el=target;el&&el!==story&&el!==document.body;el=el.parentElement){
  if(el.scrollHeight>el.clientHeight+1&&/^(auto|scroll)$/.test(getComputedStyle(el).overflowY))return true
 }
 return false
}
// Trackpad tails can outlive a whole shot. A quiet interval, a new notch
// or a renewed acceleration after a decaying tail starts another gesture.
let readingGesture=false,lastWheel=-Infinity,previousDelta=0,energy=0,consumed=false
addEventListener('wheel',e=>{
 if($('#booking').open||e.ctrlKey||e.metaKey||e.defaultPrevented||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY)||localScroll(e.target))return
 const now=performance.now(),dir=Math.sign(e.deltaY)
 const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1)
 const gap=now-lastWheel
 const fresh=gap>115||Math.sign(previousDelta)!==dir||
  (Math.abs(delta)>=32&&Math.abs(delta)>Math.abs(previousDelta)*2.5)||
  (gap>48&&Math.abs(delta)>=80&&delta===previousDelta)
 lastWheel=now;previousDelta=delta
 if(fresh){consumed=false;energy=0;readingGesture=false}
 if(deck.state!=='idle'||consumed){
  consumed=true;e.preventDefault();return
 }
 if(readingGesture||canRead(dir)){readingGesture=true;energy=0;return}
 e.preventDefault()
 energy+=Math.abs(delta)
 if(energy>=6){consumed=true;deck.go(deck.index+dir)}
},{passive:false})
let swipe
addEventListener('touchstart',e=>{
 swipe=null
 if(e.touches.length!==1||localScroll(e.target))return
 const p=e.touches[0]
 swipe={x:p.clientX,y:p.clientY,blocked:deck.state!=='idle',up:canRead(-1),down:canRead(1)}
},{passive:true})
addEventListener('touchmove',e=>{
 if(!swipe||e.touches.length!==1)return
 if(swipe.blocked){if(e.cancelable)e.preventDefault();return}
 const p=e.touches[0],dy=swipe.y-p.clientY
 if(Math.abs(dy)<Math.abs(swipe.x-p.clientX)||!dy)return
 if(dy>0?swipe.down:swipe.up)return
 if(e.cancelable)e.preventDefault()
 if(Math.abs(dy)>=32){
  swipe.blocked=true
  deck.go(deck.index+Math.sign(dy))
 }
},{passive:false})
for(const type of ['touchend','touchcancel'])addEventListener(type,()=>{swipe=null},{passive:true})
addEventListener('keydown',e=>{
 if(e.defaultPrevented||e.metaKey||e.altKey||e.ctrlKey||e.target.closest('input,textarea,select,[contenteditable="true"]')||localScroll(e.target))return
 if(e.key===' '&&e.target.closest('button,a,summary'))return
 const dir=({ArrowUp:-1,ArrowDown:1,PageUp:-1,PageDown:1,' ':e.shiftKey?-1:1})[e.key]
 const edge=e.key==='Home'?0:e.key==='End'?sections.length-1:null
 if(!dir&&edge===null)return
 if(deck.state==='idle'&&dir&&canRead(dir))return
 e.preventDefault()
 if(!e.repeat)deck.go(edge??(deck.state==='idle'?deck.index:deck.to)+dir,true)
})
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(!a||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
 if(a.hash==='#booking'){e.preventDefault();openBooking();return}
 const i=sectionForHash(a.hash)
 if(i<0)return
 e.preventDefault()
 deck.go(i,true)
})
function restoreSection(){
 if($('#booking').open)$('#booking').close()
 deck.go(Math.max(0,sectionForHash(location.hash)),true,true)
}
addEventListener('popstate',restoreSection)
addEventListener('hashchange',restoreSection)
document.addEventListener('visibilitychange',()=>{
 if(deck.leg<0)return
 if(document.hidden)deck.hiddenAt=performance.now()
 else if(deck.hiddenAt){deck.started+=performance.now()-deck.hiddenAt;deck.lastTick=performance.now();deck.hiddenAt=0;queue()}
})

function update(){
 const {leg,progress}=deck.sample()
 const view=[lastY,leg,progress,geometryVersion].join('/')
 if(view===lastView){
  if(goal)requestFrame(goal.leg,shots.find(x=>x[0]===goal.dir),goal.n)
  return
 }
 lastView=view
 const offset=lastY
 const boxes=geometry.map(r=>({top:r.top-offset,bottom:r.bottom-offset}))
 let idx=0
 sections.forEach((s,i)=>{
 const r=boxes[i],h=innerHeight
 if(r.top<h*.5)idx=i
 const onscreen=r.bottom>0&&r.top<h
 s.classList.toggle('live',onscreen)
 // Start the reveal as the camera lands, symmetrically in both directions.
 const threshold=motion.matches ? .87 : .24
 const reading=r.top<h*threshold&&r.bottom>h*(1-threshold)
 s.classList.toggle('visible',reading&&(leg<0||(i===leg?progress<.15:progress>(i===7 ? .735 : .85))))
 if(!onscreen||i===7||i===1||i===2||i===3)return
 if(filmOnly(leg,progress))return
 const p=motion.matches?0:r.top>0?r.top/h:Math.min(0,(r.bottom-h)/h)
 if(i===0)s.style.setProperty('--idle',clamp(1+p/.055))
 const z=Math.max(0,-p)
 const scale=i===6?1+z*z*5:1-p*.25
 const scene=s.querySelector('.scene')
 scene.style.transform='perspective(1200px) translate3d('+([9,-2,-9,10,0,9,0][i]*p)+'vw,'+(i===6?-z*z*115:p*-28)+'vh,0) rotateY('+p*([9,-14,18,14,0,-12,0][i])+'deg) scale('+scale+')'
 scene.style.opacity=clamp(1.35-Math.abs(p)*1.62)
 })
 const nightExit=leg===0&&deck.direction>0
 heroVisible=leg<0?idx===0:leg===0&&(nightExit?progress<.055:progress<.054)
 syncHero()
 if(leg===0&&nightExit&&progress<.055){
  const u=clamp(progress/.033)
  alignDrive(u*u*(3-2*u))
 }else if(heroVideo.style.transform)alignDrive(0)
 // The three shared views extend beyond their slots. Isolate stills even when
 // reduced motion bypasses the camera's opacity interpolation.
 const still=leg<0||motion.matches||!filmOnly(leg,progress)?String(idx):''
 if(travel.dataset.still!==still)travel.dataset.still=still
 if(!filmOnly(leg,progress))moveCamera(offset)
 if(leg<0&&deck.state==='idle')stageNext(idx)
 travelMovie(leg,progress)
 const position=leg<0||motion.matches?idx:leg+progress
 $('.track i').style.transform='scaleX('+((position+1)/sections.length)+')'
 const changed=active!==idx
 active=idx;park(idx,leg>=0||deck.state!=='idle',boxes[idx])
 if(!changed&&$('.controller').dataset.section===String(idx))return
 $('.controller').dataset.section=idx
 all('nav a:not(.menu-book)').forEach((a,i)=>{
  a.classList.toggle('current',i+1===active)
  if(i+1===active)a.setAttribute('aria-current','location')
  else a.removeAttribute('aria-current')
 })
 $('.controller b').textContent='0'+(active+1)

 $('.prev').disabled=!active;$('.next').disabled=active===7
 $('.controller').classList.toggle('end',active===7)
}
let pending=false
document.addEventListener("visibilitychange",()=>{if(document.hidden){staged='';preloadTicket++;clips.get(goal?.dir)?.video?.pause();releaseStream()}else{lastView=null;queue()}})
function queue(){if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;update()})}}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue)
const compact=matchMedia('(max-width:900px),(max-aspect-ratio:1/1)')
function controls(){
 const pause=$('#pause')
 if(compact.matches)$('.language').before(pause)
 else $('.controller').prepend(pause)
}
compact.onchange=controls;controls()
paint=colors.length-1
function remeasure(){
 measureStory()

 queue()
}
// A browser's default focus scroll only knows the compact layout inside the sticky window.
let keyboard=false
document.addEventListener('keydown',e=>{if(e.key==='Tab')keyboard=true},true)
document.addEventListener('pointerdown',()=>keyboard=false,true)
story.addEventListener('focusin',event=>{
 if(!keyboard)return
 const el=event.target,section=el.closest('section')
 if(!section)return
 const i=sections.indexOf(section)
 if(i!==deck.index||deck.state!=='idle')return
 const r=el.getBoundingClientRect(),top=$('header').getBoundingClientRect().bottom+8
 if(active===i&&stage.hidden&&r.top>=top&&r.bottom<=innerHeight-8)return
 const local=r.top-section.getBoundingClientRect().top
 const read=Math.max(0,section.offsetHeight-innerHeight)
 const offset=clamp((local-(innerHeight+top-r.height)/2)/Math.max(1,read))*read
 scrollTo({top:offset,behavior:'instant'})
 update()
})
addEventListener('resize',remeasure)
motion.addEventListener('change',remeasure)
const storyObserver=new ResizeObserver(remeasure)
sections.forEach((s,i)=>{storyObserver.observe(s);s.inert=i!==deck.index})
render()
document.fonts.ready.then(remeasure)
