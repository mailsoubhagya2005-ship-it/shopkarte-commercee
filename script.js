const products = [
  {id:1,name:"Studio Wireless Headphones",category:"Tech",price:2499,oldPrice:3299,rating:4.9,reviews:248,badge:"BESTSELLER",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85",description:"Big sound, comfy fit, all-day energy."},
  {id:2,name:"Minimal Everyday Backpack",category:"Fashion",price:1799,oldPrice:2299,rating:4.8,reviews:164,badge:"−22%",image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85",description:"Your daily carry, thoughtfully designed."},
  {id:3,name:"Smart Watch Active",category:"Tech",price:3499,oldPrice:4499,rating:4.7,reviews:193,badge:"POPULAR",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85",description:"A little more insight into your day."},
  {id:4,name:"Cloud Soft Table Lamp",category:"Home",price:1299,oldPrice:1599,rating:4.6,reviews:87,badge:"−19%",image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85",description:"Warm light for slower evenings."},
  {id:5,name:"Everyday Runner Sneakers",category:"Fitness",price:1999,oldPrice:2799,rating:4.8,reviews:312,badge:"TOP RATED",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85",description:"Lightweight comfort, wherever you go."},
  {id:6,name:"Ceramic Coffee Set",category:"Home",price:899,oldPrice:1199,rating:4.7,reviews:106,badge:"GIFT PICK",image:"https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=700&q=85",description:"Make your everyday coffee feel special."},
  {id:7,name:"Classic Everyday Sunglasses",category:"Fashion",price:999,oldPrice:1499,rating:4.5,reviews:91,badge:"−33%",image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=85",description:"An easy finishing touch for sunny days."},
  {id:8,name:"Resistance Band Set",category:"Fitness",price:599,oldPrice:799,rating:4.6,reviews:143,badge:"UNDER ₹999",image:"https://images.unsplash.com/photo-1598289431512-b97b0917affc?auto=format&fit=crop&w=700&q=85",description:"A flexible little boost for home workouts."}
];

const $ = (selector) => document.querySelector(selector);
const productGrid = $("#productGrid");
const searchInput = $("#searchInput");
const categoryFilter = $("#categoryFilter");
const sortSelect = $("#sortSelect");
const filterChips = $("#filterChips");
const cartDrawer = $("#cartDrawer");
const overlay = $("#overlay");
const toast = $("#toast");
let selectedCategory = "all";
let cart = loadCart();
let wishlist = new Set();
let toastTimer;

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("shopzone-cart") || "[]");
    return Array.isArray(saved) ? saved.filter(item => products.some(p => p.id === item.id) && Number.isInteger(item.qty) && item.qty > 0) : [];
  } catch { return []; }
}
function saveCart() { localStorage.setItem("shopzone-cart", JSON.stringify(cart)); }
function money(amount) { return new Intl.NumberFormat("en-IN", {style:"currency",currency:"INR",maximumFractionDigits:0}).format(amount); }
function discount(p) { return Math.round((1-p.price/p.oldPrice)*100); }
function visibleProducts() {
  const term = searchInput.value.trim().toLowerCase();
  let list = products.filter(p => (selectedCategory === "all" || p.category === selectedCategory) &&
    (categoryFilter.value === "all" || p.category === categoryFilter.value) &&
    `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(term));
  switch (sortSelect.value) {
    case "low": list.sort((a,b)=>a.price-b.price); break;
    case "high": list.sort((a,b)=>b.price-a.price); break;
    case "rating": list.sort((a,b)=>b.rating-a.rating); break;
  }
  return list;
}
function renderProducts() {
  const list = visibleProducts();
  $("#resultCount").textContent = `${list.length} ${list.length === 1 ? "product" : "products"}`;
  productGrid.innerHTML = list.map(p => `
    <article class="product-card">
      <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-badge">${p.badge}</span>
        <button class="wishlist ${wishlist.has(p.id) ? "saved" : ""}" data-wish="${p.id}" aria-label="${wishlist.has(p.id) ? "Remove from" : "Add to"} wishlist">${wishlist.has(p.id) ? "♥" : "♡"}</button>
      </div>
      <div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3>
        <div class="product-rating">★ ★ ★ ★ ★ <span>${p.rating} (${p.reviews})</span></div>
        <div class="price-row"><strong class="price">${money(p.price)}</strong><span class="old-price">${money(p.oldPrice)}</span><span class="discount">${discount(p)}% off</span></div>
        <button class="add-button" data-add="${p.id}">＋ Add to cart</button>
      </div>
    </article>`).join("");
  $("#emptyState").hidden = list.length !== 0;
  productGrid.hidden = list.length === 0;
}
function updateChips() {
  document.querySelectorAll(".chip").forEach(chip => chip.classList.toggle("active", chip.dataset.category === selectedCategory));
}
function setCategory(category) {
  selectedCategory = category;
  categoryFilter.value = "all";
  updateChips();
  renderProducts();
  $("#products").scrollIntoView({behavior:"smooth",block:"start"});
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toast.classList.remove("show"),2400);
}
function addToCart(id) {
  const existing = cart.find(item=>item.id===id);
  if (existing) existing.qty += 1; else cart.push({id,qty:1});
  saveCart(); renderCart(); showToast(`${products.find(p=>p.id===id).name} added to your cart`);
}
function cartCount() { return cart.reduce((sum,item)=>sum+item.qty,0); }
function renderCart() {
  const count = cartCount();
  $("#cartCount").textContent = count;
  $("#drawerCount").textContent = `(${count})`;
  $("#cartEmpty").hidden = count !== 0;
  $("#cartFooter").hidden = count === 0;
  $("#cartItems").innerHTML = cart.map(item => {
    const p = products.find(product=>product.id===item.id);
    return `<div class="cart-row"><img src="${p.image}" alt="${p.name}"><div><small>${p.category}</small><h4>${p.name}</h4><span class="cart-unit-price">${money(p.price)}</span><div class="qty-control"><button data-qty="${p.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-qty="${p.id}" data-change="1" aria-label="Increase quantity">+</button></div></div><button class="remove-item" data-remove="${p.id}" aria-label="Remove ${p.name}">×</button></div>`;
  }).join("");
  const subtotal = cart.reduce((sum,item)=>sum+products.find(p=>p.id===item.id).price*item.qty,0);
  $("#subtotalValue").textContent = money(subtotal);
}
function openCart() {
  cartDrawer.classList.add("open"); overlay.classList.add("open");
  cartDrawer.setAttribute("aria-hidden","false"); document.body.style.overflow="hidden";
  $("#closeCart").focus();
}
function closeCart() {
  cartDrawer.classList.remove("open"); overlay.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden","true"); document.body.style.overflow="";
}
productGrid.addEventListener("click", event => {
  const add = event.target.closest("[data-add]");
  const wish = event.target.closest("[data-wish]");
  if (add) addToCart(Number(add.dataset.add));
  if (wish) {
    const id = Number(wish.dataset.wish);
    if (wishlist.has(id)) { wishlist.delete(id); showToast("Removed from your wishlist"); }
    else { wishlist.add(id); showToast("Saved to your wishlist ♡"); }
    renderProducts();
  }
});
$("#cartItems").addEventListener("click", event => {
  const qty = event.target.closest("[data-qty]");
  const remove = event.target.closest("[data-remove]");
  if (qty) {
    const item = cart.find(i=>i.id===Number(qty.dataset.qty));
    if (item) item.qty += Number(qty.dataset.change);
    cart = cart.filter(i=>i.qty>0);
    saveCart(); renderCart();
  }
  if (remove) { cart = cart.filter(i=>i.id!==Number(remove.dataset.remove)); saveCart(); renderCart(); showToast("Item removed from cart"); }
});
filterChips.addEventListener("click", event => { const chip=event.target.closest("[data-category]"); if(chip) setCategory(chip.dataset.category); });
document.querySelectorAll(".category-card").forEach(card=>card.addEventListener("click",()=>setCategory(card.dataset.category)));
document.querySelectorAll("[data-nav-category]").forEach(link=>link.addEventListener("click",()=>setCategory(link.dataset.navCategory)));
searchInput.addEventListener("input",renderProducts);
categoryFilter.addEventListener("change",()=>{selectedCategory="all";updateChips();renderProducts();});
sortSelect.addEventListener("change",renderProducts);
$("#searchForm").addEventListener("submit",event=>{event.preventDefault();renderProducts();$("#products").scrollIntoView({behavior:"smooth"});});
$("#resetFilters").addEventListener("click",()=>{searchInput.value="";categoryFilter.value="all";selectedCategory="all";sortSelect.value="featured";updateChips();renderProducts();});
$("#cartButton").addEventListener("click",openCart);
$("#closeCart").addEventListener("click",closeCart);
$("#continueShopping").addEventListener("click",()=>{closeCart();$("#products").scrollIntoView({behavior:"smooth"});});
overlay.addEventListener("click",closeCart);
document.addEventListener("keydown",event=>{if(event.key==="Escape"){closeCart();if($("#accountDialog").open)$("#accountDialog").close();}});
$("#checkoutButton").addEventListener("click",()=>{
  if (!cart.length) return;
  const total = cart.reduce((sum,item)=>sum+products.find(p=>p.id===item.id).price*item.qty,0);
  $("#checkoutSummary").textContent = `${cartCount()} item(s) in your order. Check your details before placing it.`;
  $("#paymentTotal").textContent = money(total);
  $("#paymentDialog").showModal();
});
$("#closePayment").addEventListener("click",()=>$("#paymentDialog").close());
$("#paymentForm").addEventListener("submit",event=>{
  event.preventDefault();
  const name = $("#customerName").value.trim();
  const method = new FormData(event.currentTarget).get("paymentMethod");
  if (!name || !event.currentTarget.reportValidity()) return;
  // Frontend demo only: UPI/card options simulate success and do not process real payments.
  const orderId = `SZ-${Date.now().toString().slice(-8)}`;
  const total = cart.reduce((sum,item)=>sum+products.find(p=>p.id===item.id).price*item.qty,0);
  $("#orderNumber").textContent = orderId;
  $("#successPayment").textContent = method;
  $("#successText").textContent = `Thanks, ${name}! Your order for ${money(total)} has been placed successfully. This is a demo confirmation.`;
  cart = [];
  saveCart(); renderCart();
  $("#paymentDialog").close();
  $("#successDialog").showModal();
});
$("#closeSuccess").addEventListener("click",()=>$("#successDialog").close());
$("#finishOrder").addEventListener("click",()=>{$("#successDialog").close();$("#products").scrollIntoView({behavior:"smooth"});});
$("#themeToggle").addEventListener("click",()=>{document.body.classList.toggle("dark");localStorage.setItem("shopzone-theme",document.body.classList.contains("dark")?"dark":"light");});
if(localStorage.getItem("shopzone-theme")==="dark") document.body.classList.add("dark");
$("#accountButton").addEventListener("click",()=>$("#accountDialog").showModal());
$("#closeAccount").addEventListener("click",()=>$("#accountDialog").close());
$("#loginForm").addEventListener("submit",event=>{event.preventDefault();$("#loginMessage").textContent="Demo sign-in validated locally. No account was created.";});
$("#newsletterForm").addEventListener("submit",event=>{event.preventDefault();$("#newsletterMessage").textContent="You're on the list (demo)! Thanks for stopping by.";$("#emailInput").value="";});
renderProducts();renderCart();
