// Dear Hope — tienda demo frontend. Los datos de productos y pedidos viven en este navegador.
// Para una tienda real, conecta catálogo, cuentas, inventario y pedidos a un backend seguro.

const products = [
  {
    id:401, name:"Vestido Café Vintage", category:"Mujer", type:"Vestidos", price:46, oldPrice:null,
    badge:"NUEVO INGRESO", isNew:true, rating:null, stock:null, stockLabel:"Stock por confirmar",
    sizes:["Por confirmar"], colors:["Café a cuadros"], swatchColors:["#8a5a43"],
    description:"Vestido corto de cuadros en tonos café, con una silueta entallada y mangas cortas.",
    image:"assets/vestido-cafe-vintage.webp"
  },
  {
    id:402, name:"Vestido Gingham Noir", category:"Mujer", type:"Vestidos", price:50, oldPrice:null,
    badge:"NUEVO INGRESO", isNew:true, rating:null, stock:null, stockLabel:"Stock por confirmar",
    sizes:["Por confirmar"], colors:["Negro y blanco"], swatchColors:["#292522"],
    description:"Vestido corto de cuadros blanco y negro, con falda en capas y detalles de volantes.",
    image:"assets/vestido-gingham-noir.webp"
  },
  {
    id:403, name:"Polo Sweet Coquette", category:"Mujer", type:"Polos", price:33, oldPrice:null,
    badge:"NUEVO INGRESO", isNew:true, rating:null, stock:null, stockLabel:"Stock por confirmar",
    sizes:["Por confirmar"], colors:["Negro y rosa"], swatchColors:["#292522","#e7a8b5"],
    description:"Top tipo corsé en color negro, con mangas rosadas abullonadas y detalles de inspiración coquette.",
    image:"assets/polo-sweet-coquette.webp"
  },
  {
    id:404, name:"Top Blonda Asimétrico", category:"Mujer", type:"Tops", price:24, oldPrice:null,
    badge:"NUEVO INGRESO", isNew:true, rating:null, stock:null, stockLabel:"Stock por confirmar",
    sizes:["Estándar"],
    colors:["Marrón con puntos blancos","Marrón completo","Perla completo","Rosa strapless con puntos negros"],
    swatchColors:["#80503e","#5c3026","#f3eee5","#e8a5b2"],
    variantImages:{
      "Marrón con puntos blancos":"assets/top-blonda-marron-puntos.webp",
      "Marrón completo":"assets/top-blonda-marron-liso.webp",
      "Perla completo":"assets/top-blonda-perla.webp",
      "Rosa strapless con puntos negros":"assets/top-blonda-rosa-strapless.webp"
    },
    description:"Top de diseño asimétrico con blonda delicada. Disponible en cuatro variantes: marrón con puntos blancos, marrón completo, perla completo y rosa strapless con puntos negros y blonda rosa.",
    image:"assets/top-blonda-asimetrico.webp"
  }
];

const secondHandProducts = [
  {
    id:901, name:"Polo gráfico negro", category:"Segunda mano", type:"Polos", price:null, oldPrice:null,
    badge:"SEGUNDA MANO", isNew:false, rating:null, stock:null, stockLabel:"Estado y disponibilidad por confirmar",
    sizes:["Por confirmar"], colors:["Negro"], swatchColors:["#292522"],
    description:"Polo negro con estampado gráfico rojo. Prenda de segunda mano; consulta su talla, estado y precio antes de coordinar el pedido.",
    image:"assets/polo-grafico-segunda-mano.webp"
  }
];

const $ = (id) => document.getElementById(id);
const money = (amount) => new Intl.NumberFormat("es-PE",{style:"currency",currency:"PEN"}).format(amount);
const FREE_SHIPPING = 199;
let selectedProduct = null;
const allProducts = [...products, ...secondHandProducts];
const validProductIds = new Set(allProducts.map(p => p.id));
let cart = loadStore("dearHopeCart", []).filter(item => validProductIds.has(item.id));
let favorites = loadStore("dearHopeFavorites", []).filter(id => validProductIds.has(id));
let orders = loadStore("dearHopeOrders", []);
let account = loadStore("dearHopeAccount", null);
let onlyFavorites = false;

