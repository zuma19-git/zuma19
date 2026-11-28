const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? '×' : '☰';
});
document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = '☰';
  });
});
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav a[href^="#"]');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { threshold: 0.45 });
sections.forEach(section => observer.observe(section));

// Reveal content as it enters the viewport.
const revealTargets=document.querySelectorAll('.section-label,.section-heading,.about-note,.about-copy,.interest-card,.game-profile,.world-tile,.section-footnote,.contact-inner,.contact-bottom');
revealTargets.forEach((el,index)=>{el.classList.add('reveal');if(index%3===1)el.classList.add('reveal-delay-1');if(index%3===2)el.classList.add('reveal-delay-2')});
if('IntersectionObserver' in window){const revealObserver=new IntersectionObserver((entries,observer)=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}})},{threshold:.14,rootMargin:'0px 0px -35px 0px'});revealTargets.forEach(el=>revealObserver.observe(el));}else{revealTargets.forEach(el=>el.classList.add('is-visible'))}
// Sticky header depth effect.
const header=document.querySelector('.site-header');const updateHeader=()=>header.classList.toggle('scrolled',window.scrollY>24);window.addEventListener('scroll',updateHeader,{passive:true});updateHeader();
// Subtle pointer parallax on desktop.
const heroArt=document.querySelector('.hero-art'),heroCard=document.querySelector('.hero-card');
if(heroArt&&heroCard&&window.matchMedia('(pointer:fine)').matches&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){heroArt.addEventListener('pointermove',event=>{const rect=heroArt.getBoundingClientRect(),x=(event.clientX-rect.left)/rect.width-.5,y=(event.clientY-rect.top)/rect.height-.5;heroCard.style.transform=`rotate(${3+x*3}deg) translate(${x*8}px,${y*8}px)`});heroArt.addEventListener('pointerleave',()=>{heroCard.style.transform=''});}


// Copy player IDs/usernames with a visible confirmation.
document.querySelectorAll('.copy-id').forEach(button=>{
  button.addEventListener('click',async()=>{
    const value=button.dataset.copy;
    try{
      if(navigator.clipboard && window.isSecureContext){await navigator.clipboard.writeText(value);}
      else{const field=document.createElement('textarea');field.value=value;field.style.position='fixed';field.style.opacity='0';document.body.appendChild(field);field.select();document.execCommand('copy');field.remove();}
      const original=button.textContent;button.textContent='COPIED ✓';button.classList.add('copied');
      window.setTimeout(()=>{button.textContent=original;button.classList.remove('copied')},1500);
    }catch(error){button.textContent='SELECT ID';}
  });
});
