const T = {"view":["View","عرض"],"home":["Home","الرئيسية"],"about":["About","عني"],"portfolio":["Portfolio","أعمالي"],"services":["Services","الخدمات"],"contact":["Contact","تواصل"],"loading":["Loading","جارٍ التحميل"],"role":["Creative Graphic Designer","مصمم جرافيك مبدع"],"intro":["Turning ideas into powerful visual experiences.","أحوّل الأفكار إلى تجارب بصرية مؤثرة."],"see":["Explore my work","شاهد أعمالي"],"talk":["Let’s work together","لنعمل معًا"],"abt":["About me","نبذة عني"],"me":["Youssef Tarbo, Graphic Designer","يوسف تاربو، مصمم جرافيك"],"bio":["I am Youssef Tarbo, a graphic designer passionate about bold visual identities, impactful advertising campaigns and clear visual experiences. I combine creativity, strategy and attention to detail to turn ideas into designs that leave a lasting impression.","أنا يوسف تاربو، مصمم جرافيك شغوف بالهويات البصرية الجريئة والحملات الإعلانية المؤثرة. أجمع بين الإبداع والتخطيط والاهتمام بالتفاصيل لأحوّل الأفكار إلى تصاميم واضحة تترك انطباعًا يدوم."],"years":["Years of experience","سنوات خبرة"],"projects":["Completed projects","مشروع منجز"],"work":["Selected work","أعمال مختارة"],"all":["All","الكل"],"logos":["Logos","الشعارات"],"campaigns":["Advertising campaigns","الحملات الإعلانية"],"teachers":["Teachers","المدرسين"],"carousels":["Carousels","الكاروسيل"],"social":["Social media and grid","السوشيال ميديا والجريد"],"images":["images","صورة"],"s1":["Logo design","تصميم الشعارات"],"d1":["A distinct mark that stays clear on screen and in print.","علامة مميزة تظل واضحة على الشاشة وفي الطباعة."],"s2":["Branding","الهوية التجارية"],"d2":["Colors, type and rules that keep your brand consistent.","ألوان وخطوط وقواعد تحافظ على اتساق علامتك."],"s3":["Social media design","تصميم السوشيال ميديا"],"d3":["Posts and grids with a recognizable style.","منشورات وجريد بأسلوب يميّزك."],"s4":["Printing solutions","حلول الطباعة"],"d4":["Files prepared correctly for printing.","ملفات مجهزة للطباعة بشكل صحيح."],"connect":["Let’s connect","تابعني"],"follow":["Follow my work and stay connected.","تابع أعمالي وابقَ على تواصل."],"fb":["Facebook","فيسبوك"],"ig":["Instagram","إنستجرام"],"ask":["Have a project in mind? Tell me about it.","عندك مشروع؟ احكِ لي عنه."],"name":["Full name","الاسم بالكامل"],"namep":["Your name","اكتب اسمك"],"phone":["Phone number","رقم الهاتف"],"phonep":["01xxxxxxxxx","01xxxxxxxxx"],"service":["Service needed","الخدمة المطلوبة"],"choose":["Choose a service","اختر الخدمة"],"req":["Describe your request","صف طلبك"],"reqp":["What do you need designed?","ما الذي تريد تصميمه؟"],"send":["Send on WhatsApp","أرسل على واتساب"],"e_name":["Enter your full name.","اكتب اسمك بالكامل."],"e_phone":["Enter a valid phone number (8 to 15 digits).","اكتب رقم هاتف صحيحًا (من 8 إلى 15 رقمًا)."],"e_service":["Choose a service.","اختر الخدمة."],"e_req":["Describe your request.","اكتب وصف طلبك."],"opened":["Press send in WhatsApp to finish. If it did not open,","اضغط إرسال في واتساب لإتمام طلبك. إن لم يفتح،"],"openwa":["open WhatsApp","افتح واتساب"],"msg":["Hello Youssef, I have a new project.\nName: {name}\nPhone: {phone}\nService: {service}\nRequest: {req}","مرحبًا يوسف، لدي مشروع جديد.\nالاسم: {name}\nالهاتف: {phone}\nالخدمة: {service}\nالطلب: {req}"],"close":["Close","إغلاق"],"prev":["Previous","السابق"],"next":["Next","التالي"],"menu":["Menu","القائمة"],"rights":["© 2026 TARBO. All rights reserved.","© 2026 TARBO. جميع الحقوق محفوظة."]};

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const root = document.documentElement;
let lang = 'en';
const tr = k => T[k][lang === 'ar' ? 1 : 0];

