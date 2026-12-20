(()=>{'use strict';const KEY='flash_v57_wishlist',REC='flash_v57_recent';const read=k=>{try{const v=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(v)?v:[]}catch{return[]}};const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};const id=x=>String(x??'');window.flashToggleWishlist=function(value){const k=id(value);let list=read(KEY).map(id);list=list.includes(k)?list.filter(x=>x!==k):[k,...list];write(KEY,list);window.flashEnhanceCards();window.dispatchEvent(new Event('flash-wishlist-change'))};window.flashEnhanceCards=function(){const saved=new Set(read(KEY).map(id));document.querySelectorAll('[data-wishlist-id]').forEach(b=>{const yes=saved.has(b.dataset.wishlistId);b.classList.toggle('is-saved',yes);b.setAttribute('aria-label',yes?'Remove from wishlist':'Add to wishlist');b.textContent=b.classList.contains('flash-heart-detail')?(yes?'♥ Saved to Wishlist':'♡ Save to Wishlist'):(yes?'♥':'♡')})};window.flashRecordViewed=function(product){if(!product?.id)return;const item={id:id(product.id),name:String(product.name||''),image:String(product.images?.[0]||product.image_url||''),price:Number(product.effective_price??product.price)||0};write(REC,[item,...read(REC).filter(x=>id(x.id)!==item.id)].slice(0,12))};const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));function cards(list){return list.map(x=>`<a class="product-card flash-mini-card" href="/product.html?id=${encodeURIComponent(x.id)}"><img loading="lazy" src="${esc(x.image)}" alt=""><div class="product-info"><h3>${esc(x.name)}</h3>${x.price?`<span class="price">${Number(x.price).toLocaleString()} EGP</span>`:''}<span class="flash-mini-view">View Product →</span></div></a>`).join('')};window.flashRenderRecently=function(products){const section=document.getElementById('recentlyViewed'),target=document.getElementById('recentlyViewedGrid');if(!section||!target)return;const active=new Map((products||[]).filter(x=>x.active!==false).map(x=>[id(x.id),x]));const list=read(REC).filter(x=>active.has(id(x.id))).slice(0,6);section.hidden=!list.length;target.innerHTML=cards(list)};const nav=document.createElement('nav');nav.className='flash-bottom-nav';nav.setAttribute('aria-label','Mobile navigation');const links=[['⌂','Home','/'],['⌕','Search','/search.html'],['♡','Wishlist','/wishlist.html'],['▣','Orders','/account.html#orders'],['🛒','Cart','/checkout.html']];nav.innerHTML=links.map(([icon,label,href])=>`<a href="${href}" ${location.pathname===href?'class="active"':''}><span aria-hidden="true">${icon}</span>${label}</a>`).join('');document.body.appendChild(nav);if(location.pathname==='/wishlist.html'){const root=document.getElementById('wishlistGrid');const load=async()=>{if(!root)return;const ids=new Set(read(KEY).map(id));try{const r=await fetch('/api/store');if(!r.ok)throw Error();const d=await r.json();const items=(d.products||[]).filter(x=>ids.has(id(x.id))&&x.active!==false).map(x=>({id:x.id,name:x.name,image:x.images?.[0]||x.image_url,price:x.effective_price??x.price}));root.innerHTML=items.length?cards(items):'<div class="flash-wishlist-empty">Your wishlist is empty. Explore the store and tap ♡ to save games.</div>'}catch{root.textContent='Could not load wishlist. Please try again.'}};load();window.addEventListener('flash-wishlist-change',load)}window.flashEnhanceCards();if(location.pathname==='/'||location.pathname==='/index.html'){const recent=document.getElementById('recentlyViewed'),grid=document.getElementById('recentlyViewedGrid');if(recent&&grid){const draw=()=>{const list=read(REC).slice(0,6);recent.hidden=!list.length;grid.innerHTML=cards(list)};draw();window.addEventListener('storage',draw)}}})();
/* Christmas Category, English Countdown & Snowfall (Auto-expires Jan 7, 2027) */
(()=>{
  const END_DATE=new Date('2027-01-07T23:59:59+02:00').getTime();
  setInterval(()=>{
    const st=document.getElementById('supportText');
    if(st && st.textContent.includes('[XMAS:')) st.textContent=st.textContent.replace(/\s*\[XMAS:[^\]]*\]/g,'').trim();
  },300);
  if(Date.now()>END_DATE)return;
  const st=document.createElement('style');
  st.textContent=`.xmas-bar{background:linear-gradient(90deg,#8b0000,#d92626,#14532d);color:#fff;padding:10px 14px;display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;cursor:pointer;position:relative;z-index:1001;border-bottom:1px solid rgba(255,215,0,.35);box-shadow:0 6px 20px rgba(0,0,0,.45)}.xmas-bar:hover{filter:brightness(1.08)}.xmas-title{font-weight:800;font-size:14px;display:flex;align-items:center;gap:6px}.xmas-timer{display:flex;align-items:center;gap:6px;font-family:monospace;font-weight:800;font-size:13px}.xmas-box{background:rgba(11,13,18,.78);border:1px solid rgba(255,215,0,.45);color:#ffd700;padding:4px 8px;border-radius:8px;min-width:44px;text-align:center}.xmas-box small{display:block;font-size:9px;color:#e5e7eb;font-family:sans-serif;font-weight:700}.xmas-cta{background:#ffd700;color:#0b0d12;font-weight:900;font-size:12px;padding:6px 13px;border-radius:999px;white-space:nowrap}.xmas-snow-wrap{position:fixed;inset:0;pointer-events:none;z-index:9998;overflow:hidden}.xmas-flake{position:absolute;top:-20px;color:#fff;user-select:none;opacity:.85;animation:xmasFall linear infinite}@keyframes xmasFall{0%{transform:translateY(-20px) translateX(0) rotate(0deg)}50%{transform:translateY(50vh) translateX(18px) rotate(180deg)}100%{transform:translateY(105vh) translateX(-12px) rotate(360deg)}}.xmas-cat-card{border:1.5px solid rgba(255,215,0,.55)!important;background:linear-gradient(135deg,rgba(139,0,0,.35),rgba(20,83,45,.35))!important}.hero-category-list{max-height:370px!important;overflow-y:auto!important;padding-right:4px;scrollbar-width:thin;scrollbar-color:#2c3446 transparent}.hero-category-list::-webkit-scrollbar{width:5px}.hero-category-list::-webkit-scrollbar-thumb{background:#2c3446;border-radius:999px}.hero-category-card{padding:9px 11px!important;border-radius:12px!important}`;
  document.head.appendChild(st);
  const snow=document.createElement('div');snow.className='xmas-snow-wrap';
  const flakes=['❄','❅','❆','•'];
  for(let i=0;i<36;i++){
    const f=document.createElement('span');f.className='xmas-flake';f.textContent=flakes[i%flakes.length];
    f.style.left=(Math.random()*100).toFixed(2)+'%';f.style.fontSize=(10+Math.random()*12).toFixed(0)+'px';
    f.style.opacity=(0.35+Math.random()*0.55).toFixed(2);f.style.animationDuration=(6+Math.random()*8).toFixed(2)+'s';
    f.style.animationDelay=(-Math.random()*10).toFixed(2)+'s';snow.appendChild(f);
  }
  document.body.appendChild(snow);
  const bar=document.createElement('div');bar.className='xmas-bar';bar.setAttribute('role','button');
  bar.innerHTML=`<span class="xmas-title">🎄 Christmas Offers Live Now!</span><div class="xmas-timer" id="xmasTimer"></div><span class="xmas-cta">View Offers →</span>`;
  bar.onclick=()=>location.href='/search.html?christmas=1';
  document.body.insertBefore(bar,document.body.firstChild);
  const timerEl=bar.querySelector('#xmasTimer');
  const tick=()=>{
    const diff=END_DATE-Date.now();
    if(diff<=0){bar.remove();snow.remove();document.getElementById('xmasHeroCat')?.remove();document.getElementById('xmasMainCat')?.remove();return}
    const d=Math.floor(diff/86400000),h=Math.floor((diff%86400000)/3600000),m=Math.floor((diff%3600000)/60000),s=Math.floor((diff%60000)/1000);
    timerEl.innerHTML=`<div class="xmas-box">${String(d).padStart(2,'0')}<small>DAYS</small></div><div class="xmas-box">${String(h).padStart(2,'0')}<small>HRS</small></div><div class="xmas-box">${String(m).padStart(2,'0')}<small>MIN</small></div><div class="xmas-box">${String(s).padStart(2,'0')}<small>SEC</small></div>`;
  };
  tick();setInterval(tick,1000);
  setInterval(()=>{
    const heroCats=document.getElementById('heroCategoriesGrid');
    if(heroCats && !document.getElementById('xmasHeroCat')){
      const a=document.createElement('a');a.id='xmasHeroCat';a.href='/search.html?christmas=1';a.className='hero-category-card xmas-cat-card';
      a.innerHTML=`<span class="hero-cat-image" style="display:grid;place-items:center;font-size:22px">🎄</span><span><strong>Christmas Offers</strong><small>Special deals until Jan 7</small></span><b>›</b>`;
      heroCats.insertBefore(a,heroCats.firstChild);
    }
    const mainCats=document.getElementById('categoriesGrid');
    if(mainCats && !document.getElementById('xmasMainCat')){
      const a=document.createElement('a');a.id='xmasMainCat';a.href='/search.html?christmas=1';a.className='category-card xmas-cat-card';
      a.innerHTML=`<div class="category-cover" style="display:grid;place-items:center;font-size:46px">🎄</div><strong>Christmas Offers</strong><span class="muted">Limited offers until Jan 7</span>`;
      mainCats.insertBefore(a,mainCats.firstChild);
    }
  },500);
  if(location.pathname==='/search.html' && new URLSearchParams(location.search).get('christmas')==='1'){
    (async()=>{
      try{
        const r=await fetch('/api/store',{cache:'no-store'});const d=await r.json();
        const raw=String(d.settings?.[0]?.support_text||'');const m=raw.match(/\[XMAS:([^\]]*)\]/);
        const xmasIds=new Set(m?m[1].split(',').map(s=>s.trim()).filter(Boolean):[]);
        const cats=d.categories||[];
        const list=(d.products||[]).filter(p=>p.active!==false && xmasIds.has(String(p.id))).map(p=>({...p,category_name:cats.find(c=>String(c.id)===String(p.category_id))?.name||''}));
        document.title='🎄 Christmas Offers — FLASH STORE';
        const wait=setInterval(()=>{
          const head=document.getElementById('heading'),res=document.getElementById('results');
          if(head && res && typeof products!=='undefined'){
            clearInterval(wait);products=list;if(typeof render==='function')render('');
            head.textContent=`🎄 Christmas Offers (${list.length})`;
            if(head.previousElementSibling)head.previousElementSibling.textContent='LIMITED TIME UNTIL JAN 7';
          }
        },150);
      }catch(_){}
    })();
  }
})();
/* Fix WhatsApp Support Button Link */
setInterval(()=>{
  const btn=document.getElementById('supportBtn');
  if(!btn)return;
  const href=btn.getAttribute('href')||'';
  const digits=href.replace(/[^0-9]/g,'');
  if(digits && !href.includes('wa.me'+String.fromCharCode(47)+digits)){
    btn.href='https:'+String.fromCharCode(47,47)+'wa.me'+String.fromCharCode(47)+digits;
  }
},400);

