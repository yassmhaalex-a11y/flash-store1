(()=>{
  const key='flash_loader_seen_v572';
  try{if(sessionStorage.getItem(key)==='1')return;sessionStorage.setItem(key,'1')}catch{}
  const start=performance.now();
  const cachedLogo=localStorage.getItem('flash_custom_logo')||'';
  const root=document.createElement('div');
  root.id='v57Loader';
  root.className='v57-loader';
  root.setAttribute('role','status');
  root.setAttribute('aria-label','Loading FLASH STORE');
  root.innerHTML=`<img src="${cachedLogo}" alt="FLASH STORE" style="${cachedLogo?'':'opacity:0;'}width:115px;height:115px;border-radius:50%;object-fit:cover;box-shadow:0 0 28px rgba(255,176,0,.4);transition:opacity .15s"><div class="v57-loader-track"><span></span></div><p>Loading your gaming experience...</p>`;
  document.body.appendChild(root);

  fetch('/api/store',{cache:'no-store'}).then(r=>r.json()).then(d=>{
    const logo=d.settings?.[0]?.logo_url||'/flash-loading-logo.png';
    try{localStorage.setItem('flash_custom_logo',logo)}catch(_){}
    const im=root.querySelector('img');
    if(im){im.src=logo;im.style.opacity='1'}
  }).catch(()=>{
    const im=root.querySelector('img');
    if(im){im.src='/flash-loading-logo.png';im.style.opacity='1'}
  });

  let pageLoaded=document.readyState==='complete',removed=false;
  function hide(){
    if(removed||!pageLoaded)return;
    setTimeout(()=>{
      if(removed)return;
      removed=true;
      root.style.opacity='0';
      setTimeout(()=>root.remove(),400);
    },Math.max(0,2000-(performance.now()-start)));
  }
  if(!pageLoaded)window.addEventListener('load',()=>{pageLoaded=true;hide()},{once:true});
  hide();
})();
