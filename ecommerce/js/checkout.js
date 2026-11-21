document.addEventListener("DOMContentLoaded",()=>{
 const cart=JSON.parse(localStorage.getItem("marketCart")||"[]"),host=document.getElementById("checkoutSummary");
 const subtotal=cart.reduce((n,r)=>n+(ShopData.products.find(p=>p.id===r.id)?.price||0)*r.quantity,0),original=cart.reduce((n,r)=>n+(ShopData.products.find(p=>p.id===r.id)?.originalPrice||0)*r.quantity,0),delivery=subtotal>=750?0:99;
 host.innerHTML=`${cart.map(r=>{const p=ShopData.products.find(x=>x.id===r.id);return `<div class="summary-line"><span>${p.name} × ${r.quantity}</span><span>${"₹"+(p.price*r.quantity).toLocaleString("en-IN")}</span></div>`}).join("")}<div class="summary-line"><span>Delivery</span><span>${delivery?"₹"+delivery:"FREE"}</span></div><div class="summary-line total"><strong>Total</strong><strong>${"₹"+(subtotal+delivery).toLocaleString("en-IN")}</strong></div>`;
 document.getElementById("placeOrder").addEventListener("click",()=>{
  const form=document.getElementById("checkoutForm");if(!form.reportValidity())return;if(!cart.length)return alert("Your cart is empty");
  const customer=Object.fromEntries(new FormData(form));const order={id:"SM"+Date.now(),customer,items:cart,total:subtotal+delivery,status:"Confirmed",date:new Date().toISOString()};
  const orders=JSON.parse(localStorage.getItem("marketOrders")||"[]");orders.push(order);localStorage.setItem("marketOrders",JSON.stringify(orders));localStorage.setItem("marketCart","[]");
  document.querySelector("main").innerHTML=`<section class="confirmation" style="grid-column:1/-1"><h1>Order Confirmed!</h1><p>Order ID: <strong>${order.id}</strong></p><p>Demo order placed successfully. No payment was processed.</p><a class="primary-btn" href="orders.html">View My Orders</a></section>`;
 });
});