function loadStore(key, fallback) {
  try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; }
  catch { return fallback; }
}
function saveStore(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));
}
function colorHex(color) {
  return ({Negro:"#292522",Blanco:"#fff",Beige:"#d7c5ad",Azul:"#6482a7",Rosa:"#d9a3a8",Verde:"#899b86",Gris:"#a5a5a2",Multicolor:"linear-gradient(135deg,#d9a3a8,#d7c5ad,#899b86)","Café a cuadros":"#8a5a43","Negro y blanco":"#292522","Negro y rosa":"#d9a3a8"})[color] || "#ccc";
}
function populateTypeOptions() {
  const category = $("categoryFilter").value;
  const types = [...new Set(products.filter(p => category === "Todos" || p.category === category).map(p => p.type))].sort();
  const select = $("typeFilter");
  const previous = select.value;
  select.innerHTML = '<option value="">Todos los tipos</option>' + types.map(t => `<option value="${escapeHTML(t)}">${escapeHTML(t)}</option>`).join("");
  if (types.includes(previous)) select.value = previous;
}
function getFilteredProducts() {
  const term = $("searchInput").value.trim().toLowerCase();
  const category = $("categoryFilter").value;
  const type = $("typeFilter").value;
  const size = $("sizeFilter").value;
  const color = $("colorFilter").value;
  const min = $("minPrice").value === "" ? null : Number($("minPrice").value);
  const max = $("maxPrice").value === "" ? null : Number($("maxPrice").value);
  const availability = $("availabilityFilter").value;

  const sourceProducts = onlyFavorites ? allProducts : products;
  let list = sourceProducts.filter(p => {
    const matchesText = [p.name,p.category,p.type,p.description].join(" ").toLowerCase().includes(term);
    return matchesText &&
      (category === "Todos" || p.category === category) &&
      (!type || p.type === type) &&
      (!size || p.sizes.includes(size)) &&
      (!color || p.colors.includes(color)) &&
      (min === null || (p.price !== null && p.price >= min)) &&
      (max === null || (p.price !== null && p.price <= max)) &&
      (availability === "all" || (availability === "available" ? p.stock !== 0 : p.stock === 0)) &&
      (!onlyFavorites || favorites.includes(p.id));
  });
  const sort = $("sortFilter").value;
  if (sort === "priceLow") list.sort((a,b) => (a.price ?? Number.MAX_SAFE_INTEGER)-(b.price ?? Number.MAX_SAFE_INTEGER));
  else if (sort === "priceHigh") list.sort((a,b) => (b.price ?? -1)-(a.price ?? -1));
  else if (sort === "name") list.sort((a,b) => a.name.localeCompare(b.name,"es"));
  else if (sort === "newest") list.sort((a,b) => Number(b.isNew)-Number(a.isNew));
  else list.sort((a,b) => Number(b.badge === "BEST SELLER")-Number(a.badge === "BEST SELLER"));
  return list;
}
function renderActiveFilters() {
  const chips = [];
  const values = [
    ["Categoría",$("categoryFilter").value !== "Todos" ? $("categoryFilter").value : ""],
    ["Prenda",$("typeFilter").value],["Talla",$("sizeFilter").value],["Color",$("colorFilter").value],
    ["Favoritos",onlyFavorites ? "Guardados" : ""]
  ];
  values.forEach(([label,value]) => { if (value) chips.push(`${label}: ${value}`); });
  if ($("searchInput").value.trim()) chips.push(`Búsqueda: ${$("searchInput").value.trim()}`);
  $("activeFilters").innerHTML = chips.map(c => `<span class="filter-chip">${escapeHTML(c)}</span>`).join("");
}
function createProductCard(p) {
  const fav = favorites.includes(p.id);
  const card = document.createElement("article");
  card.className = `product-card${p.category === "Segunda mano" ? " secondhand-card" : ""}`;
  const badgeClass = p.stock === 0 ? "soldout" : (p.isNew ? "new" : "");
  const badgeText = p.stock === 0 ? "AGOTADO" : p.badge;
  const priceMarkup = p.price === null
    ? '<span class="product-price price-pending">Precio por consultar</span>'
    : `<span class="product-price">${money(p.price)}</span>${p.oldPrice ? `<del class="product-old-price">${money(p.oldPrice)}</del>` : ""}`;
  const ratingMarkup = p.rating ? `<span class="product-rating">★ ${p.rating}</span>` : "";
  const swatches = p.colors.map((c,i) => `<span class="color-dot" title="${escapeHTML(c)}" style="background:${p.swatchColors?.[i] || colorHex(c)}"></span>`).join("");
  card.innerHTML = `
    <div class="product-image-wrap">
      <img src="${p.image}" alt="${escapeHTML(p.name)}" loading="lazy" onerror="this.src='assets/placeholder.svg'">
      <span class="product-badge ${badgeClass}">${escapeHTML(badgeText)}</span>
      <button class="favorite-toggle ${fav ? "active" : ""}" data-favorite="${p.id}" type="button" aria-label="${fav ? "Quitar de favoritos" : "Agregar a favoritos"}">${fav ? "♥" : "♡"}</button>
    </div>
    <div class="product-info">
      <p class="product-category">${escapeHTML(p.category)} · ${escapeHTML(p.type)}</p>
      <h3 class="product-name">${escapeHTML(p.name)}</h3>
      <div class="product-colors">${swatches}</div>
      <div class="product-price-line">${priceMarkup}${ratingMarkup}</div>
      <p class="product-stock-note">${escapeHTML(p.stockLabel || (p.stock === null ? "Stock por confirmar" : p.stock > 0 ? `${p.stock} unidades disponibles` : "Producto agotado"))}</p>
      <div class="product-actions"><button class="quick-view" data-view="${p.id}" type="button" ${p.stock === 0 ? "disabled" : ""}>${p.price === null ? "Ver prenda" : p.stock === 0 ? "Agotado" : "Ver detalles · Elegir talla"}</button></div>
    </div>`;
  return card;
}
function renderProducts() {
  const list = getFilteredProducts();
  $("resultCount").textContent = `Mostrando ${list.length} ${list.length === 1 ? "prenda" : "prendas"}`;
  $("productGrid").innerHTML = "";
  $("emptyState").hidden = list.length > 0;
  renderActiveFilters();
  list.forEach(p => $("productGrid").appendChild(createProductCard(p)));
}
function renderSecondHandProducts() {
  const grid = $("secondHandGrid");
  if (!grid) return;
  grid.innerHTML = "";
  secondHandProducts.forEach(p => grid.appendChild(createProductCard(p)));
}

