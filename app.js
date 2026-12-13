/* Fork & Flame — Restaurant Food Ordering Website (Vanilla JS) */
const CATEGORIES=[
 {id:'breakfast',name:'Breakfast',icon:'bi-sunrise',img:'pancakes'},
 {id:'lunch',name:'Lunch',icon:'bi-egg-fried',img:'pasta'},
 {id:'dinner',name:'Dinner',icon:'bi-moon-stars',img:'steak'},
 {id:'fast-food',name:'Fast Food',icon:'bi-lightning-charge',img:'fries'},
 {id:'pizza',name:'Pizza',icon:'bi-pie-chart',img:'pizza-pepperoni'},
 {id:'burger',name:'Burger',icon:'bi-stack',img:'burger-smash'},
 {id:'biryani',name:'Biryani',icon:'bi-bowl',img:'biryani-chicken'},
 {id:'chicken',name:'Chicken',icon:'bi-fire',img:'fried-chicken'},
 {id:'drinks',name:'Drinks',icon:'bi-cup-straw',img:'cooler'},
 {id:'desserts',name:'Desserts',icon:'bi-cake2',img:'chocolate-cake'}];
const MENU=[
{id:1,name:'Buttermilk Pancakes',cat:'breakfast',price:8.99,old:11.99,rating:4.8,reviews:324,time:'15-20 min',kcal:520,veg:true,tag:'Best Seller',img:'pancakes',desc:'Fluffy golden pancakes layered with maple syrup, whipped butter and fresh berries.'},
{id:2,name:'Avocado Toast & Egg',cat:'breakfast',price:9.49,old:12.49,rating:4.7,reviews:218,time:'10-15 min',kcal:410,veg:true,tag:'Healthy',img:'avocado-toast',desc:'Sourdough toast, smashed avocado, poached egg, chilli flakes and lemon zest.'},
{id:3,name:'Berry French Toast',cat:'breakfast',price:10.99,old:13.99,rating:4.9,reviews:402,time:'15-20 min',kcal:610,veg:true,tag:'Chef Special',img:'french-toast',desc:'Brioche soaked in vanilla custard, caramelised and topped with seasonal berries.'},
{id:4,name:'Garden Buddha Salad',cat:'lunch',price:11.49,old:14.99,rating:4.6,reviews:186,time:'10-15 min',kcal:380,veg:true,tag:'Healthy',img:'salad',desc:'Crisp greens, quinoa, roasted vegetables, chickpeas and tahini-herb dressing.'},
{id:5,name:'Creamy Tomato Pasta',cat:'lunch',price:13.99,old:17.99,rating:4.8,reviews:512,time:'20-25 min',kcal:720,veg:true,tag:'Best Seller',img:'pasta',desc:'Al dente pasta folded through a rich tomato-cream sauce with basil and parmesan.'},
{id:6,name:'Grilled Chicken Rice Bowl',cat:'lunch',price:12.99,old:15.99,rating:4.7,reviews:298,time:'20-25 min',kcal:650,veg:false,tag:'',img:'rice-bowl',desc:'Char-grilled chicken over seasoned rice with crunchy slaw and house sauce.'},
{id:7,name:'Flame-Grilled Steak',cat:'dinner',price:24.99,old:31.99,rating:4.9,reviews:467,time:'30-40 min',kcal:890,veg:false,tag:'Premium',img:'steak',desc:'Dry-aged steak flame-grilled to order, garlic butter, rosemary and smoked salt.'},
{id:8,name:'Herb Butter Salmon',cat:'dinner',price:21.99,old:27.99,rating:4.8,reviews:341,time:'25-30 min',kcal:640,veg:false,tag:'Healthy',img:'salmon',desc:'Pan-seared salmon with herb butter, charred lemon and seasonal vegetables.'},
{id:9,name:"Chef's Plated Special",cat:'dinner',price:19.99,old:24.99,rating:4.9,reviews:229,time:'25-35 min',kcal:760,veg:false,tag:'Chef Special',img:'chef-special',desc:'A rotating fine-dining plate crafted daily by our head chef from market produce.'},
{id:10,name:'Crispy Club Sandwich',cat:'fast-food',price:9.99,old:12.99,rating:4.6,reviews:433,time:'10-15 min',kcal:580,veg:false,tag:'',img:'sandwich',desc:'Triple-stacked toasted sandwich with crispy chicken, egg, cheese and slaw.'},
{id:11,name:'Loaded Cheese Fries',cat:'fast-food',price:7.49,old:9.99,rating:4.7,reviews:689,time:'10-15 min',kcal:690,veg:true,tag:'Best Seller',img:'fries',desc:'Golden fries loaded with cheese sauce, jalapeños, herbs and smoky mayo.'},
{id:12,name:'Street-Style Tacos (3 pc)',cat:'fast-food',price:11.99,old:14.99,rating:4.8,reviews:377,time:'15-20 min',kcal:620,veg:false,tag:'Spicy',img:'tacos',desc:'Soft tortillas, spiced filling, pico de gallo, lime crema and fresh coriander.'}];
MENU.push(
{id:13,name:'Wood-Fired Margherita',cat:'pizza',price:14.99,old:18.99,rating:4.8,reviews:754,time:'20-30 min',kcal:840,veg:true,tag:'Best Seller',img:'pizza-margherita',desc:'San Marzano tomato, fresh mozzarella and basil on a blistered wood-fired crust.'},
{id:14,name:'Pepperoni Feast Pizza',cat:'pizza',price:17.99,old:22.99,rating:4.9,reviews:912,time:'20-30 min',kcal:980,veg:false,tag:'Best Seller',img:'pizza-pepperoni',desc:'Double pepperoni, mozzarella and oregano over rich tomato sauce. A crowd favourite.'},
{id:15,name:'Smoky BBQ Pizza',cat:'pizza',price:16.99,old:20.99,rating:4.7,reviews:388,time:'20-30 min',kcal:920,veg:false,tag:'Spicy',img:'pizza-bbq',desc:'Smoky BBQ base, grilled chicken, red onion, peppers and a cheese pull in every slice.'},
{id:16,name:'Signature Smash Burger',cat:'burger',price:12.99,old:16.99,rating:4.9,reviews:1045,time:'15-20 min',kcal:780,veg:false,tag:'Best Seller',img:'burger-smash',desc:'Double smashed patties, American cheese, pickles and secret flame sauce in a brioche bun.'},
{id:17,name:'Classic Cheeseburger',cat:'burger',price:10.99,old:13.99,rating:4.7,reviews:623,time:'15-20 min',kcal:690,veg:false,tag:'',img:'burger-classic',desc:'Juicy beef patty, melted cheddar, lettuce, tomato and house burger sauce.'},
{id:18,name:'Double Stack Burger',cat:'burger',price:15.49,old:19.49,rating:4.8,reviews:456,time:'15-25 min',kcal:940,veg:false,tag:'Premium',img:'burger-double',desc:'Two thick patties, double cheese, caramelised onions and smoky mayo. Seriously stacked.'},
{id:19,name:'Chicken Dum Biryani',cat:'biryani',price:13.99,old:17.99,rating:4.9,reviews:1187,time:'25-35 min',kcal:820,veg:false,tag:'Best Seller',img:'biryani-chicken',desc:'Fragrant basmati layered with spiced chicken, saffron, fried onions and mint, sealed and slow-cooked.'},
{id:20,name:'Special House Biryani',cat:'biryani',price:15.99,old:19.99,rating:4.8,reviews:642,time:'25-35 min',kcal:880,veg:false,tag:'Chef Special',img:'biryani-special',desc:'Our signature biryani with tender meat, egg, potato and a secret blend of 18 spices.'},
{id:21,name:'Royal Biryani Platter',cat:'biryani',price:22.99,old:28.99,rating:4.9,reviews:318,time:'30-40 min',kcal:1240,veg:false,tag:'Family Size',img:'biryani-platter',desc:'A generous sharing platter of biryani with curry, raita, salad and kebab. Serves 3-4.'},
{id:22,name:'Crispy Fried Chicken',cat:'chicken',price:11.99,old:14.99,rating:4.8,reviews:834,time:'20-25 min',kcal:760,veg:false,tag:'Best Seller',img:'fried-chicken',desc:'Buttermilk-marinated chicken in a crunchy spiced coating, fried golden and juicy.'},
{id:23,name:'Charcoal BBQ Skewers',cat:'chicken',price:14.49,old:17.49,rating:4.7,reviews:289,time:'20-30 min',kcal:540,veg:false,tag:'Smoky',img:'bbq-skewers',desc:'Charcoal-grilled skewers brushed with smoky glaze, served with flatbread and salad.'},
{id:24,name:'Chicken Curry & Butter Buns',cat:'chicken',price:12.49,old:15.49,rating:4.8,reviews:517,time:'20-30 min',kcal:610,veg:false,tag:'Spicy',img:'chicken-curry',desc:'Slow-simmered chicken curry served with soft butter buns for dipping. Rich, aromatic and comforting.'},
{id:25,name:'Cold Brew Coffee',cat:'drinks',price:4.99,old:6.49,rating:4.7,reviews:402,time:'5-10 min',kcal:90,veg:true,tag:'',img:'coffee',desc:'18-hour cold brew, smooth and bold, served over ice with optional milk.'},
{id:26,name:'Berry Blast Smoothie',cat:'drinks',price:6.49,old:7.99,rating:4.8,reviews:356,time:'5-10 min',kcal:240,veg:true,tag:'Healthy',img:'smoothie',desc:'Mixed berries, banana, yogurt and honey blended thick and frosty.'},
{id:27,name:'Mint Citrus Cooler',cat:'drinks',price:5.49,old:6.99,rating:4.6,reviews:274,time:'5-10 min',kcal:130,veg:true,tag:'Refreshing',img:'cooler',desc:'Fresh mint, citrus and soda over crushed ice. The perfect spicy-food partner.'},
{id:28,name:'Chocolate Lava Cake',cat:'desserts',price:7.99,old:9.99,rating:4.9,reviews:723,time:'10-15 min',kcal:480,veg:true,tag:'Best Seller',img:'chocolate-cake',desc:'Warm chocolate cake with a molten centre, dusted with cocoa. Pure indulgence.'},
{id:29,name:'Artisan Ice Cream',cat:'desserts',price:5.99,old:7.49,rating:4.8,reviews:498,time:'5-10 min',kcal:320,veg:true,tag:'',img:'ice-cream',desc:'Small-batch scoops in rotating flavours, made fresh in our kitchen daily.'},
{id:30,name:'Strawberry Cream Dessert',cat:'desserts',price:6.99,old:8.99,rating:4.7,reviews:311,time:'5-10 min',kcal:360,veg:true,tag:'New',img:'strawberry-dessert',desc:'Layers of sponge, whipped cream and macerated strawberries. Light and lovely.'});
const ADDONS=[{id:'cheese',name:'Extra Cheese',price:1.5},{id:'sauce',name:'House Sauce',price:0.99},{id:'fries',name:'Side Fries',price:3.49},{id:'drink',name:'Soft Drink',price:1.99},{id:'salad',name:'Fresh Salad',price:2.49}];
const PROMOS={FLAME20:20,TASTY10:10,FIRST15:15};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const money=n=>'$'+n.toFixed(2);
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
let cart=store.get('ff_cart',[]),wish=store.get('ff_wish',[]);
const byId=id=>MENU.find(m=>m.id==id);
const catName=id=>(CATEGORIES.find(c=>c.id===id)||{}).name||id;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function stars(r){let h='';for(let i=1;i<=5;i++)h+=`<i class="bi bi-star-fill ${i<=Math.round(r)?'':'dim'}"></i>`;return `<span class="stars">${h}</span>`}
function toast(msg,icon='bi-check-circle-fill'){const w=$('#toastWrap');if(!w)return;const t=document.createElement('div');t.className='app-toast';t.innerHTML=`<i class="bi ${icon}"></i><span>${msg}</span>`;w.appendChild(t);setTimeout(()=>{t.style.opacity='0';t.style.transition='.4s';setTimeout(()=>t.remove(),400)},2600)}
function saveCart(){store.set('ff_cart',cart);updateBadges();renderDrawer()}
function saveWish(){store.set('ff_wish',wish);updateBadges()}
function cartCount(){return cart.reduce((a,c)=>a+c.qty,0)}
function cartSubtotal(){return cart.reduce((a,c)=>a+c.unit*c.qty,0)}
function updateBadges(){$$('.cart-count').forEach(e=>{e.textContent=cartCount();e.style.display=cartCount()?'grid':'none'});$$('.wish-count').forEach(e=>{e.textContent=wish.length;e.style.display=wish.length?'grid':'none'})}
function addToCart(id,qty=1,opts={}){const item=byId(id);if(!item)return;const size=opts.size||'Regular';const addons=opts.addons||[];const mult=size==='Large'?1.4:size==='Small'?0.8:1;const unit=+(item.price*mult+addons.reduce((a,x)=>a+(ADDONS.find(d=>d.id===x)?.price||0),0)).toFixed(2);const key=id+'|'+size+'|'+addons.slice().sort().join(',');const found=cart.find(c=>c.key===key);if(found)found.qty+=qty;else cart.push({key,id,qty,size,addons,unit});saveCart();toast(`${esc(item.name)} added to cart`,'bi-bag-check-fill');const d=$('#cartDrawer');if(d&&opts.openDrawer!==false&&window.bootstrap)bootstrap.Offcanvas.getOrCreateInstance(d).show()}
function buyNow(id){addToCart(id,1,{openDrawer:false});location.href='checkout.html'}
function toggleWish(id,btn){const i=wish.indexOf(id);if(i>-1){wish.splice(i,1);toast('Removed from wishlist','bi-heart')}else{wish.push(id);toast('Saved to wishlist','bi-heart-fill')}saveWish();if(btn)btn.classList.toggle('active',wish.includes(id));if(document.body.dataset.page==='wishlist')renderWishlist()}
function cardHTML(m){const off=Math.round((1-m.price/m.old)*100);return `<div class="col-sm-6 col-lg-4 col-xl-3 reveal"><article class="food-card">
<div class="food-media"><span class="discount-badge">-${off}% OFF</span>${m.tag?`<span class="tag-badge">${m.tag}</span>`:''}
<button class="wish-btn ${wish.includes(m.id)?'active':''}" onclick="toggleWish(${m.id},this)" aria-label="Wishlist"><i class="bi bi-heart-fill"></i></button>
<a href="food-details.html?id=${m.id}"><img src="images/${m.img}.jpg" alt="${esc(m.name)}" loading="lazy"></a>
<button class="quick-btn" onclick="quickView(${m.id})"><i class="bi bi-eye"></i> Quick View</button></div>
<div class="food-body"><div class="d-flex justify-content-between align-items-center"><span class="food-cat">${catName(m.cat)}</span><span class="veg-dot ${m.veg?'':'nonveg'}" title="${m.veg?'Vegetarian':'Non-vegetarian'}"></span></div>
<h3 class="food-title"><a href="food-details.html?id=${m.id}">${esc(m.name)}</a></h3><p class="food-desc">${esc(m.desc)}</p>
<div class="d-flex align-items-center gap-2 mb-2">${stars(m.rating)}<span class="rating-num">${m.rating}</span><span class="rating-count">(${m.reviews})</span></div>
<div class="meta-row mb-3"><span><i class="bi bi-clock"></i> ${m.time}</span><span><i class="bi bi-fire"></i> ${m.kcal} kcal</span></div>
<div class="mt-auto"><div class="mb-3"><span class="price">${money(m.price)}</span><span class="old-price">${money(m.old)}</span></div>
<div class="d-flex gap-2"><button class="add-btn flex-fill" onclick="addToCart(${m.id})"><i class="bi bi-bag-plus"></i> Add to Cart</button>
<button class="buy-btn" onclick="buyNow(${m.id})">Buy Now</button></div></div></div></article></div>`}
function quickView(id){const m=byId(id);if(!m)return;$('#quickBody').innerHTML=`<div class="row g-0"><div class="col-md-6"><img class="quick-img" src="images/${m.img}.jpg" alt="${esc(m.name)}"></div>
<div class="col-md-6 p-4"><span class="food-cat">${catName(m.cat)}</span><h3 class="font-display fw-bold mt-1">${esc(m.name)}</h3>
<div class="d-flex align-items-center gap-2 mb-2">${stars(m.rating)}<b>${m.rating}</b><span class="rating-count">(${m.reviews} reviews)</span></div>
<p class="lead-muted">${esc(m.desc)}</p><div class="meta-row mb-3"><span><i class="bi bi-clock"></i> ${m.time}</span><span><i class="bi bi-fire"></i> ${m.kcal} kcal</span><span>${m.veg?'Vegetarian':'Non-vegetarian'}</span></div>
<div class="mb-4"><span class="price">${money(m.price)}</span><span class="old-price">${money(m.old)}</span></div>
<div class="d-flex gap-2 flex-wrap"><button class="btn btn-flame" onclick="addToCart(${m.id})"><i class="bi bi-bag-plus"></i> Add to Cart</button>
<a class="btn btn-outline-flame" href="food-details.html?id=${m.id}">Full Details</a></div></div></div>`;
bootstrap.Modal.getOrCreateInstance($('#quickModal')).show()}
function renderDrawer(){const box=$('#drawerItems');if(!box)return;if(!cart.length){box.innerHTML=`<div class="text-center py-5"><i class="bi bi-bag-x" style="font-size:3rem;color:var(--flame2)"></i><p class="fw-bold mt-2">Your cart is empty</p><a href="menu.html" class="btn btn-flame btn-sm">Browse Menu</a></div>`}
else box.innerHTML=cart.map(c=>{const m=byId(c.id);return `<div class="drawer-item"><img src="images/${m.img}.jpg" alt="${esc(m.name)}">
<div class="flex-fill"><b>${esc(m.name)}</b><br><small class="text-muted">${c.size}${c.addons.length?' · +'+c.addons.length+' add-on(s)':''}</small>
<div class="d-flex align-items-center gap-2 mt-1"><button class="btn btn-sm btn-light border" onclick="changeQty('${c.key}',-1)">−</button><b>${c.qty}</b>
<button class="btn btn-sm btn-light border" onclick="changeQty('${c.key}',1)">+</button><span class="ms-auto fw-bold text-danger">${money(c.unit*c.qty)}</span></div></div>
<button class="btn btn-sm text-danger" onclick="removeItem('${c.key}')" aria-label="Remove"><i class="bi bi-trash"></i></button></div>`}).join('');
const sub=cartSubtotal();const st=$('#drawerSubtotal');if(st)st.textContent=money(sub);
const bar=$('#drawerShipBar');if(bar)bar.style.width=Math.min(100,sub/35*100)+'%';
const msg=$('#drawerShipMsg');if(msg)msg.innerHTML=sub>=35?'<b class="text-success">You unlocked FREE delivery!</b>':`Add <b>${money(35-sub)}</b> more for FREE delivery`}
function changeQty(key,d){const c=cart.find(x=>x.key===key);if(!c)return;c.qty+=d;if(c.qty<1)cart=cart.filter(x=>x.key!==key);saveCart();refreshCartPage()}
function removeItem(key){cart=cart.filter(x=>x.key!==key);saveCart();refreshCartPage();toast('Item removed','bi-trash')}
function totals(promoCode){const sub=cartSubtotal();const pct=PROMOS[(promoCode||'').toUpperCase()]||0;const discount=sub*pct/100;const delivery=sub===0?0:(sub-discount>=35?0:2.99);const tax=(sub-discount)*0.05;return{sub,discount,delivery,tax,total:sub-discount+delivery+tax,pct}}
function summaryHTML(t){return `<div class="summary-row"><span>Subtotal</span><b>${money(t.sub)}</b></div>
${t.discount?`<div class="summary-row text-success"><span>Promo discount (${t.pct}%)</span><b>−${money(t.discount)}</b></div>`:''}
<div class="summary-row"><span>Delivery fee</span><b>${t.delivery===0?'<span class="text-success">FREE</span>':money(t.delivery)}</b></div>
<div class="summary-row"><span>Tax (5%)</span><b>${money(t.tax)}</b></div>
<div class="summary-row total"><span>Total</span><span class="text-danger">${money(t.total)}</span></div>`}
/* Home */
function renderHome(){const cat=$('#catGrid');if(cat)cat.innerHTML=CATEGORIES.map(c=>`<div class="col-6 col-md-4 col-lg-2 reveal"><a class="cat-card" href="menu.html?cat=${c.id}"><img src="images/${c.img}.jpg" alt="${c.name}"><h6>${c.name}</h6><small>${MENU.filter(m=>m.cat===c.id).length} dishes</small></a></div>`).join('');
const best=$('#bestGrid');if(best)best.innerHTML=[...MENU].sort((a,b)=>b.reviews-a.reviews).slice(0,8).map(cardHTML).join('');
const deals=$('#dealGrid');if(deals)deals.innerHTML=[...MENU].sort((a,b)=>(1-b.price/b.old)-(1-a.price/a.old)).slice(0,4).map(cardHTML).join('');
observeReveals()}
/* Menu page */
let menuState={cat:'all',q:'',sort:'popular',max:30,veg:false,minRating:0};
function renderMenu(){const grid=$('#menuGrid');if(!grid)return;let list=MENU.filter(m=>(menuState.cat==='all'||m.cat===menuState.cat)&&m.price<=menuState.max&&(!menuState.veg||m.veg)&&m.rating>=menuState.minRating&&(m.name+' '+m.desc+' '+catName(m.cat)).toLowerCase().includes(menuState.q.toLowerCase()));
if(menuState.sort==='price-low')list.sort((a,b)=>a.price-b.price);else if(menuState.sort==='price-high')list.sort((a,b)=>b.price-a.price);
else if(menuState.sort==='rating')list.sort((a,b)=>b.rating-a.rating);else list.sort((a,b)=>b.reviews-a.reviews);
$('#resultCount').textContent=list.length+' dish'+(list.length===1?'':'es')+' found';
grid.innerHTML=list.length?list.map(cardHTML).join(''):`<div class="col-12"><div class="empty-state"><i class="bi bi-search"></i><h4 class="font-display fw-bold mt-2">No dishes match your search</h4><p class="lead-muted">Try a different keyword or category.</p><button class="btn btn-flame" onclick="resetFilters()">Reset Filters</button></div></div>`;
observeReveals()}
function resetFilters(){menuState={cat:'all',q:'',sort:'popular',max:30,veg:false,minRating:0};const s=$('#menuSearch');if(s)s.value='';$$('#catChips .chip').forEach(c=>c.classList.toggle('active',c.dataset.cat==='all'));renderMenu()}
function initMenu(){if(!$('#menuGrid'))return;const p=new URLSearchParams(location.search);
if(p.get('cat'))menuState.cat=p.get('cat');if(p.get('q')){menuState.q=p.get('q');$('#menuSearch').value=menuState.q}
$('#catChips').innerHTML=[{id:'all',name:'All Dishes'},...CATEGORIES].map(c=>`<button class="chip ${menuState.cat===c.id?'active':''}" data-cat="${c.id}">${c.name}</button>`).join('');
$$('#catChips .chip').forEach(ch=>ch.onclick=()=>{menuState.cat=ch.dataset.cat;$$('#catChips .chip').forEach(x=>x.classList.toggle('active',x===ch));renderMenu()});
$('#menuSearch').addEventListener('input',e=>{menuState.q=e.target.value;renderMenu()});
$('#sortSelect').addEventListener('change',e=>{menuState.sort=e.target.value;renderMenu()});
$('#priceRange').addEventListener('input',e=>{menuState.max=+e.target.value;$('#priceLabel').textContent=money(menuState.max);renderMenu()});
$('#vegToggle').addEventListener('change',e=>{menuState.veg=e.target.checked;renderMenu()});
$('#ratingSelect').addEventListener('change',e=>{menuState.minRating=+e.target.value;renderMenu()});
renderMenu()}
/* Food details */
const SAMPLE_REVIEWS=[{name:'Ayesha Rahman',rating:5,text:'Absolutely delicious! Arrived hot and fresh, and the flavour was spot on. Ordering again this weekend.',date:'2 days ago'},
{name:'Tanvir Hasan',rating:5,text:'One of the best I have had in the city. Portion size is generous and packaging was neat.',date:'1 week ago'},
{name:'Maria Gomez',rating:4,text:'Really tasty and well seasoned. Delivery took a little longer than expected but worth the wait.',date:'2 weeks ago'}];
function initDetails(){const wrap=$('#detailWrap');if(!wrap)return;const id=+new URLSearchParams(location.search).get('id')||19;const m=byId(id)||MENU[0];
document.title=m.name+' | Fork & Flame';const off=Math.round((1-m.price/m.old)*100);
const thumbs=[m.img,...MENU.filter(x=>x.cat===m.cat&&x.id!==m.id).map(x=>x.img)].slice(0,4);
wrap.innerHTML=`<div class="row g-5"><div class="col-lg-6"><img id="mainImg" class="detail-img" src="images/${m.img}.jpg" alt="${esc(m.name)}">
<div class="d-flex gap-2 mt-3">${thumbs.map((t,i)=>`<img class="thumb ${i===0?'active':''}" src="images/${t}.jpg" alt="Dish photo" onclick="swapImg(this,'images/${t}.jpg')">`).join('')}</div></div>
<div class="col-lg-6"><span class="food-cat">${catName(m.cat)}</span> <span class="veg-dot ${m.veg?'':'nonveg'}"></span>
<h1 class="font-display fw-bold display-6 mt-1">${esc(m.name)}</h1>
<div class="d-flex align-items-center gap-2 mb-3">${stars(m.rating)}<b>${m.rating}</b><span class="rating-count">(${m.reviews} reviews)</span><span class="badge text-bg-success ms-2">In Stock</span></div>
<p class="lead-muted fs-6">${esc(m.desc)} Prepared fresh to order by our kitchen team using quality ingredients, sealed hot and delivered fast.</p>
<div class="meta-row mb-3"><span><i class="bi bi-clock"></i> ${m.time}</span><span><i class="bi bi-fire"></i> ${m.kcal} kcal</span><span><i class="bi bi-bicycle"></i> Free delivery over $35</span></div>
<div class="mb-4"><span class="price fs-2">${money(m.price)}</span><span class="old-price fs-5">${money(m.old)}</span><span class="badge text-bg-danger ms-2">Save ${off}%</span></div>
<h6 class="fw-bold">Portion Size</h6><div class="d-flex gap-2 flex-wrap mb-4">
<label class="option-pill"><input type="radio" name="size" value="Small">Small (−20%)</label>
<label class="option-pill"><input type="radio" name="size" value="Regular" checked>Regular</label>
<label class="option-pill"><input type="radio" name="size" value="Large">Large (+40%)</label></div>
<h6 class="fw-bold">Make It Yours <small class="text-muted fw-normal">(add-ons)</small></h6>
<div class="d-flex gap-2 flex-wrap mb-4">${ADDONS.map(a=>`<label class="option-pill"><input type="checkbox" class="addon" value="${a.id}">${a.name} +${money(a.price)}</label>`).join('')}</div>
<div class="d-flex gap-3 flex-wrap align-items-center"><div class="qty-box"><button onclick="stepQty(-1)">−</button><input id="detailQty" value="1" readonly><button onclick="stepQty(1)">+</button></div>
<button class="btn btn-flame btn-lg flex-fill" onclick="addFromDetail(${m.id},false)"><i class="bi bi-bag-plus"></i> Add to Cart</button>
<button class="btn btn-gold btn-lg" onclick="addFromDetail(${m.id},true)">Buy Now</button>
<button class="icon-btn" onclick="toggleWish(${m.id},this)" aria-label="Wishlist"><i class="bi bi-heart-fill"></i></button></div>
<div class="row g-3 mt-4 text-center">
<div class="col-4"><div class="feature-card py-3"><i class="bi bi-bicycle fs-3 text-danger"></i><div class="fw-bold small mt-1">Fast Delivery</div><small class="text-muted">30-45 min</small></div></div>
<div class="col-4"><div class="feature-card py-3"><i class="bi bi-shield-check fs-3 text-danger"></i><div class="fw-bold small mt-1">Fresh & Safe</div><small class="text-muted">Sealed hot</small></div></div>
<div class="col-4"><div class="feature-card py-3"><i class="bi bi-arrow-counterclockwise fs-3 text-danger"></i><div class="fw-bold small mt-1">Easy Refund</div><small class="text-muted">No questions</small></div></div></div>
</div></div>`;
$('#relatedGrid').innerHTML=MENU.filter(x=>x.cat===m.cat&&x.id!==m.id).concat(MENU.filter(x=>x.cat!==m.cat)).slice(0,4).map(cardHTML).join('');
renderReviews(m.id);observeReveals()}
function swapImg(el,src){$('#mainImg').src=src;$$('.thumb').forEach(t=>t.classList.toggle('active',t===el))}
function stepQty(d){const q=$('#detailQty');q.value=Math.max(1,Math.min(20,+q.value+d))}
function addFromDetail(id,buy){const size=document.querySelector('input[name=size]:checked').value;const addons=$$('.addon:checked').map(a=>a.value);
addToCart(id,+$('#detailQty').value,{size,addons,openDrawer:!buy});if(buy)location.href='checkout.html'}
function renderReviews(id){const box=$('#reviewList');if(!box)return;const mine=store.get('ff_reviews',{})[id]||[];
box.innerHTML=[...mine,...SAMPLE_REVIEWS].map(r=>`<div class="review-item"><div class="d-flex gap-3"><div class="avatar">${esc(r.name[0]||'G')}</div>
<div><b>${esc(r.name)}</b> <small class="text-muted">· ${esc(r.date)}</small><div>${stars(r.rating)}</div><p class="mb-0 lead-muted">${esc(r.text)}</p></div></div></div>`).join('')}
function submitReview(e){e.preventDefault();const id=+new URLSearchParams(location.search).get('id')||19;const all=store.get('ff_reviews',{});
all[id]=all[id]||[];all[id].unshift({name:$('#revName').value.trim(),rating:+$('#revRating').value,text:$('#revText').value.trim(),date:'Just now'});
store.set('ff_reviews',all);e.target.reset();renderReviews(id);toast('Thanks! Your review was posted')}
/* Cart page */
function refreshCartPage(){if(document.body.dataset.page==='cart')renderCartPage();if(document.body.dataset.page==='checkout')renderCheckoutSummary()}
function renderCartPage(){const box=$('#cartItems');if(!box)return;
if(!cart.length){box.innerHTML=`<div class="empty-state"><i class="bi bi-bag-x"></i><h4 class="font-display fw-bold mt-2">Your cart is empty</h4><p class="lead-muted">Add something delicious from the menu.</p><a href="menu.html" class="btn btn-flame">Browse Menu</a></div>`}
else box.innerHTML=cart.map(c=>{const m=byId(c.id);const adds=c.addons.map(a=>ADDONS.find(d=>d.id===a)?.name).filter(Boolean).join(', ');
return `<div class="cart-item mb-3"><img src="images/${m.img}.jpg" alt="${esc(m.name)}"><div class="flex-fill">
<span class="food-cat">${catName(m.cat)}</span><h5 class="font-display fw-bold mb-1"><a href="food-details.html?id=${m.id}">${esc(m.name)}</a></h5>
<small class="text-muted">${c.size} portion${adds?' · '+esc(adds):''}</small><div class="fw-bold text-danger mt-1">${money(c.unit)} each</div></div>
<div class="qty-box"><button onclick="changeQty('${c.key}',-1)">−</button><input value="${c.qty}" readonly><button onclick="changeQty('${c.key}',1)">+</button></div>
<div class="text-end" style="min-width:86px"><div class="fw-bold fs-5">${money(c.unit*c.qty)}</div>
<button class="btn btn-sm text-danger p-0" onclick="removeItem('${c.key}')"><i class="bi bi-trash"></i> Remove</button></div></div>`}).join('');
const promo=store.get('ff_promo','');const t=totals(promo);
$('#cartSummary').innerHTML=summaryHTML(t);
const sub=t.sub;$('#shipBar').style.width=Math.min(100,sub/35*100)+'%';
$('#shipMsg').innerHTML=sub>=35?'<b class="text-success"><i class="bi bi-check-circle"></i> FREE delivery unlocked!</b>':`Add <b>${money(35-sub)}</b> more for <b>FREE delivery</b>`;
if(promo)$('#promoInput').value=promo}
function applyPromo(){const code=$('#promoInput').value.trim().toUpperCase();
if(PROMOS[code]){store.set('ff_promo',code);toast(`Promo applied: ${PROMOS[code]}% off`,'bi-ticket-perforated-fill')}
else{store.set('ff_promo','');toast('Invalid promo code. Try FLAME20','bi-exclamation-circle-fill')}refreshCartPage()}
/* Checkout */
function renderCheckoutSummary(){const box=$('#checkoutItems');if(!box)return;
box.innerHTML=cart.length?cart.map(c=>{const m=byId(c.id);return `<div class="d-flex gap-3 align-items-center py-2 border-bottom"><img src="images/${m.img}.jpg" style="width:58px;height:52px;object-fit:cover;border-radius:12px" alt="${esc(m.name)}"><div class="flex-fill"><b class="small">${esc(m.name)}</b><br><small class="text-muted">${c.size} × ${c.qty}</small></div><b>${money(c.unit*c.qty)}</b></div>`}).join('')
:`<p class="text-muted">Your cart is empty. <a href="menu.html" class="fw-bold text-danger">Browse the menu</a></p>`;
$('#checkoutSummary').innerHTML=summaryHTML(totals(store.get('ff_promo','')))}
function placeOrder(e){e.preventDefault();const form=e.target;
if(!cart.length){toast('Your cart is empty','bi-bag-x');return}
if(!form.checkValidity()){form.classList.add('was-validated');toast('Please complete the required fields','bi-exclamation-circle-fill');return}
const t=totals(store.get('ff_promo',''));const id='FF'+Date.now().toString().slice(-8);
const order={id,items:cart,total:t.total,name:$('#coName').value.trim(),phone:$('#coPhone').value.trim(),address:$('#coAddress').value.trim(),
city:$('#coCity').value.trim(),method:document.querySelector('input[name=pay]:checked').value,placedAt:Date.now(),step:0};
const orders=store.get('ff_orders',[]);orders.unshift(order);store.set('ff_orders',orders);
cart=[];store.set('ff_cart',[]);store.set('ff_promo','');updateBadges();
location.href='track-order.html?id='+id+'&new=1'}
/* Order tracking */
const TRACK_STEPS=[{icon:'bi-receipt',title:'Order Confirmed',text:'We received your order'},{icon:'bi-fire',title:'Preparing',text:'Chef is cooking it fresh'},
{icon:'bi-box-seam',title:'Packed',text:'Sealed hot & quality checked'},{icon:'bi-bicycle',title:'On the Way',text:'Rider picked up your food'},
{icon:'bi-house-check',title:'Delivered',text:'Enjoy your meal!'}];
function currentOrder(){const id=new URLSearchParams(location.search).get('id');const orders=store.get('ff_orders',[]);
return orders.find(o=>o.id===id)||orders[0]||null}
function renderTrack(){const wrap=$('#trackWrap');if(!wrap)return;const p=new URLSearchParams(location.search);const order=currentOrder();
if(!order){wrap.innerHTML=`<div class="empty-state"><i class="bi bi-bicycle"></i><h4 class="font-display fw-bold mt-2">No orders yet</h4><p class="lead-muted">Place an order and track it live here.</p><a href="menu.html" class="btn btn-flame">Order Food</a></div>`;return}
if(p.get('new'))$('#orderSuccess').classList.remove('d-none');
const elapsed=Math.floor((Date.now()-order.placedAt)/1000);const autoStep=Math.min(4,Math.floor(elapsed/45));
const step=Math.max(order.step||0,autoStep);order.step=step;
const orders=store.get('ff_orders',[]).map(o=>o.id===order.id?order:o);store.set('ff_orders',orders);
const eta=step>=4?'Delivered':Math.max(5,40-step*9)+' min';
wrap.innerHTML=`<div class="d-flex flex-wrap justify-content-between gap-3 align-items-center">
<div><span class="food-cat">Order ${order.id}</span><h3 class="font-display fw-bold mb-0">${step>=4?'Delivered — enjoy!':'Arriving in about '+eta}</h3>
<small class="text-muted">Placed ${new Date(order.placedAt).toLocaleString()} · ${esc(order.method)}</small></div>
<span class="badge text-bg-${step>=4?'success':'warning'} fs-6 px-3 py-2">${TRACK_STEPS[step].title}</span></div>
<div class="track-steps"><div class="track-progress" style="width:${step/4*88}%"></div>
${TRACK_STEPS.map((s,i)=>`<div class="tstep ${i<=step?'done':''} ${i===step&&step<4?'current':''}"><div class="dot"><i class="bi ${i<step?'bi-check-lg':s.icon}"></i></div><div><h6>${s.title}</h6><small>${s.text}</small></div></div>`).join('')}</div>
<div class="row g-4 mt-2"><div class="col-md-6"><h6 class="fw-bold">Your Items</h6>
${order.items.map(c=>{const m=byId(c.id);return `<div class="d-flex justify-content-between py-1 border-bottom"><span>${esc(m?m.name:'Dish')} <small class="text-muted">(${c.size} × ${c.qty})</small></span><b>${money(c.unit*c.qty)}</b></div>`}).join('')}
<div class="d-flex justify-content-between py-2 fw-bold fs-5"><span>Total Paid</span><span class="text-danger">${money(order.total)}</span></div>
<p class="small text-muted mb-0"><i class="bi bi-geo-alt text-danger"></i> ${esc(order.address)}, ${esc(order.city)} · ${esc(order.phone)}</p></div>
<div class="col-md-6"><div class="rider-card"><div class="avatar">RK</div><div class="flex-fill"><b>Rahim Khan</b><br><small class="text-muted">Your delivery rider · ${stars(4.9)} 4.9</small></div>
<a href="tel:+8801700000000" class="icon-btn"><i class="bi bi-telephone-fill"></i></a></div>
${step<4?`<button class="btn btn-outline-flame w-100 mt-3" onclick="advanceOrder()"><i class="bi bi-fast-forward"></i> Simulate Next Step (Demo)</button>`
:`<a href="menu.html" class="btn btn-flame w-100 mt-3">Order Again</a>`}</div></div>`}
function advanceOrder(){const order=currentOrder();if(!order)return;order.step=Math.min(4,(order.step||0)+1);
store.set('ff_orders',store.get('ff_orders',[]).map(o=>o.id===order.id?order:o));renderTrack();
if(order.step>=4)toast('Order delivered. Enjoy your meal!','bi-house-check-fill')}
function lookupOrder(e){e.preventDefault();const id=$('#trackInput').value.trim().toUpperCase();
const found=store.get('ff_orders',[]).find(o=>o.id===id);
if(found)location.href='track-order.html?id='+id;else toast('Order ID not found on this device','bi-search')}
/* Wishlist / auth / misc */
function renderWishlist(){const grid=$('#wishGrid');if(!grid)return;const list=MENU.filter(m=>wish.includes(m.id));
grid.innerHTML=list.length?list.map(cardHTML).join(''):`<div class="col-12"><div class="empty-state"><i class="bi bi-heart"></i><h4 class="font-display fw-bold mt-2">No favourites yet</h4><p class="lead-muted">Tap the heart on any dish to save it here.</p><a href="menu.html" class="btn btn-flame">Explore Menu</a></div></div>`;observeReveals()}
function currentUser(){return store.get('ff_user',null)}
function renderAuthState(){const u=currentUser();$$('.auth-area').forEach(el=>{el.innerHTML=u?
`<div class="dropdown"><button class="icon-btn" data-bs-toggle="dropdown" aria-label="Account"><i class="bi bi-person-fill"></i></button>
<ul class="dropdown-menu dropdown-menu-end"><li><span class="dropdown-item-text fw-bold">Hi, ${esc(u.name.split(' ')[0])}</span></li>
<li><a class="dropdown-item" href="track-order.html">My Orders</a></li><li><a class="dropdown-item" href="wishlist.html">My Wishlist</a></li>
<li><hr class="dropdown-divider"></li><li><button class="dropdown-item text-danger" onclick="logout()">Logout</button></li></ul></div>`
:`<a href="login.html" class="btn btn-outline-flame btn-sm d-none d-lg-inline-block">Login</a><a href="register.html" class="btn btn-flame btn-sm d-none d-lg-inline-block">Register</a>
<a href="login.html" class="icon-btn d-lg-none" aria-label="Login"><i class="bi bi-person"></i></a>`})}
function logout(){localStorage.removeItem('ff_user');renderAuthState();toast('Logged out. See you soon!','bi-box-arrow-right')}
function handleLogin(e){e.preventDefault();const email=$('#loginEmail').value.trim();const users=store.get('ff_users',[]);
const found=users.find(u=>u.email.toLowerCase()===email.toLowerCase());
const name=found?found.name:email.split('@')[0].replace(/[._-]/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
store.set('ff_user',{name,email});toast('Welcome back, '+name.split(' ')[0]+'!');setTimeout(()=>location.href='index.html',700)}
function handleRegister(e){e.preventDefault();const name=$('#regName').value.trim(),email=$('#regEmail').value.trim();
if($('#regPass').value!==$('#regPass2').value){toast('Passwords do not match','bi-exclamation-circle-fill');return}
const users=store.get('ff_users',[]);if(users.some(u=>u.email.toLowerCase()===email.toLowerCase())){toast('Account already exists. Please login.','bi-person-exclamation');return}
users.push({name,email});store.set('ff_users',users);store.set('ff_user',{name,email});
toast('Account created. Welcome to Fork & Flame!');setTimeout(()=>location.href='index.html',700)}
function togglePass(id,btn){const i=document.getElementById(id);i.type=i.type==='password'?'text':'password';btn.innerHTML=`<i class="bi bi-eye${i.type==='password'?'':'-slash'}"></i>`}
let revealObs;
function observeReveals(){if(!('IntersectionObserver'in window)){$$('.reveal').forEach(e=>e.classList.add('visible'));return}
revealObs=revealObs||new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('visible');revealObs.unobserve(en.target)}}),{threshold:.08});
$$('.reveal:not(.visible)').forEach(e=>revealObs.observe(e))}
function animateCounters(){$$('[data-count]').forEach(el=>{const target=+el.dataset.count;const suffix=el.dataset.suffix||'';
const obs=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;obs.disconnect();let n=0;const step=Math.max(1,Math.ceil(target/60));
const t=setInterval(()=>{n+=step;if(n>=target){n=target;clearInterval(t)}el.textContent=n.toLocaleString()+suffix},24)},{threshold:.4});obs.observe(el)})}
function startCountdown(){const el=$('#dealCountdown');if(!el)return;const end=Date.now()+1000*60*60*9+1000*60*23;
const tick=()=>{let s=Math.max(0,Math.floor((end-Date.now())/1000));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),sec=s%60;
el.innerHTML=[['Hours',h],['Mins',m],['Secs',sec]].map(([l,v])=>`<div><b>${String(v).padStart(2,'0')}</b><span>${l}</span></div>`).join('')};
tick();setInterval(tick,1000)}
document.addEventListener('DOMContentLoaded',()=>{updateBadges();renderDrawer();renderAuthState();renderHome();initMenu();initDetails();
if(document.body.dataset.page==='cart')renderCartPage();
if(document.body.dataset.page==='checkout'){renderCheckoutSummary();const u=currentUser();if(u&&$('#coName'))$('#coName').value=u.name;if(u&&$('#coEmail'))$('#coEmail').value=u.email}
if(document.body.dataset.page==='track'){renderTrack();setInterval(renderTrack,30000)}
if(document.body.dataset.page==='wishlist')renderWishlist();
observeReveals();animateCounters();startCountdown();
const y=$('#year');if(y)y.textContent=new Date().getFullYear();
$$('.newsletter-form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();toast('Subscribed! Your 15% code: FIRST15','bi-envelope-check-fill');f.reset()}));
const cf=$('#contactForm');if(cf)cf.addEventListener('submit',e=>{e.preventDefault();toast('Message sent. We reply within 24 hours.','bi-send-check-fill');cf.reset()});
const bt=$('#backTop');if(bt){addEventListener('scroll',()=>bt.classList.toggle('show',scrollY>600));bt.onclick=()=>scrollTo({top:0,behavior:'smooth'})}
$$('.copy-code').forEach(el=>el.addEventListener('click',()=>{navigator.clipboard?.writeText(el.textContent.trim());toast('Promo code copied: '+el.textContent.trim(),'bi-clipboard-check')}));
const page=document.body.dataset.page;$$('.mobile-nav a').forEach(a=>a.classList.toggle('active',a.dataset.nav===page))});
