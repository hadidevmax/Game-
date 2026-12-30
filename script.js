const products = [
  {id:1,name:"iPhone Pro",type:"Phones",category:"phones",price:999,badge:"THE ICON",image:"https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=85"},
  {id:2,name:"Galaxy Ultra",type:"Phones",category:"phones",price:1099,badge:"NEW ARRIVAL",image:"https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=85"},
  {id:3,name:"Studio Buds",type:"Audio",category:"audio",price:149,badge:"EVERYDAY FAVOURITE",image:"https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=800&q=85"},
  {id:4,name:"Essential Case",type:"Accessories",category:"accessories",price:49,badge:"GOOD DETAILS",image:"https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=800&q=85"}
];

const grid = document.querySelector("#product-grid");
const cart = [];
let activeFilter = "all";
let sortMode = "featured";
const money = value => "$" + value.toLocaleString("en-US");

function renderProducts() {
  let list = products.filter(p => activeFilter === "all" || p.category === activeFilter);
  if (sortMode === "low") list.sort((a,b) => a.price-b.price);
  if (sortMode === "high") list.sort((a,b) => b.price-a.price);
  grid.innerHTML = list.map(p => `
    <article class="product-card reveal visible">
      <div class="product-visual">
        <span class="product-badge">${p.badge}</span>
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <button class="quick-add" data-add="${p.id}">ADD TO BAG　＋</button>
      </div>
      <div class="product-meta"><div><div class="product-name">${p.name}</div><div class="product-type">${p.type} / MONO EDIT</div></div><span class="product-price">${money(p.price)}</span></div>
    </article>`).join("");
}
renderProducts();

document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
  document.querySelector(".filter.active")?.classList.remove("active");
  button.classList.add("active");
  activeFilter = button.dataset.filter;
  renderProducts();
}));
document.querySelector("#sort-select").addEventListener("change", e => { sortMode = e.target.value; renderProducts(); });

grid.addEventListener("click", e => {
  const button = e.target.closest("[data-add]");
  if (!button) return;
  const product = products.find(p => p.id === Number(button.dataset.add));
  cart.push(product);
  updateCart();
  showToast(`${product.name} added to your bag`);
});

function updateCart() {
  document.querySelector(".cart-count").textContent = cart.length;
  document.querySelector(".drawer-count").textContent = `(${cart.length})`;
  document.querySelector("#subtotal").textContent = money(cart.reduce((sum,p) => sum+p.price,0));
  const items = document.querySelector("#cart-items");
  items.innerHTML = cart.length ? cart.map((p,i) => `
    <div class="cart-line"><img src="${p.image}" alt=""><div><strong>${p.name}</strong><small>${money(p.price)}</small></div><button class="remove-item" data-remove="${i}">Remove</button></div>`).join("") :
    `<div class="empty-cart">Your bag is taking a breather.<br><span>Find something worth keeping.</span></div>`;
}
document.querySelector("#cart-items").addEventListener("click", e => {
  const button = e.target.closest("[data-remove]");
  if (!button) return;
  cart.splice(Number(button.dataset.remove),1);
  updateCart();
});

const overlay = document.querySelector("#overlay");
const drawer = document.querySelector("#cart-drawer");
function openCart() {
  drawer.classList.add("open"); drawer.setAttribute("aria-hidden","false"); overlay.classList.add("show");
}
function closeCart() {
  drawer.classList.remove("open"); drawer.setAttribute("aria-hidden","true"); overlay.classList.remove("show");
}
document.querySelector(".cart-trigger").addEventListener("click",openCart);
document.querySelector(".close-drawer").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);
document.addEventListener("keydown",e => { if(e.key === "Escape"){closeCart();closeSearch();} });

const searchModal = document.querySelector("#search-modal");
const searchInput = document.querySelector("#search-input");
function openSearch(){searchModal.classList.add("open");searchModal.setAttribute("aria-hidden","false");searchInput.focus();}
function closeSearch(){searchModal.classList.remove("open");searchModal.setAttribute("aria-hidden","true");}
document.querySelector(".search-trigger").addEventListener("click",openSearch);
document.querySelector(".search-close").addEventListener("click",closeSearch);
searchInput.addEventListener("input",e=>{
  const term=e.target.value.trim().toLowerCase();
  const matches=products.filter(p=>`${p.name} ${p.type}`.toLowerCase().includes(term));
  document.querySelector("#search-results").textContent=term ? (matches.length ? matches.map(p=>`${p.name} — ${money(p.price)}`).join("  ·  ") : "No objects found. Try another search.") : "";
});
document.querySelector(".checkout-button").addEventListener("click",()=>showToast(cart.length ? "Checkout demo — connect a payment provider to accept orders." : "Your bag is empty."));

const menuButton=document.querySelector(".menu-trigger");
menuButton.addEventListener("click",()=>{
  const existing=document.querySelector(".mobile-menu");
  if(existing){existing.remove();menuButton.setAttribute("aria-expanded","false");return;}
  const menu=document.createElement("nav");
  menu.className="mobile-menu";
  menu.innerHTML='<a href="#collection">Shop the edit</a><a href="#story">Our approach</a><a href="#journal">Journal</a>';
  document.querySelector(".site-header").append(menu);
  Object.assign(menu.style,{position:"absolute",top:"66px",left:"0",right:"0",background:"var(--paper)",padding:"25px 7%",display:"grid",gap:"22px",borderBottom:"1px solid var(--line)",fontSize:"12px"});
  menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{menu.remove();menuButton.setAttribute("aria-expanded","false");}));
  menuButton.setAttribute("aria-expanded","true");
});

const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}});
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

let toastTimer;
function showToast(message){
  const toast=document.querySelector("#toast");
  toast.textContent=message;toast.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2400);
}
document.querySelector("#newsletter-form").addEventListener("submit",e=>{
  e.preventDefault();
  const email=document.querySelector("#email");
  document.querySelector(".form-message").textContent=`Thanks — ${email.value} is on the list. (Demo only)`;
  email.value="";
});