// The page loader waits briefly for the hero, without delaying navigation.
const hide = () => $('.loader').classList.add('hide');
const heroImage = $('.portrait img');
Promise.race([heroImage.decode().catch(()=>{}), new Promise(r=>setTimeout(r,900))]).then(hide);


// Language
function setLang(l) {
  lang = l; root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr';
  $$('[data-en][data-ar]').forEach(e => e.textContent = e.dataset[l]);
  $$('[data-i18n]').forEach(e => e.textContent = tr(e.dataset.i18n));
  $$('[data-ph]').forEach(e => e.placeholder = tr(e.dataset.ph));
  $$('form em').forEach(e => e.textContent = '');
  ['close:.x', 'prev:.prev', 'next:.next', 'menu:.burger'].forEach(p => { const [k, s] = p.split(':'); $(s).ariaLabel = tr(k); });
  $('#lang').textContent = l === 'ar' ? 'EN' : 'AR';
  $('#sent').hidden = true;
  try { localStorage.setItem('tarbo-lang', l); } catch {}
}
let saved; try { saved = localStorage.getItem('tarbo-lang'); } catch {}
setLang(saved === 'ar' ? 'ar' : 'en');
$('#lang').addEventListener('click', () => setLang(lang === 'en' ? 'ar' : 'en'));

// Menu and active link
const nav = $('.nav nav'), burger = $('.burger');
const menu = open => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => menu(!nav.classList.contains('open')));
nav.addEventListener('click', () => menu(false));
function spy() {
  let id = 'home';
  $$('main > section').forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) id = s.id === 'connect' ? 'services' : s.id; });
  if (innerHeight + scrollY >= root.scrollHeight - 4) id = 'contact';
  $$('.nav nav a').forEach(a => a.classList.toggle('active', a.hash === '#' + id));
}
addEventListener('scroll', spy, { passive: true }); spy();

// Counters
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const seen = new IntersectionObserver(list => list.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    seen.unobserve(target);
    const to = +target.dataset.count, start = performance.now();
    const tick = now => { const p = Math.max(0, Math.min((now - start) / 1200, 1)); target.textContent = Math.round(to * p) + '+'; if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }));
  $$('[data-count]').forEach(e => seen.observe(e));
}

// Filter
$$('[data-filter]').forEach(b => b.addEventListener('click', () => {
  $$('[data-filter]').forEach(x => x.setAttribute('aria-pressed', x === b));
  $$('.panel').forEach(p => p.hidden = b.dataset.filter !== 'all' && p.dataset.cat !== b.dataset.filter);
}));

// Lightbox
const box = $('.lightbox'), big = box.querySelector('img');
let set = [], at = 0, touch = 0;
const boxLoader = document.createElement('span');
boxLoader.className = 'image-loader';
boxLoader.hidden = true;
boxLoader.setAttribute('aria-hidden','true');
box.append(boxLoader);
const finishBoxImage = () => { boxLoader.hidden=true; big.style.visibility=''; };
big.addEventListener('load',finishBoxImage);
big.addEventListener('error',finishBoxImage);
function show(i) {
  at=(i+set.length)%set.length;
  const href=set[at].href;
  if (big.src!==href || !big.complete) {
    boxLoader.hidden=false; big.style.visibility='hidden'; big.src=href;
  } else finishBoxImage();
  big.alt=set[at].querySelector('img').alt;
  $$('.prev,.next').forEach(b=>b.hidden=set.length<2);
}
$$('.shot').forEach(a => a.addEventListener('click', e => {
  if (!box.showModal) return;
  e.preventDefault(); set = [...a.parentElement.querySelectorAll('.shot')].filter(c=>!c.hidden); show(set.indexOf(a)); box.showModal(); document.body.style.overflow = 'hidden';
}));
box.addEventListener('close', () => { document.body.style.overflow = ''; box.classList.remove('closing'); });
function closeBox() {
  if (box.classList.contains('closing')) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { box.close(); return; }
  box.classList.add('closing');
  setTimeout(() => { if (box.open) box.close(); }, 180);
}
box.addEventListener('cancel', e => { e.preventDefault(); closeBox(); });
box.addEventListener('click', e => { if (e.target === box || e.target.matches('.x')) closeBox(); if (e.target.matches('.prev')) show(at - 1); if (e.target.matches('.next')) show(at + 1); });
box.addEventListener('keydown', e => { if (e.key === 'ArrowRight') show(at + 1); if (e.key === 'ArrowLeft') show(at - 1); });
box.addEventListener('touchstart', e => touch = e.touches[0].clientX, { passive: true });
box.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - touch; if (Math.abs(d) > 50 && set.length > 1) show(at + (d < 0 ? 1 : -1)); });

