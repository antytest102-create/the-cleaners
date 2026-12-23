const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const simple=matchMedia('(prefers-reduced-motion:reduce), (max-height:560px)')
const header=$('header'),menu=$('#menu')
function expand(on){
 header.classList.toggle('expanded',on)
 menu.setAttribute('aria-expanded',on)
}
menu.onclick=()=>expand(!header.classList.contains('expanded'))
header.addEventListener('click',e=>{if(e.target.closest('a'))expand(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape') expand(false)})
const slides=[
 ['On nettoie.','Vous brillez.',$('#copy p').textContent],
 ['Vos sols,','notre soin.','Carrelage, halls et lieux de passage. Dites-nous ce que vous souhaitez remettre en état.'],
 ['Vos tapis,','en douceur.','Décrivez la matière et les taches de votre tapis pour préparer une intervention adaptée.']
]
let current=0
function change(step){
 current=(current+step+slides.length)%slides.length
 const [a,b,c]=slides[current]
 $('h1').innerHTML=a+'<br><span>'+b+'</span>'
 $('#copy p').textContent=c
 $('#num').textContent='0'+(current+1)
 $('.track div').style.transform='translateX('+100*current+'%)'
 all('.back img').forEach((img,i)=>img.classList.toggle('on',current===i))
 if(!simple.matches)$('#copy').animate([{opacity:0,transform:'translateY(15px)'},{opacity:1,transform:'none'}],{duration:450})
}
$('.next').onclick=()=>change(1)
$('.prev').onclick=()=>change(-1)
let start
$('#accueil').addEventListener('touchstart',e=>start=e.touches[0],{passive:true})
$('#accueil').addEventListener('touchend',e=>{
 const end=e.changedTouches[0],dx=end.clientX-start.clientX
 if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(end.clientY-start.clientY)*2)change(dx<0?1:-1)
})
const articles=all('.story article'),photos=all('.film img'),film=$('.film'),method=$('#methode'),stage=$('.stage')
const clamp=n=>Math.max(0,Math.min(1,n))
let pending=false
function render(){
 pending=false
 header.classList.toggle('solid',scrollY>35)
 if(simple.matches){photos.forEach((img,i)=>img.style.opacity=i?0:1);return}
 photos.forEach(img=>img.style.opacity=1)
 const rect=method.getBoundingClientRect(),height=stage.offsetHeight
 if(scrollY<height*1.4)$('.back').style.setProperty('--par',scrollY*.16+'px')
 if(rect.top>height||rect.bottom<0)return
 const p=clamp(-rect.top/(rect.height-height)),t=clamp((p-.11)/.78)*2
 const arch=50*Math.pow(Math.cos(t*Math.PI/2),2)
 film.style.borderRadius=arch+'% '+arch+'% 0 0 / '+arch+'% '+arch+'% 0 0'
 photos.forEach((img,i)=>{
   img.style.clipPath=i?'circle('+clamp((t-i+.72)/.44)*112+'% at 50% 100%)':'none'
   img.style.transform='scale('+(1.09+.075*(t-i))+') translateY('+(i-t)*2+'%)'
   const delta=i-t
   articles[i].style.opacity=clamp(1.75-Math.abs(delta)*3.4)
   articles[i].style.transform='translateY('+delta*64+'px)'
 })
 $('#scene').textContent='0'+(Math.round(t)+1)+' / 03'
 $('.meter').style.transform='scaleX('+p+')'
}
function queue(){if(!pending){pending=true;requestAnimationFrame(render)}}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);render()
const dialog=$('dialog'),form=$('form'),select=$('select'),rows=all('.rows details')
function quote(i=0){expand(false);select.selectedIndex=i;dialog.showModal()}
rows.forEach((row,i)=>{
 const name=row.querySelector('summary').textContent
 select.add(new Option(name,name))
 const btn=document.createElement('button')
 btn.textContent='Demander un devis ↗'
 btn.onclick=()=>quote(i)
 row.append(btn)
 row.addEventListener('toggle',()=>{
   if(!row.open)return
   rows.forEach(r=>{if(r!==row)r.open=false})
   const image=$('.visual img')
   image.src='assets/'+row.dataset.img+'.webp'
   if(!simple.matches)image.animate([{opacity:.4,scale:1.04},{opacity:1,scale:1}],{duration:480})
 })
})
select.add(new Option('Plusieurs prestations','Plusieurs prestations'))
all('[data-quote]').forEach(b=>b.onclick=()=>quote(current===1?3:current===2?1:5))
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{const r=dialog.getBoundingClientRect();if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close()}
form.onsubmit=e=>{
 e.preventDefault()
 const data=new FormData(form)
 const msg='Bonjour The Cleaners, je souhaite un devis.\nPrestation : '+data.get('service')+'\nQuartier : '+data.get('area').trim()+' (Douala)\n'+data.get('details').trim()
 window.open('https://wa.me/237678995591?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer')
}
