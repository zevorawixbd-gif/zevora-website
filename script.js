// Replace this with your store's WhatsApp number: Bangladesh format, digits only.
const WHATSAPP_NUMBER = "8801XXXXXXXXX";

const products = [
  {id:1,name:"Daily Glow Cleanser",category:"Skincare",price:650,image:"https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=80",description:"A gentle everyday skincare pick."},
  {id:2,name:"Soft Touch Moisturiser",category:"Skincare",price:850,image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80",description:"A simple addition to your routine."},
  {id:3,name:"Ceramic Table Vase",category:"Home Decor",price:1200,image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=700&q=80",description:"A little detail for your space."},
  {id:4,name:"Cozy Cushion Cover",category:"Home Decor",price:950,image:"https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=700&q=80",description:"Bring a softer feel to your room."},
  {id:5,name:"Everyday Gold-Tone Ring",category:"Jewellery",price:550,image:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=80",description:"An easy piece to style."},
  {id:6,name:"Pearl Detail Earrings",category:"Jewellery",price:700,image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=80",description:"A delicate finishing touch."},
  {id:7,name:"Thoughtful Gift Box",category:"Gifts",price:1500,image:"https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=700&q=80",description:"A lovely way to say thank you."},
  {id:8,name:"Scented Candle",category:"Gifts",price:600,image:"https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=80",description:"A cosy little gift."}
];

let cart = JSON.parse(localStorage.getItem("zevora-cart") || "[]");
const grid = document.getElementById("product-grid");
const cartPanel = document.getElementById("cart-panel");
const overlay = document.getElementById("overlay");
const money = amount => "৳" + amount.toLocaleString("en-BD");

function renderProducts(){
  const term = document.getElementById("search").value.toLowerCase();
  const category = document.getElementById("category-filter").value;
  const filtered = products.filter(p => (category==="All" || p.category===category) && (p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term)));
  grid.innerHTML = filtered.length ? filtered.map(p => `<article class="product-card"><img src="${p.image}" alt="${p.name}" loading="lazy"><h3>${p.name}</h3><p>${p.category}</p><div class="price">${money(p.price)}</div><button class="add-button" data-add="${p.id}">ADD TO BAG</button></article>`).join("") : '<p class="no-results">No products found. Try another search.</p>';
}
function saveCart(){localStorage.setItem("zevora-cart",JSON.stringify(cart));renderCart();}
function renderCart(){
  const count=cart.reduce((n,item)=>n+item.qty,0);
  document.getElementById("cart-count").textContent=count;
  document.getElementById("cart-total").textContent=money(cart.reduce((sum,item)=>sum+products.find(p=>p.id===item.id).price*item.qty,0));
  document.getElementById("cart-items").innerHTML=cart.length?cart.map(item=>{const p=products.find(x=>x.id===item.id);return `<div class="cart-line"><img src="${p.image}" alt=""><div><h3>${p.name}</h3><p>${money(p.price)}</p><div class="quantity"><button data-qty="${p.id}" data-change="-1">−</button><span>${item.qty}</span><button data-qty="${p.id}" data-change="1">+</button></div></div><strong>${money(p.price*item.qty)}</strong></div>`}).join(""):'<p class="empty">Your bag is waiting for something lovely.</p>';
}
function showCart(){cartPanel.classList.add("open");overlay.classList.add("show");}
function hideCart(){cartPanel.classList.remove("open");overlay.classList.remove("show");}
grid.addEventListener("click",e=>{const id=Number(e.target.dataset.add);if(!id)return;const found=cart.find(x=>x.id===id);found?found.qty++:cart.push({id,qty:1});saveCart();});
document.getElementById("cart-items").addEventListener("click",e=>{const id=Number(e.target.dataset.qty);if(!id)return;const item=cart.find(x=>x.id===id);item.qty+=Number(e.target.dataset.change);if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart();});
document.getElementById("open-cart").addEventListener("click",showCart);
document.getElementById("close-cart").addEventListener("click",hideCart);
overlay.addEventListener("click",hideCart);
document.getElementById("search").addEventListener("input",renderProducts);
document.getElementById("category-filter").addEventListener("change",renderProducts);
document.querySelectorAll("[data-filter]").forEach(link=>link.addEventListener("click",()=>{document.getElementById("category-filter").value=link.dataset.filter;renderProducts();}));
document.getElementById("checkout-button").addEventListener("click",()=>{if(!cart.length){alert("Your bag is empty.");return;}hideCart();document.getElementById("checkout-dialog").showModal();});
document.getElementById("close-checkout").addEventListener("click",()=>document.getElementById("checkout-dialog").close());
document.getElementById("checkout-form").addEventListener("submit",e=>{
  e.preventDefault();
  if(WHATSAPP_NUMBER.includes("X")){alert("Store setup needed: replace WHATSAPP_NUMBER in script.js with your store's WhatsApp number, then try again.");return;}
  const data=new FormData(e.target);
  const lines=cart.map(item=>{const p=products.find(x=>x.id===item.id);return `• ${p.name} × ${item.qty} — ${money(p.price*item.qty)}`;}).join("\\n");
  const total=cart.reduce((sum,item)=>sum+products.find(p=>p.id===item.id).price*item.qty,0);
  const message=`Hello ZEVORA! I'd like to place an order.\\n\\n${lines}\\n\\nSubtotal: ${money(total)}\\n\\nName: ${data.get("name")}\\nPhone: ${data.get("phone")}\\nAddress: ${data.get("address")}\\nNote: ${data.get("note")||"None"}\\n\\nPlease confirm availability and delivery.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank");
});
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