// Contact form -> WhatsApp
const WHATSAPP = '201559531916';
$('form').addEventListener('submit', e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  for (const k in f) f[k] = f[k].trim();
  const digits = f.phone.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[\s()-]/g, '');
  const bad = { name: !f.name, phone: !/^\+?\d{8,15}$/.test(digits), service: !f.service, req: !f.req };
  for (const k in bad) $('#e-' + k).textContent = bad[k] ? tr('e_' + k) : '';
  $('#sent').hidden = true;
  if (Object.values(bad).some(Boolean)) return;
  const data = { ...f, phone: digits, service: tr(f.service) };
  const url = `https://wa.me/${WHATSAPP}?text=` + encodeURIComponent(tr('msg').replace(/\{(\w+)\}/g, (_, k) => data[k]));
  $('#sent a').href = url; $('#sent').hidden = false;
  window.open(url, '_blank', 'noopener');
});

// Motion
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const hero = $('.hero');
const onScroll = () => { $('.nav').classList.toggle('solid', scrollY > 20); if (!calm) hero.style.setProperty('--sy', Math.min(scrollY, innerHeight)); };
addEventListener('scroll', onScroll, { passive: true }); onScroll();

if ('IntersectionObserver' in window && !calm) {
  const io = new IntersectionObserver(list => list.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }));
  $$('main > section:not(.hero) > :not(.den), .shot').forEach((el, i) => { el.style.setProperty('--d', (i % 4) * 80 + 'ms'); el.classList.add('reveal'); io.observe(el); });
}

// Particles, drawn only while the hero is on screen
const canvas = $('canvas'), ctx = canvas.getContext('2d');
let visible = true, raf = 0, tx = 0, ty = 0, x = 0, y = 0, near = 0, tn = 0;
const portrait = $('.portrait');
const dots = Array.from({ length: innerWidth < 800 ? 12 : 24 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.8 + .4, v: Math.random() * .0006 + .0002 }));
let lastPaint=0;
function frame(now) {
  if(now-lastPaint<33){raf=requestAnimationFrame(frame);return;}
  lastPaint=now;
  if (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight) { canvas.width = canvas.clientWidth; canvas.height = canvas.clientHeight; }
  ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.fillStyle = '#85ced1';
  for (const d of dots) { d.y = (d.y - d.v + 1) % 1; ctx.globalAlpha = .15 + d.r * .2; ctx.beginPath(); ctx.arc(d.x * canvas.width, d.y * canvas.height, d.r, 0, 7); ctx.fill(); }
  x += (tx - x) * .06; y += (ty - y) * .06;
  near += (tn - near) * .06; portrait.style.setProperty('--near', near.toFixed(3));
  hero.style.setProperty('--mx', x.toFixed(4)); hero.style.setProperty('--my', y.toFixed(4));
  raf = visible && !document.hidden ? requestAnimationFrame(frame) : 0;
}
const run = () => { if (!calm && !raf) raf = requestAnimationFrame(frame); };
if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { visible = e.isIntersecting; hero.classList.toggle('paused', !visible); if (visible) run(); }).observe(hero);
document.addEventListener('visibilitychange', () => { if (visible) run(); });
run();

