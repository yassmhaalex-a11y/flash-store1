/* V64 Upgraded Bulk Quick Add with Timed Sales & Modern UI */
(()=>{
  const st=document.createElement('style');
  st.textContent=`
    .v64-bulk-card{border:1.5px solid rgba(255,176,0,.45)!important;background:linear-gradient(180deg,rgba(255,176,0,.06),rgba(15,19,28,.95))!important;margin-bottom:22px;box-shadow:0 18px 45px rgba(0,0,0,.45)}
    .v64-bulk-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;padding-bottom:14px;margin-bottom:16px;border-bottom:1px solid #262c3a}
    .v64-bulk-head h2{margin:0;display:flex;align-items:center;gap:8px;font-size:20px}
    .v64-badge{background:linear-gradient(135deg,#ff3b30,#ffb000);color:#0b0d12;font-size:11px;font-weight:900;padding:3px 9px;border-radius:999px}
    .v64-global-box{background:#0b0d12;border:1px solid #252b38;border-radius:14px;padding:14px;margin-bottom:16px}
    .v64-global-title{font-size:12px;font-weight:800;color:#ffb000;text-transform:uppercase;letter-spacing:.6px;margin-bottom:10px}
    .v64-global-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px}
    .v64-row{background:#10141d;border:1px solid #283040;border-radius:16px;padding:16px;margin-bottom:14px;transition:border-color .2s}
    .v64-row:hover{border-color:#3b465e}
    .v64-row-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;padding-bottom:8px;border-bottom:1px solid #1e2430}
    .v64-row-num{font-weight:800;font-size:13px;color:#ffb000;background:rgba(255,176,0,.1);padding:4px 10px;border-radius:8px}
    .v64-row-actions{display:flex;align-items:center;gap:12px}
    .v64-main-grid{display:grid;grid-template-columns:2fr 1.3fr;gap:12px}
    .v64-opts-wrap{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px;margin-top:14px}
    .v64-opt{background:#0b0d12;border:1.5px solid #222836;border-radius:12px;padding:12px;transition:all .2s}
    .v64-opt.active{border-color:#ffb000;background:rgba(255,176,0,.04)}
    .v64-opt-top{display:flex;align-items:center;justify-content:space-between;cursor:pointer;font-weight:800;font-size:14px}
    .v64-opt-top span{display:flex;align-items:center;gap:8px}
    .v64-opt-body{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;padding-top:10px;border-top:1px dashed #252b38}
    .v64-opt-body.hidden{display:none}
    .v64-opt-body .wide-field{grid-column:1/-1}
    .v64-opt-body label{font-size:11px!important;color:#9ca3af;margin-bottom:3px!important}
    .v64-opt-body input{padding:8px 10px!important;font-size:12px!important;background:#131720!important}
    .v64-footer{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;padding-top:10px}
    @media(max-width:768px){.v64-main-grid{grid-template-columns:1fr}}
  `;
  document.head.appendChild(st);

  async function uploadBulkImg(file){
    if(!file)return '';
    const fd=new FormData();fd.append('file',file);
    const r=await fetch('/api/upload-image',{method:'POST',body:fd,credentials:'same-origin'});
    const d=await r.json().catch(()=>({}));
    if(!r.ok)throw Error(d.error||'Image upload failed');
    return d.url||'';
  }

  let rowCounter=0;
  function makeRow(){
    rowCounter++;
    const row=document.createElement('div');
    row.className='v64-row';
    row.innerHTML=`
      <div class="v64-row-top">
        <span class="v64-row-num">🎮 Game #${rowCounter}</span>
        <div class="v64-row-actions">
          <label class="toggle" style="color:#ffd700;font-weight:700"><input type="checkbox" class="b-xmas"> 🎄 Christmas Offer</label>
          <button type="button" class="small-btn danger b-del" title="Remove game">Remove</button>
        </div>
      </div>
      <div class="v64-main-grid">
        <div><label>Game Name *</label><input class="b-name" placeholder="Example: EA SPORTS FC 26"></div>
        <div><label>Cover Image (from device)</label><input class="b-file" type="file" accept="image/*"></div>
      </div>
      <div class="v64-opts-wrap">
        ${['Home','Sign','Full'].map(type=>`
          <div class="v64-opt">
            <label class="v64-opt-top">
              <span><input type="checkbox" class="b-opt-chk" data-type="${type}"> ${type} Version</span>
              <small class="admin-muted">Click to enable</small>
            </label>
            <div class="v64-opt-body hidden">
              <div><label>Price (EGP) *</label><input type="number" step="0.01" class="b-opt-price" placeholder="500"></div>
              <div><label>Old Price (opt)</label><input type="number" step="0.01" class="b-opt-old" placeholder="700"></div>
              <div class="wide-field"><label>Sale Price (optional)</label><input type="number" step="0.01" class="b-opt-sale" placeholder="Example: 399"></div>
              <div><label>Sale Starts (opt)</label><input type="datetime-local" class="b-opt-start"></div>
              <div><label>Sale Ends (opt)</label><input type="datetime-local" class="b-opt-end"></div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    row.querySelector('.b-del').onclick=()=>{
      if(document.querySelectorAll('.v64-row').length>1) row.remove();
    };
    row.querySelectorAll('.b-opt-chk').forEach(chk=>{
      chk.onchange=()=>{
        const card=chk.closest('.v64-opt');
        const body=card.querySelector('.v64-opt-body');
        card.classList.toggle('active',chk.checked);
        body.classList.toggle('hidden',!chk.checked);
        if(chk.checked){
          const gStart=document.getElementById('v64GlobalStart')?.value;
          const gEnd=document.getElementById('v64GlobalEnd')?.value;
          if(gStart && !body.querySelector('.b-opt-start').value) body.querySelector('.b-opt-start').value=gStart;
          if(gEnd && !body.querySelector('.b-opt-end').value) body.querySelector('.b-opt-end').value=gEnd;
          body.querySelector('.b-opt-price')?.focus();
        }
      };
    });
    return row;
  }
  function initBulkPanel(){
    const tab=document.querySelector('#tab-products .admin-grid');
    if(!tab || document.getElementById('v64BulkCard'))return;
    const card=document.createElement('div');
    card.id='v64BulkCard';
    card.className='admin-card full v64-bulk-card';
    card.innerHTML=`
      <div class="v64-bulk-head">
        <div>
          <h2>⚡ Bulk Quick Add <span class="v64-badge">PRO</span></h2>
          <p class="admin-muted" style="margin:4px 0 0">أضف كذا لعبة بصورهم وأسعار Home / Sign / Full وتوقيت الخصم دفعة واحدة.</p>
        </div>
      </div>
      <div class="v64-global-box">
        <div class="v64-global-title">⚙️ Shared Settings (تطبق على كل الألعاب في القائمة)</div>
        <div class="v64-global-grid">
          <div><label>Category (الكاتجوري)</label><select id="v64BulkCat"><option value="">No category</option></select></div>
          <div><label>Platform (المنصة)</label><input id="v64BulkPlat" value="Xbox" placeholder="Xbox / PlayStation / Steam"></div>
          <div><label>Default Sale Starts (اختياري)</label><input id="v64GlobalStart" type="datetime-local"></div>
          <div><label>Default Sale Ends (اختياري)</label><input id="v64GlobalEnd" type="datetime-local"></div>
        </div>
      </div>
      <div id="v64BulkRows"></div>
      <div class="v64-footer">
        <button type="button" class="small-btn" id="v64AddRow">+ Add Another Game</button>
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
          <span id="v64BulkMsg" class="admin-muted"></span>
          <button type="button" class="btn" id="v64SaveAll">🚀 Save All Games</button>
        </div>
      </div>
    `;
    tab.insertBefore(card,tab.firstChild);

    const rowsBox=card.querySelector('#v64BulkRows');
    rowsBox.appendChild(makeRow());
    rowsBox.appendChild(makeRow());
    card.querySelector('#v64AddRow').onclick=()=>rowsBox.appendChild(makeRow());

    card.querySelector('#v64SaveAll').onclick=async()=>{
      const msg=card.querySelector('#v64BulkMsg');
      const btn=card.querySelector('#v64SaveAll');
      const catId=card.querySelector('#v64BulkCat').value||null;
      const plat=card.querySelector('#v64BulkPlat').value.trim()||'Xbox';
      const gStart=card.querySelector('#v64GlobalStart').value;
      const gEnd=card.querySelector('#v64GlobalEnd').value;
      const rows=[...rowsBox.querySelectorAll('.v64-row')];
      const valid=[];
      for(const r of rows){
        const name=r.querySelector('.b-name').value.trim();
        if(!name)continue;
        const opts=[];
        r.querySelectorAll('.b-opt-chk:checked').forEach((chk,idx)=>{
          const box=chk.closest('.v64-opt');
          const price=Number(box.querySelector('.b-opt-price').value||0);
          const oldP=Number(box.querySelector('.b-opt-old').value||0);
          const saleP=Number(box.querySelector('.b-opt-sale').value||0);
          const sStart=box.querySelector('.b-opt-start').value||gStart;
          const sEnd=box.querySelector('.b-opt-end').value||gEnd;
          if(price>0) opts.push({
            name:chk.dataset.type,
            price,
            old_price:oldP,
            sale_price:saleP,
            sale_starts_at:sStart?new Date(sStart).toISOString():null,
            sale_ends_at:sEnd?new Date(sEnd).toISOString():null,
            image_url:'',
            requires_account_details:false,
            sort_order:idx
          });
        });
        if(!opts.length){alert(`Please enable at least one version (Home/Sign/Full) with a price for "${name}".`);return}
        valid.push({row:r,name,file:r.querySelector('.b-file').files?.[0]||null,isXmas:r.querySelector('.b-xmas').checked,opts});
      }
      if(!valid.length){alert('Enter at least one game name.');return}

      btn.disabled=true;
      let savedCount=0;
      const newXmasNames=[];
      try{
        for(const item of valid){
          msg.textContent=`Uploading & saving (${savedCount+1}/${valid.length}): ${item.name}...`;
          const imgUrl=item.file?await uploadBulkImg(item.file):'';
          const effectivePrices=item.opts.map(o=>(o.sale_price>0 && o.sale_price<o.price)?o.sale_price:o.price);
          const minPrice=Math.min(...effectivePrices);
          const origMinPrice=Math.min(...item.opts.map(o=>o.price));
          const minOld=Math.min(...item.opts.filter(o=>o.old_price>0).map(o=>o.old_price))||0;
          const hasAnySale=item.opts.some(o=>o.sale_price>0 && o.sale_price<o.price);
          const payload={
            type:'product',name:item.name,platform:plat,category_id:catId,
            price:origMinPrice,old_price:minOld,
            sale_price:hasAnySale?minPrice:0,
            sale_starts_at:gStart?new Date(gStart).toISOString():null,
            sale_ends_at:gEnd?new Date(gEnd).toISOString():null,
            requires_account_details:false,image_url:imgUrl,images:imgUrl?[imgUrl]:[],
            description:'',featured:false,best_seller:false,
            discount_badge:hasAnySale||(minOld>minPrice),
            active:true,options:item.opts
          };
          const res=await fetch('/api/admin',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload)});
          const dataRes=await res.json().catch(()=>({}));
          if(!res.ok)throw Error(dataRes.error||'Failed to save '+item.name);
          if(item.isXmas) newXmasNames.push(item.name);
          savedCount++;
        }

        if(newXmasNames.length){
          const adminRes=await fetch('/api/admin');
          const adminData=await adminRes.json();
          const s=adminData.settings?.[0];
          if(s){
            const raw=String(s.support_text||'');
            const m=raw.match(/\[XMAS:([^\]]*)\]/);
            const ids=new Set(m?m[1].split(',').map(x=>x.trim()).filter(Boolean):[]);
            for(const nm of newXmasNames){
              const found=(adminData.products||[]).find(p=>p.name===nm);
              if(found) ids.add(String(found.id));
            }
            const cleanSupport=raw.replace(/\s*\[XMAS:[^\]]*\]/g,'').trim();
            const tag=ids.size?` [XMAS:${[...ids].join(',')}]`:'';
            await fetch('/api/admin',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({
              type:'settings',store_name:s.store_name||'FLASH STORE',logo_url:s.logo_url||'',
              about_title:s.about_title||'About FLASH STORE',about_text:s.about_text||'',
              whatsapp:s.whatsapp||'',support_title:s.support_title||'Support',
              support_text:cleanSupport+tag,admin_email:s.admin_email||''
            })});
          }
        }

        msg.textContent=`✅ Done! Saved ${savedCount} games successfully.`;
        rowCounter=0;
        rowsBox.innerHTML='';
        rowsBox.appendChild(makeRow());
        if(typeof refresh==='function') await refresh();
      }catch(e){
        msg.textContent='❌ Error: '+e.message;
      }finally{
        btn.disabled=false;
      }
    };
  }

  setInterval(()=>{
    initBulkPanel();
    const pCat=document.getElementById('pCategory');
    const bCat=document.getElementById('v64BulkCat');
    if(pCat && bCat && pCat.options.length>1 && bCat.options.length!==pCat.options.length){
      const cur=bCat.value;
      bCat.innerHTML=pCat.innerHTML;
      bCat.value=cur;
    }
  },500);
})();/* V79 Upload Store Logo Directly from Device in Admin Settings */
(()=>{
  setInterval(()=>{
    const logoInput=document.getElementById('sLogo') || document.querySelector('#tab-settings input[placeholder*="logo" i], #tab-settings input[id*="Logo" i]');
    if(!logoInput || document.getElementById('v79LogoFile'))return;
    const wrap=document.createElement('div');
    wrap.style.cssText='margin-top:8px;display:flex;align-items:center;gap:10px;flex-wrap:wrap';
    wrap.innerHTML=`
      <input type="file" id="v79LogoFile" accept="image/*" style="max-width:260px">
      <span id="v79LogoStatus" class="admin-muted" style="font-size:12px"></span>
    `;
    logoInput.parentElement.appendChild(wrap);
    wrap.querySelector('#v79LogoFile').onchange=async e=>{
      const file=e.target.files?.[0];
      if(!file)return;
      const st=wrap.querySelector('#v79LogoStatus');
      st.textContent='Uploading logo...';
      try{
        const fd=new FormData();
        fd.append('file',file);
        const r=await fetch('/api/upload-image',{method:'POST',body:fd,credentials:'same-origin'});
        const d=await r.json().catch(()=>({}));
        if(!r.ok)throw Error(d.error||'Upload failed');
        logoInput.value=d.url||'';
        logoInput.dispatchEvent(new Event('input',{bubbles:true}));
        st.textContent='✅ Logo uploaded! Click Save Settings.';
      }catch(err){
        st.textContent='❌ '+err.message;
      }
    };
  },400);
})();

