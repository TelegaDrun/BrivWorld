
document.addEventListener('copy',event=>{
  if(!event.target.closest('input,textarea')) event.preventDefault()
})
for(const action of ['dragstart','contextmenu']){
  document.addEventListener(action,event=>{
    if(event.target.closest('.art,h1,.brand svg,.scene'))event.preventDefault()
  })
}
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const dlg=$('dialog'),ip=$('.copy span').textContent
dlg.append($('.copy').cloneNode(true))
$('#play').onclick=()=>dlg.showModal()
$('.close').onclick=()=>dlg.close()
dlg.onclick=e=>{if(e.target===dlg&& !dlg.matches(':hover'))dlg.close()}
for(let btn of all('.copy')){
let timer,span=btn.querySelector('span')
span.setAttribute('aria-live','polite')
btn.onclick=async()=>{
try{await navigator.clipboard.writeText(ip)}catch{
let t=document.createElement('textarea');btn.parentNode.append(t);t.value=ip;t.select();let ok=document.execCommand('copy');t.remove();if(!ok){prompt('Скопируй адрес',ip);return}}
clearTimeout(timer);span.textContent='Скопировано!';timer=setTimeout(()=>span.textContent=ip,1800)
}}
const menu=$('#menu'),nav=$('nav')
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
const sections=all('main section'),links=all('nav a')
function sync(){ $('header').classList.toggle('solid',scrollY>50);let active=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.4).pop()||sections[0];links.forEach(a=>a.classList.toggle('current',a.hash==='#'+active.id))}
addEventListener('scroll',sync,{passive:true});sync()
for(let i=0;i<90;i++){let s=document.createElement('i');s.style.cssText='left:'+100*Math.random()+'%;top:'+90*Math.random()+'%;animation-delay:-'+16*Math.random()+'s';$('#stars').append(s)}
const motion=$('#motion'),pause=motion.innerHTML
motion.onclick=()=>{let stopped=document.body.classList.toggle('paused');motion.innerHTML=stopped?'<svg viewBox="0 0 24 24"><path d="M5 3L21 12 5 21Z"/></svg>':pause;motion.setAttribute('aria-label',stopped?'Включить анимацию':'Приостановить анимацию')}
const norm=s=>s.toLowerCase().replaceAll('ё','е')
$('input').oninput=e=>{
let q=norm(e.target.value.trim()),found=false
for(let d of all('details')){
let title=norm(d.querySelector('summary').textContent.slice(2)).includes(q),hit=false
for(let p of d.querySelectorAll('p')){p.hidden=!title&&!norm(p.textContent).includes(q);if(!p.hidden)hit=true}
d.hidden=!hit;d.open=!!q&&hit;found||=hit}
$('#empty').hidden=found}

const clientViews = all('.client-views button')
for (const control of clientViews) {
  control.addEventListener('click', () => {
    for (const item of clientViews) {
      const selected = item === control
      item.setAttribute('aria-pressed', String(selected))
      document.getElementById(item.getAttribute('aria-controls')).hidden = !selected
    }
  })
}