function setCategory(category) {
  onlyFavorites = false;
  $("categoryFilter").value = category;
  $("typeFilter").value = "";
  populateTypeOptions();
  document.querySelectorAll(".category-nav").forEach(b => b.classList.toggle("active", b.dataset.category === category));
  renderProducts();
  $("catalogTitle").innerHTML = category === "Todos" ? 'Piezas para <em>querer llevar.</em>' : `Colección <em>${category.toLowerCase()}.</em>`;
  $("catalogo").scrollIntoView({behavior:"smooth",block:"start"});
  $("mainNav").classList.remove("mobile-open");
}
function openProduct(id) {
  selectedProduct = allProducts.find(p => p.id === id);
  if (!selectedProduct) return;
  const pendingPrice = selectedProduct.price === null;
  const initialColor = selectedProduct.colors[0];
  const image = selectedProduct.variantImages?.[initialColor] || selectedProduct.image;
  $("dialogImage").src = image;
  $("dialogImage").alt = selectedProduct.name;
  $("dialogCategory").textContent = `${selectedProduct.category} · ${selectedProduct.type}`;
  $("dialogName").textContent = selectedProduct.name;
  $("dialogRating").textContent = selectedProduct.rating ? `★ ${selectedProduct.rating} · Colección Dear Hope` : "";
  $("dialogDescription").textContent = selectedProduct.description;
  $("dialogPrice").textContent = pendingPrice ? "Precio por consultar" : money(selectedProduct.price);
  $("dialogOldPrice").textContent = selectedProduct.oldPrice ? money(selectedProduct.oldPrice) : "";
  $("dialogOldPrice").hidden = !selectedProduct.oldPrice;
  $("dialogStock").textContent = selectedProduct.stockLabel || (selectedProduct.stock === null ? "Stock por confirmar" : selectedProduct.stock > 0 ? `${selectedProduct.stock} unidades disponibles` : "Producto agotado");
  $("dialogSize").innerHTML = selectedProduct.sizes.map(s => `<option value="${escapeHTML(s)}">${escapeHTML(s)}</option>`).join("");
  $("dialogColor").innerHTML = selectedProduct.colors.map(c => `<option value="${escapeHTML(c)}">${escapeHTML(c)}</option>`).join("");
  $("dialogQuantity").value = 1;
  if (selectedProduct.stock === null) $("dialogQuantity").removeAttribute("max");
  else $("dialogQuantity").max = selectedProduct.stock;
  $("dialogQuantity").disabled = pendingPrice || selectedProduct.stock === 0;
  $("dialogAddButton").disabled = pendingPrice || selectedProduct.stock === 0;
  $("dialogAddButton").textContent = pendingPrice ? "Precio por consultar" : "Agregar a mi bolsa";
  $("dialogMessage").textContent = pendingPrice ? "Consulta el precio, la talla y el estado de esta prenda antes de coordinar tu pedido. ♡" : "";
  $("productDialog").showModal();
}

