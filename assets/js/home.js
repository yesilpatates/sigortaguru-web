// Skip the optional scroll sequence without playing intermediate scenes.
(() => {
  const skip=document.querySelector('.journey-skip'),target=document.getElementById('kesfet');
  if(!skip||!target)return;
  skip.addEventListener('click',()=>{
    const header=document.querySelector('.site-header');
    const top=target.getBoundingClientRect().top+window.scrollY-(header?.getBoundingClientRect().height||0)+1;
    const old=document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior='auto';
    window.scrollTo({top:Math.max(0,top),left:0,behavior:'auto'});
    target.focus({preventScroll:true});
    requestAnimationFrame(()=>{document.documentElement.style.scrollBehavior=old});
  });
})();
(() => {
  const root=document.querySelector('#mapNodes'), detail=document.querySelector('#mapDetail');
  if(!root||!detail)return;
  const groups=[{"name": "Araç", "title": "Aracınızı koruyun", "desc": "Yolculuklarınız için trafik ve kasko seçeneklerini inceleyin.", "slug": "arac", "products": [{"url": "urun/trafik-sigortasi.html", "name": "Trafik Sigortası"}, {"url": "urun/kasko-sigortasi.html", "name": "Kasko"}]}, {"name": "Ev & İşyeri", "title": "Yaşam alanınızı koruyun", "desc": "Eviniz, işyeriniz ve eşyalarınız için güvence seçeneklerini keşfedin.", "slug": "ev-isyeri", "products": [{"url": "urun/konut-sigortasi.html", "name": "Konut Sigortası"}, {"url": "urun/dask.html", "name": "DASK"}, {"url": "urun/isyeri-sigortasi.html", "name": "İşyeri Sigortası"}]}, {"name": "Sağlık", "title": "Sağlığınızı koruyun", "desc": "İhtiyacınıza göre sağlık sigortası seçeneklerini değerlendirin.", "slug": "saglik", "products": [{"url": "urun/tamamlayici-saglik-sigortasi.html", "name": "Tamamlayıcı Sağlık"}, {"url": "urun/ozel-saglik-sigortasi.html", "name": "Özel Sağlık Sigortası"}, {"url": "urun/seyahat-saglik-sigortasi.html", "name": "Seyahat Sağlık Sigortası"}]}, {"name": "Hayat", "title": "Geleceğinizi planlayın", "desc": "Sevdikleriniz ve geleceğiniz için farklı güvence seçeneklerini keşfedin.", "slug": "hayat", "products": [{"url": "urun/ferdi-kaza-sigortasi.html", "name": "Ferdi Kaza"}, {"url": "urun/bireysel-emeklilik-sigortasi.html", "name": "Bireysel Emeklilik Sigortası"}, {"url": "urun/evcil-hayvan-sigortasi.html", "name": "Evcil Hayvan Sigortası"}]}];
  const render=i=>{
    const g=groups[i]; if(!g)return;
    detail.replaceChildren();
    const heading=document.createElement('h3'); heading.textContent=g.title;
    const desc=document.createElement('p');desc.textContent=g.desc;
    const tags=document.createElement('div'); tags.className='map-tags';
    g.products.forEach(p=>{const a=document.createElement('a');a.href=location.pathname.endsWith('/masaustu.html')?'/masaustu.html?sayfa='+encodeURIComponent(p.url):p.url;a.textContent=p.name;tags.append(a)});
    detail.append(heading,desc,tags);
    root.querySelectorAll('[data-node]').forEach(b=>{const active=Number(b.dataset.node)===i;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active));});
  };
  root.addEventListener('click',e=>{const b=e.target.closest('[data-node]');if(b)render(Number(b.dataset.node));});
})();
