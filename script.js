// Dear Hope — tienda demo frontend. Los datos de productos y pedidos viven en este navegador.
// Para una tienda real, conecta catálogo, cuentas, inventario y pedidos a un backend seguro.

const products = [
  {
    id:301, name:"Polo Sakura Bloom", category:"Mujer", type:"Polos", price:27, oldPrice:null,
    badge:"", isNew:false, rating:null, stock:null, stockLabel:"Disponibilidad por confirmar",
    sizes:["Estándar"], colors:["Negro"],
    description:"Polo negro de estilo casual con un delicado diseño de ramas y flores rosadas. Fácil de combinar para un look urbano.",
    image:"assets/polo-sakura-bloom.webp"
  },
  {
    id:302, name:"Polo Polka Noir", category:"Mujer", type:"Polos", price:24, oldPrice:null,
    badge:"", isNew:false, rating:null, stock:null, stockLabel:"Disponibilidad por confirmar",
    sizes:["Estándar"], colors:["Negro"],
    description:"Polo negro con estampado de lunares blancos, ideal para darle un toque clásico y divertido a tu outfit.",
    image:"assets/polo-polka-noir.webp"
  },
  {
    id:303, name:"Polera Cherry Blossom", category:"Mujer", type:"Poleras", price:60, oldPrice:null,
    badge:"", isNew:false, rating:null, stock:null, stockLabel:"Talla y disponibilidad por confirmar",
    sizes:["Por confirmar"], colors:["Marfil"],
    description:"Polera de tono claro con capucha y un estampado de flores rosadas. Una opción cómoda para los días frescos.",
    image:"assets/polera-cherry-blossom.webp"
  },
  {
    id:304, name:"Boina Cocoa", category:"Mujer", type:"Accesorios", price:22, oldPrice:null,
    badge:"", isNew:false, rating:null, stock:null, stockLabel:"Disponibilidad por confirmar",
    sizes:["Estándar"], colors:["Marrón"],
    description:"Boina estilo newsboy en tono marrón, un accesorio versátil para completar tus looks casuales.",
    image:"assets/boina-cocoa.webp"
  },
  {
    id:401, name:"Polo Punk Soul", category:"Mujer", type:"Polos", price:24, oldPrice:null,
    badge:"NUEVO INGRESO", isNew:true, rating:null, stock:null, stockLabel:"Disponibilidad por confirmar",
    sizes:["Estándar"], colors:["Negro"],
    description:"Polo negro con gráfico rockero en rojo y detalles de inspiración alternativa. Para un look con personalidad.",
    image:"assets/polo-punk-soul.webp"
  },
  {
    id:402, name:"Vestido Café Vintage", category:"Mujer", type:"Vestidos", price:46, oldPrice:null,
    badge:"NUEVO INGRESO", isNew:true, rating:null, stock:null, stockLabel:"Disponibilidad por confirmar",
    sizes:["Estándar"], colors:["Marrón"],
    description:"Vestido corto de cuadros en tonos café, con cuello alto, mangas cortas y botones decorativos.",
    image:"assets/vestido-cafe-vintage.webp"
  },
  {
    id:403, name:"Vestido Gingham Noir", category:"Mujer", type:"Vestidos", price:50, oldPrice:null,
    badge:"NUEVO INGRESO", isNew:true, rating:null, stock:null, stockLabel:"Disponibilidad por confirmar",
    sizes:["Estándar"], colors:["Negro","Blanco"],
    description:"Vestido de cuadros en blanco y negro, con cuerpo entallado y falda de volantes en capas.",
    image:"assets/vestido-gingham-noir.webp"
  },
  {
    id:404, name:"Polo Coquette Bicolor", category:"Mujer", type:"Polos", price:33, oldPrice:null,
    badge:"NUEVO INGRESO", isNew:true, rating:null, stock:null, stockLabel:"Disponibilidad por confirmar",
    sizes:["Estándar"], colors:["Negro","Rosa"],
    description:"Polo de diseño bicolor con cuerpo negro, mangas abullonadas y detalles en rosa. Un estilo femenino con un toque romántico.",
    image:"assets/polo-coquette-bicolor.webp"
  },
  {
    id:405, name:"Top Blonda Asimétrico", category:"Mujer", type:"Tops", price:24, oldPrice:null,
    badge:"NUEVO INGRESO", isNew:true, rating:null, stock:null, stockLabel:"Disponibilidad por confirmar",
    sizes:["Estándar"],
    colors:["Marrón con puntos blancos","Marrón liso","Perla liso","Rosa strapless con puntos negros"],
    description:"Top de cuello halter y acabado asimétrico con blonda. Disponible en cuatro variantes: marrón con puntos blancos; marrón liso; perla liso, sin puntos; y rosa strapless con puntos negros y blonda rosa.",
    image:"assets/top-blonda-asimetrico.webp"
  },
  {
    id:406, name:"Polo Cintura de Encaje", category:"Mujer", type:"Polos", price:21, oldPrice:null,
    badge:"NUEVO INGRESO", isNew:true, rating:null, stock:null, stockLabel:"Disponibilidad por confirmar",
    sizes:["Estándar"], colors:["Lavanda","Vino"],
    description:"Polo de manga corta con cintura de encaje, disponible en lavanda y vino. Un diseño delicado para combinar con jeans o pantalones claros.",
    image:"assets/polo-cintura-encaje.webp"
  },
  {
    id:407, name:"Blusa Manga Larga Mocha & Rose", category:"Mujer", type:"Blusas", price:24, oldPrice:null,
    badge:"NUEVO INGRESO", isNew:true, rating:null, stock:null, stockLabel:"Disponibilidad por confirmar",
    sizes:["Estándar"], colors:["Marrón","Rosa"],
    description:"Blusa de manga larga con encaje y abertura en el pecho, disponible en marrón y rosado.",
    image:"assets/blusa-manga-larga-mocha-rosa.webp"
  },
  {
    id:408, name:"Blusa Encaje Vino & Noir", category:"Mujer", type:"Blusas", price:26, oldPrice:null,
    badge:"NUEVO INGRESO", isNew:true, rating:null, stock:null, stockLabel:"Disponibilidad por confirmar",
    sizes:["Estándar"], colors:["Rojo","Negro"],
    description:"Blusa de manga larga con encaje, cuello alto y abertura frontal con lazo. Disponible en rojo vino y negro.",
    image:"assets/blusa-manga-larga-vino-negro.webp"
  }
];

