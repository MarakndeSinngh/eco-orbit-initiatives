(function(){
 const themes=[
  {id:'current',name:'Eco Green',swatch:['#1b4332','#2d6a4f']},
  {id:'royal-olive',name:'Royal Blue + Olive',swatch:['#30458f','#78834b']},
  {id:'gold-olive',name:'Golden + Olive',swatch:['#b88724','#697642']},
  {id:'silver-olive',name:'Silver + Olive',swatch:['#89939d','#697642']}
 ];
 const saved=localStorage.getItem('eco-orbit-theme')||'current';
 function apply(id){
  const t=themes.find(x=>x.id===id)||themes[0];
  document.documentElement.dataset.theme=t.id;
  localStorage.setItem('eco-orbit-theme',t.id);
  document.querySelectorAll('[data-theme-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.themeChoice===t.id)));
  const label=document.querySelector('.theme-current-label');
  if(label)label.textContent='Theme';
 }
 document.documentElement.dataset.theme=saved;
 function mount(){
  const host=document.querySelector('.header-inner');
  if(!host||document.querySelector('.theme-switcher'))return false;
  const box=document.createElement('div');
  box.className='theme-switcher';
  box.innerHTML='<button class="theme-trigger" type="button" aria-expanded="false" aria-label="Change website colour theme"><span class="theme-trigger-icon" aria-hidden="true">◐</span><span class="theme-current-label">Theme</span></button><div class="theme-popover" hidden><p>Choose your theme</p>'+themes.map(t=>'<button type="button" class="theme-choice" data-theme-choice="'+t.id+'" aria-pressed="false"><span class="theme-swatches"><i style="background:'+t.swatch[0]+'"></i><i style="background:'+t.swatch[1]+'"></i></span><span>'+t.name+'</span><b aria-hidden="true">✓</b></button>').join('')+'</div>';
  host.appendChild(box);
  const trigger=box.querySelector('.theme-trigger'),pop=box.querySelector('.theme-popover');
  trigger.addEventListener('click',()=>{const open=trigger.getAttribute('aria-expanded')==='true';trigger.setAttribute('aria-expanded',String(!open));pop.hidden=open;});
  box.querySelectorAll('[data-theme-choice]').forEach(b=>b.addEventListener('click',()=>{apply(b.dataset.themeChoice);pop.hidden=true;trigger.setAttribute('aria-expanded','false');}));
  document.addEventListener('click',e=>{if(!box.contains(e.target)){pop.hidden=true;trigger.setAttribute('aria-expanded','false');}});
  apply(saved);
  return true;
 }
 function start(){
  if(mount())return;
  const observer=new MutationObserver(()=>{if(mount())observer.disconnect();});
  observer.observe(document.documentElement,{childList:true,subtree:true});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();