function persistCart() { saveStore("dearHopeCart",cart); updateHeaderCounts(); }
function addToCart(product,size,color,quantity) {
  if (product.price === null) return "El precio de esta prenda está por confirmar.";
  if (!Number.isInteger(quantity) || quantity < 1) return "Ingresa una cantidad válida.";
  if (product.stock !== null && quantity > product.stock) return `Solo quedan ${product.stock} unidades disponibles.`;
  const current = cart.find(i => i.id === product.id && i.size === size && i.color === color);
  if (current && product.stock !== null && current.quantity + quantity > product.stock) return "No hay suficiente stock para esa cantidad.";
  if (current) current.quantity += quantity;
  else cart.push({id:product.id,name:product.name,image:product.image,price:product.price,size,color,quantity});
  persistCart();
  return "";
}
function updateHeaderCounts() {
  $("cartCount").textContent = cart.reduce((sum,i) => sum+i.quantity,0);
  $("favoritesCount").textContent = favorites.length;
}
function cartSubtotal() { return cart.reduce((sum,i) => sum+i.price*i.quantity,0); }
function renderCart() {
  const subtotal = cartSubtotal();
  $("cartHeaderCount").textContent = `(${cart.reduce((sum,i)=>sum+i.quantity,0)})`;
  if (!cart.length) {
    $("cartItems").innerHTML = '<p class="cart-empty">Tu bolsa está esperando algo bonito. ♡<br>Explora la colección y encuentra tu favorito.</p>';
  } else {
    $("cartItems").innerHTML = cart.map((item,index) => `
      <div class="cart-row">
        <img src="${item.image}" alt="${escapeHTML(item.name)}" onerror="this.src='assets/placeholder.svg'">
        <div><h3>${escapeHTML(item.name)}</h3><p>Talla ${escapeHTML(item.size)} · ${escapeHTML(item.color)}<br>${money(item.price)} c/u</p>
          <div class="cart-row-controls">
            <button type="button" data-qty="-1" data-index="${index}" aria-label="Reducir cantidad">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-qty="1" data-index="${index}" aria-label="Aumentar cantidad">+</button>
            <button class="remove-item" type="button" data-remove="${index}">Eliminar</button>
          </div>
        </div>
        <strong class="cart-row-price">${money(item.price*item.quantity)}</strong>
      </div>`).join("");
  }
  const shipping = subtotal === 0 ? 0 : (subtotal >= FREE_SHIPPING ? 0 : 12);
  $("cartSubtotal").textContent = money(subtotal);
  $("cartShipping").textContent = subtotal === 0 ? "Por calcular" : (shipping === 0 ? "Gratis ♡" : money(shipping));
  $("cartTotal").textContent = money(subtotal+shipping);
  $("shippingProgressText").textContent = subtotal >= FREE_SHIPPING ? "¡Tu envío es gratis! Gracias por elegirnos. ♡" : `Te faltan ${money(FREE_SHIPPING-subtotal)} para obtener envío gratis.`;
  $("shippingProgressBar").style.width = `${Math.min(100,subtotal/FREE_SHIPPING*100)}%`;
  $("goCheckoutButton").disabled = cart.length === 0;
}
function renderAccount() {
  if (!account) {
    $("accountContent").innerHTML = `
      <button class="dialog-close" type="button" data-close="accountDialog" aria-label="Cerrar">×</button>
      <div class="account-symbol">♡</div><p class="eyebrow">WELCOME TO DEAR HOPE</p><h2>Qué lindo tenerte aquí.</h2>
      <p>Ingresa tus datos para crear una sesión de demostración y consultar tus pedidos guardados en este navegador.</p>
      <form id="accountForm"><label for="accountName">Tu nombre</label><input id="accountName" type="text" placeholder="¿Cómo te llamas?" required><label for="accountEmail">Correo electrónico</label><input id="accountEmail" type="email" placeholder="hola@correo.com" required><button class="button button-dark full-button" type="submit">Continuar →</button></form>
      <small>Esta versión es una demostración local; todavía no crea cuentas seguras en un servidor.</small>`;
  } else {
    $("accountContent").innerHTML = `
      <button class="dialog-close" type="button" data-close="accountDialog" aria-label="Cerrar">×</button>
      <div class="account-symbol">♡</div><p class="eyebrow">YOUR DEAR HOPE SPACE</p><h2>Hola, ${escapeHTML(account.name)}.</h2>
      <div class="account-logged-in"><p>${escapeHTML(account.email)}</p><p>Pedidos guardados: ${orders.length}</p><button class="button button-outline full-button" id="accountOrdersButton" type="button">Ver mis pedidos</button><button class="button button-dark full-button" id="logoutButton" type="button">Cerrar sesión</button></div>
      <small>Sesión local de demostración en este navegador.</small>`;
  }
}
function renderOrders() {
  $("ordersList").innerHTML = orders.length ? orders.slice().reverse().map(order => `
    <div class="order-card"><strong>${escapeHTML(order.code)} · ${money(order.total)}</strong><p>${escapeHTML(order.date)} · ${order.items.length} artículo(s) · ${escapeHTML(order.status)}</p><p>${order.items.map(i=>`${escapeHTML(i.name)} (${i.quantity})`).join(", ")}</p></div>`).join("") : '<p class="orders-empty">Todavía no tienes pedidos. Tu próxima historia puede empezar aquí. ♡</p>';
}
function showToast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  window.setTimeout(() => $("toast").classList.remove("show"),2500);
}
function clearFilters() {
  onlyFavorites = false;
  $("searchInput").value = "";
  $("categoryFilter").value = "Todos";
  $("typeFilter").value = "";
  $("sizeFilter").value = "";
  $("colorFilter").value = "";
  $("minPrice").value = "";
  $("maxPrice").value = "";
  $("availabilityFilter").value = "all";
  $("sortFilter").value = "featured";
  $("catalogTitle").innerHTML = 'Piezas para <em>querer llevar.</em>';
  document.querySelectorAll(".category-nav").forEach(b => b.classList.remove("active"));
  populateTypeOptions();
  renderProducts();
}
function openFavorites() {
  onlyFavorites = true;
  $("categoryFilter").value = "Todos";
  $("typeFilter").value = "";
  populateTypeOptions();
  $("catalogTitle").innerHTML = 'Tus prendas <em>favoritas.</em>';
  renderProducts();
  $("catalogo").scrollIntoView({behavior:"smooth"});
}
function openCheckout() {
  const subtotal = cartSubtotal();
  if (!cart.length) return;
  const shipping = subtotal >= FREE_SHIPPING ? 0 : 12;
  $("checkoutTotal").textContent = money(subtotal+shipping);
  if (account) {
    $("customerName").value = account.name;
    $("customerEmail").value = account.email;
  }
  $("cartDialog").close();
  $("checkoutDialog").showModal();
}

