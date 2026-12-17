/* V58 admin UX: keyboard-accessible section finder and shortcuts. No database mutations. */
(()=>{'use strict';
const panel=document.getElementById('panel'),home=document.getElementById('v56AdminHome'),tabs=document.getElementById('tabs');
if(!panel||!home||!tabs)return;
const labels={products:'Products',categories:'Categories',payments:'Payment Methods',banners:'Hero Banners',discounts:'Discounts',settings:'Store Settings',admins:'Admins',notifications:'Notifications',orders:'Orders',analytics:'Sales Analytics',stock:'Stock Management',reviews:'Reviews','game-requests':'Game Requests'};
const descriptions={products:'Games, options and pricing',categories:'Category images and ordering',payments:'InstaPay, Telda and Vodafone Cash',banners:'Homepage slides',discounts:'Coupons and automatic offers',settings:'Branding, contact and store configuration',admins:'Administrator access',notifications:'New activity and alerts',orders:'Processing, delivery and history',analytics:'Sales and reporting',stock:'Product availability',reviews:'Customer feedback', 'game-requests':'Customer game requests'};
const bar=document.createElement('div');bar.id='v58AdminTools';bar.setAttribute('aria-label','Admin shortcuts');bar.innerHTML='<div class="v58-search"><input id="v58SectionFinder" type="search" placeholder="Find a management section…" autocomplete="off" aria-label="Find admin section" aria-controls="v58SectionResults" aria-expanded="false"><div id="v58SectionResults" class="v58-results" hidden role="listbox"></div></div><button type="button" class="v58-tool-btn" data-jump="orders">📦 Orders</button><button type="button" class="v58-tool-btn" data-jump="products">🎮 Products</button><button type="button" class="v58-tool-btn" data-jump="discounts">🏷 Discounts</button><span class="v58-kbd">Ctrl / ⌘ + K</span>';
home.parentElement.insertBefore(bar,home);
const input=bar.querySelector('#v58SectionFinder'),results=bar.querySelector('#v58SectionResults');
function go(id){const tile=[...document.querySelectorAll('#v56AdminTiles .v56-admin-tile')].find(t=>t.querySelector('strong')?.textContent.trim().toLowerCase()===(labels[id]||id).toLowerCase());if(tile){tile.click();return}const button=tabs.querySelector('button[data-tab="'+id+'"]');if(button){const original=window.location.hash;button.click();const heading=document.getElementById('v56AdminSectionTitle');if(heading){home.hidden=true;document.getElementById('v56AdminBreadcrumb').hidden=false;tabs.hidden=true;heading.textContent=labels[id]||id;history.replaceState(null,'','#'+id)}else if(!original)history.replaceState(null,'','#'+id)}}
function close(){results.hidden=true;input.setAttribute('aria-expanded','false')}
function render(){const term=input.value.trim().toLowerCase();results.replaceChildren();if(!term){close();return}const matches=Object.keys(labels).filter(id=>(labels[id]+' '+descriptions[id]).toLowerCase().includes(term)).slice(0,8);for(const id of matches){const button=document.createElement('button');button.type='button';button.setAttribute('role','option');button.textContent=labels[id]+' — '+descriptions[id];button.addEventListener('click',()=>{go(id);input.value='';close()});results.appendChild(button)}if(!matches.length){const p=document.createElement('div');p.style.padding='12px';p.textContent='No matching sections';results.appendChild(p)}results.hidden=false;input.setAttribute('aria-expanded','true')}
input.addEventListener('input',render);input.addEventListener('keydown',e=>{if(e.key==='Escape')close();if(e.key==='Enter'&&!results.hidden){const first=results.querySelector('button');if(first){e.preventDefault();first.click()}}});document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!panel.classList.contains('hidden')){e.preventDefault();input.focus();render()}if(e.key==='Escape')close()});document.addEventListener('pointerdown',e=>{if(!bar.contains(e.target))close()});bar.querySelectorAll('[data-jump]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.jump)));
})();

/* Banner Category & Zero-Text Bypass + Auto-Intercept Save */
setInterval(()=>{
  const bProd=document.getElementById('bProduct');
  const pCat=document.getElementById('pCategory');
  if(bProd && !document.getElementById('bCategory')){
    const wrap=document.createElement('div');
    wrap.innerHTML='<label>Open category</label><select id="bCategory"><option value="">No category</option></select>';
    bProd.parentElement.insertAdjacentElement('afterend',wrap);
  }
  const bCat=document.getElementById('bCategory');
  if(bCat && pCat && pCat.options.length>1 && bCat.options.length!==pCat.options.length){
    const current=bCat.value;
    bCat.innerHTML=pCat.innerHTML;
    if(bCat.options[0]) bCat.options[0].textContent='No category';
    bCat.value=current;
  }
},300);

const fillEmptyBannerFields=()=>{
  const t=document.getElementById('bTitle');
  const txt=document.getElementById('bText');
  if(t && !t.value.trim()) t.value='\u200B';
  if(txt && !txt.value.trim()) txt.value='\u200B';
};
document.addEventListener('pointerdown',e=>{if(e.target?.id==='saveBanner')fillEmptyBannerFields()},true);
document.addEventListener('click',e=>{if(e.target?.id==='saveBanner')fillEmptyBannerFields()},true);

const _origFetch=window.fetch;
window.fetch=async function(url,opts){
  if(String(url).includes('/api/admin') && opts?.method==='POST' && opts?.body){
    try{
      const payload=JSON.parse(opts.body);
      if(payload.type==='banner'){
        const catVal=document.getElementById('bCategory')?.value||null;
        if(catVal) payload.category_id=catVal;
        if(payload.title==='\u200B') payload.title='';
        if(payload.text==='\u200B') payload.text='';
        opts.body=JSON.stringify(payload);
      }
    }catch(_){}
  }
  return _origFetch.apply(this,arguments);
};
