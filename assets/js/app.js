document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
  const quoteType=document.querySelector('#quote-form select[name="type"]');
  if(quoteType){
    const requestedType=new URLSearchParams(window.location.search).get('type');
    if(requestedType&&Array.from(quoteType.options).some(option=>option.value===requestedType)){
      quoteType.value=requestedType;
    }
  }
  const btn=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.main-nav');
  if(!btn||!nav) return;
  const products=nav.querySelector('.product-menu');
  const closeMenu=()=>{nav.classList.remove('open');btn.setAttribute('aria-expanded','false');if(products)products.open=false;};
  btn.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    btn.setAttribute('aria-expanded',String(open));
  });
  nav.addEventListener('click',event=>{if(event.target.closest('a')) closeMenu();});
  document.addEventListener('click',event=>{
    if(!nav.contains(event.target)&&!btn.contains(event.target)) closeMenu();
    else if(products&&!products.contains(event.target))products.open=false;
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'){if(products?.open){products.open=false;products.querySelector('summary')?.focus();}else if(nav.classList.contains('open')){closeMenu();btn.focus();}}
  });
  window.matchMedia('(min-width:1081px)').addEventListener('change',event=>{if(event.matches) closeMenu();});
});

