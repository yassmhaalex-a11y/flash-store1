const state={products:[],categories:[],banners:[],featured:[],featuredIndex:0,heroIndex:0,selectedCategory:null,selectedPlatform:null,search:"",productsPage:1};const PRODUCTS_PAGE_SIZE=12;
const money=n=>`${Number(n||0).toLocaleString()} EGP`;
const esc=s=>String(s??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]));
const img=u=>u||"data:image/svg+xml;charset=UTF-8,"+encodeURIComponent('<svg xmlns="http://w3.org" width="1200" height="700"><rect width="100%" height="100%" fill="#151922"/><text x="50%" y="50%" fill="#ffb000" font-size="52" font-family="Arial" font-weight="700" text-anchor="middle">FLASH STORE</text></svg>');
function renderAbout(text){
 const root=document.querySelector('#aboutText');if(!root)return;
 root.replaceChildren();
 const lines=String(text||'').replace(/\r\n?/g,'\n').split('\n');
 for(const line of lines){
  const trimmed=line.trim();
  if(!trimmed){const gap=document.createElement('div');gap.className='about-gap';root.append(gap);continue}
  const m=trimmed.match(/^(#{1,3})\s+(.+)$/);
  const el=document.createElement(m?'h'+Math.min(m[1].length+2,5):'p');
  const content=m?m[2]:line;
  const pieces=content.split(/(\*\*[^*]+\*\*)/g);
  for(const part of pieces){if(part.startsWith('**')&&part.endsWith('**')&&part.length>4){const b=document.createElement('strong');b.textContent=part.slice(2,-2);el.append(b)}else el.append(document.createTextNode(part))}
  root.append(el);
 }
}
function toast(x){const t=document.querySelector("#toast");t.textContent=x;t.style.display="block";clearTimeout(window._t);window._t=setTimeout(()=>t.style.display="none",2200)}
function cart(){try{return JSON.parse(localStorage.flashCart||"[]")}catch{return[]}}
function saveCart(c){localStorage.flashCart=JSON.stringify(c);const count=c.reduce((a,b)=>a+b.quantity,0);document.querySelectorAll("#cartCount,#cartCountDesktop").forEach(el=>el.textContent=count)}
function addCart(p,opt){const c=cart(),key=p.id+":"+(opt?.id||"");const x=c.find(i=>i.key===key);if(x)x.quantity++;else c.push({key,product_id:p.id,option_id:opt?.id||null,name:p.name,option_name:opt?.name||"",price:Number(opt?.effective_price??opt?.price??p.effective_price??p.price),image:opt?.image_url||p.image_url,quantity:1});saveCart(c);toast("Added to cart")}
function card(p){const options=p.options||[];const soldOut=options.length?options.every(o=>o.stock_quantity!=null&&Number(o.stock_quantity)<=0):(p.stock_quantity!=null&&Number(p.stock_quantity)<=0);const price=options.length?Math.min(...options.map(o=>Number(o.effective_price??o.price))):p.price;return `<article class="product-card ${soldOut?'is-sold-out':''}" onclick="location.href='/product.html?id=${encodeURIComponent(p.id)}'"><img src="${img((p.images||[])[0]||p.image_url)}" alt=""><div class="product-info"><button class="flash-heart" type="button" data-wishlist-id="${esc(p.id)}" onclick="event.stopPropagation();flashToggleWishlist('${esc(p.id)}')" aria-label="Add to wishlist">♡</button>${soldOut?'<span class="v56-soldout">OUT OF STOCK</span>':''}${p.discount_badge?'<span class="badge">DEAL</span>':''}${p.old_price>price&&price>0?`<span class="flash-discount">-${Math.round((1-price/p.old_price)*100)}%</span>`:''}<h3>${esc(p.name)}</h3><div><span class="price">${money(price)}</span>${p.old_price>price?`<span class="old">${money(p.old_price)}</span>`:""}</div><div class="card-actions"><a class="small-btn" href="/product.html?id=${encodeURIComponent(p.id)}" onclick="event.stopPropagation()">View</a><a class="btn" href="/product.html?id=${encodeURIComponent(p.id)}" onclick="event.stopPropagation()">${soldOut?'VIEW DETAILS':'BUY NOW'}</a></div></div></article>`}
function categoryMini(c){return `<a class="hero-category-card" href="/category.html?id=${encodeURIComponent(c.id)}"><span class="hero-cat-image">${c.image_url?`<img src="${img(c.image_url)}" alt="">`:''}</span><span><strong>${esc(c.name)}</strong><small>${esc(c.description||'Explore products')}</small></span><b>›</b></a>`}
function renderHero(){
  const b=state.banners.filter(x=>x.active!==false),hero=document.querySelector('#hero');
  const ov=document.querySelector('#heroOverlay');
  const imgEl=document.querySelector('#heroImg');
  if(!b.length){
    hero.classList.add('hero-empty');
    imgEl.src=img('');
    imgEl.style.cursor='default';
    imgEl.onclick=null;
    document.querySelector('#heroDots').innerHTML='';
    ov?.classList.add('hidden');
  }else{
    hero.classList.remove('hero-empty');
    const x=b[state.heroIndex%b.length];
    const targetUrl=x.product_id?`/product.html?id=${encodeURIComponent(x.product_id)}`:(x.category_id?`/category.html?id=${encodeURIComponent(x.category_id)}`:'#products');
    imgEl.src=img(x.image_url);
    imgEl.style.cursor='pointer';
    imgEl.onclick=()=>{if(targetUrl.startsWith('#'))document.querySelector(targetUrl)?.scrollIntoView({behavior:'smooth'});else location.href=targetUrl};
    document.querySelector('#heroDots').innerHTML=b.map((_,i)=>`<button class="dot ${i===state.heroIndex%b.length?'active':''}" onclick="setHero(${i})"></button>`).join('');
    if(ov){
      const product=x.product_id?state.products.find(p=>String(p.id)===String(x.product_id)):null;
      const category=x.category_id?state.categories.find(c=>String(c.id)===String(x.category_id)):null;
      const hasText=Boolean((x.overlay_title||x.title||'').trim()||(x.overlay_text||x.text||'').trim());
      ov.className=`hero-overlay ${x.overlay_position||'bottom-left'} ${(x.overlay_enabled&&hasText)?'':'hidden'}`;
      document.querySelector('#heroOverlayTitle').textContent=x.overlay_title||x.title||'';
      document.querySelector('#heroOverlayText').textContent=x.overlay_text||x.text||'';
      document.querySelector('#heroOverlayCategory').textContent=x.overlay_show_category?(product?.category_name||product?.platform||category?.name||''):'';
      const price=product?.options?.length?Math.min(...product.options.map(o=>Number(o.effective_price??o.price))):product?.price;
      document.querySelector('#heroOverlayPrice').textContent=x.overlay_show_price&&price?money(price):'';
      const ob=document.querySelector('#heroOverlayBtn');
      const btnText=(x.overlay_button_text||x.button_text||'').trim();
      ob.textContent=btnText;
      ob.style.display=btnText?'inline-block':'none';
      ob.href=targetUrl;
    }
  }
}
function render(){const cats=state.categories;document.querySelector('#categoriesGrid') && (document.querySelector('#categoriesGrid').innerHTML=cats.map(c=>`<a class="category-card" href="/category.html?id=${encodeURIComponent(c.id)}"><div class="category-cover">${c.image_url?`<img src="${img(c.image_url)}" alt="">`:''}</div><strong>${esc(c.name)}</strong><span class="muted">${esc(c.description||'Explore category')}</span></a>`).join('')||'<p class="muted">No categories yet.</p>');document.querySelector('#heroCategoriesGrid').innerHTML=cats.slice(0,6).map(categoryMini).join('')||'<p class="muted">Add categories from the Admin Panel.</p>';document.querySelector('#drawerCats').innerHTML=cats.map(c=>`<a href="/category.html?id=${encodeURIComponent(c.id)}">${esc(c.name)}</a>`).join('')||'<p class="muted">No categories yet.</p>';let list=state.products.filter(p=>p.active!==false);if(state.selectedCategory)list=list.filter(p=>String(p.category_id)===String(state.selectedCategory));if(state.selectedPlatform)list=list.filter(p=>(p.platform||'').toLowerCase()===state.selectedPlatform.toLowerCase());if(state.search){const q=state.search.toLowerCase();list=list.filter(p=>(`${p.name||''} ${p.description||''} ${p.platform||''} ${p.category_name||''}`).toLowerCase().includes(q))}const productPages=Math.max(1,Math.ceil(list.length/PRODUCTS_PAGE_SIZE));state.productsPage=Math.min(state.productsPage,productPages);const shownProducts=list.slice((state.productsPage-1)*PRODUCTS_PAGE_SIZE,state.productsPage*PRODUCTS_PAGE_SIZE);document.querySelector('#productsGrid').innerHTML=shownProducts.map(card).join('')||'<p class="muted">No products found.</p>';document.querySelector('#productsPagination').innerHTML=productPages>1?Array.from({length:productPages},(_,i)=>`<button class="small-btn ${i+1===state.productsPage?'active-page':''}" onclick="goProductsPage(${i+1})">${i+1}</button>`).join(''):'';document.querySelector('#productHeading').textContent=state.search?`Search results for: ${state.search}`:state.selectedCategory?'Category Products':state.selectedPlatform?state.selectedPlatform+' Products':'Products';state.featured=state.products.filter(p=>p.featured);const max=Math.max(0,state.featured.length-4);state.featuredIndex=Math.min(state.featuredIndex,max);document.querySelector('#featuredGrid').innerHTML=state.featured.slice(state.featuredIndex,state.featuredIndex+4).map(card).join('')||'<p class="muted">Featured products will appear here.</p>';const cutoff=Date.now()-60*24*60*60*1000;document.querySelector('#newGrid').innerHTML=state.products.filter(p=>new Date(p.created_at).getTime()>=cutoff).slice(0,30).map(card).join('')||'<p class="muted">No newly added products.</p>';const plats=[...new Set(state.products.map(p=>p.platform).filter(Boolean))];document.querySelector('#platformGrid').innerHTML=plats.map(x=>`<button class="platform-card" onclick="filterPlatform('${esc(x)}')"><div class="platform-icon">${esc(x)}</div><strong>${esc(x)}</strong><span class="muted">View products</span></button>`).join('')||'<p class="muted">Platforms appear as products are added.</p>';renderHero();window.flashEnhanceCards?.();window.flashRenderRecently?.(state.products)}
window.goProductsPage=p=>{state.productsPage=p;render();document.querySelector('#products')?.scrollIntoView({behavior:'smooth'})};window.filterPlatform=x=>{state.selectedPlatform=x;state.selectedCategory=null;state.productsPage=1;render();document.querySelector('#products').scrollIntoView({behavior:'smooth'})};window.setHero=i=>{state.heroIndex=i;renderHero()};
async function fetchStoreWithRetry(){let last;for(let attempt=0;attempt<3;attempt++){try{const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),12000);let response;try{response=await fetch('/api/store',{signal:controller.signal,cache:'no-store'})}finally{clearTimeout(timer)}if(!response.ok)throw Error('Store data could not load ('+response.status+')');return await response.json()}catch(e){last=e;if(attempt<2)await new Promise(resolve=>setTimeout(resolve,500*(attempt+1)))}}throw last}
async function load(){try{const mePromise=fetch('/api/me').then(r=>r.ok?r.json():null).catch(()=>null);const d=await fetchStoreWithRetry();if(d.error)throw Error(d.error);state.categories=d.categories||[];state.products=(d.products||[]).map(p=>({...p,category_name:(d.categories||[]).find(c=>String(c.id)===String(p.category_id))?.name||''}));state.banners=d.banners||[];window.flashFeatures=d.features||{};initFlashExtras();const s=d.settings?.[0];if(s){document.title=s.store_name||'FLASH STORE';document.querySelector('#aboutTitle').textContent=s.about_title||'About FLASH STORE';renderAbout(s.about_text||'');document.querySelector('#supportTitle').textContent=s.support_title||'Support';document.querySelector('#supportText').textContent=s.support_text||'Need help? Contact us on WhatsApp.';const wa=String(s.whatsapp||'').replace(/[^0-9]/g,'');const sb=document.querySelector('#supportBtn');if(sb)sb.href=wa?`https://wa.me{wa}`:'#'}const me=await mePromise;const al=document.querySelector('#accountLink');const ald=document.querySelector('#accountLinkDesktop');[al,ald].filter(Boolean).forEach(a=>{a.textContent=me?'Sign Out':'Sign In';a.href='/account.html';a.onclick=me?async e=>{e.preventDefault();await fetch('/api/auth',{method:'DELETE'});location.reload()}:null});render()}catch(e){toast('Could not load store. Retrying...');console.error(e);setTimeout(load,5000)}}
document.querySelector('#search').oninput=e=>{state.search=e.target.value;state.productsPage=1;render()};document.querySelector('#search').onkeydown=e=>{if(e.key==='Enter'){const q=e.target.value.trim();if(q)location.href='/search.html?q='+encodeURIComponent(q)}};document.querySelector('#prevFeatured').onclick=()=>{state.featuredIndex=Math.max(0,state.featuredIndex-1);render()};document.querySelector('#nextFeatured').onclick=()=>{state.featuredIndex=Math.min(Math.max(0,state.featured.length-4),state.featuredIndex+1);render()};document.querySelector('#heroPrev').onclick=()=>{if(state.banners.length){state.heroIndex=(state.heroIndex-1+state.banners.length)%state.banners.length;renderHero()}};document.querySelector('#heroNext').onclick=()=>{if(state.banners.length){state.heroIndex=(state.heroIndex+1)%state.banners.length;renderHero()}};document.querySelector('#menuBtn').onclick=()=>document.querySelector('#drawer').classList.add('open');document.querySelector('#closeDrawer').onclick=()=>document.querySelector('#drawer').classList.remove('open');saveCart(cart());load();setInterval(()=>{if(state.banners.length){state.heroIndex=(state.heroIndex+1)%state.banners.length;renderHero()}},5000);