if (fine && !calm) {
  const cur = $('.cursor');
  addEventListener('pointermove', e => {
    tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5;
    const r = portrait.getBoundingClientRect();
    tn = Math.max(0, Math.min(1, 1.4 - Math.hypot((e.clientX - r.left - r.width / 2) / r.width, (e.clientY - r.top - r.height / 2) / r.height) * 2));
    portrait.style.setProperty('--lx', e.clientX - r.left + 'px'); portrait.style.setProperty('--ly', e.clientY - r.top + 'px');
    cur.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`; cur.classList.add('on');
  }, { passive: true });
  document.addEventListener('pointerleave', () => { tx = ty = tn = 0; cur.classList.remove('on'); });
  $$('.btn').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .15}px ${(e.clientY - r.top - r.height / 2) * .25}px`; });
    b.addEventListener('pointerleave', () => b.style.translate = '');
  });
  $$('.glass, .shot').forEach(g => g.addEventListener('pointermove', e => { const r = g.getBoundingClientRect(); g.style.setProperty('--gx', e.clientX - r.left + 'px'); g.style.setProperty('--gy', e.clientY - r.top + 'px'); }, { passive: true }));
}

// About wolf: entrance, pause off-screen, pointer tilt
const about = $('.about'), den = $('.den');
if (!calm && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => { if (e.isIntersecting) den.classList.add('seen'); den.classList.toggle('paused', !e.isIntersecting); }, { threshold: .15 }).observe(den);
}
if (fine && !calm) {
  const lean = (x, y) => { den.style.setProperty('--ax', x); den.style.setProperty('--ay', y); };
  about.addEventListener('pointermove', e => { const r = about.getBoundingClientRect(); lean((e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5); });
  about.addEventListener('pointerleave', () => lean(0, 0));
  $$('.shot').forEach(s => {
    s.addEventListener('pointermove', e => { const r = s.getBoundingClientRect(); s.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 9 + 'deg'); s.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 9 + 'deg'); });
    s.addEventListener('pointerleave', () => { s.style.removeProperty('--rx'); s.style.removeProperty('--ry'); });
  });
}


