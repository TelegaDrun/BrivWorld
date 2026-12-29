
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

;(() => {
  const canvas = document.querySelector('#winter-snow')
  const ctx = canvas.getContext('2d')
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  const crystal = new Path2D()
  for(let i=0;i<6;i++){
    const a=i*Math.PI/3, x=Math.cos(a), y=Math.sin(a)
    crystal.moveTo(0,0); crystal.lineTo(9*x,9*y)
    for (const side of [-1,1]){
      crystal.moveTo(5*x,5*y)
      crystal.lineTo(7*x+side*2.4*y,7*y-side*2.4*x)
    }
  }
  let w,h,dpr,flakes=[],frame=0,last=0,elapsed=0
  function resize(){
    w=innerWidth;h=innerHeight;dpr=Math.min(devicePixelRatio,1.5)
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
    flakes=Array.from({length:Math.min(155,Math.max(38,Math.round(w*h/9100)))},(_,i)=>{
      const z=Math.random()
      return {x:Math.random()*(w+52)-26,y:Math.random()*(h+44)-22,
        speed:15+z*32,size:i%10===0?5+z*5:.7+z*1.65,ice:i%10===0,phase:Math.random()*6.28}
    })
    draw(0)
  }
  function draw(dt){
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h)
    ctx.fillStyle=ctx.strokeStyle='#edf6ff';ctx.lineCap='round'
    const below=Math.max(.23,1-scrollY/h)
    for(const p of flakes){
      p.y+=p.speed*dt
      if(p.y>h+20){p.y=-20;p.x=Math.random()*(w+52)-26}
      const x=p.x+Math.sin(elapsed*.53+p.phase)*23
      ctx.globalAlpha=below*(.44+.19*Math.sin(p.phase+elapsed*.85))
      if(p.ice){
        ctx.save();ctx.translate(x,p.y);ctx.rotate(elapsed*.24+p.phase)
        ctx.scale(p.size/9,p.size/9);ctx.lineWidth=1.45;ctx.stroke(crystal);ctx.restore()
      }else{
        ctx.beginPath();ctx.arc(x,p.y,p.size,0,Math.PI*2);ctx.fill()
      }
    }
  }
  function tick(t){
    if(t-last>=32){
      const dt=Math.min((t-last)/1000,.08);last=t;elapsed+=dt;draw(dt)
    }
    frame=requestAnimationFrame(tick)
  }
  function syncSnow(){
    cancelAnimationFrame(frame)
    if(still.matches||document.hidden||document.body.classList.contains('paused')){
      ctx.clearRect(0,0,w,h);return
    }
    last=performance.now();frame=requestAnimationFrame(tick)
  }
  addEventListener('resize',()=>{resize();syncSnow()})
  still.addEventListener('change',syncSnow)
  document.addEventListener('visibilitychange',syncSnow)
  motion.addEventListener('click',syncSnow)
  resize();syncSnow()
})()
