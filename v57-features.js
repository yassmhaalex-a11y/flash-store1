/* V65 Global Cart Sync, My Account Dropdown & Add-to-Cart on Cards */
(()=>{
  const st=document.createElement('style');
  st.textContent=`
    .flash-acc-wrap{position:relative;display:inline-flex;align-items:center}
    .flash-acc-btn{display:inline-flex;align-items:center;gap:6px;background:#151923;border:1px solid #2c3446;color:#fff;padding:7px 12px;border-radius:11px;font-size:13px;font-weight:700;cursor:pointer;text-decoration:none;transition:all .2s}
    .flash-acc-btn:hover{border-color:#ffb000;color:#ffb000}
    .flash-acc-drop{position:absolute;top:calc(100% + 8px);right:0;width:245px;background:#131720;border:1px solid #2c3446;border-radius:16px;padding:12px;box-shadow:0 20px 50px rgba(0,0,0,.85);z-index:99999;text-align:left}
    .flash-acc-drop.hidden{display:none}
    .flash-acc-info{padding-bottom:10px;margin-bottom:10px;border-bottom:1px solid #232936}
    .flash-acc-name{font-weight:800;font-size:14px;color:#fff;margin-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .flash-acc-email{font-size:12px;color:#9ca3af;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .flash-acc-link{display:flex;align-items:center;gap:8px;width:100%;padding:9px 10px;border-radius:10px;color:#e5e7eb;text-decoration:none;font-size:13px;font-weight:700;background:transparent;border:0;cursor:pointer;text-align:left}
    .flash-acc-link:hover{background:#1d2330;color:#ffb000}
    .flash-acc-link.danger{color:#ff6b6b}
    .flash-acc-link.danger:hover{background:rgba(255,59,48,.12)}
    .card-actions .v65-add-btn{background:#1a202c;border:1px solid #323b4e;color:#fff;font-weight:700;cursor:pointer;flex:1;text-align:center}
    .card-actions .v65-add-btn:hover{border-color:#ffb000;color:#ffb000}
    .card-actions .v65-buy-btn{cursor:pointer;flex:1;text-align:center}
  `;
  document.head.appendChild(st);

  // 1. Sync Cart Badge across ALL pages immediately
  function syncGlobalCart(){
    try{
      const c=JSON.parse(localStorage.getItem('flashCart')||'[]');
      const count=Array.isArray(c)?c.reduce((a,b)=>a+Number(b.quantity||0),0):0;
      document.querySelectorAll('#cartCount,#cartCountDesktop').forEach(el=>{
        if(el.textContent!==String(count)) el.textContent=count;
      });
    }catch(_){}
  }
  syncGlobalCart();
  setInterval(syncGlobalCart,400);
  window.addEventListener('storage',syncGlobalCart);

  // 2. Global Account State + "My Account" Dropdown
  let currentUser=null,authChecked=false;
  async function checkGlobalAuth(){
    try{
      const r=await fetch('/api/me',{credentials:'same-origin',cache:'no-store'});
      currentUser=r.ok?await r.json():null;
    }catch(_){currentUser=null}
    authChecked=true;
    renderAccountMenus();
  }

  function renderAccountMenus(){
    if(!authChecked)return;
    const targets=[...document.querySelectorAll('#accountLink,#accountLinkDesktop,.header-actions a[href="/account.html"],.desktop-nav a[href="/account.html"]')];
    const seen=new Set();
    targets.forEach(oldEl=>{
      if(seen.has(oldEl) || oldEl.closest('.flash-acc-wrap'))return;
      seen.add(oldEl);
      const wrap=document.createElement('div');
      wrap.className='flash-acc-wrap';
      const email=currentUser?.email||'';
      const name=currentUser?.user_metadata?.full_name||currentUser?.full_name||(email?email.split('@')[0]:'Guest');
      wrap.innerHTML=`
        <button type="button" class="flash-acc-btn">👤 My Account ▾</button>
        <div class="flash-acc-drop hidden">
          ${currentUser?`
            <div class="flash-acc-info">
              <div class="flash-acc-name">${name}</div>
              <div class="flash-acc-email">${email}</div>
            </div>
            <a class="flash-acc-link" href="/account.html">👤 Account Profile</a>
            <a class="flash-acc-link" href="/account.html#orders">📦 My Orders</a>
            <a class="flash-acc-link" href="/wishlist.html">♡ Wishlist</a>
            <button type="button" class="flash-acc-link danger v65-logout">🚪 Sign Out</button>
          `:`
            <div class="flash-acc-info">
              <div class="flash-acc-name">Welcome to FLASH STORE</div>
              <div class="flash-acc-email">Sign in to view orders & save cart</div>
            </div>
            <a class="flash-acc-link" href="/account.html">🔑 Sign In / Register</a>
          `}
        </div>
      `;
      const btn=wrap.querySelector('.flash-acc-btn');
      const drop=wrap.querySelector('.flash-acc-drop');
      btn.onclick=e=>{
        e.preventDefault();e.stopPropagation();
        document.querySelectorAll('.flash-acc-drop').forEach(d=>{if(d!==drop)d.classList.add('hidden')});
        drop.classList.toggle('hidden');
      };
      const outBtn=wrap.querySelector('.v65-logout');
      if(outBtn) outBtn.onclick=async()=>{await fetch('/api/auth',{method:'DELETE'});location.reload()};
      oldEl.replaceWith(wrap);
    });
  }
  document.addEventListener('click',()=>document.querySelectorAll('.flash-acc-drop').forEach(d=>d.classList.add('hidden')));
  checkGlobalAuth();
  // 3. Upgrade Card Buttons to "Add to Cart" + "Buy Now" across ALL pages
  let storeProductsCache=null;
  async function getStoreProducts(){
    if(typeof state!=='undefined' && Array.isArray(state.products) && state.products.length) return state.products;
    if(storeProductsCache) return storeProductsCache;
    try{
      const r=await fetch('/api/store');
      const d=await r.json();
      storeProductsCache=d.products||[];
      return storeProductsCache;
    }catch(_){return []}
  }

  function showMiniToast(msg){
    let t=document.getElementById('toast');
    if(!t){
      t=document.createElement('div');t.id='toast';
      t.style.cssText='position:fixed;bottom:24px;right:24px;background:#151922;border:1px solid #ffb000;color:#fff;padding:12px 18px;border-radius:12px;z-index:99999;font-weight:700;box-shadow:0 10px 30px rgba(0,0,0,.6)';
      document.body.appendChild(t);
    }
    t.textContent=msg;t.style.display='block';
    clearTimeout(window._v65t);window._v65t=setTimeout(()=>t.style.display='none',2200);
  }

  window.v65QuickCart=async function(prodId,goCheckout){
    const list=await getStoreProducts();
    const p=list.find(x=>String(x.id)===String(prodId));
    if(!p){location.href='/product.html?id='+encodeURIComponent(prodId);return}
    const opts=p.options||[];
    // Pick cheapest available option if product has options
    const opt=opts.length?[...opts].sort((a,b)=>Number(a.effective_price??a.price)-Number(b.effective_price??b.price))[0]:null;
    const stock=opt?(opt.stock_quantity==null?Infinity:Number(opt.stock_quantity)):(p.stock_quantity==null?Infinity:Number(p.stock_quantity));
    if(stock<=0){alert('This item is currently out of stock.');return}
    let c=[];try{c=JSON.parse(localStorage.getItem('flashCart')||'[]')}catch(_){}
    const key=p.id+':'+(opt?.id||'');
    const existing=c.find(i=>i.key===key);
    if(existing){
      if(existing.quantity>=stock){alert('Not enough stock available.');return}
      existing.quantity++;
    }else{
      c.push({
        key,product_id:p.id,option_id:opt?.id||null,name:p.name,option_name:opt?.name||'',
        price:Number(opt?.effective_price??opt?.price??p.effective_price??p.price),
        image:opt?.image_url||p.images?.[0]||p.image_url||'',quantity:1
      });
    }
    localStorage.setItem('flashCart',JSON.stringify(c));
    syncGlobalCart();
    if(goCheckout) location.href='/checkout.html';
    else showMiniToast('🛒 Added to cart!');
  };

  function upgradeProductCards(){
    document.querySelectorAll('.product-card').forEach(card=>{
      const actions=card.querySelector('.card-actions');
      if(!actions || actions.dataset.v65Done)return;
      const link=actions.querySelector('a[href*="product.html?id="]');
      if(!link)return;
      const m=link.getAttribute('href').match(/id=([^&]+)/);
      if(!m)return;
      const prodId=decodeURIComponent(m[1]);
      const isSoldOut=card.classList.contains('is-sold-out') || /OUT OF STOCK|VIEW DETAILS/i.test(actions.textContent);
      actions.dataset.v65Done='1';
      if(isSoldOut){
        actions.innerHTML=`<a class="btn v65-buy-btn" href="/product.html?id=${encodeURIComponent(prodId)}" onclick="event.stopPropagation()">OUT OF STOCK</a>`;
      }else{
        actions.innerHTML=`
          <button type="button" class="small-btn v65-add-btn" onclick="event.stopPropagation();v65QuickCart('${prodId.replace(/'/g,"\\'")}',false)">+ Cart</button>
          <button type="button" class="btn v65-buy-btn" onclick="event.stopPropagation();v65QuickCart('${prodId.replace(/'/g,"\\'")}',true)">BUY NOW</button>
        `;
      }
    });
  }
  setInterval(upgradeProductCards,350);
})();/* V66 Account Profile Editor (Change Name, Email & Password on account.html) */
(()=>{
  if(location.pathname!=='/account.html')return;
  async function injectProfileEditor(){
    try{
      const r=await fetch('/api/auth?mode=me',{credentials:'same-origin',cache:'no-store'});
      if(!r.ok)return;
      const u=await r.json();
      if(!u?.email || document.getElementById('v66ProfileCard'))return;
      const main=document.querySelector('main')||document.body;
      const card=document.createElement('section');
      card.id='v66ProfileCard';
      card.style.cssText='max-width:720px;margin:24px auto 0;background:#131720;border:1px solid #2b3242;border-radius:20px;padding:22px;box-shadow:0 15px 40px rgba(0,0,0,.45)';
      card.innerHTML=`
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid #232936">
          <div>
            <span class="eyebrow">MY ACCOUNT</span>
            <h2 style="margin:4px 0 0;font-size:20px">Profile & Security Settings</h2>
          </div>
          <button type="button" id="v66SignOut" class="small-btn" style="border-color:#dc2626;color:#ff6b6b">🚪 Sign Out</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px">
          <div>
            <label style="display:block;font-size:12px;font-weight:700;margin-bottom:5px;color:#9ca3af">Full Name</label>
            <input id="v66Name" value="${String(u.full_name||'').replace(/"/g,'&quot;')}" style="width:100%;padding:11px;border-radius:10px;border:1px solid #2c3344;background:#0b0d12;color:#fff">
          </div>
          <div>
            <label style="display:block;font-size:12px;font-weight:700;margin-bottom:5px;color:#9ca3af">Email Address</label>
            <input id="v66Email" type="email" value="${String(u.email||'').replace(/"/g,'&quot;')}" style="width:100%;padding:11px;border-radius:10px;border:1px solid #2c3344;background:#0b0d12;color:#fff">
          </div>
          <div style="grid-column:1/-1">
            <label style="display:block;font-size:12px;font-weight:700;margin-bottom:5px;color:#9ca3af">New Password (leave empty to keep current password)</label>
            <input id="v66Pass" type="password" placeholder="Enter new password (min 6 chars)" style="width:100%;padding:11px;border-radius:10px;border:1px solid #2c3344;background:#0b0d12;color:#fff">
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:12px;margin-top:16px;flex-wrap:wrap">
          <button type="button" id="v66Save" class="btn">Save Changes</button>
          <span id="v66Msg" style="font-size:13px;font-weight:700"></span>
        </div>
      `;
      main.insertBefore(card,main.firstChild);

      card.querySelector('#v66SignOut').onclick=async()=>{
        await fetch('/api/auth',{method:'DELETE'});
        location.reload();
      };
      card.querySelector('#v66Save').onclick=async()=>{
        const btn=card.querySelector('#v66Save');
        const msg=card.querySelector('#v66Msg');
        btn.disabled=true;
        msg.style.color='#ffb000';
        msg.textContent='Saving...';
        try{
          const res=await fetch('/api/auth',{
            method:'POST',
            headers:{'content-type':'application/json'},
            credentials:'same-origin',
            body:JSON.stringify({
              mode:'update_profile',
              full_name:card.querySelector('#v66Name').value.trim(),
              email:card.querySelector('#v66Email').value.trim(),
              password:card.querySelector('#v66Pass').value
            })
          });
          const data=await res.json().catch(()=>({}));
          if(!res.ok)throw Error(data.error||'Update failed');
          msg.style.color='#22c55e';
          msg.textContent='✓ '+data.message;
          card.querySelector('#v66Pass').value='';
        }catch(e){
          msg.style.color='#ff6b6b';
          msg.textContent='✕ '+e.message;
        }finally{
          btn.disabled=false;
        }
      };
    }catch(_){}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',injectProfileEditor);
  else injectProfileEditor();
})();

