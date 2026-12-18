const money=n=>`${Number(n||0).toLocaleString()} EGP`,esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m])),img=u=>u||'data:image/svg+xml;charset=UTF-8,'+encodeURIComponent('<svg xmlns="http://w3.org" width="900" height="700"><rect width="100%" height="100%" fill="#151922"/><text x="50%" y="50%" fill="#ffb000" font-size="48" text-anchor="middle">FLASH STORE</text></svg>');
let product=null,selected=null;

function formatSaleEnd(item){
  if(!item)return '';
  const end=item.sale_ends_at||product?.sale_ends_at;
  const eff=Number(item.effective_price??item.price??0);
  const orig=Number(item.price??0);
  const oldP=Number(item.old_price??0);
  const onSale=Boolean(item.sale_active||product?.sale_active||(end&&new Date(end).getTime()>Date.now()&&(eff<orig||oldP>eff)));
  if(!onSale||!end)return '';
  const dt=new Date(end);
  if(Number.isNaN(dt.getTime())||dt.getTime()<=Date.now())return '';
  const dateStr=dt.toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'});
  const timeStr=dt.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'});
  return `🔥 العرض ساري حتى يوم ${dateStr} (${timeStr})`;
}

function updateSaleNotice(){
  const target=selected||product;
  const msg=formatSaleEnd(target);
  const box=document.querySelector('#saleEndNotice');
  if(box){
    box.textContent=msg;
    box.style.display=msg?'inline-block':'none';
  }
  const eff=Number(target?.effective_price??target?.price??0);
  const oldP=Number(target?.old_price||0);
  const orig=Number(target?.price||0);
  const strike=oldP>eff?oldP:(orig>eff?orig:0);
  const oldEl=document.querySelector('#selectedOldPrice');
  if(oldEl){
    oldEl.textContent=strike>eff?money(strike):'';
    oldEl.style.display=strike>eff?'inline':'none';
  }
}

function cart(){try{return JSON.parse(localStorage.flashCart||'[]')}catch{return[]}}function saveCart(c){localStorage.flashCart=JSON.stringify(c);document.querySelector('#cartCount').textContent=c.reduce((a,b)=>a+b.quantity,0)}
function availableStock(){const x=selected||product;return x?.stock_quantity==null?Infinity:Number(x.stock_quantity)}
function updateStockUI(){const stock=availableStock(),button=document.querySelector(".product-buy-actions .btn");if(!button)return;button.disabled=stock<=0;button.textContent=stock<=0?"OUT OF STOCK":"BUY NOW";const note=document.querySelector("#stockAvailability");if(note)note.textContent=stock===Infinity?"Available":stock<=0?"Out of Stock":`${stock} available`;}
function addToCart(){if(availableStock()<=0){alert("This option is out of stock.");return;}const c=cart(),key=product.id+':'+(selected?.id||'');const x=c.find(i=>i.key===key);if(x){if(x.quantity>=availableStock()){alert("Not enough stock available.");return;}x.quantity++;}else c.push({key,product_id:product.id,option_id:selected?.id||null,name:product.name,option_name:selected?.name||'',price:Number(selected?.effective_price??selected?.price??product.effective_price??product.price),image:selected?.image_url||product.images?.[0]||product.image_url,quantity:1});saveCart(c);location.href='/checkout.html'}
function buyNow(){addToCart()}
function render(){
  const images=(product.images||[]).length?(product.images||[]):[product.image_url];
  const opts=product.options||[];
  selected=opts[0]||null;
  document.title=`${product.name} — FLASH STORE`;
  document.querySelector('#productPage').innerHTML=`<div class="product-gallery v57-gallery"><div class="gallery-main"><img id="mainProductImg" src="${img(images[0])}" alt=""></div><div class="gallery-thumbs">${images.map((x,i)=>`<button onclick="pickImage(${i})"><img src="${img(x)}"></button>`).join('')}</div></div><div class="product-detail v57-detail"><span class="eyebrow">${esc(product.platform||'DIGITAL PRODUCT')}</span><h1>${esc(product.name)}</h1><button type="button" class="flash-heart flash-heart-detail" data-wishlist-id="${esc(product.id)}" onclick="flashToggleWishlist('${esc(product.id)}')">♡ Save to Wishlist</button><p class="product-description">${esc(product.description||'')}</p><div class="product-options">${opts.length?`<h3>Choose Account Type</h3><p class="muted v57-option-hint">Select Home, Sign, Full or any available option.</p><div class="option-cards">${opts.map((o,i)=>{const oMsg=formatSaleEnd(o);const oEff=o.effective_price??o.price;const oOld=o.old_price>oEff?o.old_price:(o.price>oEff?o.price:0);return `<button class="option-card ${i===0?'active':''}" onclick="pickOption('${o.id}',this)"><strong>${esc(o.name)}</strong><span>${money(oEff)}</span>${oOld>oEff?`<small>${money(oOld)}</small>`:''}${o.requires_account_details?`<small class="muted">Email + Password required</small>`:''}${oMsg?`<small style="display:block;margin-top:6px;color:#ffb000;font-weight:700;font-size:11px;direction:rtl">${esc(oMsg)}</small>`:''}</button>`}).join('')}</div>`:''}</div><div class="product-buy"><div><div id="stockAvailability" class="stock-availability"></div><div style="display:flex;align-items:baseline;gap:10px;flex-wrap:wrap"><span class="price" id="selectedPrice">${money(selected?.effective_price??selected?.price??product.effective_price??product.price)}</span><span class="old" id="selectedOldPrice" style="display:none"></span></div><div id="saleEndNotice" style="display:none;margin-top:8px;padding:6px 12px;border-radius:10px;background:rgba(255,176,0,.12);border:1px solid rgba(255,176,0,.35);color:#ffb000;font-size:13px;font-weight:700;direction:rtl"></div></div><div class="product-buy-actions"><button class="btn" onclick="buyNow()">BUY NOW</button></div></div><div class="v57-product-perks"><div>✓ Secure ordering</div><div>✓ Customer support</div><div>✓ Digital delivery</div></div></div>`;
  saveCart(cart());
  updateStockUI();
  updateSaleNotice();
}
window.pickImage=i=>{const images=product.images||[product.image_url];document.querySelector('#mainProductImg').src=img(images[i])};
window.pickOption=(id,el)=>{selected=(product.options||[]).find(x=>String(x.id)===String(id))||null;document.querySelectorAll('.option-card').forEach(x=>x.classList.remove('active'));el.classList.add('active');document.querySelector('#selectedPrice').textContent=money(selected?.effective_price??selected?.price??product.effective_price??product.price);updateStockUI();updateSaleNotice()};
async function load(){const id=new URLSearchParams(location.search).get('id');if(!id)return location.href='/';const r=await fetch('/api/product?id='+encodeURIComponent(id));const d=await r.json();if(!r.ok){document.querySelector('#productPage').innerHTML='<p class="muted">Product not found.</p>';return}product=d;render();window.flashRecordViewed?.(product);window.flashEnhanceCards?.()}load();document.querySelector('#search').onkeydown=e=>{if(e.key==='Enter'){const q=e.target.value.trim();if(q)location.href='/search.html?q='+encodeURIComponent(q)}};
