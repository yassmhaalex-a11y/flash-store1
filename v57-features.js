(()=>{'use strict';
const KEY='flash_v57_wishlist',REC='flash_v57_recent';
const read=k=>{try{const v=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(v)?v:[]}catch{return[]}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const id=x=>String(x??'');
window.flashToggleWishlist=function(value){const k=id(value);let list=read(KEY).map(id);list=list.includes(k)?list.filter(x=>x!==k):[k,...list];write(KEY,list);window.flashEnhanceCards();window.dispatchEvent(new Event('flash-wishlist-change'))};
window.flashEnhanceCards=function(){const saved=new Set(read(KEY).map(id));document.querySelectorAll('[data-wishlist-id]').forEach(b=>{const yes=saved.has(b.dataset.wishlistId);b.classList.toggle('is-saved',yes);b.textContent=b.classList.contains('flash-heart-detail')?(yes?'♥ Saved to Wishlist':'♡ Save to Wishlist'):(yes?'♥':'♡')})};
window.flashRecordViewed=function(product){if(!product?.id)return;const item={id:id(product.id),name:String(product.name||''),image:String(product.images?.[0]||product.image_url||''),price:Number(product.effective_price??product.price)||0};write(REC,[item,...read(REC).filter(x=>id(x.id)!==item.id)].slice(0,12))};
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));
function cards(list){return list.map(x=>`<a class="product-card flash-mini-card" href="/product.html?id=${encodeURIComponent(x.id)}"><img loading="lazy" src="${esc(x.image)}" alt=""><div class="product-info"><h3>${esc(x.name)}</h3>${x.price?`<span class="price">${Number(x.price).toLocaleString()} EGP</span>`:''}<span class="flash-mini-view">View Product →</span></div></a>`).join('')}
window.flashRenderRecently=function(products){const section=document.getElementById('recentlyViewed'),target=document.getElementById('recentlyViewedGrid');if(!section||!target)return;const active=new Map((products||[]).filter(x=>x.active!==false).map(x=>[id(x.id),x]));const list=read(REC).filter(x=>active.has(id(x.id))).slice(0,6);section.hidden=!list.length;target.innerHTML=cards(list)};
const nav=document.createElement('nav');nav.className='flash-bottom-nav';
const links=[['⌂','Home','/'],['⌕','Search','/search.html'],['♡','Wishlist','/wishlist.html'],['📦','Orders','/account.html#orders'],['🛒','Cart','/checkout.html']];
nav.innerHTML=links.map(([icon,label,href])=>`<a href="${href}" ${location.pathname===href?'class="active"':''}><span aria-hidden="true">${icon}</span>${label}</a>`).join('');
document.body.appendChild(nav);
if(location.pathname==='/wishlist.html'){const root=document.getElementById('wishlistGrid');const load=async()=>{if(!root)return;const ids=new Set(read(KEY).map(id));try{const r=await fetch('/api/store');const d=await r.json();const items=(d.products||[]).filter(x=>ids.has(id(x.id))&&x.active!==false).map(x=>({id:x.id,name:x.name,image:x.images?.[0]||x.image_url,price:x.effective_price??x.price}));root.innerHTML=items.length?cards(items):'<div class="flash-wishlist-empty">Your wishlist is empty.</div>'}catch{root.textContent='Could not load wishlist.'}};load();window.addEventListener('flash-wishlist-change',load)}
window.flashEnhanceCards();
if(location.pathname==='/'||location.pathname==='/index.html'){const recent=document.getElementById('recentlyViewed'),grid=document.getElementById('recentlyViewedGrid');if(recent&&grid){const draw=()=>{const list=read(REC).slice(0,6);recent.hidden=!list.length;grid.innerHTML=cards(list)};draw();window.addEventListener('storage',draw)}}
})();
/* Christmas Offers, Countdown, Snowfall & Sleek Category Scrollbar */
(()=>{
  const END_DATE=new Date('2027-01-07T23:59:59+02:00').getTime();
  setInterval(()=>{const st=document.getElementById('supportText');if(st&&st.textContent.includes('[XMAS:'))st.textContent=st.textContent.replace(/\s*\[XMAS:[^\]]*\]/g,'').trim()},300);

  const scrollSt=document.createElement('style');
  scrollSt.textContent=`
    .hero-category-list, .hero-categories{
      scrollbar-width:thin!important;
      scrollbar-color:#ffb000 #12151c!important;
    }
    .hero-category-list::-webkit-scrollbar, .hero-categories::-webkit-scrollbar{
      width:5px!important;
      height:5px!important;
    }
    .hero-category-list::-webkit-scrollbar-track, .hero-categories::-webkit-scrollbar-track{
      background:#0e1118!important;
      border-radius:999px!important;
    }
    .hero-category-list::-webkit-scrollbar-thumb, .hero-categories::-webkit-scrollbar-thumb{
      background:linear-gradient(180deg,#ff3b30,#ffb000)!important;
      border-radius:999px!important;
    }
    .hero-category-list{
      max-height:375px!important;
      overflow-y:auto!important;
      padding-right:6px!important;
    }
  `;
  document.head.appendChild(scrollSt);

  if(Date.now()<=END_DATE){
    const st=document.createElement('style');
    st.textContent=`.xmas-bar{background:linear-gradient(90deg,#8b0000,#d92626,#14532d);color:#fff;padding:10px 14px;display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;cursor:pointer;position:relative;z-index:1001;border-bottom:1px solid rgba(255,215,0,.35)}.xmas-title{font-weight:800;font-size:14px;display:flex;align-items:center;gap:6px}.xmas-timer{display:flex;align-items:center;gap:6px;font-family:monospace;font-weight:800;font-size:13px}.xmas-box{background:rgba(11,13,18,.78);border:1px solid rgba(255,215,0,.45);color:#ffd700;padding:4px 8px;border-radius:8px;min-width:44px;text-align:center}.xmas-box small{display:block;font-size:9px;color:#e5e7eb;font-family:sans-serif;font-weight:700}.xmas-cta{background:#ffd700;color:#0b0d12;font-weight:900;font-size:12px;padding:6px 13px;border-radius:999px;white-space:nowrap}.xmas-snow-wrap{position:fixed;inset:0;pointer-events:none;z-index:9998;overflow:hidden}.xmas-flake{position:absolute;top:-20px;color:#fff;user-select:none;opacity:.85;animation:xmasFall linear infinite}@keyframes xmasFall{0%{transform:translateY(-20px) translateX(0)}100%{transform:translateY(105vh) translateX(-12px)}}.xmas-cat-card{border:1.5px solid rgba(255,215,0,.55)!important;background:linear-gradient(135deg,rgba(139,0,0,.35),rgba(20,83,45,.35))!important}`;
    document.head.appendChild(st);
    const snow=document.createElement('div');snow.className='xmas-snow-wrap';
    for(let i=0;i<30;i++){const f=document.createElement('span');f.className='xmas-flake';f.textContent=['❄','❅','❆'][i%3];f.style.left=(Math.random()*100).toFixed(1)+'%';f.style.fontSize=(10+Math.random()*10).toFixed(0)+'px';f.style.animationDuration=(6+Math.random()*7).toFixed(1)+'s';f.style.animationDelay=(-Math.random()*8).toFixed(1)+'s';snow.appendChild(f)}
    document.body.appendChild(snow);
    const bar=document.createElement('div');bar.className='xmas-bar';
    bar.innerHTML=`<span class="xmas-title">🎄 Christmas Offers Live Now!</span><div class="xmas-timer" id="xmasTimer"></div><span class="xmas-cta">View Offers →</span>`;
    bar.onclick=()=>location.href='/search.html?christmas=1';
    document.body.insertBefore(bar,document.body.firstChild);
    const timerEl=bar.querySelector('#xmasTimer');
    const tick=()=>{const diff=END_DATE-Date.now();if(diff<=0){bar.remove();snow.remove();return}const d=Math.floor(diff/86400000),h=Math.floor((diff%86400000)/3600000),m=Math.floor((diff%3600000)/60000),s=Math.floor((diff%60000)/1000);timerEl.innerHTML=`<div class="xmas-box">${String(d).padStart(2,'0')}<small>DAYS</small></div><div class="xmas-box">${String(h).padStart(2,'0')}<small>HRS</small></div><div class="xmas-box">${String(m).padStart(2,'0')}<small>MIN</small></div><div class="xmas-box">${String(s).padStart(2,'0')}<small>SEC</small></div>`};
    tick();setInterval(tick,1000);
    setInterval(()=>{
      const hc=document.getElementById('heroCategoriesGrid');if(hc&&!document.getElementById('xmasHeroCat')){const a=document.createElement('a');a.id='xmasHeroCat';a.href='/search.html?christmas=1';a.className='hero-category-card xmas-cat-card';a.innerHTML=`<span class="hero-cat-image" style="display:grid;place-items:center;font-size:22px">🎄</span><span><strong>Christmas Offers</strong><small>Special deals until Jan 7</small></span><b>›</b>`;hc.insertBefore(a,hc.firstChild)}
      const mc=document.getElementById('categoriesGrid');if(mc&&!document.getElementById('xmasMainCat')){const a=document.createElement('a');a.id='xmasMainCat';a.href='/search.html?christmas=1';a.className='category-card xmas-cat-card';a.innerHTML=`<div class="category-cover" style="display:grid;place-items:center;font-size:46px">🎄</div><strong>Christmas Offers</strong><span class="muted">Limited offers until Jan 7</span>`;mc.insertBefore(a,mc.firstChild)}
    },500);
    if(location.pathname==='/search.html'&&new URLSearchParams(location.search).get('christmas')==='1'){
      (async()=>{try{const r=await fetch('/api/store',{cache:'no-store'});const d=await r.json();const raw=String(d.settings?.[0]?.support_text||'');const m=raw.match(/\[XMAS:([^\]]*)\]/);const xmasIds=new Set(m?m[1].split(',').map(s=>s.trim()).filter(Boolean):[]);const cats=d.categories||[];const list=(d.products||[]).filter(p=>p.active!==false&&xmasIds.has(String(p.id))).map(p=>({...p,category_name:cats.find(c=>String(c.id)===String(p.category_id))?.name||''}));document.title='🎄 Christmas Offers — FLASH STORE';const wait=setInterval(()=>{const head=document.getElementById('heading'),res=document.getElementById('results');if(head&&res&&typeof products!=='undefined'){clearInterval(wait);products=list;if(typeof render==='function')render('');head.textContent=`🎄 Christmas Offers (${list.length})`}},150)}catch(_){}})();
    }
  }
  setInterval(()=>{const b=document.getElementById('supportBtn');if(!b)return;const h=b.getAttribute('href')||'',d=h.replace(/[^0-9]/g,'');if(d&&!h.includes('wa.me'+String.fromCharCode(47)+d))b.href='https:'+String.fromCharCode(47,47)+'wa.me'+String.fromCharCode(47)+d},400);
})();
/* Clean Mobile Header, Sleek Pagination, Full Account Menu & Quick Cart */
(()=>{
  const st=document.createElement('style');
  st.textContent=`
    .flash-acc-wrap{position:relative;display:inline-flex;align-items:center}
    .flash-acc-btn{display:inline-flex;align-items:center;gap:5px;background:#151923;border:1px solid #2c3446;color:#fff;padding:7px 11px;border-radius:11px;font-size:13px;font-weight:700;cursor:pointer;white-space:nowrap}
    .flash-acc-btn:hover{border-color:#ffb000;color:#ffb000}
    .flash-acc-drop{position:absolute;top:calc(100% + 8px);right:0;width:255px;background:#131720;border:1px solid #2c3446;border-radius:16px;padding:14px;box-shadow:0 22px 55px rgba(0,0,0,.92);z-index:999999;text-align:left}
    .flash-acc-drop.hidden{display:none!important}
    .flash-acc-info{padding-bottom:10px;margin-bottom:10px;border-bottom:1px solid #232936}
    .flash-acc-name{font-weight:800;font-size:14px;color:#fff;margin-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .flash-acc-email{font-size:12px;color:#9ca3af;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .flash-acc-link{display:flex;align-items:center;gap:8px;width:100%;padding:10px;border-radius:10px;color:#e5e7eb;text-decoration:none;font-size:13px;font-weight:700;background:transparent;border:0;cursor:pointer;text-align:left}
    .flash-acc-link:hover{background:#1d2330;color:#ffb000}
    .flash-acc-link.danger{color:#ff6b6b}
    .card-actions .v65-add-btn{background:#1a202c;border:1px solid #323b4e;color:#fff;font-weight:700;cursor:pointer;flex:1;text-align:center}
    .card-actions .v65-buy-btn{cursor:pointer;flex:1;text-align:center}
    .admin-pagination{display:flex!important;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;margin:28px 0 10px!important}
    .flash-pg-btn{min-width:40px;height:40px;padding:0 12px;border-radius:12px;border:1px solid #2b3242;background:#131720;color:#e5e7eb;font-weight:800;font-size:14px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}
    .flash-pg-btn.active{background:linear-gradient(135deg,#ff3b30,#ffb000);color:#0b0d12;border-color:transparent}
    .flash-pg-btn:disabled{opacity:.35;cursor:not-allowed}
    .flash-pg-dots{color:#6b7280;font-weight:800;padding:0 4px}
    @media(max-width:768px){
      #flashRating,#flashRatingDesktop,.flash-brand-four-stars,.header-actions a[href*="reviews"]{display:none!important}
      body:has(#hero) .search-wrap{display:none!important}
      .header-main{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:6px!important;padding:9px 10px!important;flex-wrap:nowrap!important}
      .header-main .brand{font-size:15px!important;font-weight:900!important;white-space:nowrap!important;flex-shrink:0!important}
      .v75-five-pill{display:inline-flex!important;align-items:center!important;gap:3px!important;background:rgba(255,176,0,.15)!important;border:1px solid rgba(255,176,0,.4)!important;color:#ffb000!important;font-size:11px!important;font-weight:800!important;padding:3px 7px!important;border-radius:8px!important;text-decoration:none!important;margin-right:auto!important;white-space:nowrap!important;flex-shrink:0!important}
      .header-actions{display:flex!important;align-items:center!important;gap:5px!important;flex-shrink:0!important}
      .header-actions > a{padding:6px 8px!important;font-size:12px!important;white-space:nowrap!important}
      .flash-acc-btn{padding:6px 9px!important;font-size:11px!important}
      .flash-acc-drop{position:fixed!important;top:64px!important;right:12px!important;left:12px!important;width:auto!important;max-width:340px!important;margin-left:auto!important}
    }
    @media(min-width:769px){.v75-five-pill{display:none!important}}
  `;
  document.head.appendChild(st);

  setInterval(()=>{
    document.querySelectorAll('.admin-pagination').forEach(box=>{
      const btns=[...box.querySelectorAll('button.small-btn')];
      if(!btns.length)return;
      const total=btns.length,cur=Math.max(0,btns.findIndex(b=>b.classList.contains('active-page')))+1;
      const fn=(btns[0].getAttribute('onclick')||'').split('(')[0]||'goProductsPage';
      const pages=[];
      for(let i=1;i<=total;i++){if(i===1||i===total||(i>=cur-1&&i<=cur+1))pages.push(i);else if(pages[pages.length-1]!=='...')pages.push('...')}
      let html=`<button type="button" class="flash-pg-btn" ${cur<=1?'disabled':''} onclick="${fn}(${cur-1})">‹</button>`;
      for(const p of pages)html+=p==='...'?`<span class="flash-pg-dots">•••</span>`:`<button type="button" class="flash-pg-btn ${p===cur?'active':''}" onclick="${fn}(${p})">${p}</button>`;
      html+=`<button type="button" class="flash-pg-btn" ${cur>=total?'disabled':''} onclick="${fn}(${cur+1})">›</button>`;
      box.innerHTML=html;
    });
  },250);
  function syncCart(){try{const c=JSON.parse(localStorage.getItem('flashCart')||'[]'),n=Array.isArray(c)?c.reduce((a,b)=>a+Number(b.quantity||0),0):0;document.querySelectorAll('#cartCount,#cartCountDesktop').forEach(el=>{if(el.textContent!==String(n))el.textContent=n})}catch(_){}}
  syncCart();setInterval(syncCart,400);

  let currentUser=null,authChecked=false;
  async function checkAuth(){try{const r=await fetch('/api/auth?mode=me',{credentials:'same-origin',cache:'no-store'});currentUser=r.ok?await r.json():null}catch(_){currentUser=null}authChecked=true;renderMenus()}
  function renderMenus(){
    const brand=document.querySelector('.header-main .brand');
    if(brand && !document.getElementById('v75FivePill')){
      const p=document.createElement('a');p.id='v75FivePill';p.href='/reviews.html';p.className='v75-five-pill';p.textContent='★ 5.0';
      brand.insertAdjacentElement('afterend',p);
    }
    if(!authChecked)return;
    document.querySelectorAll('#accountLink,#accountLinkDesktop,.header-actions a[href="/account.html"],.desktop-nav a[href="/account.html"],.header-actions a[href="/profile.html"],.desktop-nav a[href="/profile.html"]').forEach(oldEl=>{
      if(oldEl.closest('.flash-acc-wrap'))return;
      const wrap=document.createElement('div');wrap.className='flash-acc-wrap';
      const email=currentUser?.email||'',name=currentUser?.full_name||currentUser?.user_metadata?.full_name||(email?email.split('@')[0]:'Guest');
      wrap.innerHTML=`<button type="button" class="flash-acc-btn">👤 Account ▾</button><div class="flash-acc-drop hidden">${currentUser?`<div class="flash-acc-info"><div class="flash-acc-name">${name}</div><div class="flash-acc-email">${email}</div></div><a class="flash-acc-link" href="/profile.html">⚙️ Account Settings</a><a class="flash-acc-link" href="/account.html#orders">📦 My Orders</a><a class="flash-acc-link" href="/wishlist.html">♡ Wishlist</a><button type="button" class="flash-acc-link danger v75-out">🚪 Sign Out</button>`:`<div class="flash-acc-info"><div class="flash-acc-name">Welcome to FLASH STORE</div><div class="flash-acc-email">Sign in to manage your account</div></div><a class="flash-acc-link" href="/account.html">🔑 Sign In / Register</a>`}</div>`;
      const btn=wrap.querySelector('.flash-acc-btn'),drop=wrap.querySelector('.flash-acc-drop');
      btn.onclick=e=>{e.preventDefault();e.stopPropagation();document.querySelectorAll('.flash-acc-drop').forEach(d=>{if(d!==drop)d.classList.add('hidden')});drop.classList.toggle('hidden')};
      const out=wrap.querySelector('.v75-out');if(out)out.onclick=async()=>{await fetch('/api/auth',{method:'DELETE'});location.href='/'};
      oldEl.replaceWith(wrap);
    });
  }
  document.addEventListener('click',()=>document.querySelectorAll('.flash-acc-drop').forEach(d=>d.classList.add('hidden')));
  checkAuth();setInterval(renderMenus,400);

  let cache=null;
  async function getProds(){if(typeof state!=='undefined'&&Array.isArray(state.products)&&state.products.length)return state.products;if(cache)return cache;try{const r=await fetch('/api/store'),d=await r.json();cache=d.products||[];return cache}catch(_){return[]}}

  window.v65QuickCart=async function(id,go){
    const list=await getProds(),p=list.find(x=>String(x.id)===String(id));
    if(!p){location.href='/product.html?id='+encodeURIComponent(id);return}
    const opts=p.options||[];
    const opt=opts.length?[...opts].sort((a,b)=>Number(a.effective_price??a.price)-Number(b.effective_price??b.price))[0]:null;
    const stock=opt?(opt.stock_quantity==null?Infinity:Number(opt.stock_quantity)):(p.stock_quantity==null?Infinity:Number(p.stock_quantity));
    if(stock<=0){alert('Out of stock');return}
    let c=[];try{c=JSON.parse(localStorage.getItem('flashCart')||'[]')}catch(_){}
    const key=p.id+':'+(opt?.id||''),ex=c.find(i=>i.key===key);
    if(ex){if(ex.quantity>=stock){alert('Not enough stock');return}ex.quantity++}
    else c.push({key,product_id:p.id,option_id:opt?.id||null,name:p.name,option_name:opt?.name||'',price:Number(opt?.effective_price??opt?.price??p.effective_price??p.price),image:opt?.image_url||(p.images&&p.images[0])||p.image_url||'',quantity:1});
    localStorage.setItem('flashCart',JSON.stringify(c));syncCart();
    if(go)location.href='/checkout.html';
    else{let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.style.cssText='position:fixed;bottom:76px;right:16px;background:#151922;border:1px solid #ffb000;color:#fff;padding:10px 16px;border-radius:12px;z-index:99999;font-weight:700';document.body.appendChild(t)}t.textContent='🛒 Added to cart!';t.style.display='block';clearTimeout(window._t75);window._t75=setTimeout(()=>t.style.display='none',2000)}
  };

  setInterval(()=>{
    document.querySelectorAll('.product-card').forEach(card=>{
      const a=card.querySelector('.card-actions');if(!a||a.dataset.v65Done)return;
      const l=a.querySelector('a[href*="product.html?id="]');if(!l)return;
      const m=l.getAttribute('href').match(/id=([^&]+)/);if(!m)return;
      const pid=decodeURIComponent(m[1]),sold=card.classList.contains('is-sold-out')||/OUT OF STOCK|VIEW DETAILS/i.test(a.textContent);
      a.dataset.v65Done='1';
      if(sold)a.innerHTML=`<a class="btn v65-buy-btn" href="/product.html?id=${encodeURIComponent(pid)}" onclick="event.stopPropagation()">OUT OF STOCK</a>`;
      else a.innerHTML=`<button type="button" class="small-btn v65-add-btn" onclick="event.stopPropagation();v65QuickCart('${pid.replace(/'/g,"\\'")}',false)">+ Cart</button><button type="button" class="btn v65-buy-btn" onclick="event.stopPropagation();v65QuickCart('${pid.replace(/'/g,"\\'")}',true)">BUY NOW</button>`;
    });
  },350);
})();/* V76 Mobile Account Left Alignment, Full Account Modal & Glassmorphic Order-Game Popup */
(()=>{
  const st=document.createElement('style');
  st.textContent=`
    /* 1. Mobile Header: Move Account Button to the Left & Keep Clean Layout */
    @media(max-width:768px){
      .header-main{
        display:flex!important;
        align-items:center!important;
        justify-content:space-between!important;
        gap:6px!important;
        padding:9px 10px!important;
        flex-wrap:nowrap!important;
      }
      #menuBtn{order:1!important;flex-shrink:0!important}
      .header-main .flash-acc-wrap{order:2!important;flex-shrink:0!important}
      .header-main .brand{order:3!important;font-size:15px!important;font-weight:900!important;white-space:nowrap!important;margin-left:auto!important}
      #v75FivePill{order:4!important;margin-right:0!important;flex-shrink:0!important}
      .header-actions{order:5!important;display:flex!important;align-items:center!important;gap:4px!important;flex-shrink:0!important}
      .header-actions > a:not([href*="checkout"]){display:none!important}
      .flash-acc-btn{padding:6px 9px!important;font-size:11px!important;background:#1a202c!important;border-color:#ffb000!important;color:#ffb000!important}

      /* Full Centered Mobile Account Modal */
      .flash-acc-drop{
        position:fixed!important;
        top:50%!important;
        left:50%!important;
        right:auto!important;
        transform:translate(-50%,-50%)!important;
        width:min(330px,calc(100vw - 28px))!important;
        max-width:none!important;
        margin:0!important;
        background:#131720!important;
        border:1.5px solid rgba(255,176,0,.45)!important;
        border-radius:22px!important;
        padding:20px!important;
        box-shadow:0 0 0 100vmax rgba(0,0,0,.78),0 25px 60px rgba(0,0,0,.95)!important;
        z-index:9999999!important;
      }
      .flash-acc-link{padding:12px!important;font-size:14px!important}
    }

    /* 2. Glassmorphic Large "Order Game" Popup */
    #gamePromo.flash-promo{
      background:rgba(6,8,13,.78)!important;
      backdrop-filter:blur(10px)!important;
      -webkit-backdrop-filter:blur(10px)!important;
      padding:18px!important;
      z-index:99999!important;
    }
    #gamePromo .flash-promo-card{
      width:min(480px,100%)!important;
      background:linear-gradient(160deg,rgba(24,30,44,.94),rgba(12,15,23,.97))!important;
      backdrop-filter:blur(20px)!important;
      border:1.5px solid rgba(255,176,0,.45)!important;
      border-radius:26px!important;
      padding:32px 24px 26px!important;
      box-shadow:0 28px 80px rgba(0,0,0,.85),0 0 40px rgba(255,59,48,.18)!important;
      text-align:center!important;
      position:relative!important;
      overflow:hidden!important;
    }
    #gamePromo .flash-promo-close{
      position:absolute!important;top:14px!important;right:14px!important;
      width:36px!important;height:36px!important;border-radius:12px!important;
      background:rgba(255,255,255,.08)!important;border:1px solid rgba(255,255,255,.15)!important;
      color:#fff!important;font-size:20px!important;cursor:pointer!important;
    }
    .v68-promo-badge{
      display:inline-block;background:rgba(255,176,0,.15);border:1px solid rgba(255,176,0,.4);
      color:#ffb000;font-size:11px;font-weight:800;padding:4px 12px;border-radius:999px;
      letter-spacing:.6px;margin-bottom:12px;
    }
    .v68-promo-icon{
      width:74px;height:74px;margin:0 auto 14px;border-radius:22px;
      background:linear-gradient(135deg,#ff3b30,#ffb000);display:grid;place-items:center;
      font-size:38px;box-shadow:0 12px 30px rgba(255,59,48,.35);
    }
    #gamePromo h2{font-size:23px!important;margin:0 0 8px!important;color:#fff!important}
    .v68-promo-sub{color:#cbd5e1!important;font-size:14px!important;line-height:1.6!important;margin:0 0 18px!important}
    .v68-promo-perks{
      display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:20px;
      background:rgba(11,13,18,.6);border:1px solid rgba(255,255,255,.08);
      border-radius:14px;padding:10px 8px;font-size:11px;color:#e5e7eb;font-weight:700;
    }
    .v68-promo-perks div span{display:block;font-size:16px;margin-bottom:3px}
    #gamePromo .btn{width:100%!important;padding:14px!important;font-size:15px!important;border-radius:14px!important;font-weight:900!important}
  `;
  document.head.appendChild(st);
  // Move Account button directly into .header-main on mobile so it sits cleanly on the left
  function syncMobileAccountPosition(){
    const headerMain=document.querySelector('.header-main');
    const accWrap=document.querySelector('.header-actions .flash-acc-wrap') || document.querySelector('.header-main .flash-acc-wrap');
    if(headerMain && accWrap && accWrap.parentElement!==headerMain){
      headerMain.insertBefore(accWrap,headerMain.querySelector('.brand'));
    }
  }

  // Upgrade "Order Game" Popup into Large Glassmorphic Card
  function upgradeGamePromo(){
    const card=document.querySelector('#gamePromo .flash-promo-card');
    if(!card || card.dataset.v68Done)return;
    card.dataset.v68Done='1';
    card.innerHTML=`
      <button aria-label="Close" class="flash-promo-close" id="closeGamePromo">×</button>
      <div class="v68-promo-badge">SPECIAL GAME REQUEST</div>
      <div class="v68-promo-icon">🎮</div>
      <h2>Can't Find Your Game?</h2>
      <p class="v68-promo-sub">Tell us the game name and version (Home, Sign, or Full) and we'll provide it for you at the best price in Egypt!</p>
      <div class="v68-promo-perks">
        <div><span>⚡</span>Fast Delivery</div>
        <div><span>💎</span>Best Price</div>
        <div><span>🔔</span>Instant Alert</div>
      </div>
      <a class="btn" href="/order-game.html">ORDER YOUR GAME NOW →</a>
    `;
    const newClose=card.querySelector('#closeGamePromo');
    if(newClose){
      newClose.onclick=()=>{
        const popup=document.getElementById('gamePromo');
        if(popup) popup.hidden=true;
        sessionStorage.setItem('flashGamePopupClosed','1');
      };
    }
  }

  setInterval(()=>{
    syncMobileAccountPosition();
    upgradeGamePromo();
  },350);
})();/* V77 Fix Duplicate PC Account Button & Dropdown Downwards on Mobile */
(()=>{
  const s=document.createElement('style');
  s.textContent=`
    /* On PC: hide the mobile header account button so only 1 Account button shows */
    @media(min-width:769px){
      .header-main > .flash-acc-wrap{
        display:none!important;
      }
    }

    /* On Mobile: make Account dropdown open downwards right below the button */
    @media(max-width:768px){
      .flash-acc-drop{
        position:fixed!important;
        top:56px!important;
        left:10px!important;
        right:auto!important;
        transform:none!important;
        width:min(270px,calc(100vw - 20px))!important;
        margin:0!important;
        border-radius:16px!important;
        padding:14px!important;
        box-shadow:0 18px 45px rgba(0,0,0,.9)!important;
      }
      .flash-acc-link{
        padding:10px!important;
        font-size:13px!important;
      }
    }
  `;
  document.head.appendChild(s);
})();
/* V80 Clean Circular Transparent-Style Store Logo */
(async()=>{
  try{
    const r=await fetch('/api/store',{cache:'no-store'});
    const d=await r.json();
    const logo=d.settings?.[0]?.logo_url;
    if(!logo)return;
    document.querySelectorAll('link[rel*="icon"]').forEach(el=>el.href=logo);
    setInterval(()=>{
      const loaderImg=document.querySelector('#v57Loader img');
      if(loaderImg){
        if(loaderImg.src!==logo) loaderImg.src=logo;
        loaderImg.style.cssText='width:110px;height:110px;border-radius:50%;object-fit:cover;background:transparent;box-shadow:0 0 25px rgba(255,176,0,.35)';
      }
      const brand=document.querySelector('.header-main .brand');
      if(brand && !brand.querySelector('.v78-logo')){
        const im=document.createElement('img');
        im.src=logo;
        im.className='v78-logo';
        im.style.cssText='width:34px;height:34px;border-radius:50%;object-fit:cover;margin-right:8px;vertical-align:middle;background:transparent;mix-blend-mode:lighten;box-shadow:0 0 12px rgba(255,176,0,.4)';
        brand.insertBefore(im,brand.firstChild);
      }
    },300);
  }catch(_){}
})();/* V83 Targeted & Clean Checkout UI Polish (Zero Layout Breakage) */
(()=>{
  if(location.pathname!=='/checkout.html')return;

  const st=document.createElement('style');
  st.textContent=`
    /* 1. Sleek Inputs & Selects inside Checkout */
    main input:not([type="file"]):not([type="checkbox"]):not([type="radio"]),
    main select,
    main textarea{
      background:#090b10!important;
      border:1.5px solid #262d3d!important;
      border-radius:12px!important;
      padding:12px 14px!important;
      color:#fff!important;
      font-size:14px!important;
      transition:border-color .2s,box-shadow .2s!important;
    }
    main input:not([type="file"]):focus,
    main select:focus,
    main textarea:focus{
      border-color:#ffb000!important;
      box-shadow:0 0 0 3px rgba(255,176,0,.14)!important;
      outline:none!important;
    }

    /* 2. Glowing File Upload Box for Payment Proof */
    main input[type="file"]{
      background:#090b10!important;
      border:1.5px dashed rgba(255,176,0,.45)!important;
      border-radius:14px!important;
      padding:14px!important;
      width:100%!important;
      color:#cbd5e1!important;
      cursor:pointer!important;
    }
    main input[type="file"]:hover{
      border-color:#ffb000!important;
      background:rgba(255,176,0,.05)!important;
    }

    /* 3. Modern Buttons & Step Highlights */
    main button.btn{
      border-radius:13px!important;
      font-weight:800!important;
      letter-spacing:.3px!important;
      box-shadow:0 8px 22px rgba(255,59,48,.28)!important;
      transition:transform .15s,filter .15s!important;
    }
    main button.btn:hover:not(:disabled){
      transform:translateY(-1px)!important;
      filter:brightness(1.06)!important;
    }
    main button.small-btn{
      border-radius:11px!important;
      font-weight:700!important;
    }

    /* 4. Highlight Total Price */
    #total, #checkoutTotal, .total-row strong{
      color:#ffb000!important;
      font-size:20px!important;
      font-weight:900!important;
    }
  `;
  document.head.appendChild(st);
})();/* V85 Hide Featured Products & Recently Added Sections from Homepage */
(()=>{
  if(location.pathname!=='/' && location.pathname!=='/index.html')return;

  const st=document.createElement('style');
  st.textContent=`
    #featuredSection, #newArrivalsSection, #recentlyViewed,
    section:has(#featuredGrid), section:has(#newGrid), section:has(#recentlyViewedGrid){
      display:none!important;
    }
  `;
  document.head.appendChild(st);

  setInterval(()=>{
    document.querySelectorAll('section').forEach(sec=>{
      const h2=sec.querySelector('h2');
      if(!h2)return;
      const txt=h2.textContent.trim().toLowerCase();
      if(txt==='featured products' || txt==='recently added' || txt==='new arrivals' || txt==='recently viewed'){
        sec.style.display='none';
      }
    });
  },250);
})();/* V87 Official Google Reviews Integration & Direct Review CTA */
(()=>{
  const GOOGLE_REVIEW_URL='https://g.page/r/Cbnxm5KJUhlXEAE/review';
  const GOOGLE_SVG=`<svg width="16" height="16" viewBox="0 0 24 24" style="flex-shrink:0"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/></svg>`;

  if(location.pathname==='/reviews.html'){
    const st=document.createElement('style');
    st.textContent=`
      .v87-g-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:#fff;color:#111827!important;font-weight:800;font-size:13px;padding:10px 16px;border-radius:12px;text-decoration:none!important;margin-top:12px;box-shadow:0 6px 20px rgba(0,0,0,.35);transition:transform .15s,box-shadow .15s}
      .v87-g-btn:hover{transform:translateY(-1px);box-shadow:0 10px 26px rgba(255,255,255,.18)}
      .v87-g-box{margin-top:16px;padding-top:14px;border-top:1px dashed #2a3244;text-align:center}
    `;
    document.head.appendChild(st);

    setInterval(()=>{
      const heroLeft=document.querySelector('.rev-hero > div:first-child');
      if(heroLeft && !document.getElementById('v87HeroGoogle')){
        const a=document.createElement('a');
        a.id='v87HeroGoogle';
        a.href=GOOGLE_REVIEW_URL;
        a.target='_blank';
        a.rel='noopener';
        a.className='v87-g-btn';
        a.innerHTML=`${GOOGLE_SVG}<span>Rate FLASH STORE on Google ★★★★★</span>`;
        heroLeft.appendChild(a);
      }

      const formBox=document.querySelector('.rev-form-box');
      if(formBox && !document.getElementById('v87SideGoogle')){
        const box=document.createElement('div');
        box.id='v87SideGoogle';
        box.className='v87-g-box';
        box.innerHTML=`<p class="muted" style="font-size:12px;margin:0 0 8px">Prefer reviewing us on Google Maps?</p><a href="${GOOGLE_REVIEW_URL}" target="_blank" rel="noopener" class="v87-g-btn" style="width:100%;margin-top:0">${GOOGLE_SVG}<span>Review on Google</span></a>`;
        formBox.appendChild(box);
      }
    },300);
  }
})();/* V90 Full-Height Clear Non-Blocking Auto-Open Mini Cart */
(()=>{
  if(location.pathname==='/checkout.html')return;

  const st=document.createElement('style');
  st.textContent=`
    #v88CartDrawer{
      position:fixed;top:0;right:0;bottom:0;
      width:min(380px,90vw);height:100vh;
      background:linear-gradient(175deg,#141925 0%,#0b0d13 100%);
      border-left:1.5px solid rgba(255,176,0,.45);
      box-shadow:-16px 0 50px rgba(0,0,0,.85);
      z-index:999991;
      display:flex;flex-direction:column;
      opacity:1;
      transform:translateX(105%);
      transition:transform .3s cubic-bezier(.22,1,.36,1);
    }
    #v88CartDrawer.open{transform:translateX(0)}
    .v88-head{display:flex;align-items:center;justify-content:space-between;padding:18px 20px;border-bottom:1px solid rgba(255,255,255,.09);background:#10141f}
    .v88-head strong{font-size:16px;font-weight:900;color:#fff;display:flex;align-items:center;gap:8px}
    .v88-badge{background:rgba(255,176,0,.18);color:#ffb000;border:1px solid rgba(255,176,0,.45);font-size:12px;padding:2px 9px;border-radius:999px}
    .v88-close{width:34px;height:34px;border-radius:10px;background:#1b2130;border:1px solid #2e374c;color:#fff;font-size:20px;cursor:pointer;display:grid;place-items:center}
    .v88-close:hover{border-color:#ffb000;color:#ffb000}
    .v88-body{flex:1;overflow-y:auto;padding:14px 16px;display:grid;gap:11px;align-content:start}
    .v88-item{display:flex;gap:11px;background:#111520;border:1px solid #252c3d;border-radius:14px;padding:11px;align-items:flex-start}
    .v88-item img{width:52px;height:52px;border-radius:10px;object-fit:cover;background:#090b10;flex-shrink:0}
    .v88-info{flex:1;min-width:0}
    .v88-title{font-size:13.5px;font-weight:800;color:#fff;line-height:1.35;white-space:normal;word-break:break-word}
    .v88-opt{font-size:11.5px;color:#9ca3af;margin-top:3px}
    .v88-price{font-size:13px;font-weight:800;color:#ffb000;margin-top:4px}
    .v88-qty{display:flex;align-items:center;gap:7px;margin-top:7px}
    .v88-qty button{width:26px;height:26px;border-radius:8px;background:#1b2130;border:1px solid #2d364a;color:#fff;font-weight:800;cursor:pointer;font-size:14px}
    .v88-qty button:hover{border-color:#ffb000}
    .v88-qty span{font-size:12.5px;font-weight:800;min-width:18px;text-align:center;color:#fff}
    .v88-del{background:transparent;border:0;color:#6b7280;font-size:19px;cursor:pointer;padding:2px 4px;line-height:1}
    .v88-del:hover{color:#ff6b6b}
    .v88-foot{padding:16px 20px;border-top:1px solid rgba(255,255,255,.09);background:#0d1018;display:grid;gap:10px}
    .v88-sub-row{display:flex;align-items:center;justify-content:space-between;font-size:14px;color:#cbd5e1;font-weight:700}
    .v88-sub-row strong{font-size:19px;color:#ffb000;font-weight:900}
  `;
  document.head.appendChild(st);

  const drawer=document.createElement('aside');
  drawer.id='v88CartDrawer';
  drawer.innerHTML=`
    <div class="v88-head">
      <strong>Your Cart <span class="v88-badge" id="v88Badge">0</span></strong>
      <button type="button" class="v88-close" id="v88Close" aria-label="Close">×</button>
    </div>
    <div class="v88-body" id="v88Body"></div>
    <div class="v88-foot" id="v88Foot">
      <div class="v88-sub-row"><span>Subtotal</span><strong id="v88Subtotal">0 EGP</strong></div>
      <a href="/checkout.html" class="btn" style="width:100%;text-align:center;padding:13px;border-radius:12px;font-size:14px">Proceed to Checkout →</a>
      <button type="button" class="small-btn" id="v88Continue" style="width:100%;padding:10px;border-radius:11px">Continue Shopping</button>
    </div>
  `;
  document.body.appendChild(drawer);

  const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));
  const getCart=()=>{try{return JSON.parse(localStorage.getItem('flashCart')||'[]')}catch{return[]}};
  const saveCart=c=>{
    localStorage.setItem('flashCart',JSON.stringify(c));
    const totalQty=c.reduce((s,i)=>s+Number(i.qty||1),0);
    document.querySelectorAll('#cartCount,#cartCountDesktop,#cartCountMobile').forEach(el=>el.textContent=totalQty);
  };

  let lastRaw=localStorage.getItem('flashCart')||'[]';

  function renderMiniCart(){
    const cart=getCart();
    const body=document.getElementById('v88Body');
    const foot=document.getElementById('v88Foot');
    const totalQty=cart.reduce((s,i)=>s+Number(i.qty||1),0);
    document.getElementById('v88Badge').textContent=totalQty;

    if(!cart.length){
      body.innerHTML=`<p class="muted" style="text-align:center;padding:40px 12px;margin:0;font-size:13.5px">Your cart is empty.</p>`;
      foot.style.display='none';
      return;
    }
    foot.style.display='grid';
    let sub=0;
    body.innerHTML=cart.map((item,idx)=>{
      const q=Number(item.qty||1),p=Number(item.price||0);
      sub+=p*q;
      const img=item.image_url||item.image||'/icon-180.png';
      return `<div class="v88-item">
      <img src="${esc(img)}" alt="${esc(item.name||item.title||'Product')}">
<div class="v88-info">
  <div class="v88-title">${esc(item.name||item.title||'Product')}</div>

          ${item.option?`<div class="v88-opt">${esc(item.option)}</div>`:''}
          <div class="v88-price">${(p*q).toLocaleString()} EGP</div>
          <div class="v88-qty">
            <button type="button" data-act="dec" data-idx="${idx}">−</button>
            <span>${q}</span>
            <button type="button" data-act="inc" data-idx="${idx}">+</button>
          </div>
        </div>
        <button type="button" class="v88-del" data-act="del" data-idx="${idx}" title="Remove">×</button>
      </div>`;
    }).join('');
    document.getElementById('v88Subtotal').textContent=sub.toLocaleString()+' EGP';

    body.querySelectorAll('button[data-act]').forEach(btn=>{
      btn.onclick=()=>{
        const c=getCart(),i=Number(btn.dataset.idx),act=btn.dataset.act;
        if(!c[i])return;
        if(act==='inc') c[i].qty=Number(c[i].qty||1)+1;
        if(act==='dec'){if(Number(c[i].qty||1)>1)c[i].qty--;else c.splice(i,1);}
        if(act==='del') c.splice(i,1);
        lastRaw=JSON.stringify(c);
        saveCart(c);
        renderMiniCart();
      };
    });
  }

  function openMiniCart(){
    renderMiniCart();
    drawer.classList.add('open');
  }
  function closeMiniCart(){
    drawer.classList.remove('open');
  }

  document.getElementById('v88Close').onclick=closeMiniCart;
  document.getElementById('v88Continue').onclick=closeMiniCart;

  // Hook localStorage.setItem directly so ANY Add-to-Cart opens the drawer immediately
  const origSetItem=localStorage.setItem.bind(localStorage);
  localStorage.setItem=function(k,v){
    origSetItem(k,v);
    if(k==='flashCart'){
      lastRaw=v;
      openMiniCart();
    }
  };

  // Fallback watcher + Add-to-Cart button click listener
  setInterval(()=>{
    const cur=localStorage.getItem('flashCart')||'[]';
    if(cur!==lastRaw){
      lastRaw=cur;
      openMiniCart();
    }
  },250);

  document.addEventListener('click',e=>{
    const addBtn=e.target.closest('[data-add], .add-to-cart, #addToCart, #addBtn');
    if(addBtn) setTimeout(openMiniCart,120);

    const link=e.target.closest('a[href="/checkout.html"], a[href*="checkout.html"]');
    if(!link || link.closest('#v88CartDrawer'))return;
    e.preventDefault();
    openMiniCart();
  },true);
})();/* V91 Compact & Clean Left Drawer Menu */
(()=>{
  const st=document.createElement('style');
  st.textContent=`
    #drawer, .drawer{
      width:240px!important;
      max-width:75vw!important;
      padding:14px 12px!important;
    }
    #drawer .drawer-head{
      padding-bottom:10px!important;
      margin-bottom:8px!important;
    }
    #drawer .drawer-links{
      display:grid!important;
      gap:2px!important;
    }
    #drawer .drawer-links a, #drawer a{
      padding:8px 10px!important;
      font-size:13px!important;
      border-radius:9px!important;
      line-height:1.3!important;
    }
    #drawer h3, #drawer h4, #drawer .drawer-title{
      margin:10px 0 4px!important;
      font-size:12px!important;
      padding:0 10px!important;
    }
  `;
  document.head.appendChild(st);
})();

