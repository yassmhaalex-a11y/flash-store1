const {json,env,supabase,getCookie,verifyAdminToken,readBody}=require("../lib/_lib");
const {sendStoreEmail}=require("../lib/email");
async function configuredAdminEmail(){try{const q=await supabase().from("store_settings").select("admin_email").eq("id",1);return q.data?.[0]?.admin_email||env("ADMIN_EMAIL")||""}catch(_){return env("ADMIN_EMAIL")||""}}
async function getUser(req){
  const adminToken=verifyAdminToken(getCookie(req,"flash_admin"));
  if(adminToken)return {adminSession:true,username:adminToken.u};
  const c=req.headers.cookie||"";const m=c.match(/(?:^|;\s*)flash_token=([^;]+)/);if(!m)return null;
  const root=env("SUPABASE_URL").replace(/\/rest\/v1\/?$/,'');if(!root)return null;
  const r=await fetch(root+"/auth/v1/user",{headers:{apikey:env("SUPABASE_ANON_KEY"),Authorization:"Bearer "+String(m[1]).trim()}});return r.ok?await r.json():null;
}
const slugify=x=>String(x||"item").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
module.exports=async(req,res)=>{try{
 const b=await readBody(req);
 if(req.method==="POST"&&b.type==="logout"){res.setHeader("Set-Cookie","flash_admin=; Path=/; HttpOnly; SameSite=Lax; Secure; Max-Age=0");return json(res,200,{ok:true});}
 const u=await getUser(req);if(!u)return json(res,401,{error:"Admin login required"});const db=supabase();
 if(!u.adminSession){const prof=await db.from("profiles").select("*");const p=(prof.data||[]).find(x=>x.id===u.id);if(!p||p.role!=="admin")return json(res,403,{error:"Admin access required"});}
 if(req.method==="GET"){
  const [c,pr,d,pay,o,ban,opt,profs,notes,oi,settings,reviews,requests,features]=await Promise.all([
   db.from("categories").select("*"),db.from("products").select("*"),db.from("discounts").select("*"),db.from("payment_methods").select("*"),db.from("orders").select("*"),db.from("hero_banners").select("*"),db.from("product_options").select("*"),db.from("profiles").select("*"),db.from("notifications").select("*"),db.from("order_items").select("*"),db.from("store_settings").select("*"),db.from("store_reviews").select("*").order("created_at",{ascending:false}),db.from("game_requests").select("*").order("created_at",{ascending:false}),db.from("store_features").select("*").eq("id",1)
  ]);
  const failed=[c,pr,d,pay,o,ban,opt,profs,notes,oi,reviews,requests,features].find(x=>x.error);if(failed)throw failed.error;
  const products=pr.data||[], options=opt.data||[], orderItems=oi.data||[], categories=c.data||[];
  const orders=(o.data||[]).sort((a,b)=>Number(b.order_number)-Number(a.order_number)).map(order=>({...order,requires_delivery_credentials:order.requires_delivery_credentials||orderItems.filter(i=>String(i.order_id)===String(order.id)).some(i=>{const p=products.find(x=>String(x.id)===String(i.product_id));return !!categories.find(c=>String(c.id)===String(p?.category_id))?.requires_delivery_credentials}),requires_delivery_code:order.requires_delivery_code||orderItems.filter(i=>String(i.order_id)===String(order.id)).some(i=>{const p=products.find(x=>String(x.id)===String(i.product_id));return !!categories.find(c=>String(c.id)===String(p?.category_id))?.requires_delivery_code}),items:orderItems.filter(i=>String(i.order_id)===String(order.id)).map(i=>{const p=products.find(x=>String(x.id)===String(i.product_id));const op=options.find(x=>String(x.id)===String(i.option_id));return {...i,image_url:op?.image_url||p?.images?.[0]||p?.image_url||""}})}));
  const guidesQuery=await db.from('delivery_guides').select('*').order('account_type');
  if(guidesQuery.error)throw guidesQuery.error;
  return json(res,200,{delivery_guides:guidesQuery.data||[],categories:c.data||[],products,discounts:d.data||[],payments:pay.data||[],orders,banners:ban.data||[],options,profiles:profs.data||[],settings:settings.data||[] ,reviews:reviews.data||[],game_requests:requests.data||[],features:features.data?.[0]||{},notifications:(notes.data||[]).sort((a,b)=>new Date(b.created_at)-new Date(a.created_at))});
 }
 if(req.method==="POST"){
  if(b.type==="delivery_guide") {
   const type=String(b.account_type||'').toLowerCase();
   if(!['home','sign','full','personal'].includes(type))return json(res,400,{error:'Invalid account type'});
   if(!Array.isArray(b.steps)||b.steps.length>25)return json(res,400,{error:'Invalid guide steps'});
   const steps=b.steps.map((step,i)=>({title:String(step.title||'').trim().slice(0,150),description:String(step.description||'').trim().slice(0,3000),image_url:String(step.image_url||'').trim().slice(0,2000),sort_order:i}));
   if(steps.some(x=>!x.title||!x.description||x.image_url&&!/^https:\/\//i.test(x.image_url)))return json(res,400,{error:'Each step needs a title and instructions; image URLs must be HTTPS'});
   const existing=await db.from('delivery_guides').select('account_type').eq('account_type',type);
   if(existing.error)throw existing.error;
   const row={account_type:type,steps,enabled:b.enabled!==false,updated_at:new Date().toISOString()};
   const q=existing.data?.length?await db.from('delivery_guides').update(row,{account_type:'eq.'+type}):await db.from('delivery_guides').insert(row);
   if(q.error)throw q.error;
  } else if(b.type==="rating_stars") {const n=Number(b.value);if(!Number.isFinite(n)||n<0||n>5||n*2!==Math.floor(n*2))return json(res,400,{error:'Stars must be between 0 and 5 in half-star steps'});const q=await db.from('store_features').update({rating_stars:n},{id:'eq.1'});if(q.error)throw q.error;
  } else if(b.type==="feature_toggle") {if(!['stars_enabled','game_popup_enabled'].includes(b.field))return json(res,400,{error:'Invalid feature'});const q=await db.from('store_features').update({[b.field]:!!b.enabled},{id:'eq.1'});if(q.error)throw q.error;
   } else if(b.type==="review_moderate") {if(!['approve','hide','delete'].includes(b.action))return json(res,400,{error:'Invalid action'});const q=b.action==='delete'?await db.from('store_reviews').delete({id:'eq.'+b.id}):await db.from('store_reviews').update({approved:b.action==='approve'},{id:'eq.'+b.id});if(q.error)throw q.error;
  } else if(b.type==="reviews_toggle") {const q=await db.from('store_features').update({reviews_enabled:!!b.enabled},{id:'eq.1'});if(q.error)throw q.error;
  } else if(b.type==="game_request_status") {if(!['processing','completed','canceled'].includes(b.status))return json(res,400,{error:'Invalid status'});const q=await db.from('game_requests').update({status:b.status},{id:'eq.'+b.id});if(q.error)throw q.error;
  } else if(b.type==="category"){
   const row={name:b.name,description:b.description||"",image_url:b.image_url||"",sort_order:Number(b.sort_order||0),active:b.active!==false,requires_delivery_credentials:!!b.requires_delivery_credentials,requires_delivery_code:!!b.requires_delivery_code};
   const q=b.id?await db.from("categories").update(row,{id:"eq."+b.id}):await db.from("categories").insert({...row,slug:slugify(b.name)+"-"+Date.now()});if(q.error)throw q.error;
  } else if(b.type==="product"){
   const images=Array.isArray(b.images)?b.images.filter(Boolean):[];
   const row={category_id:b.category_id||null,name:b.name,description:b.description||"",image_url:b.image_url||images[0]||"",images,platform:b.platform||"",old_price:Number(b.old_price||0),price:Number(b.price||0),featured:!!b.featured,best_seller:!!b.best_seller,discount_badge:!!b.discount_badge,active:b.active!==false,requires_account_details:!!b.requires_account_details,
    sale_price:Number(b.sale_price||0),sale_starts_at:b.sale_starts_at||null,sale_ends_at:b.sale_ends_at||null};
   if(!b.id)row.slug=slugify(b.name)+"-"+Date.now();
   const q=b.id?await db.from("products").update(row,{id:"eq."+b.id}):await db.from("products").insert(row,{returning:"representation"});if(q.error)throw q.error;
   const productId=b.id||q.data?.[0]?.id;
   if(productId&&Array.isArray(b.options)){const existing=await db.from('product_options').select('*').eq('product_id',productId);if(existing.error)throw existing.error;const old=existing.data||[];const used=new Set();for(const o of b.options){const row={product_id:productId,name:o.name,price:Number(o.price||0),old_price:Number(o.old_price||0),image_url:o.image_url||'',active:o.active!==false,sort_order:Number(o.sort_order||0),requires_account_details:!!o.requires_account_details,sale_price:Number(o.sale_price||0),sale_starts_at:o.sale_starts_at||null,sale_ends_at:o.sale_ends_at||null};const match=old.find(x=>String(x.id)===String(o.id))||old.find(x=>!used.has(String(x.id))&&x.name===o.name);if(match){used.add(String(match.id));const oq=await db.from('product_options').update(row,{id:'eq.'+match.id});if(oq.error)throw oq.error;}else{const oq=await db.from('product_options').insert(row);if(oq.error)throw oq.error;}}for(const prev of old){if(!used.has(String(prev.id))){const oq=await db.from('product_options').update({active:false},{id:'eq.'+prev.id});if(oq.error)throw oq.error;}}}
  } else if(b.type==='stock_update'){
   const table=b.option_id?'product_options':'products',id=b.option_id||b.product_id;
   if(!id)return json(res,400,{error:'Missing product'});
   const qty=b.unlimited?null:Number(b.quantity);
   if(qty!==null&&(!Number.isSafeInteger(qty)||qty<0))return json(res,400,{error:'Stock must be a nonnegative integer'});
   const q=await db.from(table).update({stock_quantity:qty},{id:'eq.'+id});if(q.error)throw q.error;
  } else if(b.type==="option"){
   const q=await db.from("product_options").insert({product_id:b.product_id,name:b.name,price:Number(b.price||0),old_price:Number(b.old_price||0),image_url:b.image_url||"",active:true,sort_order:Number(b.sort_order||0)});if(q.error)throw q.error;
  } else if(b.type==="admin_role"){
   const q=await db.from("profiles").update({role:b.role==="admin"?"admin":"client"},{email:"eq."+String(b.email||"")});if(q.error)throw q.error;
  } else if(b.type==="discount_update"){
   const q=await db.from("discounts").update({active:b.active!==false},{id:"eq."+b.id});if(q.error)throw q.error;
  } else if(b.type==="payment"){
   const q=b.id?await db.from("payment_methods").update({name:b.name,details:b.details||"",active:b.active!==false,sort_order:Number(b.sort_order||0)},{id:"eq."+b.id}):await db.from("payment_methods").insert({name:b.name,details:b.details||"",active:true,sort_order:Number(b.sort_order||0)});if(q.error)throw q.error;
  } else if(b.type==="banner"){
   const row={title:b.title||"",text:b.text||"",image_url:b.image_url||"",button_text:b.button_text||"",product_id:b.product_id||null,category_id:b.category_id||null,active:b.active!==false,sort_order:Number(b.sort_order||0),overlay_enabled:!!b.overlay_enabled,overlay_title:b.overlay_title||"",overlay_text:b.overlay_text||"",overlay_show_price:b.overlay_show_price!==false,overlay_show_category:b.overlay_show_category!==false,overlay_button_text:b.overlay_button_text||b.button_text||"",overlay_position:b.overlay_position||"bottom-left"};
   const q=b.id?await db.from("hero_banners").update(row,{id:"eq."+b.id}):await db.from("hero_banners").insert(row);if(q.error)throw q.error;
  } else if(b.type==="settings"){
   const q=await db.from("store_settings").update({store_name:b.store_name||"FLASH STORE",logo_url:b.logo_url||"",about_title:b.about_title||"About FLASH STORE",about_text:b.about_text||"",whatsapp:b.whatsapp||"",support_title:b.support_title||"Support",support_text:b.support_text||"Need help? Contact us on WhatsApp.",admin_email:String(b.admin_email||"").trim().toLowerCase(),updated_at:new Date().toISOString()},{id:"eq.1"});if(q.error)throw q.error;
  } else if(b.type==="discount"){
   const scope=['all','products','categories'].includes(b.scope)?b.scope:'all';
   if((b.min_order_total!=null&&Number(b.min_order_total)<0)||(b.max_order_total!=null&&Number(b.max_order_total)<0)||(b.min_order_total!=null&&b.max_order_total!=null&&Number(b.min_order_total)>Number(b.max_order_total)))return json(res,400,{error:'Invalid discount order total range'});
   const targets=[...new Set((Array.isArray(b.target_ids)?b.target_ids:[]).filter(x=>typeof x==='string'&&x.length>0))];
   if(scope!=='all'&&!targets.length)return json(res,400,{error:'Select at least one eligible product or category'});
   if(scope!=='all'){const table=scope==='products'?'products':'categories';const check=await db.from(table).select('id');if(check.error)throw check.error;const valid=new Set((check.data||[]).map(x=>String(x.id)));if(targets.some(id=>!valid.has(id)))return json(res,400,{error:'One or more selected items no longer exist'});}
   const q=await db.from("discounts").insert({code:b.code,value:Number(b.value),kind:b.kind||"percent",scope,first_order_only:!!b.first_order_only,one_use_per_user:!!b.one_use_per_user,max_uses:b.max_uses?Number(b.max_uses):null,min_order_total:b.min_order_total==null?null:Number(b.min_order_total),max_order_total:b.max_order_total==null?null:Number(b.max_order_total),active:true},{returning:'representation'});if(q.error)throw q.error;
   const id=q.data?.[0]?.id;if(!id)throw Error('Could not read newly created discount ID');
   if(scope!=='all'){const table=scope==='products'?'discount_products':'discount_categories';const key=scope==='products'?'product_id':'category_id';for(const target of targets){const link=await db.from(table).insert({discount_id:id,[key]:target});if(link.error){await db.from('discounts').delete({id:'eq.'+id});throw link.error}}}
  } else if(b.type==="notification_read"){
   const q=await db.from("notifications").update({read:true},{id:"eq."+b.id});if(q.error)throw q.error;
  } else if(b.type==="notifications_read_all"){
   const q=await db.from("notifications").update({read:true},{read:"eq.false"});if(q.error)throw q.error;
  }
  return json(res,200,{ok:true});
 }
 if(req.method==="DELETE"){
  const allowed=["categories","products","discounts","payment_methods","hero_banners","product_options"];
  if(!allowed.includes(b.table))return json(res,400,{error:"Invalid table"});
  const q=await db.from(b.table).delete({id:"eq."+b.id});if(q.error)throw q.error;return json(res,200,{ok:true});
 }
 if(req.method==="PATCH"){
  if(b.type==="order"){
    const before=await db.from('orders').select('*').eq('id',b.id);if(before.error)throw before.error;const previous=before.data?.[0];if(!previous)return json(res,404,{error:'Order not found'});
    const nextStatus=b.status||previous.status;
    if(['canceled','cancelled'].includes(nextStatus)&&nextStatus!==previous.status){
      const reason=String(b.cancellation_reason||'').trim();
      const allowed=['payment_not_received','incorrect_payment','verification_failed','product_unavailable','technical_issue','customer_request','other'];
      if(!allowed.includes(reason))return json(res,400,{error:'Choose a cancellation reason'});
      const note=String(b.cancellation_note||'').trim();
      if(note.length>1000||(reason==='other'&&!note))return json(res,400,{error:'Enter a valid cancellation explanation'});
      const saved=await db.from('orders').update({cancellation_reason:reason,cancellation_note:note},{id:'eq.'+b.id});
      if(saved.error)throw saved.error;
    }
    if(nextStatus!==previous.status){const changed=await db.rpc('flash_change_order_status',{p_order_id:b.id,p_status:nextStatus});if(changed.error)throw changed.error;}
    if(b.delivery_email!==undefined||b.delivery_password!==undefined||b.delivery_code!==undefined){const details={};if(b.delivery_email!==undefined)details.delivery_email=String(b.delivery_email);if(b.delivery_password!==undefined)details.delivery_password=String(b.delivery_password);if(b.delivery_code!==undefined)details.delivery_code=String(b.delivery_code);const upd=await db.from('orders').update(details,{id:'eq.'+b.id});if(upd.error)throw upd.error;}
    const oq=await db.from("orders").select("*").eq("id",b.id);
    const order=oq.data?.[0];
    if(order){
      const iq=await db.from("order_items").select("*").eq("order_id",b.id);
      const adminEmail=await configuredAdminEmail();
      if(previous.status!==order.status) await sendStoreEmail({action:"order_status",admin_email:adminEmail,customer_email:order.email||"",order,items:iq.data||[]});
    }
  }
  return json(res,200,{ok:true});
 }
 return json(res,405,{error:"Method not allowed"});
}catch(e){json(res,500,{error:e.message})}};
