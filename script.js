(() => {
 const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
 const loader=$('#loader'),percent=$('#loadPercent'),line=$('#loadLine');
 let n=0;const timer=setInterval(()=>{n=Math.min(100,n+Math.ceil(Math.random()*13));percent.textContent=n+'%';line.style.width=n+'%';if(n>=100){clearInterval(timer);setTimeout(()=>loader.classList.add('done'),250)}},75);
 const menu=$('.menu'),toggle=$('.menu-btn');
 toggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰'});
 $$('.menu a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');toggle.textContent='☰';toggle.setAttribute('aria-expanded','false')}));
 const target=$('[data-scramble]');
 if(target&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const final=target.dataset.scramble,chars='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&';let frame=0;const start=performance.now();function decode(now){const p=Math.min(1,(now-start)/1400),locked=Math.floor(p*final.length);target.textContent=[...final].map((c,i)=>i<locked||c===' '?c:chars[Math.floor(Math.random()*chars.length)]).join('');if(p<1)frame=requestAnimationFrame(decode);else target.textContent=final}frame=requestAnimationFrame(decode)}
 $$('.copy-id').forEach(btn=>btn.addEventListener('click',async()=>{const old=btn.textContent;try{await navigator.clipboard.writeText(btn.dataset.copy);btn.textContent='COPIED ✓'}catch(e){const t=document.createElement('textarea');t.value=btn.dataset.copy;document.body.append(t);t.select();document.execCommand('copy');t.remove();btn.textContent='COPIED ✓'}setTimeout(()=>btn.textContent=old,1500)}));
 const track=$('.project-track'),cards=$$('.project-card'),count=$('#projectCount');let index=0;
 function go(i){index=(i+cards.length)%cards.length;cards[index].scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});count.textContent=String(index+1).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0')}
 $('#prevProject').addEventListener('click',()=>go(index-1));$('#nextProject').addEventListener('click',()=>go(index+1));
 if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){const i=cards.indexOf(e.target);if(i>=0){index=i;count.textContent=String(i+1).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0')}}}),{root:track,threshold:.55});cards.forEach(c=>io.observe(c))}
})();