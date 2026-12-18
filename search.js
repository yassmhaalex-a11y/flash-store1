const money=n=>`${Number(n||0).toLocaleString()} EGP`;
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));
const img=u=>u||'data:image/svg+xml;charset=UTF-8,'+encodeURIComponent('<svg xmlns="http://w3.org" width="800" height="500"><rect width="100%" height="100%" fill="#151922"/><text x="50%" y="50%" fill="#ffb000" font-size="42" text-anchor="middle">FLASH STORE</text></svg>');
let products=[],page=1,sSort='newest',sPlat='',sMin='',sMax='',sSale=false;
const PAGE_SIZE=12;
const pPrice=p=>p.options?.length?Math.min(...p.options.map(o=>Number(o.effective_price??o.price))):Number(p.effective_price??p.price??0);
const pSale=p=>Boolean(p.sale_active||p.discount_badge||(Number(p.old_price||0)>pPrice(p)&&pPrice(p)>0));

function ensureSearchFilters(){
  const grid=document.querySelector('#results');
  if(!grid||document.querySelector('#flashSearchFilterBar'))return;
  const st=document.createElement('style');
  st.textContent=`.flash-filter-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;background:#12151c;border:1px solid #252a35;border-radius:16px;padding:12px 14px;margin-bottom:18px}.flash-filter-bar select,.flash-filter-bar input{background:#0b0d12;border:1px solid #2c3344;color:#fff;border-radius:10px;padding:9px 12px;font-size:13px;outline:none}.flash-filter-bar input[type=number]{width:105px}.flash-f-chip{background:#181c26;border:1px solid #2c3344;color:#d1d5db;border-radius:10px;padding:8px 12px;font-size:13px;font-weight:700;cursor:pointer}.flash-f-chip.active{background:linear-gradient(135deg,#ff3b30,#ffb000);color:#0b0d12;border-color:transparent}.flash-f-reset{background:transparent;border:1px solid #374151;color:#9ca3af;border-radius:10px;padding:8px 12px;font-size:12px;cursor:pointer;margin-left:auto}`;
  document.head.appendChild(st);
  const plats=[...new Set(products.map(p=>p.platform).filter(Boolean))];
  const bar=document.createElement('div');
  bar.id='flashSearchFilterBar';
  bar.className='flash-filter-bar';
  bar.innerHTML=`<select id="sfSort"><option value="newest">Sort: Relevance / Newest</option><option value="price-asc">Price: Low to High</option><option value="price-desc">Price: High to Low</option></select><select id="sfPlat"><option value="">All Platforms</option>${plats.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join('')}</select><input id="sfMin" type="number" min="0" placeholder="Min EGP"><input id="sfMax" type="number" min="0" placeholder="Max EGP"><button type="button" class="flash-f-chip" id="sfSale">🔥 On Sale</button><button type="button" class="flash-f-reset" id="sfReset">Reset</button>`;
  grid.parentElement.insertBefore(bar,grid);
  const rerun=()=>render(document.querySelector('#search')?.value||'');
  bar.querySelector('#sfSort').onchange=e=>{sSort=e.target.value;page=1;rerun()};
  bar.querySelector('#sfPlat').onchange=e=>{sPlat=e.target.value;page=1;rerun()};
  bar.querySelector('#sfMin').oninput=e=>{sMin=e.target.value;page=1;rerun()};
  bar.querySelector('#sfMax').oninput=e=>{sMax=e.target.value;page=1;rerun()};
  bar.querySelector('#sfSale').onclick=e=>{sSale=!sSale;e.currentTarget.classList.toggle('active',sSale);page=1;rerun()};
  bar.querySelector('#sfReset').onclick=()=>{sSort='newest';sPlat='';sMin='';sMax='';sSale=false;page=1;bar.querySelector('#sfSort').value='newest';bar.querySelector('#sfPlat').value='';bar.querySelector('#sfMin').value='';bar.querySelector('#sfMax').value='';bar.querySelector('#sfSale').classList.remove('active');rerun()};
}function render(q){
  ensureSearchFilters();
  const needle=String(q||'').toLowerCase();
  let list=products.filter(p=>`${p.name||''} ${p.description||''} ${p.platform||''} ${p.category_name||''}`.toLowerCase().includes(needle));
  if(sPlat)list=list.filter(p=>(p.platform||'').toLowerCase()===sPlat.toLowerCase());
  if(sMin!=='')list=list.filter(p=>pPrice(p)>=Number(sMin));
  if(sMax!=='')list=list.filter(p=>pPrice(p)<=Number(sMax));
  if(sSale)list=list.filter(pSale);
  if(sSort==='price-asc')list=[...list].sort((a,b)=>pPrice(a)-pPrice(b));
  else if(sSort==='price-desc')list=[...list].sort((a,b)=>pPrice(b)-pPrice(a));
  const pages=Math.max(1,Math.ceil(list.length/PAGE_SIZE));
  page=Math.min(page,pages);
  const shown=list.slice((page-1)*PAGE_SIZE,page*PAGE_SIZE);
  document.querySelector('#heading').textContent=q?`Search results for: ${q} (${list.length})`:`All Products (${list.length})`;
  document.querySelector('#results').innerHTML=shown.map(p=>{
    const price=pPrice(p);
    return `<article class="product-card" onclick="location.href='/product.html?id=${encodeURIComponent(p.id)}'"><img src="${img((p.images||[])[0]||p.image_url)}" alt=""><div class="product-info"><span class="eyebrow">${esc(p.platform||'DIGITAL PRODUCT')}</span>${p.sale_active?'<span class="badge">SALE</span>':''}<h3>${esc(p.name)}</h3><span class="price">${money(price)}</span><div class="card-actions"><a class="small-btn" href="/product.html?id=${encodeURIComponent(p.id)}" onclick="event.stopPropagation()">View</a><a class="btn" href="/product.html?id=${encodeURIComponent(p.id)}" onclick="event.stopPropagation()">BUY NOW</a></div></div></article>`;
  }).join('')||'<p class="muted">No matching products found.</p>';
  document.querySelector('#searchPagination').innerHTML=pages>1?Array.from({length:pages},(_,i)=>`<button class="small-btn ${i+1===page?'active-page':''}" onclick="goPage(${i+1})">${i+1}</button>`).join(''):'';
  try{document.querySelector('#cartCountDesktop').textContent=JSON.parse(localStorage.flashCart||'[]').reduce((a,b)=>a+Number(b.quantity||0),0)}catch{}
}
window.goPage=p=>{page=p;render(document.querySelector('#search')?.value||'');window.scrollTo({top:0,behavior:'smooth'})};
async function load(){
  const q=new URLSearchParams(location.search).get('q')||'';
  const r=await fetch('/api/store');
  const d=await r.json();
  products=(d.products||[]).map(p=>({...p,category_name:(d.categories||[]).find(c=>String(c.id)===String(p.category_id))?.name||''})).filter(p=>p.active!==false);
  const input=document.querySelector('#search');
  if(input){
    input.value=q;
    input.oninput=e=>{page=1;render(e.target.value)};
    input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();page=1;render(e.target.value)}};
  }
  render(q);
}
load();
