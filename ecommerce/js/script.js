const CART_KEY="marketCart", WISH_KEY="marketWishlist", USER_KEY="marketUser", ORDERS_KEY="marketOrders";
function getCart(){return JSON.parse(localStorage.getItem(CART_KEY)||"[]")}
function saveCart(cart){localStorage.setItem(CART_KEY,JSON.stringify(cart));updateCartCount()}
function getWishlist(){return JSON.parse(localStorage.getItem(WISH_KEY)||"[]")}
function saveWishlist(list){localStorage.setItem(WISH_KEY,JSON.stringify(list))}
function formatPrice(n){return "₹"+Number(n).toLocaleString("en-IN")}
function addToCart(id,qty=1){
  const cart=getCart(),row=cart.find(i=>i.id===id);
  if(row)row.quantity+=qty;else cart.push({id,quantity:qty});
  saveCart(cart);openCart();
}
function updateCartCount(){document.querySelectorAll("[data-cart-count]").forEach(el=>el.textContent=getCart().reduce((n,i)=>n+i.quantity,0))}
function toggleWishlist(id){
  const list=getWishlist(),exists=list.includes(id);
  const wished=!exists;
  saveWishlist(wished?[...list,id]:list.filter(i=>i!==id));
  document.querySelectorAll(`[data-wishlist="${id}"]`).forEach(button=>{
    button.classList.toggle("active",wished);
    button.setAttribute("aria-pressed",String(wished));
  });
  return wished;
}
function productCard(p){
  const wished=getWishlist().includes(p.id);
  return `<article class="product-card"><a class="product-image" href="product-details.html?id=${p.id}"><img src="${p.images[0]}" alt="${p.name}"></a><button class="wishlist-btn ${wished?"active":""}" data-wishlist="${p.id}" aria-label="Wishlist" aria-pressed="${wished}"><svg class="wishlist-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></button><div class="product-card-body"><div class="brand-name">${p.brand}</div><a class="product-name" href="product-details.html?id=${p.id}">${p.name}</a><div class="rating-row"><span class="rating">${p.rating} ★</span><span>${p.popularity} bought</span></div><div class="price-row"><strong>${formatPrice(p.price)}</strong><del>${formatPrice(p.originalPrice)}</del><span>${p.discount}% off</span></div><div class="card-actions"><button class="cart-action" data-add="${p.id}">Add to cart</button><button class="buy-action" data-buy="${p.id}">Buy now</button></div></div></article>`;
}
function renderCart(){
  const host=document.getElementById("cartItems");if(!host)return;
  const cart=getCart();
  if(!cart.length){host.innerHTML='<div class="empty-cart"><h3>Your cart is empty</h3><a class="primary-btn" href="products.html">Shop now</a></div>';document.getElementById("cartSubtotal")&&(document.getElementById("cartSubtotal").textContent=formatPrice(0));return}
  host.innerHTML=cart.map(row=>{const p=ShopData.products.find(x=>x.id===row.id);return `<div class="cart-item"><img src="${p.images[0]}" alt="${p.name}"><div class="cart-item-info"><h4>${p.name}</h4><p>${p.brand}</p><strong>${formatPrice(p.price)}</strong><div class="qty-control"><button data-cart-minus="${p.id}">−</button><span>${row.quantity}</span><button data-cart-plus="${p.id}">+</button></div></div><button class="remove-cart" data-cart-remove="${p.id}">Remove</button></div>`}).join("");
  const subtotal=cart.reduce((sum,row)=>sum+(ShopData.products.find(p=>p.id===row.id)?.price||0)*row.quantity,0);
  if(document.getElementById("cartSubtotal"))document.getElementById("cartSubtotal").textContent=formatPrice(subtotal);
}
function openCart(){const drawer=document.getElementById("cartDrawer");const overlay=document.getElementById("pageOverlay");if(drawer){renderCart();drawer.classList.add("open");overlay?.classList.add("open")}}
function closeCart(){document.getElementById("cartDrawer")?.classList.remove("open");document.getElementById("pageOverlay")?.classList.remove("open")}
document.addEventListener("DOMContentLoaded",()=>{
  updateCartCount();renderCart();
  document.getElementById("cartButton")?.addEventListener("click",openCart);
  document.getElementById("closeCart")?.addEventListener("click",closeCart);
  document.getElementById("pageOverlay")?.addEventListener("click",closeCart);
  document.getElementById("menuButton")?.addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
  document.addEventListener("click",e=>{
    const add=e.target.closest("[data-add]");if(add){addToCart(+add.dataset.add);openCart()}
    const buy=e.target.closest("[data-buy]");if(buy){addToCart(+buy.dataset.buy);location.href="checkout.html"}
    const wish=e.target.closest("[data-wishlist]");if(wish)toggleWishlist(+wish.dataset.wishlist);
    const plus=e.target.closest("[data-cart-plus]");if(plus){const c=getCart(),r=c.find(x=>x.id===+plus.dataset.cartPlus);r.quantity++;saveCart(c);renderCart()}
    const minus=e.target.closest("[data-cart-minus]");if(minus){const c=getCart(),r=c.find(x=>x.id===+minus.dataset.cartMinus);r.quantity--;r.quantity<1&&c.splice(c.indexOf(r),1);saveCart(c);renderCart()}
    const remove=e.target.closest("[data-cart-remove]");if(remove){saveCart(getCart().filter(x=>x.id!==+remove.dataset.cartRemove));renderCart()}
  });
  const search=document.querySelector("[data-global-search]");
  if(search)search.addEventListener("input",()=>{window.currentSearch=search.value.trim().toLowerCase();document.dispatchEvent(new CustomEvent("shopsearch"))});
});