const $ = (id) => document.getElementById(id);
const money = (amount) => new Intl.NumberFormat("es-PE",{style:"currency",currency:"PEN"}).format(amount);
const FREE_SHIPPING = 199;
let selectedProduct = null;
const currentProductIds = new Set(products.map(p => p.id));
let cart = loadStore("dearHopeCart", []).filter(item => currentProductIds.has(item.id));
let favorites = loadStore("dearHopeFavorites", []).filter(id => currentProductIds.has(id));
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
  const palette = {
    Negro:"#292522", Blanco:"#fff", Beige:"#d7c5ad", Azul:"#6482a7", Rosa:"#d9a3a8",
    Lavanda:"#c5a5d5", Vino:"#6d263c", Rojo:"#9e2638", Marrón:"#76503f", Chocolate:"#4b2d26",
    Marfil:"#eee8dc", Perla:"#f4eee3", Verde:"#899b86", Gris:"#a5a5a2",
    Multicolor:"linear-gradient(135deg,#d9a3a8,#d7c5ad,#899b86)",
    "Marrón con puntos blancos":"#76503f", "Marrón liso":"#5a3028", "Perla liso":"#eee8dc",
    "Rosa strapless con puntos negros":"#e7a6b4"
  };
  return palette[color] || "#ccc";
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

  let list = products.filter(p => {
    const matchesText = [p.name,p.category,p.type,p.description].join(" ").toLowerCase().includes(term);
    return matchesText &&
      (category === "Todos" || p.category === category) &&
      (!type || p.type === type) &&
      (!size || p.sizes.includes(size)) &&
      (!color || p.colors.includes(color)) &&
      (min === null || p.price >= min) &&
      (max === null || p.price <= max) &&
      (availability === "all" || (availability === "available" ? p.stock !== 0 : p.stock === 0)) &&
      (!onlyFavorites || favorites.includes(p.id));
  });
  const sort = $("sortFilter").value;
  if (sort === "priceLow") list.sort((a,b) => a.price-b.price);
  else if (sort === "priceHigh") list.sort((a,b) => b.price-a.price);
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
function renderProducts() {
  const list = getFilteredProducts();
  $("resultCount").textContent = `Mostrando ${list.length} ${list.length === 1 ? "prenda" : "prendas"}`;
  $("productGrid").innerHTML = "";
  $("emptyState").hidden = list.length > 0;
  renderActiveFilters();

  list.forEach(p => {
    const fav = favorites.includes(p.id);
    const card = document.createElement("article");
    card.className = "product-card";
    const badgeClass = p.stock === 0 ? "soldout" : (p.isNew ? "new" : "");
    const badgeText = p.stock === 0 ? "AGOTADO" : (p.badge || "");
    const oldPrice = p.oldPrice ? `<del class="product-old-price">${money(p.oldPrice)}</del>` : "";
    const rating = p.rating ? `<span class="product-rating">★ ${p.rating}</span>` : "";
    const badge = badgeText ? `<span class="product-badge ${badgeClass}">${escapeHTML(badgeText)}</span>` : "";
    const stockText = p.stockLabel || (p.stock === null ? "Stock por confirmar" : p.stock > 0 ? `${p.stock} unidades disponibles` : "Producto agotado");
    card.innerHTML = `
      <div class="product-image-wrap">
        <img src="${p.image}" alt="${escapeHTML(p.name)}" loading="lazy" onerror="this.src='assets/placeholder.svg'">
        ${badge}
        <button class="favorite-toggle ${fav ? "active" : ""}" data-favorite="${p.id}" type="button" aria-label="${fav ? "Quitar de favoritos" : "Agregar a favoritos"}">${fav ? "♥" : "♡"}</button>
      </div>
      <div class="product-info">
        <p class="product-category">${escapeHTML(p.category)} · ${escapeHTML(p.type)}</p>
        <h3 class="product-name">${escapeHTML(p.name)}</h3>
        <div class="product-colors">${p.colors.slice(0,4).map(c => `<span class="color-dot" title="${escapeHTML(c)}" style="background:${colorHex(c)}"></span>`).join("")}</div>
        <div class="product-price-line"><span class="product-price">${money(p.price)}</span>${oldPrice}${rating}</div>
        <p class="product-stock-note">${escapeHTML(stockText)}</p>
        <div class="product-actions"><button class="quick-view" data-view="${p.id}" type="button" ${p.stock === 0 ? "disabled" : ""}>${p.stock === 0 ? "Agotado" : "Ver detalles · Elegir talla"}</button></div>
      </div>`;
    $("productGrid").appendChild(card);
  });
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
  selectedProduct = products.find(p => p.id === id);
  if (!selectedProduct) return;
  $("dialogImage").src = selectedProduct.image;
  $("dialogImage").alt = selectedProduct.name;
  $("dialogCategory").textContent = `${selectedProduct.category} · ${selectedProduct.type}`;
  $("dialogName").textContent = selectedProduct.name;
  $("dialogRating").textContent = selectedProduct.rating ? `★ ${selectedProduct.rating} · Colección Dear Hope` : "";
  $("dialogDescription").textContent = selectedProduct.description;
  $("dialogPrice").textContent = money(selectedProduct.price);
  $("dialogOldPrice").textContent = selectedProduct.oldPrice ? money(selectedProduct.oldPrice) : "";
  $("dialogOldPrice").hidden = !selectedProduct.oldPrice;
  $("dialogStock").textContent = selectedProduct.stockLabel || (selectedProduct.stock === null ? "Stock por confirmar" : selectedProduct.stock > 0 ? `${selectedProduct.stock} unidades disponibles` : "Producto agotado");
  $("dialogSize").innerHTML = selectedProduct.sizes.map(s => `<option value="${escapeHTML(s)}">${escapeHTML(s)}</option>`).join("");
  $("dialogColor").innerHTML = selectedProduct.colors.map(c => `<option value="${escapeHTML(c)}">${escapeHTML(c)}</option>`).join("");
  $("dialogQuantity").value = 1;
  if (selectedProduct.stock === null) $("dialogQuantity").removeAttribute("max");
  else $("dialogQuantity").max = selectedProduct.stock;
  $("dialogAddButton").disabled = selectedProduct.stock === 0;
  $("dialogMessage").textContent = "";
  $("productDialog").showModal();
}
function persistCart() { saveStore("dearHopeCart",cart); updateHeaderCounts(); }
function addToCart(product,size,color,quantity) {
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

// Product cards.
$("productGrid").addEventListener("click",event=>{
  const view=event.target.closest("[data-view]");
  const fav=event.target.closest("[data-favorite]");
  if(view) openProduct(Number(view.dataset.view));
  if(fav){
    const id=Number(fav.dataset.favorite);
    favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];
    saveStore("dearHopeFavorites",favorites);updateHeaderCounts();renderProducts();
    showToast(favorites.includes(id)?"Guardado en tus favoritos. ♡":"Quitado de tus favoritos.");
  }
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
updateHeaderCounts();
