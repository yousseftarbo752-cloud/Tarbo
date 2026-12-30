const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const root=document.documentElement;
root.classList.add('js');
let lang='en';
try{lang=localStorage.getItem('tarbo-lang')==='ar'?'ar':'en';}catch{}
function setLanguage(l){
  lang=l;root.lang=l;root.dir=l==='ar'?'rtl':'ltr';
  $$('[data-en][data-ar]').forEach(e=>e.textContent=e.dataset[l]);
  $('#lang').textContent=l==='ar'?'EN':'AR';
  $('.x').ariaLabel=l==='ar'?'إغلاق':'Close';
  $('.prev').ariaLabel=l==='ar'?'السابق':'Previous';
  $('.next').ariaLabel=l==='ar'?'التالي':'Next';
  try{localStorage.setItem('tarbo-lang',l);}catch{}
}
setLanguage(lang);
$('#lang').addEventListener('click',()=>setLanguage(lang==='ar'?'en':'ar'));
const burger=$('.burger'), nav=$('.nav nav');
burger.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');burger.setAttribute('aria-expanded',open);
});
nav.addEventListener('click',()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded','false');});
const cards=$$('.archive-card');
let filter='all', current=0, visible=cards;
$$('[data-filter]').forEach(b=>b.addEventListener('click',()=>{
  filter=b.dataset.filter;
  $$('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  cards.forEach(c=>c.hidden=filter!=='all' && c.dataset.cat!==filter);
  visible=cards.filter(c=>!c.hidden);
}));
const box=$('.lightbox'), big=box.querySelector('img');
function show(i){
  current=(i+visible.length)%visible.length;
  big.src=visible[current].href;
  big.alt=visible[current].querySelector('img').alt;
}
cards.forEach(c=>c.addEventListener('click',e=>{
  if(!box.showModal) return;
  e.preventDefault();show(visible.indexOf(c));box.showModal();document.body.style.overflow='hidden';
}));
box.addEventListener('close',()=>document.body.style.overflow='');
box.addEventListener('click',e=>{
  if(e.target===box || e.target.closest('.x')) box.close();
  else if(e.target.closest('.prev')) show(current-1);
  else if(e.target.closest('.next')) show(current+1);
});
box.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft') show(current-1);
  if(e.key==='ArrowRight') show(current+1);
});
