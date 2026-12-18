window.initFlashExtras=function(){const f=window.flashFeatures||{};const rating=document.getElementById('flashRating');if(rating){rating.hidden=f.reviews_enabled===false||f.stars_enabled===false;if(!rating.hidden){fetch('/api/reviews').then(r=>r.ok?r.json():null).then(d=>{if(!d)return;const n=Math.max(0,Math.floor(Number(d.count)||0));const avg=(Number(d.average)||0)/2;const manual=Number(f.rating_stars);const display=Number.isFinite(manual)?Math.min(5,Math.max(0,manual)):Math.min(5,2.5+Math.floor(n/5)*0.5);rating.innerHTML='<span class="flash-stars-empty">★★★★★</span><span class="flash-stars-fill" style="width:'+((display/5)*100).toFixed(0)+'%">★★★★★</span>';rating.title='FLASH STORE display stars: '+display.toFixed(1)+'/5. Customer review average: '+(n?avg.toFixed(1)+'/5':'not yet rated');rating.setAttribute('aria-label','FLASH STORE display stars: '+display.toFixed(1)+' out of 5; not customer review average');}).catch(()=>{});}}const popup=document.getElementById('gamePromo');if(!popup)return;popup.hidden=true;const enabled=f.game_popup_enabled!==false;if(enabled&&sessionStorage.getItem('flashGamePopupClosed')!=='1'){setTimeout(()=>{popup.hidden=false},1800)}document.getElementById('closeGamePromo').onclick=()=>{popup.hidden=true;sessionStorage.setItem('flashGamePopupClosed','1')};popup.onclick=e=>{if(e.target===popup){popup.hidden=true;sessionStorage.setItem('flashGamePopupClosed','1')}}};

/* Enhanced Live Search Bar & Instant Dropdown */
(()=>{
  const style=document.createElement('style');
  style.textContent=`
    .search-wrap{position:relative!important;max-width:620px;margin:10px auto!important;transition:all .25s ease}
    .search-wrap input{background:#141821!important;border:1.5px solid #2b3242!important;border-radius:14px!important;padding:13px 46px 13px 18px!important;font-size:15px!important;color:#fff!important;box-shadow:0 8px 24px rgba(0,0,0,.35);transition:all .25s ease}
    .search-wrap input:focus{border-color:#ff3b30!important;box-shadow:0 0 0 3px rgba(255,59,48,.18),0 12px 30px rgba(0,0,0,.5)!important;outline:none}
    .search-wrap > span{right:16px!important;font-size:18px!important;color:#ffb000!important;pointer-events:none}
    .flash-live-search{position:absolute;top:calc(100% + 8px);left:0;right:0;background:#131720;border:1px solid #2c3446;border-radius:16px;box-shadow:0 22px 50px rgba(0,0,0,.78);z-index:9999;max-height:420px;overflow-y:auto;padding:8px;backdrop-filter:blur(12px)}
    .flash-live-search.hidden{display:none}
    .flash-ls-item{display:flex;align-items:center;gap:12px;padding:9px 10px;border-radius:12px;text-decoration:none;color:#fff;transition:background .18s ease}
    .flash-ls-item:hover{background:#1d2330}
    .flash-ls-item img{width:50px;height:50px;object-fit:cover;border-radius:10px;background:#0b0d12;flex-shrink:0}
    .flash-ls-info{flex:1;min-width:0;text-align:left}
    .flash-ls-title{font-weight:700;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:3px}
    .flash-ls-meta{font-size:12px;color:#9ca3af;display:flex;align-items:center;gap:8px}
    .flash-ls-price{font-weight:800;font-size:14px;color:#ffb000;white-space:nowrap;text-align:right}
    .flash-ls-old{font-size:11px;color:#6b7280;text-decoration:line-through;display:block}
    .flash-ls-footer{display:block;text-align:center;padding:10px;margin-top:4px;border-top:1px solid #252b38;color:#ff3b30;font-weight:700;font-size:13px;text-decoration:none;border-radius:10px}
    .flash-ls-footer:hover{background:rgba(255,59,48,.1)}
    .flash-ls-empty{padding:18px;text-align:center;color:#9ca3af;font-size:14px}
  `;
  document.head.appendChild(style);

  let allProducts=[];
  const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));

  async function ensureProducts(){
    if(typeof state!=='undefined' && Array.isArray(state.products) && state.products.length){
      allProducts=state.products.filter(p=>p.active!==false);
      return;
    }
    if(allProducts.length)return;
    try{
      const r=await fetch('/api/store');
      const d=await r.json();
      const cats=d.categories||[];
      allProducts=(d.products||[]).filter(p=>p.active!==false).map(p=>({...p,category_name:cats.find(c=>String(c.id)===String(p.category_id))?.name||''}));
    }catch(_){}
  }

  function setupLiveSearch(){
    const input=document.getElementById('search');
    const wrap=input?.closest('.search-wrap');
    if(!input || !wrap || document.getElementById('flashLiveSearch'))return;

    const drop=document.createElement('div');
    drop.id='flashLiveSearch';
    drop.className='flash-live-search hidden';
    wrap.appendChild(drop);

    const renderDrop=async()=>{
      await ensureProducts();
      const q=input.value.trim().toLowerCase();
      if(!q){drop.classList.add('hidden');return}
      const matches=allProducts.filter(p=>(`${p.name||''} ${p.platform||''} ${p.category_name||''} ${p.description||''}`).toLowerCase().includes(q));
      if(!matches.length){
        drop.innerHTML=`<div class="flash-ls-empty">No games found for "${esc(input.value.trim())}"</div>`;
        drop.classList.remove('hidden');
        return;
      }
      const top=matches.slice(0,6);
      drop.innerHTML=top.map(p=>{
        const opts=p.options||[];
        const price=opts.length?Math.min(...opts.map(o=>Number(o.effective_price??o.price))):Number(p.effective_price??p.price);
        const oldPrice=Number(p.old_price||0);
        const img=(p.images||[])[0]||p.image_url||'';
        return `<a class="flash-ls-item" href="/product.html?id=${encodeURIComponent(p.id)}">
          <img src="${esc(img)}" alt="">
          <div class="flash-ls-info">
            <div class="flash-ls-title">${esc(p.name)}</div>
            <div class="flash-ls-meta"><span>${esc(p.platform||'Digital')}</span>${p.category_name?`<span>• ${esc(p.category_name)}</span>`:''}</div>
          </div>
          <div class="flash-ls-price">${price.toLocaleString()} EGP${oldPrice>price?`<span class="flash-ls-old">${oldPrice.toLocaleString()} EGP</span>`:''}</div>
        </a>`;
      }).join('')+(matches.length>6?`<a class="flash-ls-footer" href="/search.html?q=${encodeURIComponent(input.value.trim())}">View all ${matches.length} results →</a>`:'');
      drop.classList.remove('hidden');
    };

    input.addEventListener('input',renderDrop);
    input.addEventListener('focus',renderDrop);
    document.addEventListener('click',e=>{if(!wrap.contains(e.target))drop.classList.add('hidden')});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')drop.classList.add('hidden')});
  }

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setupLiveSearch);
  else setupLiveSearch();
})();