// Navigation and category cards.
document.querySelectorAll(".category-nav,.category-card").forEach(button => button.addEventListener("click",()=>setCategory(button.dataset.category)));
$("saleNavButton").addEventListener("click",()=>{
  clearFilters(); $("minPrice").value=""; $("sortFilter").value="priceLow";
  $("catalogTitle").innerHTML='Pequeños detalles, <em>precios bonitos.</em>';
  renderProducts(); $("catalogo").scrollIntoView({behavior:"smooth"});
});
$("showAllButton").addEventListener("click",clearFilters);
$("searchForm").addEventListener("submit",e=>{e.preventDefault();onlyFavorites=false;renderProducts();$("catalogo").scrollIntoView({behavior:"smooth"});});
$("searchInput").addEventListener("input",()=>{onlyFavorites=false;renderProducts();});
["categoryFilter","typeFilter","sizeFilter","colorFilter","minPrice","maxPrice","availabilityFilter","sortFilter"].forEach(id=>{
  $(id).addEventListener("input",()=>{
    if(id==="categoryFilter") populateTypeOptions();
    onlyFavorites=false; renderProducts();
    $("catalogTitle").innerHTML=$("categoryFilter").value==="Todos"?'Piezas para <em>querer llevar.</em>':`Colección <em>${$("categoryFilter").value.toLowerCase()}.</em>`;
  });
});
$("clearFilters").addEventListener("click",clearFilters);
$("resetEmpty").addEventListener("click",clearFilters);
$("mobileFilterButton").addEventListener("click",()=>{$("filtersPanel").classList.add("mobile-open");$("mobileFilterBackdrop").classList.add("show");});
$("mobileFilterBackdrop").addEventListener("click",()=>{$("filtersPanel").classList.remove("mobile-open");$("mobileFilterBackdrop").classList.remove("show");});
$("mobileMenuButton").addEventListener("click",()=>$("mainNav").classList.toggle("mobile-open"));

