(() => {
  'use strict';
  const grid=document.querySelector('#project-grid');
  const categoryBar=document.querySelector('.work-controls');
  if(!grid || !categoryBar) return;
  const choices=[...categoryBar.querySelectorAll('[data-filter]')];
  const projects=[...grid.querySelectorAll('[data-category]')];
  const count=categoryBar.querySelector('.work-count');
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const seen=new WeakSet();
  let observer;
  const reveal=(project,delay=0)=>{
    project.style.setProperty('--reveal-delay',delay+'ms');
    project.classList.remove('reveal-wait');
    seen.add(project);
    observer?.unobserve(project);
  };
  const arm=(project)=>{
    if(!observer || project.hidden || seen.has(project)) return;
    const rect=project.getBoundingClientRect();
    if((rect.top<innerHeight*.88 && rect.bottom>0) || (location.hash && project.id && '#'+project.id===location.hash)){
      reveal(project);return;
    }
    project.classList.add('reveal-wait');
    observer.observe(project);
  };
  function showCategory(choice){
    let visible=0;
    for(const project of projects){
      project.hidden=choice!=='all' && project.dataset.category!==choice;
      if(project.hidden){observer?.unobserve(project);continue;}
      visible++;arm(project);
    }
    for(const button of choices) button.setAttribute('aria-pressed',String(button.dataset.filter===choice));
    const shortFilmSlots=document.querySelector('.short-film-slots');
    if(shortFilmSlots) shortFilmSlots.hidden=choice!=='media';
    if(count) count.textContent='共 '+visible+' 件作品';
  }
  if('IntersectionObserver' in window && !motion.matches){
    observer=new IntersectionObserver(entries=>{
      const visible=entries.filter(x=>x.isIntersecting).sort((a,b)=>projects.indexOf(a.target)-projects.indexOf(b.target));
      visible.forEach((entry,i)=>reveal(entry.target,Math.min(i*65,130)));
    },{threshold:.06,rootMargin:'0px 0px 8% 0px'});
    grid.classList.add('reveal-enabled');
  }
  for(const button of choices) button.addEventListener('click',()=>showCategory(button.dataset.filter));
  grid.addEventListener('focusin',event=>{const project=event.target.closest('.project');if(project)reveal(project);});
  motion.addEventListener?.('change',event=>{if(event.matches){observer?.disconnect();observer=undefined;grid.classList.remove('reveal-enabled');projects.forEach(p=>p.classList.remove('reveal-wait'));}});
  window.addEventListener('hashchange',()=>{const target=document.getElementById(location.hash.slice(1));if(target?.classList.contains('project'))reveal(target);});
  showCategory('all');
  categoryBar.hidden=false;
})();
