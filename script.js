// D. Zuma portfolio interactions — robust mobile-safe version
(() => {
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.nav');
  if(toggle&&nav){
    toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});
    nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰';}));
  }
  const header=document.querySelector('.site-header');
  const updateHeader=()=>{if(header)header.classList.toggle('scrolled',window.scrollY>24);};
  window.addEventListener('scroll',updateHeader,{passive:true});updateHeader();
  const sections=document.querySelectorAll('main section[id]');
  const navLinks=document.querySelectorAll('.nav a[href^="#"]');
  if('IntersectionObserver' in window&&sections.length){
    const sectionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id));}),{threshold:.35});
    sections.forEach(section=>sectionObserver.observe(section));
  }
  // Always keep game cards visible; CSS handles their entrance animation.
  document.querySelectorAll('#games .game-profile').forEach(card=>{card.classList.add('is-visible');card.style.opacity='1';card.style.visibility='visible';});
  const revealTargets=document.querySelectorAll('.section-label,.section-heading,.about-note,.about-copy,.interest-card,.world-tile,.section-footnote,.contact-inner,.contact-bottom');
  if('IntersectionObserver' in window){
    const revealObserver=new IntersectionObserver((entries,observer)=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:.12,rootMargin:'0px 0px -25px 0px'});
    revealTargets.forEach(el=>{el.classList.add('reveal');revealObserver.observe(el);});
  }else revealTargets.forEach(el=>el.classList.add('is-visible'));
  const heroArt=document.querySelector('.hero-art'),heroCard=document.querySelector('.hero-card');
  if(heroArt&&heroCard&&window.matchMedia('(pointer:fine)').matches&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    heroArt.addEventListener('pointermove',event=>{const r=heroArt.getBoundingClientRect(),x=(event.clientX-r.left)/r.width-.5,y=(event.clientY-r.top)/r.height-.5;heroCard.style.transform=`rotate(${3+x*3}deg) translate(${x*8}px,${y*8}px)`;});
    heroArt.addEventListener('pointerleave',()=>heroCard.style.transform='');
  }
  document.querySelectorAll('.copy-id').forEach(button=>button.addEventListener('click',async()=>{
    const value=button.dataset.copy||'';let copied=false;
    try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(value);copied=true;}else{const field=document.createElement('textarea');field.value=value;field.style.position='fixed';field.style.opacity='0';document.body.appendChild(field);field.select();copied=document.execCommand('copy');field.remove();}}catch(e){}
    const old=button.textContent;button.textContent=copied?'COPIED ✓':'SELECT ID';button.classList.toggle('copied',copied);setTimeout(()=>{button.textContent=old;button.classList.remove('copied');},1600);
  }));
})();