// Product cards: both the main catalog and the second-hand section use the same interactions.
function handleProductGridClick(event){
  const view=event.target.closest("[data-view]");
  const fav=event.target.closest("[data-favorite]");
  if(view) openProduct(Number(view.dataset.view));
  if(fav){
    const id=Number(fav.dataset.favorite);
    favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];
    saveStore("dearHopeFavorites",favorites);updateHeaderCounts();renderProducts();renderSecondHandProducts();
    showToast(favorites.includes(id)?"Guardado en tus favoritos. ♡":"Quitado de tus favoritos.");
  }
}
$("productGrid").addEventListener("click",handleProductGridClick);
$("secondHandGrid").addEventListener("click",handleProductGridClick);
$("dialogColor").addEventListener("change",()=>{
  if(!selectedProduct)return;
  const variantImage=selectedProduct.variantImages?.[$("dialogColor").value];
  $("dialogImage").src=variantImage || selectedProduct.image;
});
$("dialogAddButton").addEventListener("click",()=>{
  if(!selectedProduct)return;
  const error=addToCart(selectedProduct,$("dialogSize").value,$("dialogColor").value,Number($("dialogQuantity").value));
  if(error){$("dialogMessage").textContent=error;return;}
  $("productDialog").close();showToast("¡Añadido a tu bolsa! ♡");
});