// One horizontal strip for all work and every category filter.
const originalPanels = $$('.panel[data-cat]');
const allCards = [];
originalPanels.forEach(panel => {
  panel.querySelectorAll('.shot').forEach(card => {
    card.dataset.category = panel.dataset.cat;
    allCards.push(card);
  });
});
const portfolioPanel = document.createElement('article');
portfolioPanel.className = 'glass panel unified-panel';
portfolioPanel.dataset.cat = 'all';
const heading = document.createElement('h3');
const count = document.createElement('p');
count.className = 'count';
const tools = document.createElement('div');
tools.className = 'gallery-tools';
const position = document.createElement('span');
position.className = 'position';
position.setAttribute('aria-live', 'polite');
const prev = document.createElement('button'), next = document.createElement('button');
prev.type = next.type = 'button';
const strip = document.createElement('div');
strip.className = 'gallery';
strip.id = 'portfolio-strip';
prev.setAttribute('aria-controls', strip.id);
next.setAttribute('aria-controls', strip.id);
tools.append(position, prev, next);
strip.append(...allCards);
portfolioPanel.append(heading, count, tools, strip);
originalPanels[0].before(portfolioPanel);
originalPanels.forEach(p => p.remove());
let activeCard = 0;
const visibleCards = () => allCards.filter(c => !c.hidden);
function updateStrip() {
  const cards = visibleCards();
  activeCard = Math.max(0, Math.min(activeCard, cards.length-1));
  allCards.forEach(c => c.classList.toggle('is-active', c === cards[activeCard]));
  position.textContent = (activeCard+1) + ' / ' + cards.length;
  heading.textContent = lang === 'ar' ? 'الأعمال' : 'Portfolio';
  count.textContent = cards.length + ' ' + tr('images');
  prev.textContent = root.dir === 'rtl' ? '›' : '‹';
  next.textContent = root.dir === 'rtl' ? '‹' : '›';
  prev.ariaLabel = tr('prev'); next.ariaLabel = tr('next');
  prev.disabled = activeCard === 0; next.disabled = activeCard === cards.length-1;
}
function goCard(i) {
  activeCard = i; updateStrip();
  const card = visibleCards()[activeCard];
  if (!card) return;
  const a=card.getBoundingClientRect(), r=strip.getBoundingClientRect();
  strip.scrollBy({left:a.left+a.width/2-r.left-r.width/2,behavior:calm?'instant':'smooth'});
}
allCards.forEach((card,i) => {
  const number = document.createElement('span');
  number.className = 'shot-number';
  number.textContent = String(i+1).padStart(2,'0');
  number.setAttribute('aria-hidden','true'); card.append(number);
  const select = () => { activeCard=visibleCards().indexOf(card); updateStrip(); };
  card.addEventListener('pointerenter', ()=>{if(!portfolioPanel.classList.contains('is-orbit')) select();});
  card.addEventListener('focus', ()=>{if(!portfolioPanel.classList.contains('is-orbit')) select();});
  if (fine && !calm) {
    card.addEventListener('pointermove', e => {
      const r=card.getBoundingClientRect();
      const x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));
      const y=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));
      card.style.setProperty('--card-y',(x-.5)*9+'deg');
      card.style.setProperty('--card-x',(.5-y)*7+'deg');
      card.style.setProperty('--glx',x*100+'%');
      card.style.setProperty('--gly',y*100+'%');
    },{passive:true});
    card.addEventListener('pointerleave',()=>{
      ['--card-y','--card-x','--glx','--gly'].forEach(k=>card.style.removeProperty(k));
    });
  }
});
prev.addEventListener('click',()=>goCard(activeCard-1));
next.addEventListener('click',()=>goCard(activeCard+1));
let stripTimer;
strip.addEventListener('scroll',()=>{
  if(portfolioPanel.classList.contains('is-orbit')) return;
  if(portfolioPanel.classList.contains('is-orbit')) return;
  clearTimeout(stripTimer);
  stripTimer=setTimeout(()=>{
    const r=strip.getBoundingClientRect(), center=r.left+r.width/2;
    let best=0, distance=Infinity;
    visibleCards().forEach((c,i)=>{
      const b=c.getBoundingClientRect(), d=Math.abs(b.left+b.width/2-center);
      if(d<distance){best=i;distance=d;}
    });
    activeCard=best;updateStrip();
  },140);
},{passive:true});
strip.addEventListener('keydown',e=>{
  if(e.key!=='ArrowLeft' && e.key!=='ArrowRight') return;
  e.preventDefault();
  goCard(activeCard+(e.key===(root.dir==='rtl'?'ArrowLeft':'ArrowRight')?1:-1));
  visibleCards()[activeCard]?.focus({preventScroll:true});
});
$$('[data-filter]').forEach(b=>b.addEventListener('click',()=>{
  const filter=b.dataset.filter;
  allCards.forEach(c=>c.hidden=filter!=='all' && c.dataset.category!==filter);
  portfolioPanel.hidden=false; activeCard=0; updateStrip();
  strip.scrollTo({left:0,behavior:'instant'});
}));
$('#lang').addEventListener('click',updateStrip);
updateStrip();

