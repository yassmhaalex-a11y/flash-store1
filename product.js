const money=n=>`${Number(n||0).toLocaleString()} EGP`,esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m])),img=u=>u||'data:image/svg+xml;charset=UTF-8,'+encodeURIComponent('<svg xmlns="http://w3.org" width="900" height="700"><rect width="100%" height="100%" fill="#151922"/><text x="50%" y="50%" fill="#ffb000" font-size="48" text-anchor="middle">FLASH STORE</text></svg>');
let product=null,selected=null;

function ensureVersionsModal(){
  if(document.getElementById('flashVersionsModal'))return;
  const st=document.createElement('style');
  st.textContent=`
    .flash-ver-btn{display:inline-flex;align-items:center;gap:6px;background:rgba(255,176,0,.12);border:1px solid rgba(255,176,0,.35);color:#ffb000;border-radius:10px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;transition:all .2s}
    .flash-ver-btn:hover{background:rgba(255,176,0,.22);transform:translateY(-1px)}
    .flash-ver-modal{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.8);backdrop-filter:blur(6px);display:grid;place-items:center;padding:16px}
    .flash-ver-modal.hidden{display:none!important}
    .flash-ver-box{width:min(580px,100%);background:#131720;border:1px solid #2c3446;border-radius:20px;padding:22px;box-shadow:0 25px 70px rgba(0,0,0,.88);direction:rtl;text-align:right;max-height:90vh;overflow-y:auto}
    .flash-ver-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;border-bottom:1px solid #252b38;padding-bottom:12px}
    .flash-ver-head h3{margin:0;font-size:18px;color:#fff}
    .flash-ver-close{background:#1d2330;border:1px solid #323b4e;color:#fff;width:34px;height:34px;border-radius:10px;font-size:18px;cursor:pointer}
    .flash-ver-tabs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px;background:#0b0d12;padding:5px;border-radius:12px;border:1px solid #232936}
    .flash-ver-tab{background:transparent;border:0;color:#9ca3af;padding:9px;border-radius:9px;font-size:13px;font-weight:700;cursor:pointer;transition:all .2s}
    .flash-ver-tab.active{background:linear-gradient(135deg,#ff3b30,#ffb000);color:#0b0d12}
    .flash-ver-pane.hidden{display:none}
    .flash-ver-item{background:#0b0d12;border:1px solid #232936;border-radius:14px;padding:14px;margin-bottom:12px}
    .flash-ver-item h4{margin:0 0 8px;font-size:15px;color:#ffb000;display:flex;align-items:center;justify-content:space-between}
    .flash-ver-item p,.flash-ver-item ol{margin:0;font-size:13px;color:#d1d5db;line-height:1.8}
    .flash-ver-item ol{padding-right:18px}
    .flash-ver-tag{font-size:11px;padding:2px 8px;border-radius:6px;background:rgba(255,59,48,.16);color:#ff6b6b}
  `;
  document.head.appendChild(st);
  const modal=document.createElement('div');
  modal.id='flashVersionsModal';
  modal.className='flash-ver-modal hidden';
  modal.innerHTML=`
    <div class="flash-ver-box">
      <div class="flash-ver-head">
        <h3>🎮 دليل نسخ ألعاب Xbox</h3>
        <button type="button" class="flash-ver-close" id="closeVersionsModal">×</button>
      </div>
      <div class="flash-ver-tabs">
        <button type="button" class="flash-ver-tab active" data-vtab="diff">الفرق بين النسخ</button>
        <button type="button" class="flash-ver-tab" data-vtab="steps">طريقة تشغيل Home & Sign</button>
      </div>
      <div class="flash-ver-pane" id="vPane-diff">
        <div class="flash-ver-item">
          <h4><span>1. نسخة Home (هوم)</span><span class="flash-ver-tag">الأكثر طلباً</span></h4>
          <p>بتفعل الحساب كـ Home على جهازك، وبعدها بتلعب اللعبة <b>من حسابك الشخصي الأساسي</b>، وبتقدر تلعب أونلاين أو أوفلاين من غير ما تحتاج الحساب تاني.</p>
        </div>
        <div class="flash-ver-item">
          <h4><span>2. نسخة Sign (ساين)</span><span class="flash-ver-tag">اقتصادية</span></h4>
          <p>بتلعب اللعبة من حسابك الشخصي عادي، لكن بتحتاج الأول تعمل تسجيل دخول بحساب اللعبة في الخلفية وبعدين تبدّل لحسابك، ولازم يكون الجهاز متصل بالإنترنت.</p>
        </div>
        <div class="flash-ver-item">
          <h4><span>3. نسخة Full (حساب كامل)</span><span class="flash-ver-tag">ملكية كاملة</span></h4>
          <p>بتاخد الحساب بالكامل (بيشمل ميزتي Home و Sign مع بعض)، وتقدر تغيّر بياناته وتستخدمه براحتك بشكل كامل مدى الحياة.</p>
        </div>
        <div class="flash-ver-item" style="margin-bottom:0">
          <h4><span>4. نسخة Personal (شحن لحسابك)</span><span class="flash-ver-tag">على حسابك</span></h4>
          <p>بنشتريلك اللعبة أو الاشتراك رسمياً <b>على حسابك الشخصي مباشرة</b> وتفضل مملوكة ليك على إيميلك للأبد.</p>
        </div>
      </div>
      <div class="flash-ver-pane hidden" id="vPane-steps">
        <div class="flash-ver-item">
          <h4><span>📌 طريقة تفعيل نسخة Home (هوم)</span><span class="flash-ver-tag">مرة واحدة فقط</span></h4>
          <ol>
            <li>اضغط زرار <b>Xbox</b> في الدراع وروح على <b>Profile & system</b> > <b>Add or switch</b> > <b>Add new</b> وسجّل بالإيميل والباسورد اللي استلمتهم.</li>
            <li>بعد الدخول، روح على <b>Settings</b> (الإعدادات) > <b>General</b> > <b>Personalization</b> > <b>My home Xbox</b>.</li>
            <li>اضغط على <b>Make this my home Xbox</b> عشان تفعل الهوم على جهازك.</li>
            <li>ادخل على <b>My games & apps</b> > <b>Full library</b> > <b>Owned games</b> وحط اللعبة في التحميل (Install).</li>
            <li><b>خطوة المسح (مهمة جداً):</b> بعد ما تعمل الهوم وتبدأ التحميل، روح على <b>Settings</b> > <b>Account</b> > <b>Remove accounts</b> واختار حساب اللعبة واضغط <b>Remove</b> لمسحه من الجهاز، وكمل لعب من حسابك الشخصي!</li>
          </ol>
        </div>
        <div class="flash-ver-item" style="margin-bottom:0">
          <h4><span>📌 طريقة تشغيل نسخة Sign (ساين)</span><span class="flash-ver-tag">عند كل لعب</span></h4>
          <ol>
            <li>اضغط زرار <b>Xbox</b> في الدراع وسجّل دخول بحساب اللعبة (إيميل وباسورد).</li>
            <li>سيب حساب اللعبة مفتوح في الخلفية (<b>متعملش Sign out ومتمسحوش</b>).</li>
            <li>اضغط زرار <b>Xbox</b> تاني وروح على <b>Profile & system</b> > <b>Add or switch</b> وحوّل لحسابك الشخصي.</li>
            <li>افتح اللعبة واستمتع بيها بحفظك وتقدمك الشخصي!</li>
          </ol>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  modal.querySelectorAll('.flash-ver-tab').forEach(btn=>{
    btn.onclick=()=>{
      modal.querySelectorAll('.flash-ver-tab').forEach(b=>b.classList.remove('active'));
      modal.querySelectorAll('.flash-ver-pane').forEach(p=>p.classList.add('hidden'));
      btn.classList.add('active');
      modal.querySelector('#vPane-'+btn.dataset.vtab)?.classList.remove('hidden');
    };
  });
  modal.querySelector('#closeVersionsModal').onclick=()=>modal.classList.add('hidden');
  modal.onclick=e=>{if(e.target===modal)modal.classList.add('hidden')};
}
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
  const day=String(dt.getDate()).padStart(2,'0');
  const month=String(dt.getMonth()+1).padStart(2,'0');
  const year=dt.getFullYear();
  return `Offer ends ${day}/${month}/${year}`;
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
  ensureVersionsModal();
  const images=(product.images||[]).length?(product.images||[]):[product.image_url];
  const opts=product.options||[];
  selected=opts[0]||null;
  document.title=`${product.name} — FLASH STORE`;
  document.querySelector('#productPage').innerHTML=`<div class="product-gallery v57-gallery"><div class="gallery-main"><img id="mainProductImg" src="${img(images[0])}" alt=""></div><div class="gallery-thumbs">${images.map((x,i)=>`<button onclick="pickImage(${i})"><img src="${img(x)}"></button>`).join('')}</div></div><div class="product-detail v57-detail"><span class="eyebrow">${esc(product.platform||'DIGITAL PRODUCT')}</span><h1>${esc(product.name)}</h1><button type="button" class="flash-heart flash-heart-detail" data-wishlist-id="${esc(product.id)}" onclick="flashToggleWishlist('${esc(product.id)}')">♡ Save to Wishlist</button><p class="product-description">${esc(product.description||'')}</p><div class="product-options">${opts.length?`<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap"><h3 style="margin:0">Choose Account Type</h3><button type="button" class="flash-ver-btn" onclick="document.getElementById('flashVersionsModal').classList.remove('hidden')">؟ الفرق بين النسخ وطريقة التشغيل</button></div><p class="muted v57-option-hint">Select Home, Sign, Full or any available option.</p><div class="option-cards">${opts.map((o,i)=>{const oMsg=formatSaleEnd(o);const oEff=o.effective_price??o.price;const oOld=o.old_price>oEff?o.old_price:(o.price>oEff?o.price:0);return `<button class="option-card ${i===0?'active':''}" onclick="pickOption('${o.id}',this)"><strong>${esc(o.name)}</strong><span>${money(oEff)}</span>${oOld>oEff?`<small>${money(oOld)}</small>`:''}${o.requires_account_details?`<small class="muted" style="text-decoration:none">Email + Password required</small>`:''}${oMsg?`<span style="display:block;margin-top:6px;color:#ffb000;font-weight:700;font-size:11px;text-decoration:none">${esc(oMsg)}</span>`:''}</button>`}).join('')}</div>`:''}</div><div class="product-buy"><div><div id="stockAvailability" class="stock-availability"></div><div style="display:flex;align-items:baseline;gap:10px;flex-wrap:wrap"><span class="price" id="selectedPrice">${money(selected?.effective_price??selected?.price??product.effective_price??product.price)}</span><span class="old" id="selectedOldPrice" style="display:none"></span></div><div id="saleEndNotice" style="display:none;margin-top:8px;padding:6px 12px;border-radius:10px;background:rgba(255,176,0,.12);border:1px solid rgba(255,176,0,.35);color:#ffb000;font-size:13px;font-weight:700;text-decoration:none"></div></div><div class="product-buy-actions"><button class="btn" onclick="buyNow()">BUY NOW</button></div></div><div class="v57-product-perks"><div>✓ Secure ordering</div><div>✓ Customer support</div><div>✓ Digital delivery</div></div></div>`;
  saveCart(cart());
  updateStockUI();
  updateSaleNotice();
}
window.pickImage=i=>{const images=product.images||[product.image_url];document.querySelector('#mainProductImg').src=img(images[i])};
window.pickOption=(id,el)=>{selected=(product.options||[]).find(x=>String(x.id)===String(id))||null;document.querySelectorAll('.option-card').forEach(x=>x.classList.remove('active'));el.classList.add('active');document.querySelector('#selectedPrice').textContent=money(selected?.effective_price??selected?.price??product.effective_price??product.price);updateStockUI();updateSaleNotice()};
async function load(){const id=new URLSearchParams(location.search).get('id');if(!id)return location.href='/';const r=await fetch('/api/product?id='+encodeURIComponent(id));const d=await r.json();if(!r.ok){document.querySelector('#productPage').innerHTML='<p class="muted">Product not found.</p>';return}product=d;render();window.flashRecordViewed?.(product);window.flashEnhanceCards?.()}load();document.querySelector('#search').onkeydown=e=>{if(e.key==='Enter'){const q=e.target.value.trim();if(q)location.href='/search.html?q='+encodeURIComponent(q)}};
