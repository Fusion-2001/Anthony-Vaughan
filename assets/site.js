{
  const $=id=>document.getElementById(id), nav=$('nav'), menu=$('menu');
  const toggle=open=>{nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'Close':'Menu'};
  menu.addEventListener('click',()=>toggle(!nav.classList.contains('open')));
  nav.addEventListener('click',e=>{if(e.target.closest('a'))toggle(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
  $('yr').textContent=new Date().getFullYear();

  // The form composes an email. To receive submissions directly, replace this with a form service.
  $('form').addEventListener('submit',e=>{
    e.preventDefault();
    const v=n=>e.target.elements[n].value.trim();
    const body=['Hi Anthony,','',"I'd like to book a training session.",'','Name: '+v('name'),v('phone')&&'Phone: '+v('phone'),'Format: '+v('type'),'Main goal: '+v('goal'),v('msg')&&'\n'+v('msg')].filter((x,i)=>x||i<4).join('\r\n');
    $('status').textContent='Your email app should be open with the message ready. If it isn’t, call 646-246-5694 or write to aovaughan1@gmail.com.';
    location.href='mailto:aovaughan1@gmail.com?subject='+encodeURIComponent('Training session request from '+v('name'))+'&body='+encodeURIComponent(body);
  });
  // Motion. Skipped entirely when the visitor asks for reduced motion.
  if(document.documentElement.classList.contains('motion')){
    const all=q=>[...document.querySelectorAll(q)];
    all('main h2').forEach(h=>{
      h.classList.add('split');
      const words=h.textContent.trim().split(/\s+/);
      h.replaceChildren(...words.flatMap((t,i)=>{
        const w=document.createElement('span'),n=document.createElement('span');
        w.className='w';n.textContent=t;n.style.setProperty('--i',i);w.append(n);
        return i?[' ',w]:[w];
      }));
    });
    const group=(q,cls)=>all(q).forEach(el=>{
      el.style.setProperty('--i',[...el.parentNode.children].indexOf(el));
      if(cls)el.classList.add(cls);
    });
    group('.creds li,.spec li,.events li,.rec article,.ways>div','up');
    group('.fmt article,.shows li');
    all('.band .lead,.about .txt>p,.about h3,.rec .side p,.stage .note,#form').forEach(e=>e.classList.add('up'));

    const watch=(q,margin)=>{
      const io=new IntersectionObserver(es=>es.forEach(e=>{
        if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add('in');io.unobserve(e.target)}
      }),{rootMargin:margin});
      all(q).forEach(e=>io.observe(e));
    };
    watch('main h2,.up,.emblem,.ask dl>div,.fmt article,.track li','0px 0px -10% 0px');
    watch('.stage','0px 0px -45% 0px');

    const root=document.documentElement,hero=document.querySelector('.hero'),line=document.querySelector('.line');
    const drift=[document.querySelector('.about figure'),document.querySelector('.book')];
    let queued=false;
    const frame=()=>{
      queued=false;
      const y=scrollY,vh=innerHeight;
      root.style.setProperty('--sp',Math.min(1,y/Math.max(1,root.scrollHeight-vh)));
      if(y<hero.offsetHeight+100)hero.style.setProperty('--hy',y*.22+'px');
      const l=line.getBoundingClientRect();
      line.style.setProperty('--lp',Math.max(0,Math.min(1,(vh*.7-l.top)/l.height)));
      drift.forEach(d=>{
        const b=d.getBoundingClientRect();
        if(b.bottom<0||b.top>vh)return;
        const t=(b.top+b.height/2-vh/2)/((vh+b.height)/2);
        d.style.setProperty('--py',t*b.height*-.085+'px');
      });
    };
    const ask=()=>{if(!queued){queued=true;requestAnimationFrame(frame)}};
    addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);frame();

    if(matchMedia('(hover:hover) and (pointer:fine)').matches){
      const tilt=(el,deg)=>{
        el.addEventListener('pointermove',e=>{
          const b=el.getBoundingClientRect();
          el.style.setProperty('--ry',((e.clientX-b.left)/b.width-.5)*deg+'deg');
          el.style.setProperty('--rx',(.5-(e.clientY-b.top)/b.height)*deg+'deg');
        });
        el.addEventListener('pointerleave',()=>{el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')});
      };
      tilt(document.querySelector('.emblem'),22);all('.fmt article').forEach(a=>tilt(a,7));
      const stage=document.querySelector('.stage');
      stage.addEventListener('pointermove',e=>{
        const b=stage.getBoundingClientRect();
        stage.style.setProperty('--mx',e.clientX-b.left+'px');stage.style.setProperty('--my',e.clientY-b.top+'px');stage.classList.add('lit');
      });
      stage.addEventListener('pointerleave',()=>stage.classList.remove('lit'));
    }
    window.motionReady=true;
  }
}
