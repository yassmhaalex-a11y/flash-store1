/* Refresh Supabase access cookie through the authenticated server endpoint. */
(()=>{let busy=false;async function refresh(){if(busy)return;busy=true;try{await fetch('/api/me',{credentials:'same-origin',cache:'no-store'});}catch(_){}finally{busy=false}}
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
 window.addEventListener('pageshow',refresh);setInterval(()=>{if(!document.hidden)refresh()},15*60*1000);
})();
/* V67 Global My Account Dropdown & Cart Badge Sync */
(()=>{
  const st=document.createElement('style');
  st.textContent=`.flash-acc-wrap{position:relative;display:inline-flex;align-items:center}.flash-acc-btn{display:inline-flex;align-items:center;gap:6px;background:#151923;border:1px solid #2c3446;color:#fff;padding:7px 12px;border-radius:11px;font-size:13px;font-weight:700;cursor:pointer}.flash-acc-btn:hover{border-color:#ffb000;color:#ffb000}.flash-acc-drop{position:absolute;top:calc(100% + 8px);right:0;width:245px;background:#131720;border:1px solid #2c3446;border-radius:16px;padding:12px;box-shadow:0 20px 50px rgba(0,0,0,.85);z-index:99999;text-align:left}.flash-acc-drop.hidden{display:none}.flash-acc-info{padding-bottom:10px;margin-bottom:10px;border-bottom:1px solid #232936}.flash-acc-name{font-weight:800;font-size:14px;color:#fff;margin-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.flash-acc-email{font-size:12px;color:#9ca3af;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.flash-acc-link{display:flex;align-items:center;gap:8px;width:100%;padding:9px 10px;border-radius:10px;color:#e5e7eb;text-decoration:none;font-size:13px;font-weight:700;background:transparent;border:0;cursor:pointer;text-align:left}.flash-acc-link:hover{background:#1d2330;color:#ffb000}.flash-acc-link.danger{color:#ff6b6b}`;
  document.head.appendChild(st);

  function syncCart(){
    try{
      const c=JSON.parse(localStorage.getItem('flashCart')||'[]');
      const count=Array.isArray(c)?c.reduce((a,b)=>a+Number(b.quantity||0),0):0;
      document.querySelectorAll('#cartCount,#cartCountDesktop').forEach(el=>{if(el.textContent!==String(count))el.textContent=count});
    }catch(_){}
  }
  syncCart();setInterval(syncCart,400);

  let user=null,ready=false;
  async function loadUser(){
    try{
      const r=await fetch('/api/auth?mode=me',{credentials:'same-origin',cache:'no-store'});
      user=r.ok?await r.json():null;
    }catch(_){user=null}
    ready=true;
    applyMenu();
  }

  function applyMenu(){
    if(!ready)return;
    const links=[...document.querySelectorAll('#accountLink,#accountLinkDesktop,.header-actions a[href="/account.html"],.desktop-nav a[href="/account.html"],.header-actions a[href="/profile.html"],.desktop-nav a[href="/profile.html"]')];
    links.forEach(oldEl=>{
      if(oldEl.closest('.flash-acc-wrap'))return;
      const wrap=document.createElement('div');
      wrap.className='flash-acc-wrap';
      const email=user?.email||'';
      const name=user?.full_name||user?.user_metadata?.full_name||(email?email.split('@')[0]:'Guest');
      wrap.innerHTML=user
        ? `<button type="button" class="flash-acc-btn">👤 My Account ▾</button><div class="flash-acc-drop hidden"><div class="flash-acc-info"><div class="flash-acc-name">${name}</div><div class="flash-acc-email">${email}</div></div><a class="flash-acc-link" href="/profile.html">⚙️ Account Settings</a><a class="flash-acc-link" href="/account.html#orders">📦 My Orders</a><a class="flash-acc-link" href="/wishlist.html">♡ Wishlist</a><button type="button" class="flash-acc-link danger v67-out">🚪 Sign Out</button></div>`
        : `<button type="button" class="flash-acc-btn">👤 My Account ▾</button><div class="flash-acc-drop hidden"><div class="flash-acc-info"><div class="flash-acc-name">Welcome to FLASH STORE</div><div class="flash-acc-email">Sign in to manage your account</div></div><a class="flash-acc-link" href="/account.html">🔑 Sign In / Create Account</a></div>`;
      const btn=wrap.querySelector('.flash-acc-btn'),drop=wrap.querySelector('.flash-acc-drop');
      btn.onclick=e=>{e.preventDefault();e.stopPropagation();document.querySelectorAll('.flash-acc-drop').forEach(d=>{if(d!==drop)d.classList.add('hidden')});drop.classList.toggle('hidden')};
      const outBtn=wrap.querySelector('.v67-out');
      if(outBtn)outBtn.onclick=async()=>{await fetch('/api/auth',{method:'DELETE'});location.href='/'};
      oldEl.replaceWith(wrap);
    });
  }

  document.addEventListener('click',()=>document.querySelectorAll('.flash-acc-drop').forEach(d=>d.classList.add('hidden')));
  loadUser();
  setInterval(applyMenu,500);
})();
/* Fix Wishlist Loader */
(()=>{
  if(location.pathname!=='/wishlist.html')return;
  const root=document.getElementById('wishlistGrid');
  if(!root)return;
  const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));
  async function renderWish(){
    let ids=[];
    try{ids=JSON.parse(localStorage.getItem('flash_v57_wishlist')||'[]').map(String)}catch(_){}
    if(!ids.length){
      root.innerHTML='<div class="flash-wishlist-empty">Your wishlist is empty. Explore the store and tap ♡ to save games.</div>';
      return;
    }
    try{
      const r=await fetch('/api/store',{cache:'no-store'});
      const d=await r.json();
      const set=new Set(ids);
      const items=(d.products||[]).filter(x=>set.has(String(x.id))&&x.active!==false);
      root.innerHTML=items.length?items.map(x=>{
        const opts=x.options||[];
        const price=opts.length?Math.min(...opts.map(o=>Number(o.effective_price??o.price))):Number(x.effective_price??x.price||0);
        const img=(x.images||[])[0]||x.image_url||'';
        return `<a class="product-card flash-mini-card" href="/product.html?id=${encodeURIComponent(x.id)}"><img loading="lazy" src="${esc(img)}" alt=""><div class="product-info"><h3>${esc(x.name)}</h3>${price?`<span class="price">${price.toLocaleString()} EGP</span>`:''}<span class="flash-mini-view">View Product →</span></div></a>`;
      }).join(''):'<div class="flash-wishlist-empty">Your wishlist is empty. Explore the store and tap ♡ to save games.</div>';
    }catch(_){
      root.textContent='Could not load wishlist. Please try again.';
    }
  }
  renderWish();
  window.addEventListener('flash-wishlist-change',renderWish);
})();
