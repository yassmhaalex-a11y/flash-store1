/* V63 Bulk Quick Add with Device Image Upload & Home/Sign/Full Presets */
(()=>{
  const st=document.createElement('style');
  st.textContent=`
    .v63-bulk-card{border:1.5px solid rgba(255,176,0,.4)!important;background:linear-gradient(180deg,rgba(255,176,0,.05),transparent)!important;margin-bottom:18px}
    .v63-bulk-top{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-bottom:14px}
    .v63-bulk-row{background:#0b0d12;border:1px solid #262c3a;border-radius:14px;padding:14px;margin-bottom:12px}
    .v63-bulk-grid{display:grid;grid-template-columns:2fr 1.5fr auto;gap:10px;align-items:center}
    .v63-opts-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin-top:10px;padding-top:10px;border-top:1px dashed #262c3a}
    .v63-opt-box{background:#131720;border:1px solid #252b38;border-radius:10px;padding:8px 10px}
    .v63-opt-head{display:flex;align-items:center;justify-content:space-between;font-weight:700;font-size:13px;cursor:pointer}
    .v63-opt-inputs{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}
    .v63-opt-inputs.hidden{display:none}
    .v63-opt-inputs input{padding:7px 9px!important;font-size:12px!important}
    @media(max-width:750px){.v63-bulk-grid{grid-template-columns:1fr}}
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

  function makeRow(){
    const row=document.createElement('div');
    row.className='v63-bulk-row';
    row.innerHTML=`
      <div class="v63-bulk-grid">
        <div><label>Game Name *</label><input class="b-name" placeholder="Example: EA SPORTS FC 26"></div>
        <div><label>Image (from device)</label><input class="b-file" type="file" accept="image/*"></div>
        <div style="display:flex;gap:10px;align-items:center;padding-top:18px">
          <label class="toggle" style="color:#ffd700;font-weight:700"><input type="checkbox" class="b-xmas"> 🎄 Christmas</label>
          <button type="button" class="small-btn danger b-del">×</button>
        </div>
      </div>
      <div class="v63-opts-grid">
        ${['Home','Sign','Full'].map(type=>`
          <div class="v63-opt-box">
            <label class="v63-opt-head"><span><input type="checkbox" class="b-opt-chk" data-type="${type}"> ${type}</span><small class="admin-muted">Enable</small></label>
            <div class="v63-opt-inputs hidden">
              <input type="number" class="b-opt-price" placeholder="${type} Price">
              <input type="number" class="b-opt-old" placeholder="Old (opt)">
            </div>
          </div>
        `).join('')}
      </div>
    `;
    row.querySelector('.b-del').onclick=()=>{if(document.querySelectorAll('.v63-bulk-row').length>1)row.remove()};
    row.querySelectorAll('.b-opt-chk').forEach(chk=>{
      chk.onchange=()=>{
        const box=chk.closest('.v63-opt-box').querySelector('.v63-opt-inputs');
        box.classList.toggle('hidden',!chk.checked);
        if(chk.checked) box.querySelector('.b-opt-price')?.focus();
      };
    });
    return row;
  }
  function initBulkPanel(){
    const tab=document.querySelector('#tab-products .admin-grid');
    if(!tab || document.getElementById('v63BulkCard'))return;
    const card=document.createElement('div');
    card.id='v63BulkCard';
    card.className='admin-card full v63-bulk-card';
    card.innerHTML=`
      <div class="section-head">
        <div>
          <h2>⚡ Bulk Quick Add (إضافة سريعة بالجملة)</h2>
          <p class="admin-muted">اختر الكاتجوري والمنصة مرة واحدة، وضيف كذا لعبة بصورهم وأسعار Home / Sign / Full دفعة واحدة.</p>
        </div>
      </div>
      <div class="v63-bulk-top">
        <div><label>Category (للكل)</label><select id="v63BulkCat"><option value="">No category</option></select></div>
        <div><label>Platform (للكل)</label><input id="v63BulkPlat" value="Xbox" placeholder="Xbox / PlayStation / Steam"></div>
      </div>
      <div id="v63BulkRows"></div>
      <div class="admin-actions-row">
        <button type="button" class="small-btn" id="v63AddRow">+ Add Another Game</button>
        <button type="button" class="btn" id="v63SaveAll">🚀 Save All Games</button>
        <span id="v63BulkMsg" class="admin-muted"></span>
      </div>
    `;
    tab.insertBefore(card,tab.firstChild);

    const rowsBox=card.querySelector('#v63BulkRows');
    rowsBox.appendChild(makeRow());
    rowsBox.appendChild(makeRow());
    card.querySelector('#v63AddRow').onclick=()=>rowsBox.appendChild(makeRow());

    card.querySelector('#v63SaveAll').onclick=async()=>{
      const msg=card.querySelector('#v63BulkMsg');
      const btn=card.querySelector('#v63SaveAll');
      const catId=card.querySelector('#v63BulkCat').value||null;
      const plat=card.querySelector('#v63BulkPlat').value.trim()||'Xbox';
      const rows=[...rowsBox.querySelectorAll('.v63-bulk-row')];
      const valid=[];
      for(const r of rows){
        const name=r.querySelector('.b-name').value.trim();
        if(!name)continue;
        const opts=[];
        r.querySelectorAll('.v63-opt-chk:checked').forEach((chk,idx)=>{
          const box=chk.closest('.v63-opt-box');
          const price=Number(box.querySelector('.b-opt-price').value||0);
          const oldP=Number(box.querySelector('.b-opt-old').value||0);
          if(price>0) opts.push({name:chk.dataset.type,price,old_price:oldP,sale_price:0,sale_starts_at:null,sale_ends_at:null,image_url:'',requires_account_details:false,sort_order:idx});
        });
        if(!opts.length){alert(`Please enable at least one option (Home/Sign/Full) with a price for "${name}".`);return}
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
          const minPrice=Math.min(...item.opts.map(o=>o.price));
          const minOld=Math.min(...item.opts.filter(o=>o.old_price>0).map(o=>o.old_price))||0;
          const payload={
            type:'product',name:item.name,platform:plat,category_id:catId,
            price:minPrice,old_price:minOld,sale_price:0,sale_starts_at:null,sale_ends_at:null,
            requires_account_details:false,image_url:imgUrl,images:imgUrl?[imgUrl]:[],
            description:'',featured:false,best_seller:false,discount_badge:minOld>minPrice,
            active:true,options:item.opts
          };
          const res=await fetch('/api/admin',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload)});
          const dataRes=await res.json().catch(()=>({}));
          if(!res.ok)throw Error(dataRes.error||'Failed to save '+item.name);
          if(item.isXmas) newXmasNames.push(item.name);
          savedCount++;
        }

        // Sync Christmas products if any checked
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
    const bCat=document.getElementById('v63BulkCat');
    if(pCat && bCat && pCat.options.length>1 && bCat.options.length!==pCat.options.length){
      const cur=bCat.value;
      bCat.innerHTML=pCat.innerHTML;
      bCat.value=cur;
    }
  },500);
})();