/* Modern Sleek Pagination Enhancement */
(()=>{
  const st=document.createElement('style');
  st.textContent=`.admin-pagination{display:flex!important;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;margin:28px 0 10px!important}.flash-pg-btn{min-width:40px;height:40px;padding:0 12px;border-radius:12px;border:1px solid #2b3242;background:#131720;color:#e5e7eb;font-weight:800;font-size:14px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;transition:all .2s ease}.flash-pg-btn:hover:not(:disabled){border-color:#ffb000;color:#ffb000;transform:translateY(-2px)}.flash-pg-btn.active{background:linear-gradient(135deg,#ff3b30,#ffb000);color:#0b0d12;border-color:transparent}.flash-pg-btn:disabled{opacity:.35;cursor:not-allowed}.flash-pg-dots{color:#6b7280;font-weight:800;padding:0 4px;user-select:none}`;
  document.head.appendChild(st);
  setInterval(()=>{
    document.querySelectorAll('.admin-pagination').forEach(box=>{
      const btns=[...box.querySelectorAll('button.small-btn')];
      if(!btns.length)return;
      const total=btns.length,activeIdx=Math.max(0,btns.findIndex(b=>b.classList.contains('active-page'))),cur=activeIdx+1;
      const fnName=(btns[0].getAttribute('onclick')||'').split('(')[0]||'goProductsPage';
      const pages=[];
      for(let i=1;i<=total;i++){if(i===1||i===total||(i>=cur-1&&i<=cur+1))pages.push(i);else if(pages[pages.length-1]!=='...')pages.push('...');}
      let html=`<button type="button" class="flash-pg-btn" ${cur<=1?'disabled':''} onclick="${fnName}(${cur-1})">‹</button>`;
      for(const p of pages) html+=p==='...'?`<span class="flash-pg-dots">•••</span>`:`<button type="button" class="flash-pg-btn ${p===cur?'active':''}" onclick="${fnName}(${p})">${p}</button>`;
      html+=`<button type="button" class="flash-pg-btn" ${cur>=total?'disabled':''} onclick="${fnName}(${cur+1})">›</button>`;
      box.innerHTML=html;
    });
  },250);
})();
/* V65 Global Cart Sync, My Account Dropdown (/profile.html) & Add-to-Cart on Cards */
(()=>{
  const st=document.createElement('style');
  st.textContent=`.flash-acc-wrap{position:relative;display:inline-flex;align-items:center}.flash-acc-btn{display:inline-flex;align-items:center;gap:6px;background:#151923;border:1px solid #2c3446;color:#fff;padding:7px 12px;border-radius:11px;font-size:13px;font-weight:700;cursor:pointer}.flash-acc-btn:hover{border-color:#ffb000;color:#ffb000}.flash-acc-drop{position:absolute;top:calc(100% + 8px);right:0;width:245px;background:#131720;border:1px solid #2c3446;border-radius:16px;padding:12px;box-shadow:0 20px 50px rgba(0,0,0,.85);z-index:99999;text-align:left}.flash-acc-drop.hidden{display:none}.flash-acc-info{padding-bottom:10px;margin-bottom:10px;border-bottom:1px solid #232936}.flash-acc-name{font-weight:800;font-size:14px;color:#fff;margin-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.flash-acc-email{font-size:12px;color:#9ca3af;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.flash-acc-link{display:flex;align-items:center;gap:8px;width:100%;padding:9px 10px;border-radius:10px;color:#e5e7eb;text-decoration:none;font-size:13px;font-weight:700;background:transparent;border:0;cursor:pointer;text-align:left}.flash-acc-link:hover{background:#1d2330;color:#ffb000}.flash-acc-link.danger{color:#ff6b6b}.card-actions .v65-add-btn{background:#1a202c;border:1px solid #323b4e;color:#fff;font-weight:700;cursor:pointer;flex:1;text-align:center}.card-actions .v65-add-btn:hover{border-color:#ffb000;color:#ffb000}.card-actions .v65-buy-btn{cursor:pointer;flex:1;text-align:center}`;
  document.head.appendChild(st);

  function syncGlobalCart(){
    try{
      const c=JSON.parse(localStorage.getItem('flashCart')||'[]');
      const count=Array.isArray(c)?c.reduce((a,b)=>a+Number(b.quantity||0),0):0;
      document.querySelectorAll('#cartCount,#cartCountDesktop').forEach(el=>{if(el.textContent!==String(count))el.textContent=count});
    }catch(_){}
  }
  syncGlobalCart();setInterval(syncGlobalCart,400);window.addEventListener('storage',syncGlobalCart);

  let currentUser=null,authChecked=false;
  async function checkGlobalAuth(){
    try{const r=await fetch('/api/auth?mode=me',{credentials:'same-origin',cache:'no-store'});currentUser=r.ok?await r.json():null}catch(_){currentUser=null}
    authChecked=true;renderAccountMenus();
  }
  function renderAccountMenus(){
    if(!authChecked)return;
    const targets=[...document.querySelectorAll('#accountLink,#accountLinkDesktop,.header-actions a[href="/account.html"],.desktop-nav a[href="/account.html"],.header-actions a[href="/profile.html"],.desktop-nav a[href="/profile.html"]')];
    targets.forEach(oldEl=>{
      if(oldEl.closest('.flash-acc-wrap'))return;
      const wrap=document.createElement('div');wrap.className='flash-acc-wrap';
      const email=currentUser?.email||'';
      const name=currentUser?.full_name||currentUser?.user_metadata?.full_name||(email?email.split('@')[0]:'Guest');
      wrap.innerHTML=`<button type="button" class="flash-acc-btn">👤 My Account ▾</button><div class="flash-acc-drop hidden">${currentUser?`<div class="flash-acc-info"><div class="flash-acc-name">${name}</div><div class="flash-acc-email">${email}</div></div><a class="flash-acc-link" href="/profile.html">⚙️ Account Settings</a><a class="flash-acc-link" href="/account.html#orders">📦 My Orders</a><a class="flash-acc-link" href="/wishlist.html">♡ Wishlist</a><button type="button" class="flash-acc-link danger v65-logout">🚪 Sign Out</button>`:`<div class="flash-acc-info"><div class="flash-acc-name">Welcome to FLASH STORE</div><div class="flash-acc-email">Sign in to view orders & save cart</div></div><a class="flash-acc-link" href="/account.html">🔑 Sign In / Register</a>`}</div>`;
      const btn=wrap.querySelector('.flash-acc-btn'),drop=wrap.querySelector('.flash-acc-drop');
      btn.onclick=e=>{e.preventDefault();e.stopPropagation();document.querySelectorAll('.flash-acc-drop').forEach(d=>{if(d!==drop)d.classList.add('hidden')});drop.classList.toggle('hidden')};
      const outBtn=wrap.querySelector('.v65-logout');
      if(outBtn)outBtn.onclick=async()=>{await fetch('/api/auth',{method:'DELETE'});location.href='/'};
      oldEl.replaceWith(wrap);
    });
  }
  document.addEventListener('click',()=>document.querySelectorAll('.flash-acc-drop').forEach(d=>d.classList.add('hidden')));
  checkGlobalAuth();setInterval(renderAccountMenus,500);

  let storeProductsCache=null;
  async function getStoreProducts(){
    if(typeof state!=='undefined'&&Array.isArray(state.products)&&state.products.length)return state.products;
    if(storeProductsCache)return storeProductsCache;
    try{const r=await fetch('/api/store');const d=await r.json();storeProductsCache=d.products||[];return storeProductsCache}catch(_){return[]}
  }
  function showMiniToast(msg){
    let t=document.getElementById('toast');
    if(!t){t=document.createElement('div');t.id='toast';t.style.cssText='position:fixed;bottom:24px;right:24px;background:#151922;border:1px solid #ffb000;color:#fff;padding:12px 18px;border-radius:12px;z-index:99999;font-weight:700';document.body.appendChild(t)}
    t.textContent=msg;t.style.display='block';clearTimeout(window._v65t);window._v65t=setTimeout(()=>t.style.display='none',2200);
  }
  window.v65QuickCart=async function(prodId,goCheckout){
    const list=await getStoreProducts();const p=list.find(x=>String(x.id)===String(prodId));
    if(!p){location.href='/product.html?id='+encodeURIComponent(prodId);return}
    const opts=p.options||[],opt=opts.length?[...opts].sort((a,b)=>Number(a.effective_price??a.price)-Number(b.effective_price??b.price))[0]:null;
    const stock=opt?(opt.stock_quantity==null?Infinity:Number(opt.stock_quantity)):(p.stock_quantity==null?Infinity:Number(p.stock_quantity));
    if(stock<=0){alert('This item is currently out of stock.');return}
    let c=[];try{c=JSON.parse(localStorage.getItem('flashCart')||'[]')}catch(_){}
    const key=p.id+':'+(opt?.id||''),existing=c.find(i=>i.key===key);
    if(existing){if(existing.quantity>=stock){alert('Not enough stock available.');return}existing.quantity++}
    else c.push({key,product_id:p.id,option_id:opt?.id||null,name:p.name,option_name:opt?.name||'',price:Number(opt?.effective_price??opt?.price??p.effective_price??p.price),image:opt?.image_url||p.images?.[0]||p.image_url||'',quantity:1});
    localStorage.setItem('flashCart',JSON.stringify(c));syncGlobalCart();
    if(goCheckout)location.href='/checkout.html';else showMiniToast('🛒 Added to cart!');
  };
  setInterval(()=>{
    document.querySelectorAll('.product-card').forEach(card=>{
      const actions=card.querySelector('.card-actions');
      if(!actions||actions.dataset.v65Done)return;
      const link=actions.querySelector('a[href*="product.html?id="]');if(!link)return;
      const m=link.getAttribute('href').match(/id=([^&]+)/);if(!m)return;
      const prodId=decodeURIComponent(m[1]),isSoldOut=card.classList.contains('is-sold-out')||/OUT OF STOCK|VIEW DETAILS/i.test(actions.textContent);
      actions.dataset.v65Done='1';
      if(isSoldOut)actions.innerHTML=`<a class="btn v65-buy-btn" href="/product.html?id=${encodeURIComponent(prodId)}" onclick="event.stopPropagation()">OUT OF STOCK</a>`;
      else actions.innerHTML=`<button type="button" class="small-btn v65-add-btn" onclick="event.stopPropagation();v65QuickCart('${prodId.replace(/'/g,"\\'")}',false)">+ Cart</button><button type="button" class="btn v65-buy-btn" onclick="event.stopPropagation();v65QuickCart('${prodId.replace(/'/g,"\\'")}',true)">BUY NOW</button>`;
    });
  },350);
})();
