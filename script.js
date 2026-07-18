const products = [
  {
    id:1,
    name:"Chempionlar kombosi",
    desc:"2 ta pepperoni pitsa (25 cm), 2 ta porsiya fri kartoshkasi, tovuqli strips (5 ta), 4 ta gazlangan ichimliklar va 2 ta maxsus sous.",
    oldPrice:223000,
    price:180000,
    discount:19,
    img:"tort.png"
  },
  {
    id:2,
    name:"G'alaba kombosi",
    desc:"Pepperoni pitsa (25 cm), fri kartoshkasi, tovuqli strips (5 ta), 2 ta gazlangan ichimliklar va maxsus sous.",
    oldPrice:126000,
    price:99000,
    discount:21,
    img:"ikki.png"
  },
  {
    id:3,
    name:"Donarli juftlik",
    desc:"Ixtiyoringizdagi ikkita donar pitsa (25 cm): donar, tovuqli donar yoki cheddar donar.",
    oldPrice:138000,
    price:115000,
    discount:17,
    img:"2+1.png"
  },
  {
    id:4,
    name:"Uchta pitsa 109 000 so'mdan boshlab",
    desc:"Istalgan uchta pitsa (25 cm) 109 000 so'mdan boshlab foydali narxda. 3-6 kishi uchun.",
    oldPrice:151000,
    price:109000,
    discount:28,
    img:"image.png"
  },
  {
    id:5,
    name:"Pitsa arzon narxda",
    desc:"Pitsa arzon narxda. 3-6 kishi uchun.",
    oldPrice:100000,
    price:80000,
    discount:12,
    img:"image.png"
  }
];

const grid = document.getElementById('productGrid');
let cart = [];

function money(n){
  return n.toLocaleString('ru-RU').replace(/,/g,' ') + " so'm";
}

function renderProducts(){
  grid.innerHTML = products.map(p => `
    <div class="product-card">
      <div class="product-image">
        <span class="badge">${p.discount}%</span>
        <img src="${p.img}" alt="${p.name}" onerror="this.style.opacity=0">
      </div>
      <div class="product-body">
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="price-row">
          <span class="old-price">${money(p.oldPrice)}</span>
          <span class="discount-badge">${p.discount}%</span>
        </div>
        <div class="new-price">${money(p.price)}</div>
        <button class="add-btn" data-id="${p.id}">Savatchaga qo'shish</button>
      </div>
    </div>
  `).join('');
}

function addToCart(id, btn){
  const product = products.find(p => p.id === id);
  const existing = cart.find(c => c.id === id);
  if(existing){
    existing.qty += 1;
  } else {
    cart.push({...product, qty:1});
  }
  updateCartUI();
  if(btn){
    btn.classList.add('added');
    btn.textContent = "Qo'shildi";
    setTimeout(()=>{
      btn.classList.remove('added');
      btn.textContent = "Savatchaga qo'shish";
    },1000);
  }
}

function changeQty(id, delta){
  const item = cart.find(c => c.id === id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0){
    cart = cart.filter(c => c.id !== id);
  }
  updateCartUI();
}

function updateCartUI(){
  const totalCount = cart.reduce((s,c)=>s+c.qty,0);
  document.getElementById('cartCount').textContent = totalCount;

  const cartBody = document.getElementById('cartBody');
  if(cart.length === 0){
    cartBody.innerHTML = `<div class="empty-cart">Savatchangiz hozircha bo'sh</div>`;
  } else {
    cartBody.innerHTML = cart.map(c => `
      <div class="cart-item">
        <img src="${c.img}" onerror="this.style.opacity=0">
        <div class="cart-item-info">
          <div class="cart-item-name">${c.name}</div>
          <div class="cart-item-price">${money(c.price * c.qty)}</div>
        </div>
        <div class="qty-control">
          <button onclick="changeQty(${c.id},-1)">-</button>
          <span>${c.qty}</span>
          <button onclick="changeQty(${c.id},1)">+</button>
        </div>
      </div>
    `).join('');
  }

  const total = cart.reduce((s,c)=>s+c.price*c.qty,0);
  document.getElementById('cartTotal').textContent = money(total);
  document.getElementById('nextBtn').disabled = cart.length === 0;
}

grid.addEventListener('click', e => {
  const btn = e.target.closest('.add-btn');
  if(!btn) return;
  const id = parseInt(btn.dataset.id);
  addToCart(id, btn);
});

document.getElementById('openCartBtn').addEventListener('click', () => {
  document.getElementById('cartOverlay').classList.add('show');
});
document.getElementById('closeCartBtn').addEventListener('click', () => {
  document.getElementById('cartOverlay').classList.remove('show');
});
document.getElementById('cartOverlay').addEventListener('click', e => {
  if(e.target.id === 'cartOverlay'){
    document.getElementById('cartOverlay').classList.remove('show');
  }
});

document.getElementById('nextBtn').addEventListener('click', () => {
  if(cart.length === 0) return;
  document.getElementById('cartOverlay').classList.remove('show');
  document.getElementById('successModal').classList.add('show');
});
document.getElementById('modalCloseBtn').addEventListener('click', () => {
  document.getElementById('successModal').classList.remove('show');
  cart = [];
  updateCartUI();
});

document.querySelectorAll('.cat-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
  });
});

document.querySelectorAll('.toggle-group button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.toggle-group button').forEach(b => b.classList.remove('on'));
    btn.classList.add('on');
  });
});

renderProducts();
updateCartUI();
