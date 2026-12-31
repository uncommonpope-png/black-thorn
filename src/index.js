// Product photos: inspo images seeded in KV as img:<key> (source: src/images.js), served at /img/<key>
const services=[["Earlobe single",60],["Earlobe pair",100],["Helix",70],["Tragus",80],["Conch",80],["Rook",90],["Daith",90],["Industrial",110],["Nostril",80],["Double nostril",140],["Septum",110],["Eyebrow",90],["Bridge",110],["Labret",90],["Vertical labret",100],["Medusa",100],["Navel",100],["Tongue",100],["Dermal",120],["Surface",120],["Jewelry change",25],["Downsize",25],["Consultation",0]];
const products=[
{id:"bat-industrial",img:"bat-industrial",name:"Black Bat Industrial Barbell",price:38,desc:"Black bat centerpiece, purple accents. 14G industrial."},
{id:"spike-horseshoe",img:"spike-horseshoe",name:"Black & Purple Spike Horseshoe Ring",price:28,desc:"Horseshoe ring with spike cones. Septum / ear."},
{id:"moon-heart",img:"moon-heart",name:"Purple Moon Heart Butterfly Industrial",price:42,desc:"Black barbell, purple moon, heart & butterfly charms."},
{id:"bat-studs",img:"bat-studs",name:"Bat & Snake Lobe Studs (pair)",price:32,desc:"Black bat and snake studs for lobes."},
{id:"spike-labret",img:"spike-labret",name:"Spike Medusa / Labret Stud",price:24,desc:"Dark spike flat-back stud. Medusa, labret, helix."},
{id:"thorn-hoops",img:"thorn-hoops",name:"Black Thorn Hoop Earrings (pair)",price:36,desc:"Black thorn hoops, Planet Kia signature."},
{id:"green-leopard",img:"green-leopard",name:"Green Leopard Plug / Tunnel Pair",price:30,desc:"Dark green leopard print tunnels."},
{id:"skeleton-studs",img:"skeleton-studs",name:"Skeleton Hand Studs (pair)",price:26,desc:"Bone-white skeleton hand studs on black."},
{id:"goth-earrings",img:"goth-earrings",name:"Goth Earring Multipack — bat/cross/skull/spike",price:24,desc:"Amazon-style bulk fashion pack, healed lobes. Style inspo photo."},
{id:"septum-pack",img:"septum-pack",name:"Black & Purple Septum Horseshoe Pack",price:26,desc:"Spike cone horseshoes, healed septum/ear. Style inspo photo."},
{id:"lip-gloss",img:"lip-gloss",name:"Black Thorn Lip Gloss — dark purple/black shimmer",price:16,desc:"Gloss shade inspo photo; final shade/label confirmed before shipping."},
{id:"lashes",img:"lashes",name:"Cat-Eye Faux Mink Lashes (pair)",price:14,desc:"Flared cat-eye strip lashes. Style inspo photo."},
{id:"pressons",img:"pressons",name:"Black Stiletto Press-On Nails (set)",price:18,desc:"Long black stiletto set with glue/tabs. Style inspo photo."},
{id:"chokers",img:"chokers",name:"Black Velvet / Lace Gothic Choker",price:18,desc:"Velvet lace choker, adjustable. Style inspo photo."},
{id:"hair-clips",img:"hair-clips",name:"Bat Hair Clips (pair)",price:12,desc:"Black bat clips. Style inspo photo."},
{id:"stickers",img:"stickers",name:"Goth Sticker Pack — skull/bat/spine",price:8,desc:"Waterproof vinyl sticker pack. Style inspo photo."}];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money=n=>"$"+Number(n).toFixed(2);
function page(body,title="Black Thorn — Planet Kia"){return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><style>
body{margin:0;background:#07030d;color:#f3eaff;font-family:system-ui}main{max-width:980px;margin:auto;padding:32px 20px 70px}h1{font-size:58px;margin:0}h2{margin-top:44px;font-size:34px}.sub{color:#b7ff2e;letter-spacing:.2em}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px}.card img{width:100%;height:240px;object-fit:cover;border-radius:12px;background:#000}.hero{width:100%;max-height:460px;object-fit:cover;object-position:center 30%;border-radius:18px;border:1px solid #4b2a7a}.tag{color:#c9a7ff;font-size:12px}.card{background:#160a28;border:1px solid #4b2a7a;border-radius:16px;padding:18px}.price{color:#b7ff2e;font-size:24px;font-weight:700}button{background:#7c3aed;color:#fff;border:0;border-radius:999px;padding:12px 20px;cursor:pointer;font-weight:700}input,select,textarea{width:100%;box-sizing:border-box;padding:12px;margin:6px 0 12px;border-radius:10px;border:1px solid #4b2a7a;background:#120826;color:#fff}label{font-size:14px;color:#c9a7ff}.note{background:#1d1033;border-left:4px solid #b7ff2e;padding:14px;border-radius:8px}
@media print{body{background:#fff;color:#000}.card,.note{background:#fff;border-color:#999}button{display:none}}
</style></head><body><main>${body}</main></body></html>`}
function home(){return page(`<p class="sub">PLANET KIA • KIALIE JONES</p><h1>🖤 Black Thorn 🦇</h1>
<img class="hero" src="/img/hero" alt="Black Thorn purple ear curation inspiration"><p>Piercing booking + earring jewelry brand. New York piercing prices, basic starter jewelry included. Jewelry orders ship to you.</p>
<h2>🦇 Jewelry Shop — order &amp; we ship it</h2>
<p class="tag">Photos are style inspiration / example placements until Kialie\'s own product photos are added — exact piece, gauge and finish confirmed before payment/shipping. Healed piercings only unless stated sterile/titanium.</p><div class="grid">${products.map(p=>`<article class="card"><img src="/img/${p.img}" alt="${p.name} inspiration photo" loading="lazy"><h3>${p.name}</h3><p>${p.desc}</p><p class="price">${money(p.price)}</p><label>Quantity <input type="number" min="0" max="10" value="0" data-qty="${p.id}"></label></article>`).join("")}</div>
<h2>📦 Shipping order</h2>
<p class="note">Fill your shipping address exactly where the jewelry should go. You'll get an order number + printable receipt. <b>No payment is taken on this page yet</b> — Kialie will contact you to confirm payment before shipping.</p>
<form id="order">
<label>Full name *<input name="name" required autocomplete="name"></label>
<label>Email *<input name="email" type="email" required autocomplete="email"></label>
<label>Phone<input name="phone" type="tel" autocomplete="tel"></label>
<label>Street address *<input name="street" required autocomplete="street-address" placeholder="123 Main St, Apt 4"></label>
<label>City *<input name="city" required autocomplete="address-level2"></label>
<label>State *<input name="state" required autocomplete="address-level1" placeholder="NY"></label>
<label>ZIP *<input name="zip" required autocomplete="postal-code"></label>
<label>Country<input name="country" value="US" autocomplete="country"></label>
<label>Notes (size, color, gauge)<textarea name="notes" rows="3"></textarea></label>
<button>Place order — get receipt</button><p id="out"></p></form>
<h2>Piercing prices</h2><div class="grid">${services.map(([n,p])=>`<article class="card"><h3>${n}</h3><p class="price">$${p}</p></article>`).join("")}</div>
<script>
document.getElementById('order').onsubmit=async e=>{e.preventDefault();const out=document.getElementById('out');out.textContent='Sending…';
const items=[...document.querySelectorAll('[data-qty]')].map(i=>({id:i.dataset.qty,qty:+i.value})).filter(i=>i.qty>0);
if(!items.length){out.textContent='Pick at least one jewelry item (quantity 1+) above.';return}
const data=Object.fromEntries(new FormData(e.target));data.items=items;
const r=await fetch('/api/orders',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)});
const j=await r.json();if(!r.ok){out.textContent=j.error||'Order failed';return}
location.href='/receipt/'+j.orderNumber;};</script>`)}
function receiptHtml(o){return page(`<p class="sub">BLACK THORN • PLANET KIA</p><h1>Receipt</h1>
<div class="card"><p><b>Order:</b> ${esc(o.orderNumber)}<br><b>Date:</b> ${esc(o.createdAt)}<br><b>Status:</b> ${esc(o.status)}</p>
<h3>Ship to</h3><p>${esc(o.name)}<br>${esc(o.street)}<br>${esc(o.city)}, ${esc(o.state)} ${esc(o.zip)} ${esc(o.country)}<br>${esc(o.email)} ${esc(o.phone)}</p>
<h3>Items</h3>${o.items.map(i=>`<p>${esc(i.name)} × ${i.qty} — ${money(i.price*i.qty)}</p>`).join("")}
<p><b>Subtotal: ${money(o.subtotal)}</b><br>Shipping: confirmed by Kialie before payment<br><b>Total due: confirmed before shipping (no payment taken online yet)</b></p>
${o.notes?`<p>Notes: ${esc(o.notes)}</p>`:""}</div>
<p><button onclick="print()">🖨 Print / save receipt</button></p><p><a href="/" style="color:#b7ff2e">← Back to Black Thorn</a></p>`,"Black Thorn receipt "+o.orderNumber)}
export default{async fetch(req,env){
 const url=new URL(req.url);
 if(url.pathname==="/"&&req.method==="GET")return new Response(home(),{headers:{"content-type":"text/html;charset=UTF-8"}});
 if(url.pathname==="/api/orders"&&req.method==="POST"){
  if(!env.ORDERS)return Response.json({error:"Order storage not connected yet"},{status:503});
  let d;try{d=await req.json()}catch{return Response.json({error:"Bad order data"},{status:400})}
  for(const f of["name","email","street","city","state","zip"])if(!String(d[f]||"").trim())return Response.json({error:"Missing "+f},{status:400});
  if(!Array.isArray(d.items)||!d.items.length)return Response.json({error:"Pick at least one item"},{status:400});
  const items=[];let subtotal=0;
  for(const it of d.items){const p=products.find(x=>x.id===it.id);const qty=Math.min(10,Math.max(0,parseInt(it.qty)||0));if(!p||!qty)continue;items.push({id:p.id,name:p.name,price:p.price,qty});subtotal+=p.price*qty}
  if(!items.length)return Response.json({error:"Pick at least one item"},{status:400});
  const orderNumber="BT-"+Date.now().toString(36).toUpperCase()+"-"+Math.random().toString(36).slice(2,6).toUpperCase();
  const order={orderNumber,createdAt:new Date().toISOString(),status:"received — awaiting payment confirmation",name:d.name,email:d.email,phone:d.phone||"",street:d.street,city:d.city,state:d.state,zip:d.zip,country:d.country||"US",notes:d.notes||"",items,subtotal};
  await env.ORDERS.put("order:"+orderNumber,JSON.stringify(order));
  return Response.json({ok:true,orderNumber,subtotal,receipt:"/receipt/"+orderNumber},{status:201});
 }
 if(url.pathname.startsWith("/receipt/")){
  const id=decodeURIComponent(url.pathname.slice(9));
  if(!env.ORDERS)return new Response("Storage not connected",{status:503});
  const raw=await env.ORDERS.get("order:"+id);
  if(!raw)return new Response(page("<h1>Receipt not found</h1>"),{status:404,headers:{"content-type":"text/html"}});
  return new Response(receiptHtml(JSON.parse(raw)),{headers:{"content-type":"text/html;charset=UTF-8"}});
 }
 if(url.pathname==="/api/orders"&&req.method==="GET"){
  if(!env.OWNER_KEY||req.headers.get("x-owner-key")!==env.OWNER_KEY)return Response.json({error:"Owner key required"},{status:401});
  const list=await env.ORDERS.list({prefix:"order:"});const orders=[];
  for(const k of list.keys){const v=await env.ORDERS.get(k.name);if(v)orders.push(JSON.parse(v))}
  orders.sort((a,b)=>b.createdAt.localeCompare(a.createdAt));return Response.json({orders});
 }
 if(url.pathname.startsWith("/img/")){
  const key="img:"+decodeURIComponent(url.pathname.slice(5));
  const b64=env.ORDERS?await env.ORDERS.get(key):null;
  if(!b64)return new Response("Image not found",{status:404});
  const bin=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));
  return new Response(bin,{headers:{"content-type":"image/jpeg","cache-control":"public,max-age=86400"}});
 }
 if(url.pathname==="/health")return Response.json({ok:true,storage:!!env.ORDERS,products:products.length});
 return new Response("Not found",{status:404});
}};
