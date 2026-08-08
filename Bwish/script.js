/* =============================================================
   Shared setup used by both pages
============================================================= */
function initShared(opts){
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Loading screen ---- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader && loader.classList.add('hidden'), 900);
  });
  // fallback in case load already fired
  setTimeout(() => loader && loader.classList.add('hidden'), 2600);

  /* ---- Scroll progress bar ---- */
  const bar = document.getElementById('scrollProgress');
  function updateProgress(){
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    if(bar) bar.style.width = (isFinite(scrolled) ? scrolled : 0) + '%';
  }
  document.addEventListener('scroll', updateProgress, { passive:true });
  updateProgress();

  /* ---- Custom cursor with tiny hearts ---- */
  const dot = document.getElementById('cursorDot');
  if(dot && window.matchMedia('(hover:hover)').matches){
    let lastHeart = 0;
    window.addEventListener('mousemove', (e) => {
      dot.style.left = e.clientX + 'px';
      dot.style.top = e.clientY + 'px';
      const now = Date.now();
      if(!reduceMotion && now - lastHeart > 260){
        lastHeart = now;
        const h = document.createElement('div');
        h.className = 'cursor-heart';
        h.textContent = '💗';
        h.style.left = e.clientX + 'px';
        h.style.top = e.clientY + 'px';
        document.body.appendChild(h);
        setTimeout(() => h.remove(), 900);
      }
    });
  }

  /* ---- Ambient floating decorations ---- */
  const ambient = document.getElementById('ambient');
  if(ambient && !reduceMotion){
    const emojis = ['💗','🦋','✨','💫','🌸'];
    const count = window.innerWidth < 640 ? 14 : 24;
    for(let i=0;i<count;i++){
      const el = document.createElement('div');
      const isSparkleDot = Math.random() < 0.25;
      if(isSparkleDot){
        el.className = 'sparkle';
        el.style.left = Math.random()*100 + 'vw';
        el.style.top = Math.random()*100 + 'vh';
        el.style.animationDelay = (Math.random()*2.4) + 's';
      } else {
        el.className = 'floatie';
        el.textContent = emojis[Math.floor(Math.random()*emojis.length)];
        el.style.left = Math.random()*100 + 'vw';
        el.style.fontSize = (14 + Math.random()*20) + 'px';
        el.style.animationDuration = (10 + Math.random()*12) + 's';
        el.style.animationDelay = (Math.random()*10) + 's';
      }
      ambient.appendChild(el);
    }
  }

  /* ---- Typewriter heading ---- */
  const twEl = document.getElementById('typewriterText');
  if(twEl && opts && opts.typewrite){
    const text = opts.typewrite;
    let i = 0;
    if(reduceMotion){
      twEl.textContent = text;
    } else {
      (function type(){
        if(i <= text.length){
          twEl.textContent = text.slice(0, i);
          i++;
          setTimeout(type, 85);
        }
      })();
    }
  }

  /* ---- Fade-in on scroll ---- */
  const revealEls = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* ---- Ripple button ---- */
  document.querySelectorAll('.glow-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size/2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size/2) + 'px';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  /* ---- Background music toggle ---- */
  const musicBtn = document.getElementById('musicToggle');
  const audio = document.getElementById('bgMusic');
  if(musicBtn && audio){
    musicBtn.addEventListener('click', () => {
      if(audio.paused){
        audio.play().catch(() => {});
        musicBtn.classList.add('playing');
        musicBtn.querySelector('.music-icon').textContent = '🎶';
        musicBtn.title = 'Pause music';
      } else {
        audio.pause();
        musicBtn.classList.remove('playing');
        musicBtn.querySelector('.music-icon').textContent = '🎵';
        musicBtn.title = 'Play music';
      }
    });
  }
}