// Cart interactions.
$("cartButton").addEventListener("click",()=>{renderCart();$("cartDialog").showModal();});
$("cartItems").addEventListener("click",event=>{
  const qty=event.target.closest("[data-qty]");
  const remove=event.target.closest("[data-remove]");
  if(qty){
    const index=Number(qty.dataset.index), change=Number(qty.dataset.qty);
    const item=cart[index], product=products.find(p=>p.id===item.id);
    if(change>0 && product && product.stock !== null && item.quantity>=product.stock){showToast("No hay más unidades disponibles.");return;}
    item.quantity+=change;
    if(item.quantity<=0)cart.splice(index,1);
    persistCart();renderCart();
  }
  if(remove){cart.splice(Number(remove.dataset.remove),1);persistCart();renderCart();}
});
$("goCheckoutButton").addEventListener("click",openCheckout);

// Favorites and account.
$("favoritesButton").addEventListener("click",openFavorites);
$("accountButton").addEventListener("click",()=>{renderAccount();$("accountDialog").showModal();});
$("footerAccountButton").addEventListener("click",()=>{renderAccount();$("accountDialog").showModal();});
$("footerOrdersButton").addEventListener("click",()=>{renderOrders();$("ordersDialog").showModal();});
$("footerFavoritesButton").addEventListener("click",openFavorites);
$("accountContent").addEventListener("submit",event=>{
  if(event.target.id!=="accountForm")return;
  event.preventDefault();
  account={name:$("accountName").value.trim(),email:$("accountEmail").value.trim()};
  saveStore("dearHopeAccount",account);renderAccount();showToast("¡Qué lindo tenerte en Dear Hope!");
});
$("accountContent").addEventListener("click",event=>{
  const closeButton=event.target.closest("[data-close]");
  if(closeButton){$(closeButton.dataset.close).close();return;}
  if(event.target.id==="logoutButton"){account=null;saveStore("dearHopeAccount",null);renderAccount();showToast("Sesión cerrada.");}
  if(event.target.id==="accountOrdersButton"){$("accountDialog").close();renderOrders();$("ordersDialog").showModal();}
});

// Checkout and demo order record.
$("checkoutForm").addEventListener("submit",event=>{
  event.preventDefault();
  if(!cart.length)return;
  const subtotal=cartSubtotal(),shipping=subtotal>=FREE_SHIPPING?0:12;
  const code=`DH-${String(Date.now()).slice(-7)}`;
  const order={
    code,date:new Date().toLocaleDateString("es-PE"),status:"Pedido de demostración",
    total:subtotal+shipping,items:cart.map(item=>({...item})),
    customer:{name:$("customerName").value,email:$("customerEmail").value,phone:$("customerPhone").value,district:$("customerDistrict").value,address:$("customerAddress").value},
    delivery:$("deliveryMethod").value,payment:$("paymentMethod").value
  };
  orders.push(order);saveStore("dearHopeOrders",orders);
  cart=[];persistCart();$("checkoutDialog").close();
  $("successOrderCode").textContent=code;
  $("successOrderText").textContent=`Gracias, ${order.customer.name}. Tu pedido de demostración quedó guardado en este navegador.`;
  $("successDialog").showModal();
});
$("successCloseButton").addEventListener("click",()=>{$("successDialog").close();clearFilters();window.scrollTo({top:0,behavior:"smooth"});});

// Newsletter demo.
$("newsletterForm").addEventListener("submit",event=>{
  event.preventDefault();
  const email=$("newsletterEmail").value.trim();
  const subscribers=loadStore("dearHopeSubscribers",[]);
  if(!subscribers.includes(email)){subscribers.push(email);saveStore("dearHopeSubscribers",subscribers);}
  $("newsletterMessage").textContent="¡Gracias por acercarte a Dear Hope! ♡";
  $("newsletterEmail").value="";
});

// Dialog close controls.
document.querySelectorAll("[data-close]").forEach(button=>button.addEventListener("click",()=>$(button.dataset.close).close()));
document.querySelectorAll("dialog").forEach(dialog=>dialog.addEventListener("click",event=>{
  if(event.target===dialog)dialog.close();
}));
$("ordersDialog").addEventListener("click",event=>{if(event.target===$("ordersDialog"))$("ordersDialog").close();});

populateTypeOptions();
renderProducts();
renderSecondHandProducts();
updateHeaderCounts();
