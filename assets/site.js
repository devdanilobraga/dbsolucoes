const menu=document.querySelector('#menu')
const filters=document.querySelector('.filters')
if(filters){
 const projects=[...document.querySelectorAll('.project')]
 const buttons=[...filters.querySelectorAll('button')]
 filters.hidden=false
 function applyFilter(button){
   buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
   const ids=button.dataset.ids.split(' ')
   projects.forEach(a=>a.hidden=!!button.dataset.ids&&!ids.includes(a.pathname.slice('/projeto-'.length)))
   document.querySelector('#results').textContent=projects.filter(a=>!a.hidden).length+' projetos'
 }
 buttons.forEach(b=>b.onclick=()=>applyFilter(b))
 applyFilter(buttons[0])
}
function toggle(open){
 document.querySelector('nav').classList.toggle('open',open)
 menu.setAttribute('aria-expanded',String(open))
}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!=='true')
document.onkeydown=e=>{if(e.key==='Escape')toggle(false)}
const dialog=document.querySelector('dialog')
document.querySelector('#privacy').onclick=()=>dialog.showModal()
dialog.onclose=()=>localStorage.setItem('metrics',dialog.returnValue)
function track(event){
 if(localStorage.getItem('metrics')==='yes')
   (window.dataLayer ||= []).push({event,page:location.pathname})
}
if(location.pathname.startsWith('/projeto-'))track('project_view')
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a)return
 toggle(false)
 if(a.hostname==='wa.me'){
   track('whatsapp_click')
   if(a.closest('form')){track('quote_request');track('generate_lead')}
 }
 if(a.hostname==='danilo.dbsolucoes.online')track('cross_site')
 if(a.matches('#solucoes a'))track('service_click')
 if(a.pathname==='/orcamento')track('quote_start')
})
const form=document.querySelector('#quote')
if(form){
 const steps=[...form.querySelectorAll('fieldset')]
 let current=0
 function show(i){
   current=i
   steps.forEach((step,j)=>{step.hidden=step.disabled=i!==j})
   const legend=steps[i].querySelector('legend')
   legend.tabIndex=-1
   legend.focus()
   legend.scrollIntoView({block:'center'})
 }
 form.querySelectorAll('button[type=button]').forEach(b=>b.onclick=()=>show(current-1))
 form.onsubmit=e=>{
   e.preventDefault()
   if(current===1){
     steps[0].disabled=false
     const lines=[...new FormData(form)].filter(([,v])=>v.trim()).map(([k,v])=>k+': '+v.trim())
     const msg=['Olá, DB Soluções! Gostaria de um orçamento.',...lines].join('\n')
     form.querySelector('pre').textContent=msg
     form.querySelector('a').href='https://wa.me/5521971536909?text='+encodeURIComponent(msg)
   }
   if(current<2)show(current+1)
 }
}