/* =============================================================
   Gift box surprise — page 2 finale
============================================================= */
function initGiftBox(){
  const wrap = document.getElementById('giftWrap');
  const hint = document.getElementById('giftHint');
  const finalMsg = document.getElementById('finalMessage');
  const madeWithLove = document.getElementById('madeWithLove');
  const fx = document.getElementById('fxLayer');
  if(!wrap) return;

  let opened = false;

  wrap.addEventListener('click', () => {
    if(opened) return;
    opened = true;
    wrap.classList.add('opened');
    hint.style.opacity = '0';

    setTimeout(() => {
      finalMsg.classList.add('show');
      madeWithLove.classList.add('show');
    }, 500);

    burstHearts();
    dropConfetti();
    floatBalloons();
    launchFireworks();
    scatterSparkles();
  });

  function randomColor(){
    const palette = ['#F0A8C9','#D8C8FF','#FFD98A','#FFD6E8','#E084B0','#ffffff'];
    return palette[Math.floor(Math.random()*palette.length)];
  }

  function burstHearts(){
    const rect = wrap.getBoundingClientRect();
    const cx = rect.left + rect.width/2, cy = rect.top + rect.height/2;
    for(let i=0;i<22;i++){
      const h = document.createElement('div');
      h.className = 'burst-heart';
      h.textContent = ['💗','💕','💖','❤️'][Math.floor(Math.random()*4)];
      h.style.left = cx + 'px';
      h.style.top = cy + 'px';
      const angle = Math.random()*Math.PI*2;
      const dist = 100 + Math.random()*180;
      h.style.setProperty('--tx', Math.cos(angle)*dist + 'px');
      h.style.setProperty('--ty', Math.sin(angle)*dist - 60 + 'px');
      fx.appendChild(h);
      setTimeout(() => h.remove(), 1000);
    }
  }

  function dropConfetti(){
    for(let i=0;i<80;i++){
      const c = document.createElement('div');
      c.className = 'confetti-piece';
      const size = 6 + Math.random()*7;
      c.style.width = size + 'px';
      c.style.height = (size*0.4) + 'px';
      c.style.left = Math.random()*100 + 'vw';
      c.style.background = randomColor();
      c.style.animationDuration = (2.4 + Math.random()*2) + 's';
      c.style.animationDelay = (Math.random()*0.6) + 's';
      fx.appendChild(c);
      setTimeout(() => c.remove(), 5200);
    }
  }

  function floatBalloons(){
    const emojis = ['🎈','🎈','🎈'];
    for(let i=0;i<14;i++){
      const b = document.createElement('div');
      b.className = 'balloon';
      b.textContent = emojis[i % emojis.length];
      b.style.left = (5 + Math.random()*90) + 'vw';
      b.style.setProperty('--drift', (Math.random()*80-40) + 'px');
      b.style.animationDuration = (5 + Math.random()*3) + 's';
      b.style.animationDelay = (Math.random()*1.2) + 's';
      b.style.filter = `hue-rotate(${Math.floor(Math.random()*360)}deg)`;
      fx.appendChild(b);
      setTimeout(() => b.remove(), 9000);
    }
  }

  function launchFireworks(){
    const bursts = 5;
    for(let b=0; b<bursts; b++){
      setTimeout(() => {
        const ox = 15 + Math.random()*70; // vw
        const oy = 15 + Math.random()*45; // vh
        const color = randomColor();
        for(let i=0;i<26;i++){
          const f = document.createElement('div');
          f.className = 'firework';
          f.style.left = ox + 'vw';
          f.style.top = oy + 'vh';
          f.style.background = color;
          f.style.boxShadow = `0 0 8px 2px ${color}`;
          const angle = (Math.PI*2/26)*i;
          const dist = 60 + Math.random()*50;
          f.style.setProperty('--fx', Math.cos(angle)*dist + 'px');
          f.style.setProperty('--fy', Math.sin(angle)*dist + 'px');
          fx.appendChild(f);
          setTimeout(() => f.remove(), 1100);
        }
      }, b * 380);
    }
  }

  function scatterSparkles(){
    for(let i=0;i<40;i++){
      const s = document.createElement('div');
      s.className = 'fx-sparkle';
      s.textContent = ['✨','⭐','💫'][Math.floor(Math.random()*3)];
      s.style.left = Math.random()*100 + 'vw';
      s.style.top = Math.random()*100 + 'vh';
      s.style.animationDelay = (Math.random()*1.4) + 's';
      fx.appendChild(s);
      setTimeout(() => s.remove(), 2900);
    }
  }
}
