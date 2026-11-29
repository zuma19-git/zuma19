// D. Zuma portfolio — Luxury Edition, mobile-first interactions
(() => {
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
  const toggle=$('.menu-toggle'), nav=$('.nav'), header=$('.site-header');
  if(toggle&&nav){
    toggle.addEventListener('click',()=>{
      const open=nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded',String(open));
      toggle.textContent=open?'×':'☰';
    });
    $$('a',nav).forEach(link=>link.addEventListener('click',()=>{
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded','false');
      toggle.textContent='☰';
    }));
  }

  const progress=$('.scroll-progress'), backTop=$('.back-to-top');
  let ticking=false;
  const onScroll=()=>{
    if(ticking)return;
    ticking=true;
    requestAnimationFrame(()=>{
      const max=document.documentElement.scrollHeight-window.innerHeight;
      const pct=max>0?(window.scrollY/max)*100:0;
      if(progress)progress.style.width=pct+'%';
      if(header)header.classList.toggle('scrolled',window.scrollY>24);
      if(backTop)backTop.classList.toggle('visible',window.scrollY>500);
      ticking=false;
    });
  };
  window.addEventListener('scroll',onScroll,{passive:true});
  onScroll();
  backTop?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

  const sections=$$('main section[id]');
  const navLinks=$$('.nav a[href^="#"]');
  if('IntersectionObserver'in window){
    const sectionObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id));
        }
      });
    },{rootMargin:'-25% 0px -60% 0px'});
    sections.forEach(section=>sectionObserver.observe(section));
  }

  const revealTargets=$$('.section-label,.section-heading,.about-note,.about-copy,.interest-card,.world-tile,.section-footnote,.contact-inner,.contact-bottom,.project-card,.coffee-shot,.barista-intro,.barista-skills');
  if('IntersectionObserver'in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    const observer=new IntersectionObserver((entries,obs)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){entry.target.classList.add('is-visible');obs.unobserve(entry.target);}
      });
    },{threshold:.1,rootMargin:'0px 0px -35px 0px'});
    revealTargets.forEach(el=>{el.classList.add('reveal');observer.observe(el);});
  }else revealTargets.forEach(el=>el.classList.add('is-visible'));

  // Scramble/decode title effect for the hero name
  const scrambleTargets=$$('[data-scramble]');
  const scrambleChars='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*';
  const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  scrambleTargets.forEach((element,index)=>{
    const finalText=element.dataset.scramble||element.textContent;
    if(reducedMotion){element.textContent=finalText;return;}
    const start=performance.now()+index*110;
    const duration=1150;
    let frame=0;
    const decode=now=>{
      const progress=Math.min(1,Math.max(0,(now-start)/duration));
      const resolved=Math.floor(progress*finalText.length);
      element.textContent=[...finalText].map((char,i)=>{
        if(char===' '||i<resolved)return char;
        return scrambleChars[Math.floor(Math.random()*scrambleChars.length)];
      }).join('');
      if(progress<1){frame=requestAnimationFrame(decode);}
      else element.textContent=finalText;
    };
    frame=requestAnimationFrame(decode);
  });

  const heroArt=$('.hero-art'),heroCard=$('.hero-card');
  if(heroArt&&heroCard&&matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    heroArt.addEventListener('pointermove',event=>{
      const r=heroArt.getBoundingClientRect(),x=(event.clientX-r.left)/r.width-.5,y=(event.clientY-r.top)/r.height-.5;
      heroCard.style.transform=`rotate(${3+x*3}deg) translate(${x*8}px,${y*8}px)`;
    });
    heroArt.addEventListener('pointerleave',()=>heroCard.style.transform='');
  }

  $$('img[loading="lazy"]').forEach(img=>{
    img.addEventListener('error',()=>img.classList.add('image-fallback'),{once:true});
  });

  $$('.copy-id').forEach(button=>button.addEventListener('click',async()=>{
    const value=button.dataset.copy||'';let copied=false;
    try{
      if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(value);copied=true;}
      else{
        const field=document.createElement('textarea');field.value=value;
        field.style.position='fixed';field.style.opacity='0';document.body.appendChild(field);
        field.select();copied=document.execCommand('copy');field.remove();
      }
    }catch(error){}
    const old=button.textContent;
    button.textContent=copied?'COPIED ✓':'SELECT ID';
    button.classList.toggle('copied',copied);
    window.setTimeout(()=>{button.textContent=old;button.classList.remove('copied');},1600);
  }));
})();