// Independent pointer lighting
function interactiveCharacter(area, surface) {
  if (!area || !surface || calm) return;
  let tx=0,ty=0,x=0,y=0,shine=0,target=0,frame=0;
  function tick() {
    x+=(tx-x)*.12; y+=(ty-y)*.12; shine+=(target-shine)*.14;
    surface.style.setProperty('--px',x.toFixed(3));
    surface.style.setProperty('--py',y.toFixed(3));
    surface.style.setProperty('--shine',shine.toFixed(3));
    if(Math.abs(tx-x)+Math.abs(ty-y)+Math.abs(target-shine)>.002) frame=requestAnimationFrame(tick);
    else frame=0;
  }
  const run=()=>{if(!frame) frame=requestAnimationFrame(tick);};
  const reset=()=>{tx=ty=target=0;run();};
  function move(e) {
    const r=area.getBoundingClientRect();
    if(r.bottom<0 || r.top>innerHeight || !r.width || !r.height) return;
    const dx=Math.max(r.left-e.clientX,0,e.clientX-r.right);
    const dy=Math.max(r.top-e.clientY,0,e.clientY-r.bottom);
    const distance=Math.hypot(dx,dy);
    const radius=e.pointerType==='touch'?45:140;
    if(distance>radius){if(target) reset();return;}
    const u=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));
    const v=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));
    tx=(u-.5)*2;ty=(v-.5)*2;target=1-distance/radius;
    ['--lx','--glx'].forEach(k=>surface.style.setProperty(k,u*100+'%'));
    ['--ly','--gly'].forEach(k=>surface.style.setProperty(k,v*100+'%'));
    run();
  }
  addEventListener('pointermove',e=>{if(e.pointerType!=='touch' || e.buttons) move(e);},{passive:true});
  addEventListener('pointerdown',move,{passive:true});
  addEventListener('pointerup',e=>{if(e.pointerType==='touch') reset();},{passive:true});
  addEventListener('pointercancel',reset,{passive:true});
  document.addEventListener('pointerleave',reset);
  addEventListener('scroll',()=>{if(target) reset();},{passive:true});
}
interactiveCharacter($('.portrait .par'), $('.portrait .par'));
interactiveCharacter($('.den'), $('.den'));

// Show a local loading indicator for each preview.
$$('.shot img').forEach(img=>{
  const spinner=document.createElement('span');
  spinner.className='image-loader';spinner.setAttribute('aria-hidden','true');
  img.before(spinner);
  const done=()=>{spinner.hidden=true;};
  img.addEventListener('load',done,{once:true});
  img.addEventListener('error',done,{once:true});
  if(img.complete && img.naturalWidth) done();
});

// Load gallery previews only as the strip approaches the viewport.
const previews = $$('img[data-src]');
function loadPreview(img) {
  if (img.getAttribute('src') !== img.dataset.src) img.src=img.dataset.src;
}

if ('IntersectionObserver' in window && previews.length) {
  const strip = $('.unified-panel .gallery');
  const nearby = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      nearby.unobserve(entry.target);
      const inStrip = new IntersectionObserver(items => {
        items.forEach(item => {
          if (!item.isIntersecting) return;
          loadPreview(item.target); inStrip.unobserve(item.target);
        });
      }, {root:strip, rootMargin:'0px 420px', threshold:0});
      previews.forEach(img => inStrip.observe(img));
    });
  }, {rootMargin:'500px'});
  if (strip) nearby.observe(strip);
  else previews.forEach(loadPreview);
} else previews.forEach(loadPreview);

// Lightweight reading progress, updated only while scrolling.
const progress = document.createElement('div');
progress.className='scroll-progress';
progress.setAttribute('aria-hidden','true');
document.body.append(progress);
let progressFrame=0, pageRange=1;
const measure=()=>{pageRange=Math.max(1,root.scrollHeight-innerHeight);};
const paintProgress=()=>{
  progress.style.transform='scaleX('+Math.max(0,Math.min(1,scrollY/pageRange))+')';
  progressFrame=0;
};
const queueProgress=()=>{if(!progressFrame) progressFrame=requestAnimationFrame(paintProgress);};
measure(); queueProgress();
addEventListener('scroll',queueProgress,{passive:true});
addEventListener('resize',()=>{measure();queueProgress();},{passive:true});
addEventListener('load',measure,{once:true});
if ('ResizeObserver' in window) new ResizeObserver(measure).observe(document.body);

if (!calm && 'IntersectionObserver' in window) {
  const elements=$$('#services .cards .glass, #connect .cards .glass, #contact form');
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting) return;
      entry.target.classList.add('is-visible'); observer.unobserve(entry.target);
    });
  },{threshold:.1});
  document.body.classList.add('motion-ready');
  elements.forEach((el,i)=>{
    el.classList.add('motion-enter');
    el.style.setProperty('--motion-delay',(i%4)*65+'ms');
    observer.observe(el);
  });
}
