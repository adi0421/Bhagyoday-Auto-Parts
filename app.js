// ===== PRODUCT DATA =====
const defaultProducts = [
  // Honda
  { id: 1, name: "Honda 4T Plus Engine Oil 10W-30", brand: "Honda", category: "Oil & Lubricants", price: 380, desc: "Genuine Honda 4T engine oil for smooth engine performance. 1 litre pack.", partNo: "HND-OIL-4T", stock: 120, emoji: "🛢️", featured: true },
  { id: 2, name: "Honda Activa Front Brake Pad Set", brand: "Honda", category: "Brake Parts", price: 245, desc: "Original brake pads for Honda Activa 3G, 4G, 5G & 6G. Enhanced stopping power.", partNo: "HND-BRK-ACT", stock: 80, emoji: "🔴", featured: true },
  { id: 3, name: "Honda Unicorn Air Filter", brand: "Honda", category: "Engine Parts", price: 190, desc: "Genuine air filter for Honda Unicorn 150cc. Improves fuel efficiency.", partNo: "HND-AIR-UNI", stock: 60, emoji: "⚙️", featured: false },
  { id: 4, name: "Honda CB Shine Tyre 90/90-17", brand: "Honda", category: "Tyres", price: 1450, desc: "Tubeless tyre for Honda Shine rear wheel. All-terrain grip. MRF brand.", partNo: "HND-TYR-SHN", stock: 30, emoji: "🔵", featured: false },
  { id: 5, name: "Honda Activa Headlight Bulb", brand: "Honda", category: "Electrical", price: 85, desc: "12V 35/35W genuine halogen headlight bulb for Honda Activa models.", partNo: "HND-ELC-HLB", stock: 200, emoji: "💡", featured: false },
  { id: 6, name: "Honda Activa Body Panel Set", brand: "Honda", category: "Body Parts", price: 1800, desc: "Complete side panel set for Honda Activa 5G. Available in multiple colors.", partNo: "HND-BDY-ACT", stock: 20, emoji: "🏍️", featured: false },

  // TVS
  { id: 7, name: "TVS Apache RTR 160 Chain Sprocket Kit", brand: "TVS", category: "Engine Parts", price: 620, desc: "Original chain and sprocket kit for TVS Apache RTR 160/180. Extended life.", partNo: "TVS-ENG-CSK", stock: 45, emoji: "⛓️", featured: true },
  { id: 8, name: "TVS Jupiter Rear Brake Shoe", brand: "TVS", category: "Brake Parts", price: 180, desc: "Genuine rear drum brake shoe for TVS Jupiter scooter. Long lasting.", partNo: "TVS-BRK-JUP", stock: 90, emoji: "🔴", featured: false },
  { id: 9, name: "TVS Ntorq Racing Throttle Grip", brand: "TVS", category: "Accessories", price: 320, desc: "Sport throttle grip for TVS Ntorq 125. Non-slip rubber with ergonomic design.", partNo: "TVS-ACC-NTG", stock: 55, emoji: "🏎️", featured: false },
  { id: 10, name: "TVS Star City Spark Plug", brand: "TVS", category: "Engine Parts", price: 95, desc: "Bosch iridium spark plug compatible with TVS Star City & Star City+.", partNo: "TVS-ENG-SPK", stock: 150, emoji: "⚡", featured: false },

  // Bajaj
  { id: 11, name: "Bajaj Pulsar NS200 Oil Filter", brand: "Bajaj", category: "Engine Parts", price: 210, desc: "OEM oil filter for Bajaj Pulsar NS200. Ensures clean oil circulation.", partNo: "BAJ-ENG-OLF", stock: 70, emoji: "🔧", featured: true },
  { id: 12, name: "Bajaj CT100 Front Tyre 2.75-18", brand: "Bajaj", category: "Tyres", price: 780, desc: "Ceat front tyre for Bajaj CT100 & Platina. Strong grip on all roads.", partNo: "BAJ-TYR-CT1", stock: 35, emoji: "🔵", featured: false },
  { id: 13, name: "Bajaj Avenger Street 220 Rear Shock Absorber", brand: "Bajaj", category: "Body Parts", price: 1250, desc: "Genuine rear suspension for Bajaj Avenger Street 220. Smooth ride.", partNo: "BAJ-BDY-RSA", stock: 18, emoji: "🏍️", featured: false },
  { id: 14, name: "Bajaj Pulsar Disc Brake Pad", brand: "Bajaj", category: "Brake Parts", price: 320, desc: "High performance sintered disc brake pads for Bajaj Pulsar 150/180/200.", partNo: "BAJ-BRK-DSC", stock: 65, emoji: "🔴", featured: false },

  // Hero
  { id: 15, name: "Hero Splendor Plus Piston Kit", brand: "Hero", category: "Engine Parts", price: 890, desc: "Original piston, piston ring & clip kit for Hero Splendor Plus 97.2cc engine.", partNo: "HRO-ENG-PST", stock: 25, emoji: "⚙️", featured: true },
  { id: 16, name: "Hero HF Deluxe Clutch Plate Set", brand: "Hero", category: "Engine Parts", price: 540, desc: "Complete clutch plate assembly for Hero HF Deluxe. Smooth gear shifting.", partNo: "HRO-ENG-CLP", stock: 40, emoji: "🔩", featured: false },
  { id: 17, name: "Hero Passion Pro Speedometer Cable", brand: "Hero", category: "Electrical", price: 120, desc: "OEM speedometer cable for Hero Passion Pro & Passion X Pro models.", partNo: "HRO-ELC-SPC", stock: 88, emoji: "💡", featured: false },
  { id: 18, name: "Hero Glamour Fuel Tank", brand: "Hero", category: "Body Parts", price: 2800, desc: "Genuine fuel tank for Hero Glamour Fi 125cc. Available in red, blue, black.", partNo: "HRO-BDY-FTK", stock: 10, emoji: "🏍️", featured: false },

  // Royal Enfield
  { id: 19, name: "Royal Enfield Classic 350 Air Filter", brand: "Royal Enfield", category: "Engine Parts", price: 480, desc: "OEM foam air filter for RE Classic 350 UCE engine. Prevents dust damage.", partNo: "RE-ENG-AFI", stock: 55, emoji: "⚙️", featured: true },
  { id: 20, name: "Royal Enfield Bullet 500 Engine Oil 15W-50", brand: "Royal Enfield", category: "Oil & Lubricants", price: 680, desc: "Genuine RE 15W-50 engine oil for Bullet 500 & Thunderbird. 1L pack.", partNo: "RE-OIL-500", stock: 95, emoji: "🛢️", featured: false },
  { id: 21, name: "RE Meteor 350 Handlebar Grip Set", brand: "Royal Enfield", category: "Accessories", price: 290, desc: "Ergonomic rubber handlebar grips for Royal Enfield Meteor 350.", partNo: "RE-ACC-GRP", stock: 60, emoji: "🏎️", featured: false },

  // Yamaha
  { id: 22, name: "Yamaha FZ-S V3 Engine Oil 10W-40", brand: "Yamaha", category: "Oil & Lubricants", price: 420, desc: "Yamalube 4T fully synthetic 10W-40 engine oil. 1 litre for FZ-S & FZ25.", partNo: "YAM-OIL-FZS", stock: 110, emoji: "🛢️", featured: true },
  { id: 23, name: "Yamaha R15 V4 Front Brake Disc", brand: "Yamaha", category: "Brake Parts", price: 1680, desc: "Genuine floating front disc rotor for Yamaha R15 V4 & V3. 282mm diameter.", partNo: "YAM-BRK-R15", stock: 22, emoji: "🔴", featured: false },
  { id: 24, name: "Yamaha Fascino 125 Rear Tyre 90/90-12", brand: "Yamaha", category: "Tyres", price: 1120, desc: "MRF Nylogrip tubeless rear tyre for Yamaha Fascino 125 Fi and Ray ZR.", partNo: "YAM-TYR-FSN", stock: 28, emoji: "🔵", featured: false },

  // Universal / Helmets & Accessories
  { id: 25, name: "Steelbird SBH-11 Full Face Helmet", brand: "Universal", category: "Helmets", price: 1850, desc: "ISI certified full-face helmet. Aerodynamic design with anti-scratch visor. M/L/XL sizes.", partNo: "UNI-HLM-SB1", stock: 40, emoji: "⛑️", featured: true },
  { id: 26, name: "Vega Verve Open Face Helmet", brand: "Universal", category: "Helmets", price: 1250, desc: "ISI certified open face helmet for city rides. Comfortable inner padding.", partNo: "UNI-HLM-VEG", stock: 35, emoji: "⛑️", featured: false },
  { id: 27, name: "Two-Wheeler Wireless Mirror Blinker Light", brand: "Universal", category: "Electrical", price: 480, desc: "LED wireless turn signal for mirrors. Universal fit. IP67 waterproof.", partNo: "UNI-ELC-BLK", stock: 75, emoji: "💡", featured: false },
  { id: 28, name: "Chain Lube Spray 200ml", brand: "Universal", category: "Oil & Lubricants", price: 180, desc: "All-weather chain lubricant spray. Protects from rust and reduces wear.", partNo: "UNI-OIL-CLS", stock: 200, emoji: "🛢️", featured: false },
  { id: 29, name: "Multipurpose Motorcycle Tool Kit", brand: "Universal", category: "Accessories", price: 650, desc: "23-piece tool kit including spanners, screwdrivers, pliers. Fits all bikes.", partNo: "UNI-ACC-TKT", stock: 50, emoji: "🔧", featured: false },
  { id: 30, name: "Bike Cover Heavy Duty (M/L/XL)", brand: "Universal", category: "Accessories", price: 399, desc: "Waterproof 4-layer bike cover. UV protection. Fits all 100-200cc bikes.", partNo: "UNI-ACC-CVR", stock: 90, emoji: "🏍️", featured: false },
];

let products = JSON.parse(localStorage.getItem('bhagyoday_products')) || defaultProducts;
let nextId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
let isLoggedIn = false; // admin session — memory only, resets on page reload

// SECURITY: clear admin session if page is hidden for >15 min (shared device protection)
let _adminIdleTimer = null;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    _adminIdleTimer = setTimeout(() => {
      if (isLoggedIn) {
        isLoggedIn = false;
        closePanel();
        showToast('🔒 Admin session expired due to inactivity.', 'warning');
      }
    }, 15 * 60 * 1000); // 15 minutes
  } else {
    clearTimeout(_adminIdleTimer);
  }
});
let cart = JSON.parse(localStorage.getItem('bhagyoday_cart')) || [];

// ===== CART FUNCTIONS =====
function saveCart() {
  localStorage.setItem('bhagyoday_cart', JSON.stringify(cart));
}

function updateCartBadge() {
  const total = cart.reduce((sum, c) => sum + c.qty, 0);
  const badge = document.getElementById("cartCount");
  if (badge) {
    badge.textContent = total;
    badge.style.display = total > 0 ? 'flex' : 'none';
  }
}

function addToCart(id, qty = 1) {
  const p = products.find(x => x.id === id);
  if (!p || p.stock === 0) return;
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty = Math.min(existing.qty + qty, p.stock);
  } else {
    cart.push({ id: p.id, name: p.name, price: p.price, emoji: p.emoji, brand: p.brand, qty });
  }
  saveCart();
  updateCartBadge();
  renderFeatured();
  if (document.getElementById('products').classList.contains('active')) renderProducts();
  showCartToast(p.name);
}

function addToCartFromModal(id) {
  const qtyEl = document.getElementById(`detailQty-${id}`);
  const qty = qtyEl ? parseInt(qtyEl.textContent) || 1 : 1;
  addToCart(id, qty);
  closeProductModal();
}

function changeDetailQty(delta, id) {
  const p = products.find(x => x.id === id);
  const el = document.getElementById(`detailQty-${id}`);
  if (!el || !p) return;
  let val = parseInt(el.textContent) + delta;
  val = Math.max(1, Math.min(val, p.stock));
  el.textContent = val;
}

function showCartToast(name) {
  const toast = document.getElementById('cartToast');
  if (!toast) return;
  toast.querySelector('.toast-name').textContent = name.length > 30 ? name.substring(0,30)+'…' : name;
  toast.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

function openCart() {
  renderCartSidebar();
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
}

function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
}

function changeCartQty(id, delta) {
  const item = cart.find(c => c.id === id);
  const p = products.find(x => x.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(c => c.id !== id);
  } else if (p && item.qty > p.stock) {
    item.qty = p.stock;
  }
  saveCart();
  updateCartBadge();
  renderCartSidebar();
  renderFeatured();
  if (document.getElementById('products').classList.contains('active')) renderProducts();
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart();
  updateCartBadge();
  renderCartSidebar();
  renderFeatured();
  if (document.getElementById('products').classList.contains('active')) renderProducts();
}

function clearCart() {
  if (!confirm('Clear all items from cart?')) return;
  cart = [];
  saveCart();
  updateCartBadge();
  renderCartSidebar();
  renderFeatured();
  if (document.getElementById('products').classList.contains('active')) renderProducts();
}

function renderCartSidebar() {
  const body = document.getElementById('cartBody');
  const footer = document.getElementById('cartFooter');
  if (!body) return;
  if (cart.length === 0) {
    body.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <p>Your cart is empty</p>
        <small>Add products from the catalog</small>
      </div>`;
    footer.innerHTML = '';
    return;
  }
  const subtotal = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const itemCount = cart.reduce((sum, c) => sum + c.qty, 0);
  body.innerHTML = cart.map(c => `
    <div class="cart-item">
      <div class="cart-item-emoji">${c.emoji || '📦'}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${c.name}</div>
        <div class="cart-item-brand">${c.brand}</div>
        <div class="cart-item-price">₹${(c.price * c.qty).toLocaleString('en-IN')}</div>
      </div>
      <div class="cart-item-right">
        <button class="cart-remove" onclick="removeFromCart(${c.id})"><i class="fas fa-times"></i></button>
        <div class="cart-qty">
          <button onclick="changeCartQty(${c.id}, -1)">−</button>
          <span>${c.qty}</span>
          <button onclick="changeCartQty(${c.id}, 1)">+</button>
        </div>
      </div>
    </div>
  `).join('');

  footer.innerHTML = `
    <div class="cart-summary">
      <div class="cart-summary-row"><span>Items (${itemCount})</span><span>₹${subtotal.toLocaleString('en-IN')}</span></div>
      <div class="cart-summary-row"><span>Delivery</span><span style="color:var(--success)">Free</span></div>
      <div class="cart-summary-row total"><span>Total</span><span>₹${subtotal.toLocaleString('en-IN')}</span></div>
    </div>
    <button class="btn-primary" style="width:100%;margin-top:14px;justify-content:center;font-size:18px;" onclick="placeOrder()">
      <i class="fas fa-check-circle"></i> Place Order
    </button>
    <button class="btn-clear-cart" onclick="clearCart()"><i class="fas fa-trash"></i> Clear Cart</button>
  `;
}

// ===== PAYMENT FLOW =====
let selectedPayMethod = 'upi';

function placeOrder() {
  if (cart.length === 0) return;
  closeCart();
  openPaymentModal();
}

function openPaymentModal() {
  // Reset to step 1
  document.getElementById('payStep1').style.display = 'block';
  document.getElementById('payStep2').style.display = 'none';
  document.getElementById('payStep3').style.display = 'none';
  document.getElementById('payError').style.display = 'none';
  // Pre-fill if logged in
  if (currentCustomer) {
    setTimeout(() => {
      const nameEl = document.getElementById('payName');
      const phoneEl = document.getElementById('payPhone');
      if (nameEl && !nameEl.value) nameEl.value = currentCustomer.name;
      if (phoneEl && !phoneEl.value) phoneEl.value = currentCustomer.phone || '';
    }, 50);
  }

  // Fill summary strip
  const subtotal = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const itemCount = cart.reduce((sum, c) => sum + c.qty, 0);
  document.getElementById('paySummaryStrip').innerHTML = `
    <div class="pay-summary-items">${cart.map(c => `<span class="pay-summary-item">${c.emoji} ${c.name.length > 22 ? c.name.substring(0,22)+'…' : c.name} ×${c.qty}</span>`).join('')}</div>
    <div class="pay-summary-total"><span>${itemCount} item${itemCount>1?'s':''}</span><strong>₹${subtotal.toLocaleString('en-IN')}</strong></div>
  `;
  document.getElementById('payBtnAmount').textContent = '₹' + subtotal.toLocaleString('en-IN');

  // Show UPI by default
  selectPayMethodByName('upi');
  document.getElementById('paymentModal').classList.add('open');
}

function closePayment() {
  document.getElementById('paymentModal').classList.remove('open');
}

function selectPayMethod(el, method) {
  document.querySelectorAll('.pay-method').forEach(m => m.classList.remove('active'));
  el.classList.add('active');
  selectedPayMethod = method;
  document.getElementById('upiSection').style.display = method === 'upi' ? 'block' : 'none';
  document.getElementById('cardSection').style.display = method === 'card' ? 'block' : 'none';
  document.getElementById('codSection').style.display = method === 'cod' ? 'block' : 'none';
}

function selectPayMethodByName(method) {
  const el = document.querySelector(`.pay-method[data-method="${method}"]`);
  if (el) selectPayMethod(el, method);
}

function setUpiApp(app) {
  document.getElementById('upiId').placeholder = app === 'GPay' ? 'yourname@okicici' : app === 'PhonePe' ? 'yourname@ybl' : 'yourname@paytm';
  document.getElementById('upiId').focus();
}

function formatCardNum(el) {
  let v = el.value.replace(/\D/g, '').substring(0,16);
  el.value = v.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatExpiry(el) {
  let v = el.value.replace(/\D/g, '').substring(0,4);
  if (v.length >= 2) v = v.substring(0,2) + '/' + v.substring(2);
  el.value = v;
}

function validatePayment() {
  const name = document.getElementById('payName').value.trim();
  const phone = document.getElementById('payPhone').value.trim();
  const address = document.getElementById('payAddress').value.trim();
  if (!name) return 'Please enter your full name.';
  if (!phone || phone.replace(/\D/g,'').length < 10) return 'Please enter a valid 10-digit phone number.';
  if (!address) return 'Please enter your delivery address.';
  if (selectedPayMethod === 'upi') {
    const upi = document.getElementById('upiId').value.trim();
    if (!upi || !upi.includes('@')) return 'Please enter a valid UPI ID (e.g. name@upi).';
  }
  if (selectedPayMethod === 'card') {
    const num = document.getElementById('cardNum').value.replace(/\s/g,'');
    const exp = document.getElementById('cardExp').value;
    const cvv = document.getElementById('cardCvv').value;
    const cname = document.getElementById('cardName').value.trim();
    if (num.length < 16) return 'Please enter a valid 16-digit card number.';
    if (!exp.match(/^\d{2}\/\d{2}$/)) return 'Please enter expiry in MM/YY format.';
    if (cvv.length < 3) return 'Please enter a valid 3-digit CVV.';
    if (!cname) return 'Please enter the name on card.';
  }
  return null;
}

function processPayment() {
  const err = validatePayment();
  if (err) {
    const el = document.getElementById('payError');
    el.textContent = '⚠ ' + err;
    el.style.display = 'block';
    return;
  }
  document.getElementById('payError').style.display = 'none';
  document.getElementById('payStep1').style.display = 'none';
  document.getElementById('payStep2').style.display = 'block';

  // Simulate processing steps
  const msgs = ['Verifying your details…', 'Connecting to payment gateway…', 'Authorising transaction…', 'Confirming order…'];
  let step = 0;
  const fill = document.getElementById('payProgressFill');
  const msgEl = document.getElementById('payProcessingMsg');
  fill.style.width = '0%';

  const interval = setInterval(() => {
    step++;
    msgEl.textContent = msgs[Math.min(step, msgs.length-1)];
    fill.style.width = (step / 4 * 100) + '%';
    if (step >= 4) {
      clearInterval(interval);
      setTimeout(showSuccess, 500);
    }
  }, 700);
}

function showSuccess() {
  const name = document.getElementById('payName').value.trim();
  const phone = document.getElementById('payPhone').value.trim();
  const address = document.getElementById('payAddress').value.trim();
  const subtotal = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const itemCount = cart.reduce((sum, c) => sum + c.qty, 0);
  const orderId = 'BAP-' + Date.now().toString().slice(-8);
  const methodLabel = { upi: '📱 UPI', card: '💳 Card', cod: '💵 Cash on Delivery' }[selectedPayMethod];
  const cartSnapshot = cart.map(c => ({...c}));

  document.getElementById('payStep2').style.display = 'none';
  document.getElementById('payStep3').style.display = 'block';

  document.getElementById('payOrderCard').innerHTML = `
    <div class="order-row"><span>Order ID</span><strong>${orderId}</strong></div>
    <div class="order-row"><span>Customer</span><strong>${name}</strong></div>
    <div class="order-row"><span>Phone</span><strong>${phone}</strong></div>
    <div class="order-row"><span>Items</span><strong>${itemCount} item${itemCount>1?'s':''}</strong></div>
    <div class="order-row"><span>Payment</span><strong>${methodLabel}</strong></div>
    <div class="order-row"><span>Delivery</span><strong style="color:var(--success)">Free</strong></div>
    <div class="order-row total-row"><span>Total Paid</span><strong>₹${subtotal.toLocaleString('en-IN')}</strong></div>
    <div class="order-address"><i class="fas fa-map-marker-alt"></i> ${address}</div>
  `;

  // Save order to history (all orders, not just logged-in customers)
  {
    const order = {
      orderId,
      customerId: currentCustomer ? currentCustomer.id : 'GUEST',
      customerName: name, phone, address,
      date: new Date().toLocaleDateString('en-IN'),
      time: new Date().toLocaleTimeString('en-IN', {hour:'2-digit', minute:'2-digit'}),
      items: cartSnapshot.map(c => ({name: c.name, emoji: c.emoji || "📦", price: c.price, qty: c.qty})),
      total: subtotal, payMethod: methodLabel,
      paymentStatus: selectedPayMethod === 'cod' ? 'Pending (COD)' : 'Paid',
      status: selectedPayMethod === 'cod' ? 'Confirmed' : 'Processing'
    };
    orderHistory.push(order);
    saveOrders();
  }

  // Deduct stock for each purchased item
  cartSnapshot.forEach(c => {
    const p = products.find(x => x.id === c.id);
    if (p) {
      p.stock = Math.max(0, p.stock - c.qty);
    }
  });
  saveProducts();

  // Clear cart
  cart = [];
  saveCart();
  updateCartBadge();
  renderFeatured();
  if (document.getElementById('products').classList.contains('active')) renderProducts();
}

function finishOrder() {
  closePayment();
  showSection('home');
}

// ===== SAVE TO LOCALSTORAGE =====
function saveProducts() {
  localStorage.setItem('bhagyoday_products', JSON.stringify(products));
}

// ===== SECTION NAVIGATION =====
function showSection(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const active = document.querySelector(`.nav-link[onclick*="${id}"]`);
  if (active) active.classList.add('active');
  window.scrollTo(0, 0);
  if (id === 'products') renderProducts();
  if (id === 'brands') updateBrandCounts();
}

function toggleMobileMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

// ===== CATEGORY / BRAND FILTER SHORTCUTS =====
function filterByCategory(cat) {
  showSection('products');
  document.getElementById('categoryFilter').value = cat;
  document.getElementById('brandFilter').value = '';
  document.getElementById('searchInput').value = '';
  renderProducts();
}

function filterByBrand(brand) {
  showSection('products');
  document.getElementById('brandFilter').value = brand;
  document.getElementById('categoryFilter').value = '';
  document.getElementById('searchInput').value = '';
  renderProducts();
}

function resetFilters() {
  document.getElementById('searchInput').value = '';
  document.getElementById('brandFilter').value = '';
  if(document.getElementById('modelFilter')) document.getElementById('modelFilter').innerHTML='<option value="">All Models</option>';
  document.getElementById('categoryFilter').value = '';
  renderProducts();
}

// ===== PRODUCT CARD RENDER =====
function getProductBg(category) {
  const bgs = {
    'Oil & Lubricants': 'linear-gradient(135deg,#1a1000,#2a1f00)',
    'Brake Parts': 'linear-gradient(135deg,#1a0000,#2a0f0f)',
    'Tyres': 'linear-gradient(135deg,#0a0a1a,#0f0f28)',
    'Engine Parts': 'linear-gradient(135deg,#0f1a10,#0f2015)',
    'Helmets': 'linear-gradient(135deg,#1a0a1a,#200f20)',
    'Electrical': 'linear-gradient(135deg,#0a1220,#0f1a30)',
    'Body Parts': 'linear-gradient(135deg,#1a1015,#20151a)',
    'Accessories': 'linear-gradient(135deg,#1a1510,#201a0f)',
  };
  return bgs[category] || 'linear-gradient(135deg,#1c1c30,#222240)';
}

function createProductCard(p) {
  const inCart = cart.find(c => c.id === p.id);
  const outOfStock = p.stock === 0;
  return `
    <div class="product-card" onclick="openProductModal(${p.id})">
      <div class="product-img" style="background:${getProductBg(p.category)}">
        <span>${p.emoji || '📦'}</span>
        ${outOfStock ? '<div class="out-of-stock-badge">Out of Stock</div>' : ''}
      </div>
      <div class="product-body">
        <div class="product-badges">
          <span class="badge badge-brand">${p.brand}</span>
          <span class="badge badge-cat">${p.category}</span>
        </div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc.substring(0, 70)}${p.desc.length > 70 ? '…' : ''}</div>
        <div class="product-footer">
          <div class="product-price">₹${p.price.toLocaleString('en-IN')}</div>
          <div style="display:flex;gap:6px;">
            <button class="btn-detail" onclick="event.stopPropagation();openProductModal(${p.id})">Details</button>
            <button class="btn-cart-add ${inCart ? 'in-cart' : ''} ${outOfStock ? 'disabled' : ''}"
              onclick="event.stopPropagation();${outOfStock ? '' : `addToCart(${p.id})`}"
              ${outOfStock ? 'disabled' : ''}>
              ${inCart ? '<i class="fas fa-check"></i>' : '<i class="fas fa-cart-plus"></i>'}
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ===== RENDER FEATURED PRODUCTS =====
function renderFeatured() {
  const featured = products.filter(p => p.featured).slice(0, 6);
  const grid = document.getElementById('featuredGrid');
  if (featured.length === 0) {
    grid.innerHTML = '<p style="color:var(--text-muted);padding:20px">No featured products yet.</p>';
    return;
  }
  grid.innerHTML = featured.map(createProductCard).join('');
}

// ===== RENDER ALL PRODUCTS =====
function renderProducts() {
  const search = (document.getElementById('searchInput')?.value || '').toLowerCase();
  const brand = document.getElementById('brandFilter')?.value || '';
  const category = document.getElementById('categoryFilter')?.value || '';

  const model = document.getElementById('modelFilter')?.value || '';
  let filtered = products.filter(p => {
    const matchSearch = !search || p.name.toLowerCase().includes(search) || p.desc.toLowerCase().includes(search) || p.brand.toLowerCase().includes(search) || p.category.toLowerCase().includes(search) || (p.partNo && p.partNo.toLowerCase().includes(search)) || (p.models && p.models.some(m => m.toLowerCase().includes(search)));
    const matchBrand = !brand || p.brand === brand;
    const matchCat = !category || p.category === category;
    const matchModel = !model || (p.models && p.models.includes(model));
    return matchSearch && matchBrand && matchCat && matchModel;
  });

  const grid = document.getElementById('productsGrid');
  const noResults = document.getElementById('noResults');
  if (filtered.length === 0) {
    grid.innerHTML = '';
    noResults.style.display = 'block';
  } else {
    noResults.style.display = 'none';
    grid.innerHTML = filtered.map(createProductCard).join('');
  }
}

// ===== BRAND COUNTS =====
function updateBrandCounts() {
  const brands = ['Honda', 'TVS', 'Bajaj', 'Hero', 'Royal Enfield', 'Yamaha'];
  brands.forEach(b => {
    const cnt = products.filter(p => p.brand === b).length;
    const el = document.getElementById(`cnt-${b}`);
    if (el) el.textContent = `${cnt} Product${cnt !== 1 ? 's' : ''}`;
  });
}

// ===== PRODUCT DETAIL MODAL =====
function openProductModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  document.getElementById('productModalContent').innerHTML = `
    <div class="product-detail-header" style="background:${getProductBg(p.category)};border-radius:12px;margin-bottom:20px;">
      ${p.emoji || '📦'}
    </div>
    <div class="product-detail-body">
      <div class="product-badges" style="margin-bottom:10px">
        <span class="badge badge-brand">${p.brand}</span>
        <span class="badge badge-cat">${p.category}</span>
      </div>
      <h2>${p.name}</h2>
      <div class="detail-price">₹${p.price.toLocaleString('en-IN')}</div>
      <p>${p.desc}</p>
      <div class="detail-meta">
        <div class="detail-meta-item">
          <label>Part Number</label>
          <span>${p.partNo || 'N/A'}</span>
        </div>
        <div class="detail-meta-item">
          <label>Stock</label>
          <span style="color:${p.stock > 0 ? 'var(--success)' : '#e74c3c'}">${p.stock > 0 ? `${p.stock} units` : 'Out of Stock'}</span>
        </div>
        <div class="detail-meta-item">
          <label>Brand</label>
          <span>${p.brand}</span>
        </div>
        <div class="detail-meta-item">
          <label>Category</label>
          <span>${p.category}</span>
        </div>
      </div>
      ${p.stock > 0 ? `
      <div class="detail-cart-row">
        <div class="qty-control">
          <button onclick="changeDetailQty(-1, ${p.id})">−</button>
          <span id="detailQty-${p.id}">${cart.find(c=>c.id===p.id)?.qty || 1}</span>
          <button onclick="changeDetailQty(1, ${p.id})">+</button>
        </div>
        <button class="btn-primary" style="flex:1" onclick="addToCartFromModal(${p.id})">
          <i class="fas fa-shopping-cart"></i> Add to Cart
        </button>
      </div>` : `<div class="out-of-stock-msg"><i class="fas fa-ban"></i> This product is currently out of stock.</div>`}
    </div>
  `;
  document.getElementById('productModal').classList.add('open');
}

function closeProductModal() {
  document.getElementById('productModal').classList.remove('open');
}

// ===== ADMIN LOGIN =====
function openAdminPanel() {
  document.getElementById('adminLoginModal').classList.add('open');
}

function closeAdminPanel() {
  document.getElementById('adminLoginModal').classList.remove('open');
  document.getElementById('loginError').style.display = 'none';
}

function loginAdmin() {
  const user = document.getElementById('adminUser').value.trim();
  const pass = document.getElementById('adminPass').value.trim();
  if (user === 'admin' && pass === 'bhagyoday123') {
    closeAdminPanel();
    isLoggedIn = true;
    openPanel();
  } else {
    document.getElementById('loginError').style.display = 'block';
  }
}

function openPanel() {
  renderAdminList();
  document.getElementById('adminPanelModal').classList.add('open');
}

function closePanel() {
  document.getElementById('adminPanelModal').classList.remove('open');
  // Reset admin session on close so re-opening requires login again
  isLoggedIn = false;
}

// ===== ADMIN TABS =====
function switchTab(tab, el) {
  document.querySelectorAll('.admin-tabs .tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  document.getElementById(`tab${tab.charAt(0).toUpperCase() + tab.slice(1)}`).classList.add('active');
  if (el) el.classList.add('active');
  if (tab === 'add') { populateAdminDropdowns(); }
  if (tab === 'manage') renderAdminList();
  if (tab === 'brands') renderAdminBrands();
  if (tab === 'categories') renderAdminCategories();
  if (tab === 'orders') renderAdminOrders();
  if (tab === 'payments') renderAdminPayments();
}

// ===== ADD PRODUCT =====
function addProduct() {
  const name = document.getElementById('pName').value.trim();
  const price = parseFloat(document.getElementById('pPrice').value);
  const brand = document.getElementById('pBrand').value;
  const category = document.getElementById('pCategory').value;
  const desc = document.getElementById('pDesc').value.trim();
  const partNo = document.getElementById('pPartNo').value.trim();
  const stock = parseInt(document.getElementById('pStock').value) || 0;

  if (!name || !price || !brand || !category) {
    alert('Please fill in all required fields (Name, Price, Brand, Category).');
    return;
  }

  const emojiMap = {
    'Oil & Lubricants': '🛢️', 'Brake Parts': '🔴', 'Tyres': '🔵',
    'Engine Parts': '⚙️', 'Helmets': '⛑️', 'Electrical': '💡',
    'Body Parts': '🏍️', 'Accessories': '🔧',
  };

  const newProduct = {
    id: nextId++,
    name, price, brand, category,
    desc: desc || `${name} for ${brand} two-wheelers.`,
    partNo: partNo || `${brand.substring(0,3).toUpperCase()}-${category.substring(0,3).toUpperCase()}-${String(nextId).padStart(3,'0')}`,
    stock,
    emoji: emojiMap[category] || '📦',
    featured: false,
  };

  products.unshift(newProduct);
  saveProducts();
  renderFeatured();
  updateBrandCounts();

  // Clear form
  ['pName','pPrice','pDesc','pPartNo','pStock'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('pBrand').value = '';
  document.getElementById('pCategory').value = '';

  const succ = document.getElementById('addSuccess');
  succ.style.display = 'block';
  setTimeout(() => succ.style.display = 'none', 3000);
}

// ===== ADMIN MANAGE LIST =====
function renderAdminList() {
  const list = document.getElementById('adminProductList');
  if (products.length === 0) {
    list.innerHTML = '<p style="color:var(--text-muted);padding:20px;text-align:center;">No products found.</p>';
    return;
  }
  list.innerHTML = `
    <div style="margin-bottom:14px;padding:10px 14px;background:rgba(245,166,35,0.07);border:1px solid rgba(245,166,35,0.2);border-radius:10px;font-size:13px;color:var(--accent);">
      <i class="fas fa-info-circle"></i> Click <b>Edit</b> on any product to update its Part Number or Stock.
    </div>
  ` + products.map(p => `
    <div class="admin-product-item" id="item-${p.id}">
      <div class="admin-prod-icon">${p.emoji || '📦'}</div>
      <div class="admin-prod-info">
        <strong>${p.name}</strong>
        <small>${p.brand} • ${p.category} • ₹${p.price.toLocaleString('en-IN')}</small>
        <div class="admin-prod-fields" id="view-${p.id}">
          <span class="field-pill"><i class="fas fa-barcode"></i> ${p.partNo || 'No Part No.'}</span>
          <span class="field-pill ${p.stock === 0 ? 'out' : p.stock < 10 ? 'low' : ''}">
            <i class="fas fa-cubes"></i> Stock: ${p.stock}
          </span>
        </div>
        <div class="admin-edit-fields" id="edit-${p.id}" style="display:none;">
          <div class="edit-row">
            <label>Part Number</label>
            <input type="text" id="ep-${p.id}" value="${p.partNo || ''}" placeholder="e.g. HND-OIL-001"/>
          </div>
          <div class="edit-row">
            <label>Stock Qty</label>
            <input type="number" id="es-${p.id}" value="${p.stock}" min="0" placeholder="0"/>
          </div>
          <div class="edit-actions">
            <button class="btn-save" onclick="saveEdit(${p.id})"><i class="fas fa-check"></i> Save</button>
            <button class="btn-cancel-edit" onclick="cancelEdit(${p.id})"><i class="fas fa-times"></i> Cancel</button>
          </div>
        </div>
      </div>
      <div class="admin-item-btns">
        <button class="btn-edit" id="editbtn-${p.id}" onclick="startEdit(${p.id})"><i class="fas fa-pen"></i> Edit</button>
        <button class="btn-delete" onclick="deleteProduct(${p.id})"><i class="fas fa-trash"></i></button>
      </div>
    </div>
  `).join('');
}

function startEdit(id) {
  document.getElementById(`view-${id}`).style.display = 'none';
  document.getElementById(`edit-${id}`).style.display = 'block';
  document.getElementById(`editbtn-${id}`).style.display = 'none';
}

function cancelEdit(id) {
  document.getElementById(`view-${id}`).style.display = 'flex';
  document.getElementById(`edit-${id}`).style.display = 'none';
  document.getElementById(`editbtn-${id}`).style.display = 'flex';
}

function saveEdit(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  p.partNo = document.getElementById(`ep-${id}`).value.trim();
  p.stock = parseInt(document.getElementById(`es-${id}`).value) || 0;
  saveProducts();
  renderAdminList();
  const item = document.getElementById(`item-${id}`);
  if (item) {
    item.style.borderColor = 'var(--success)';
    setTimeout(() => { if(item) item.style.borderColor = ''; }, 1500);
  }
}

function deleteProduct(id) {
  if (!confirm('Are you sure you want to delete this product?')) return;
  products = products.filter(p => p.id !== id);
  saveProducts();
  renderAdminList();
  renderFeatured();
  if (document.getElementById('products').classList.contains('active')) renderProducts();
  updateBrandCounts();
}

// ===== CLOSE MODALS ON OVERLAY CLICK =====
document.getElementById('adminLoginModal').addEventListener('click', function(e) {
  if (e.target === this) closeAdminPanel();
});
document.getElementById('adminPanelModal').addEventListener('click', function(e) {
  if (e.target === this) closePanel();
});
document.getElementById('productModal').addEventListener('click', function(e) {
  if (e.target === this) closeProductModal();
});
document.getElementById('paymentModal').addEventListener('click', function(e) {
  if (e.target === this) closePayment();
});

// ===== KEYBOARD CLOSE =====
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeAdminPanel();
    closePanel();
    closeProductModal();
  }
});

// ===== GLOBAL TOAST UTILITY =====
function showToast(msg, type='success') {
  const el = document.getElementById('cartToast');
  if (!el) return;
  el.innerHTML = `<i class="fas ${type==='success'?'fa-check-circle':type==='warning'?'fa-exclamation-triangle':'fa-info-circle'}"></i><span>${msg}</span>`;
  el.style.borderColor = type==='success'?'rgba(39,174,96,0.4)':type==='warning'?'rgba(245,166,35,0.4)':'rgba(52,152,219,0.4)';
  el.style.background  = type==='success'?'#1e2e1e':type==='warning'?'#2e2a1e':'#1e252e';
  el.style.color       = type==='success'?'var(--success)':type==='warning'?'var(--accent)':'#3498db';
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 3500);
}

// ===== INIT =====
function init() {
  renderFeatured();
  updateBrandCounts();
}

init();

// ===== CUSTOMER AUTH =====
// SECURITY: session lives in memory only — never auto-restored from storage.
// On every page load the user must log in again. Only the accounts list
// (no passwords in plain text) and orders are stored; the active session is NOT.
let currentCustomer = null;   // always starts null — must log in each visit
let customers = JSON.parse(localStorage.getItem('bhagyoday_customers')) || [];
let orderHistory = JSON.parse(localStorage.getItem('bhagyoday_orders')) || [];

// Remove any leftover session key from older versions
localStorage.removeItem('bhagyoday_customer');

function saveCustomers() {
  // Store only safe fields — never store raw passwords in a real app.
  // Here we store a hashed version for demo purposes.
  localStorage.setItem('bhagyoday_customers', JSON.stringify(
    customers.map(c => ({...c, password: hashPassword(c.password)}))
  ));
}
function saveOrders()   { localStorage.setItem('bhagyoday_orders', JSON.stringify(orderHistory)); }
function saveCurrentCustomer() { /* no-op: session is memory-only */ }

// Simple hash for demo (in production use bcrypt/server-side auth)
function hashPassword(pw) {
  if (!pw || pw.startsWith('__hashed__')) return pw;
  let hash = 0;
  for (let i = 0; i < pw.length; i++) {
    hash = ((hash << 5) - hash) + pw.charCodeAt(i);
    hash |= 0;
  }
  return '__hashed__' + Math.abs(hash).toString(36) + pw.length;
}
function checkPassword(inputPw, storedPw) {
  if (storedPw && storedPw.startsWith('__hashed__')) {
    return hashPassword(inputPw) === storedPw;
  }
  return inputPw === storedPw; // legacy plain-text fallback
}

// ---- Header button update ----
function updateCustomerHeader() {
  const div = document.getElementById('customerHeaderBtn');
  if (!div) return;
  if (currentCustomer) {
    const initials = currentCustomer.name.split(' ').map(w => w[0]).join('').substring(0,2).toUpperCase();
    div.innerHTML = `<button class="customer-avatar-btn" onclick="openMyAccount()">
      <span class="avatar-initials">${initials}</span>
      <span class="avatar-name">${currentCustomer.name.split(' ')[0]}</span>
    </button>`;
  } else {
    div.innerHTML = `<button class="customer-login-btn" onclick="openCustomerLogin()">
      <i class="fas fa-user-circle"></i> <span>Login</span>
    </button>`;
  }
}

// ---- Login Modal ----
function openCustomerLogin() {
  if (currentCustomer) { openMyAccount(); return; }
  showLogin();
  document.getElementById('customerLoginModal').classList.add('open');
}
function closeCustomerLogin() {
  document.getElementById('customerLoginModal').classList.remove('open');
  document.getElementById('clError').style.display = 'none';
}
function showLogin() {
  document.getElementById('clStep1').style.display = 'block';
  document.getElementById('clStep2').style.display = 'none';
}
function showRegister() {
  document.getElementById('clStep1').style.display = 'none';
  document.getElementById('clStep2').style.display = 'block';
}

function customerLogin() {
  const email = document.getElementById('clEmail').value.trim().toLowerCase();
  const pass  = document.getElementById('clPassword').value;
  const errEl = document.getElementById('clError');
  if (!email || !pass) { errEl.textContent = 'Please fill in all fields.'; errEl.style.display = 'block'; return; }
  const found = customers.find(c => c.email === email && checkPassword(pass, c.password));
  if (!found) { errEl.textContent = 'Invalid email or password. Try again or register.'; errEl.style.display = 'block'; return; }
  // Store only safe copy in memory — no password in session
  currentCustomer = { ...found, password: undefined };
  // Do NOT call saveCurrentCustomer() — session is memory-only
  closeCustomerLogin();
  updateCustomerHeader();
  openMyAccount();
}

function customerRegister() {
  const name = document.getElementById('regName').value.trim();
  const phone = document.getElementById('regPhone').value.trim();
  const email = document.getElementById('regEmail').value.trim().toLowerCase();
  const pass = document.getElementById('regPassword').value;
  const errEl = document.getElementById('regError');
  if (!name || !phone || !email || !pass) { errEl.textContent = 'Please fill in all fields.'; errEl.style.display = 'block'; return; }
  if (pass.length < 6) { errEl.textContent = 'Password must be at least 6 characters.'; errEl.style.display = 'block'; return; }
  if (customers.find(c => c.email === email)) { errEl.textContent = 'This email is already registered. Please sign in.'; errEl.style.display = 'block'; return; }
  const newCustomer = { id: 'C' + Date.now(), name, phone, email, password: hashPassword(pass), joinedDate: new Date().toLocaleDateString('en-IN') };
  customers.push(newCustomer);
  saveCustomers();
  currentCustomer = { ...newCustomer, password: undefined }; // session has no password
  // Do NOT call saveCurrentCustomer() — session is memory-only
  closeCustomerLogin();
  updateCustomerHeader();
  openMyAccount();
}

function loginWithGoogle() {
  // Simulate Google login (real integration needs Firebase/Google OAuth)
  const googleName  = 'Google User';
  const googleEmail = 'googleuser@gmail.com';
  let found = customers.find(c => c.email === googleEmail);
  if (!found) {
    found = { id: 'G' + Date.now(), name: googleName, phone: '', email: googleEmail, password: '', joinedDate: new Date().toLocaleDateString('en-IN'), isGoogle: true };
    customers.push(found);
    saveCustomers();
  }
  currentCustomer = { ...found, password: undefined }; // session-only, no password
  closeCustomerLogin();
  updateCustomerHeader();
  openMyAccount();
}

function logoutCustomer() {
  if (!confirm('Are you sure you want to log out?')) return;
  currentCustomer = null;
  localStorage.removeItem('bhagyoday_customer'); // clean up any legacy key
  // Clear cart on logout so next user cannot see it
  cart = [];
  saveCart();
  updateCartBadge();
  updateCustomerHeader();
  closeMyAccount();
  showSection('home');
  showToast('🔒 Logged out successfully. Your data is private.', 'success');
}

// ---- My Account Modal ----
function openMyAccount() {
  if (!currentCustomer) { openCustomerLogin(); return; }
  document.getElementById('accountAvatar').textContent = currentCustomer.isGoogle ? '🔵' : currentCustomer.name.split(' ').map(w=>w[0]).join('').substring(0,2).toUpperCase();
  if (!currentCustomer.isGoogle) {
    document.getElementById('accountAvatar').textContent = '';
    document.getElementById('accountAvatar').style.background = 'var(--gradient)';
    document.getElementById('accountAvatar').style.color = 'white';
    document.getElementById('accountAvatar').style.fontSize = '22px';
    document.getElementById('accountAvatar').textContent = currentCustomer.name.split(' ').map(w=>w[0]).join('').substring(0,2).toUpperCase();
  }
  document.getElementById('accountName').textContent = currentCustomer.name;
  document.getElementById('accountEmail').textContent = currentCustomer.email;
  renderOrdersTab();
  renderPaymentsTab();
  renderProfileTab();
  document.getElementById('myAccountModal').classList.add('open');
}
function closeMyAccount() { document.getElementById('myAccountModal').classList.remove('open'); }

function switchAccountTab(tab, btn) {
  document.querySelectorAll('.account-tab-content').forEach(t => t.style.display = 'none');
  document.querySelectorAll('.account-tabs .tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('accountTab' + tab.charAt(0).toUpperCase() + tab.slice(1)).style.display = 'block';
  btn.classList.add('active');
}

// ---- Orders Tab ----
function renderOrdersTab() {
  const myOrders = orderHistory.filter(o => o.customerId === currentCustomer.id).reverse();
  const el = document.getElementById('accountTabOrders');
  if (myOrders.length === 0) {
    el.innerHTML = `<div class="history-empty"><div style="font-size:48px;">📦</div><p>No orders yet</p><small>Your purchased products will appear here</small><button class="btn-primary" style="margin-top:16px" onclick="closeMyAccount();showSection('products')">Shop Now</button></div>`;
    return;
  }
  el.innerHTML = myOrders.map(o => `
    <div class="history-card">
      <div class="history-card-header">
        <div>
          <div class="history-order-id">${o.orderId}</div>
          <div class="history-date"><i class="fas fa-calendar-alt"></i> ${o.date}</div>
        </div>
        <span class="history-status ${o.status === 'Delivered' ? 'delivered' : o.status === 'Processing' ? 'processing' : 'confirmed'}">${o.status}</span>
      </div>
      <div class="history-items">
        ${o.items.map(i => `<div class="history-item"><span>${i.emoji} ${i.name}</span><span>×${i.qty} — ₹${(i.price*i.qty).toLocaleString('en-IN')}</span></div>`).join('')}
      </div>
      <div class="history-footer">
        <span><i class="fas fa-map-marker-alt"></i> ${o.address.length > 40 ? o.address.substring(0,40)+'…' : o.address}</span>
        <strong>Total: ₹${o.total.toLocaleString('en-IN')}</strong>
      </div>
    </div>
  `).join('');
}

// ---- Payments Tab ----
function renderPaymentsTab() {
  const myOrders = orderHistory.filter(o => o.customerId === currentCustomer.id).reverse();
  const el = document.getElementById('accountTabPayments');
  if (myOrders.length === 0) {
    el.innerHTML = `<div class="history-empty"><div style="font-size:48px;">💳</div><p>No payments yet</p><small>Your payment history will appear here</small></div>`;
    return;
  }
  el.innerHTML = `
    <div class="payment-stats">
      <div class="pay-stat-card"><div class="pay-stat-num">₹${myOrders.reduce((s,o)=>s+o.total,0).toLocaleString('en-IN')}</div><div class="pay-stat-label">Total Spent</div></div>
      <div class="pay-stat-card"><div class="pay-stat-num">${myOrders.length}</div><div class="pay-stat-label">Orders</div></div>
      <div class="pay-stat-card"><div class="pay-stat-num">₹${Math.round(myOrders.reduce((s,o)=>s+o.total,0)/myOrders.length).toLocaleString('en-IN')}</div><div class="pay-stat-label">Avg. Order</div></div>
    </div>
  ` + myOrders.map(o => `
    <div class="history-card">
      <div class="history-card-header">
        <div>
          <div class="history-order-id">${o.orderId}</div>
          <div class="history-date"><i class="fas fa-calendar-alt"></i> ${o.date} &nbsp;•&nbsp; <i class="fas fa-clock"></i> ${o.time}</div>
        </div>
        <span class="pay-status-chip ${o.paymentStatus === 'Paid' ? 'paid' : 'pending'}">${o.paymentStatus === 'Paid' ? '✅ Paid' : '⏳ ' + o.paymentStatus}</span>
      </div>
      <div class="pay-breakdown">
        <div class="pay-break-row"><span>Payment Method</span><strong>${o.payMethod}</strong></div>
        <div class="pay-break-row"><span>Paid To</span><strong>Bhagyoday Auto Parts</strong></div>
        <div class="pay-break-row"><span>Items (${o.items.reduce((s,i)=>s+i.qty,0)})</span><strong>₹${o.total.toLocaleString('en-IN')}</strong></div>
        <div class="pay-break-row"><span>Delivery</span><strong style="color:var(--success)">Free</strong></div>
        <div class="pay-break-row total"><span>Amount</span><strong>₹${o.total.toLocaleString('en-IN')}</strong></div>
      </div>
    </div>
  `).join('');
}

// ---- Profile Tab ----
function renderProfileTab() {
  const el = document.getElementById('accountTabProfile');
  el.innerHTML = `
    <div class="profile-card">
      <div class="profile-field"><label>Full Name</label><input type="text" id="profName" value="${currentCustomer.name}"/></div>
      <div class="profile-field"><label>Email</label><input type="email" id="profEmail" value="${currentCustomer.email}" ${currentCustomer.isGoogle ? 'readonly' : ''}/></div>
      <div class="profile-field"><label>Phone</label><input type="tel" id="profPhone" value="${currentCustomer.phone || ''}"/></div>
      <div class="profile-field"><label>Member Since</label><input type="text" value="${currentCustomer.joinedDate}" readonly/></div>
      ${currentCustomer.isGoogle ? '<p style="font-size:13px;color:var(--text-muted);margin-bottom:12px;"><i class="fab fa-google"></i> Signed in with Google</p>' : ''}
      <button class="btn-primary" style="width:100%;justify-content:center;" onclick="saveProfile()"><i class="fas fa-save"></i> Save Changes</button>
    </div>
  `;
}

function saveProfile() {
  currentCustomer.name = document.getElementById('profName').value.trim() || currentCustomer.name;
  currentCustomer.phone = document.getElementById('profPhone').value.trim();
  if (!currentCustomer.isGoogle) currentCustomer.email = document.getElementById('profEmail').value.trim() || currentCustomer.email;
  const idx = customers.findIndex(c => c.id === currentCustomer.id);
  if (idx >= 0) customers[idx] = currentCustomer;
  saveCustomers();
  saveCurrentCustomer();
  updateCustomerHeader();
  document.getElementById('accountName').textContent = currentCustomer.name;
  document.getElementById('accountEmail').textContent = currentCustomer.email;
  alert('✅ Profile updated successfully!');
}

// ---- Pre-fill payment form with customer data ----
function prefillPaymentForm() {
  if (currentCustomer) {
    const nameEl = document.getElementById('payName');
    const phoneEl = document.getElementById('payPhone');
    if (nameEl && !nameEl.value) nameEl.value = currentCustomer.name;
    if (phoneEl && !phoneEl.value) phoneEl.value = currentCustomer.phone || '';
  }
}

// Close modals on overlay click
document.getElementById('customerLoginModal').addEventListener('click', function(e) { if (e.target===this) closeCustomerLogin(); });
document.getElementById('myAccountModal').addEventListener('click', function(e) { if (e.target===this) closeMyAccount(); });

// Init customer header
updateCustomerHeader();

// ===== ADMIN ORDERS TAB =====
function renderAdminOrders() {
  const el = document.getElementById('adminOrdersList');
  const orders = [...orderHistory].reverse();

  if (orders.length === 0) {
    el.innerHTML = `<div class="admin-empty-state"><i class="fas fa-box-open"></i><p>No orders yet</p><small>Orders will appear here after customers make purchases.</small></div>`;
    return;
  }

  // Stats bar
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const pendingOrders = orders.filter(o => o.status === 'Confirmed').length;
  const codPending = orders.filter(o => o.paymentStatus === 'Pending (COD)').length;

  el.innerHTML = `
    <div class="admin-stats-bar">
      <div class="admin-stat"><div class="admin-stat-num">${totalOrders}</div><div class="admin-stat-label">Total Orders</div></div>
      <div class="admin-stat highlight"><div class="admin-stat-num">₹${totalRevenue.toLocaleString('en-IN')}</div><div class="admin-stat-label">Revenue</div></div>
      <div class="admin-stat"><div class="admin-stat-num">${pendingOrders}</div><div class="admin-stat-label">Processing</div></div>
      <div class="admin-stat warn"><div class="admin-stat-num">${codPending}</div><div class="admin-stat-label">COD Pending</div></div>
    </div>
    <div class="admin-orders-filter">
      <button class="ao-filter-btn active" onclick="filterAdminOrders('all', this)">All</button>
      <button class="ao-filter-btn" onclick="filterAdminOrders('Confirmed', this)">Confirmed</button>
      <button class="ao-filter-btn" onclick="filterAdminOrders('Processing', this)">Processing</button>
      <button class="ao-filter-btn" onclick="filterAdminOrders('Delivered', this)">Delivered</button>
    </div>
    <div id="adminOrdersBody">` + renderAdminOrderCards(orders) + `</div>
  `;
}

function filterAdminOrders(status, btn) {
  document.querySelectorAll('.ao-filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const filtered = status === 'all' ? [...orderHistory].reverse() : [...orderHistory].reverse().filter(o => o.status === status);
  document.getElementById('adminOrdersBody').innerHTML = renderAdminOrderCards(filtered);
}

function renderAdminOrderCards(orders) {
  if (orders.length === 0) return `<div class="admin-empty-state" style="padding:30px"><i class="fas fa-inbox"></i><p>No orders in this category</p></div>`;
  return orders.map(o => `
    <div class="admin-order-card" id="aoc-${o.orderId}">
      <div class="aoc-header">
        <div>
          <div class="aoc-id">${o.orderId}</div>
          <div class="aoc-date"><i class="fas fa-calendar"></i> ${o.date} &nbsp;${o.time}</div>
        </div>
        <div class="aoc-badges">
          <span class="history-status ${o.status === 'Delivered' ? 'delivered' : o.status === 'Processing' ? 'processing' : 'confirmed'}">${o.status}</span>
          <span class="pay-status-chip ${o.paymentStatus === 'Paid' ? 'paid' : 'pending'} small">${o.paymentStatus}</span>
        </div>
      </div>
      <div class="aoc-customer">
        <i class="fas fa-user"></i> <strong>${o.customerName}</strong> &nbsp;|&nbsp;
        <i class="fas fa-phone"></i> ${o.phone || 'N/A'} &nbsp;|&nbsp;
        <i class="fas fa-map-marker-alt"></i> ${(o.address || '').length > 45 ? (o.address || '').substring(0, 45)+'…' : (o.address || '')}
      </div>
      <div class="aoc-items">
        ${o.items.map(i => `<span class="aoc-item">${i.emoji} ${i.name} ×${i.qty}</span>`).join('')}
      </div>
      <div class="aoc-footer">
        <div class="aoc-method"><i class="fas fa-wallet"></i> ${o.payMethod}</div>
        <div class="aoc-total">₹${o.total.toLocaleString('en-IN')}</div>
        <select class="aoc-status-select" onchange="updateOrderStatus('${o.orderId}', this.value)">
          <option value="Confirmed" ${o.status==='Confirmed'?'selected':''}>Confirmed</option>
          <option value="Processing" ${o.status==='Processing'?'selected':''}>Processing</option>
          <option value="Shipped" ${o.status==='Shipped'?'selected':''}>Shipped</option>
          <option value="Delivered" ${o.status==='Delivered'?'selected':''}>Delivered</option>
          <option value="Cancelled" ${o.status==='Cancelled'?'selected':''}>Cancelled</option>
        </select>
      </div>
    </div>
  `).join('');
}

function updateOrderStatus(orderId, newStatus) {
  const order = orderHistory.find(o => o.orderId === orderId);
  if (!order) return;
  order.status = newStatus;
  if (newStatus === 'Delivered' && order.paymentStatus === 'Pending (COD)') {
    order.paymentStatus = 'Paid';
  }
  saveOrders();
  // Flash green
  const card = document.getElementById(`aoc-${orderId}`);
  if (card) { card.style.borderColor = 'var(--success)'; setTimeout(() => card.style.borderColor = '', 1500); }
}

// ===== ADMIN PAYMENTS TAB =====
function renderAdminPayments() {
  const el = document.getElementById('adminPaymentsList');
  const orders = [...orderHistory].reverse();

  if (orders.length === 0) {
    el.innerHTML = `<div class="admin-empty-state"><i class="fas fa-credit-card"></i><p>No payments yet</p><small>Payment records will appear here after orders are placed.</small></div>`;
    return;
  }

  const paid = orders.filter(o => o.paymentStatus === 'Paid');
  const pending = orders.filter(o => o.paymentStatus !== 'Paid');
  const totalPaid = paid.reduce((s, o) => s + o.total, 0);
  const totalPending = pending.reduce((s, o) => s + o.total, 0);

  el.innerHTML = `
    <div class="admin-stats-bar">
      <div class="admin-stat highlight"><div class="admin-stat-num">₹${totalPaid.toLocaleString('en-IN')}</div><div class="admin-stat-label">✅ Received</div></div>
      <div class="admin-stat warn"><div class="admin-stat-num">₹${totalPending.toLocaleString('en-IN')}</div><div class="admin-stat-label">⏳ Pending</div></div>
      <div class="admin-stat"><div class="admin-stat-num">${paid.length}</div><div class="admin-stat-label">Paid Orders</div></div>
      <div class="admin-stat"><div class="admin-stat-num">${pending.length}</div><div class="admin-stat-label">Pending Orders</div></div>
    </div>

    <div class="admin-pay-section-title"><i class="fas fa-check-circle" style="color:var(--success)"></i> Completed Payments (${paid.length})</div>
    ${paid.length === 0 ? '<p style="color:var(--text-muted);padding:12px 0;font-size:14px;">No completed payments yet.</p>' :
      paid.map(o => renderAdminPaymentRow(o)).join('')
    }

    <div class="admin-pay-section-title" style="margin-top:24px;"><i class="fas fa-clock" style="color:var(--accent)"></i> Pending Payments (${pending.length})</div>
    ${pending.length === 0 ? '<p style="color:var(--text-muted);padding:12px 0;font-size:14px;">No pending payments.</p>' :
      pending.map(o => renderAdminPaymentRow(o)).join('')
    }
  `;
}

function renderAdminPaymentRow(o) {
  return `
    <div class="admin-pay-row" id="apr-${o.orderId}">
      <div class="apr-left">
        <div class="apr-order-id">${o.orderId}</div>
        <div class="apr-customer"><i class="fas fa-user"></i> ${o.customerName} &nbsp; <i class="fas fa-phone"></i> ${o.phone || 'N/A'}</div>
        <div class="apr-date"><i class="fas fa-calendar"></i> ${o.date} ${o.time} &nbsp;|&nbsp; <i class="fas fa-wallet"></i> ${o.payMethod}</div>
      </div>
      <div class="apr-right">
        <div class="apr-amount">₹${o.total.toLocaleString('en-IN')}</div>
        <span class="pay-status-chip ${o.paymentStatus === 'Paid' ? 'paid' : 'pending'}">${o.paymentStatus === 'Paid' ? '✅ Paid' : '⏳ ' + o.paymentStatus}</span>
        ${o.paymentStatus !== 'Paid' ? `<button class="btn-mark-paid" onclick="markPaymentPaid('${o.orderId}')"><i class="fas fa-check"></i> Mark Paid</button>` : ''}
      </div>
    </div>
  `;
}

function markPaymentPaid(orderId) {
  const order = orderHistory.find(o => o.orderId === orderId);
  if (!order) return;
  order.paymentStatus = 'Paid';
  if (order.status === 'Confirmed') order.status = 'Processing';
  saveOrders();
  renderAdminPayments();
}

// ===== PWA SERVICE WORKER REGISTRATION =====
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

// ===== PWA INSTALL BANNER =====
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredPrompt = e;
  const banner = document.getElementById('pwaInstallBanner');
  if (banner) banner.style.display = 'flex';
});

document.addEventListener('DOMContentLoaded', () => {
  const installBtn = document.getElementById('pwaInstallBtn');
  if (installBtn) {
    installBtn.addEventListener('click', async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') dismissPWA();
      deferredPrompt = null;
    });
  }
});

window.addEventListener('appinstalled', () => { dismissPWA(); });

function dismissPWA() {
  const banner = document.getElementById('pwaInstallBanner');
  if (banner) banner.style.display = 'none';
}

// ===== MOBILE BOTTOM NAV =====
function mbnNav(section) {
  showSection(section);
  document.querySelectorAll('.mbn-btn').forEach(b => b.classList.remove('active'));
  const btn = document.getElementById('mbn-' + section);
  if (btn) btn.classList.add('active');
}

function mbnAccount() {
  if (currentCustomer) openMyAccount();
  else openCustomerLogin();
}

// Sync bottom nav badge with cart
const _origUpdateCartBadge = updateCartBadge;
updateCartBadge = function() {
  _origUpdateCartBadge();
  const total = cart.reduce((s, c) => s + c.qty, 0);
  const mbnBadge = document.getElementById('mbnCartBadge');
  if (mbnBadge) {
    mbnBadge.textContent = total;
    mbnBadge.style.display = total > 0 ? 'flex' : 'none';
  }
};

// Sync bottom nav active state with showSection
const _origShowSection = showSection;
showSection = function(id) {
  _origShowSection(id);
  document.querySelectorAll('.mbn-btn').forEach(b => b.classList.remove('active'));
  const btn = document.getElementById('mbn-' + id);
  if (btn) btn.classList.add('active');
};

// ===== BRANDS & CATEGORIES DATA =====
const defaultBrands = [
  { id: 'b1', name: 'Honda',         models: 'Activa, Shine, Unicorn, CB Series',   color: '#cc0000', initial: 'H',  gradient: 'linear-gradient(135deg,#cc0000,#880000)' },
  { id: 'b2', name: 'TVS',           models: 'Apache, Jupiter, Star City, Ntorq',   color: '#003087', initial: 'T',  gradient: 'linear-gradient(135deg,#003087,#001a4d)' },
  { id: 'b3', name: 'Bajaj',         models: 'Pulsar, Platina, CT100, Avenger',      color: '#004080', initial: 'B',  gradient: 'linear-gradient(135deg,#004080,#002855)' },
  { id: 'b4', name: 'Hero',          models: 'Splendor, HF Deluxe, Passion, Glamour',color: '#d4001a', initial: 'H2', gradient: 'linear-gradient(135deg,#d4001a,#8a0011)' },
  { id: 'b5', name: 'Royal Enfield', models: 'Bullet, Classic, Meteor, Himalayan',  color: '#2c2c2c', initial: 'RE', gradient: 'linear-gradient(135deg,#2c2c2c,#111)' },
  { id: 'b6', name: 'Yamaha',        models: 'FZ, R15, MT-15, Fascino',             color: '#003087', initial: 'Y',  gradient: 'linear-gradient(135deg,#003087,#001233)' },
  { id: 'b7', name: 'Universal',     models: 'All brands compatible',               color: '#555',    initial: 'U',  gradient: 'linear-gradient(135deg,#555,#333)' },
];

const defaultCategories = [
  { id: 'c1', name: 'Oil & Lubricants', icon: 'fas fa-oil-can',      color: '#f5a623' },
  { id: 'c2', name: 'Brake Parts',      icon: 'fas fa-circle-stop',  color: '#e63312' },
  { id: 'c3', name: 'Tyres',            icon: 'fas fa-circle-dot',   color: '#3498db' },
  { id: 'c4', name: 'Engine Parts',     icon: 'fas fa-gears',        color: '#27ae60' },
  { id: 'c5', name: 'Helmets',          icon: 'fas fa-hard-hat',     color: '#9b59b6' },
  { id: 'c6', name: 'Electrical',       icon: 'fas fa-bolt',         color: '#f1c40f' },
  { id: 'c7', name: 'Body Parts',       icon: 'fas fa-wrench',       color: '#e67e22' },
  { id: 'c8', name: 'Accessories',      icon: 'fas fa-star',         color: '#1abc9c' },
];

let brands     = JSON.parse(localStorage.getItem('bhagyoday_brands'))     || defaultBrands;
let categories = JSON.parse(localStorage.getItem('bhagyoday_categories')) || defaultCategories;

function saveBrands()     { localStorage.setItem('bhagyoday_brands',     JSON.stringify(brands)); }
function saveCategories() { localStorage.setItem('bhagyoday_categories', JSON.stringify(categories)); }

// ===== POPULATE ALL DYNAMIC DROPDOWNS & UI =====
function populateAll() {
  populateAdminDropdowns();
  populateFilterDropdowns();
  populateCategoryStrip();
  populateBrandsPage();
  updateBrandCounts();
}

function populateAdminDropdowns() {
  const brandSel    = document.getElementById('pBrand');
  const categorySel = document.getElementById('pCategory');
  if (brandSel) {
    const cur = brandSel.value;
    brandSel.innerHTML = '<option value="">Select Brand</option>' +
      brands.map(b => `<option value="${b.name}" ${cur===b.name?'selected':''}>${b.name}</option>`).join('');
  }
  if (categorySel) {
    const cur = categorySel.value;
    categorySel.innerHTML = '<option value="">Select Category</option>' +
      categories.map(c => `<option value="${c.name}" ${cur===c.name?'selected':''}>${c.name}</option>`).join('');
  }
}

function populateFilterDropdowns() {
  const bf = document.getElementById('brandFilter');
  const cf = document.getElementById('categoryFilter');
  if (bf) bf.innerHTML = '<option value="">All Brands</option>' +
    brands.map(b => `<option value="${b.name}">${b.name}</option>`).join('');
  if (cf) cf.innerHTML = '<option value="">All Categories</option>' +
    categories.map(c => `<option value="${c.name}">${c.name}</option>`).join('');
}

function populateCategoryStrip() {
  const grid = document.querySelector('.cat-grid');
  if (!grid) return;
  grid.innerHTML = categories.map(c => `
    <div class="cat-card" onclick="filterByCategory('${c.name}')">
      <div class="cat-icon" style="background:${c.color}22;color:${c.color}"><i class="${c.icon}"></i></div>
      <span>${c.name}</span>
    </div>
  `).join('');
}

function populateBrandsPage() {
  const grid = document.querySelector('.brands-grid');
  if (!grid) return;
  grid.innerHTML = brands.map(b => `
    <div class="brand-card" onclick="filterByBrand('${b.name}')">
      <div class="brand-logo" style="background:${b.gradient}">${b.initial}</div>
      <h3>${b.name}</h3>
      <p>${b.models}</p>
      <span class="brand-count" id="cnt-${b.name.replace(/ /g,'-')}">0 Products</span>
    </div>
  `).join('');
  updateBrandCounts();
}

// Override updateBrandCounts to use dynamic brands
updateBrandCounts = function() {
  brands.forEach(b => {
    const cnt = products.filter(p => p.brand === b.name).length;
    const el = document.getElementById(`cnt-${b.name.replace(/ /g,'-')}`);
    if (el) el.textContent = `${cnt} Product${cnt !== 1 ? 's' : ''}`;
  });
};

// ===== ADMIN BRANDS TAB =====
function renderAdminBrands() {
  const el = document.getElementById('adminBrandsList');
  el.innerHTML = `
    <!-- Add brand form -->
    <div class="admin-add-box" id="addBrandBox">
      <div class="aab-title"><i class="fas fa-plus-circle"></i> Add New Brand</div>
      <div class="form-row">
        <div class="form-group">
          <label>Brand Name *</label>
          <input type="text" id="newBrandName" placeholder="e.g. KTM"/>
        </div>
        <div class="form-group">
          <label>Initial / Short Code *</label>
          <input type="text" id="newBrandInitial" placeholder="e.g. KTM" maxlength="3"/>
        </div>
      </div>
      <div class="form-group">
        <label>Popular Models</label>
        <input type="text" id="newBrandModels" placeholder="e.g. Duke 200, RC 390, Adventure"/>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Brand Color</label>
          <div class="color-row">
            <input type="color" id="newBrandColor" value="#e63312" style="width:48px;height:40px;border:none;background:none;cursor:pointer;border-radius:8px;"/>
            <span class="color-presets">
              <span onclick="setBrandColor('#e63312')" style="background:#e63312"></span>
              <span onclick="setBrandColor('#003087')" style="background:#003087"></span>
              <span onclick="setBrandColor('#27ae60')" style="background:#27ae60"></span>
              <span onclick="setBrandColor('#f5a623')" style="background:#f5a623"></span>
              <span onclick="setBrandColor('#9b59b6')" style="background:#9b59b6"></span>
              <span onclick="setBrandColor('#1abc9c')" style="background:#1abc9c"></span>
              <span onclick="setBrandColor('#e67e22')" style="background:#e67e22"></span>
              <span onclick="setBrandColor('#2c2c2c')" style="background:#2c2c2c"></span>
            </span>
          </div>
        </div>
      </div>
      <p id="brandAddError" style="color:#e74c3c;font-size:13px;display:none;margin-bottom:8px;"></p>
      <button class="btn-primary" style="width:100%;justify-content:center;" onclick="addBrand()">
        <i class="fas fa-plus"></i> Add Brand
      </button>
      <p id="brandAddSuccess" style="color:var(--success);text-align:center;font-weight:600;display:none;margin-top:8px;">✓ Brand added!</p>
    </div>

    <!-- Existing brands list -->
    <div class="aab-title" style="margin-top:20px;"><i class="fas fa-list"></i> All Brands (${brands.length})</div>
    <div id="brandCardsGrid" class="brand-mgmt-grid">
      ${renderBrandCards()}
    </div>
  `;
}

function renderBrandCards() {
  return brands.map(b => {
    const count = products.filter(p => p.brand === b.name).length;
    return `
    <div class="brand-mgmt-card" id="bmcard-${b.id}">
      <div class="bmc-logo" style="background:${b.gradient || b.color}">${b.initial}</div>
      <div class="bmc-info">
        <div class="bmc-name">${b.name}</div>
        <div class="bmc-models">${b.models}</div>
        <span class="bmc-count">${count} product${count!==1?'s':''}</span>
      </div>
      <div class="bmc-actions">
        <button class="btn-edit" onclick="editBrand('${b.id}')"><i class="fas fa-pen"></i></button>
        <button class="btn-delete" onclick="deleteBrand('${b.id}')" ${count>0?'title="Has products — still delete?"':''}><i class="fas fa-trash"></i></button>
      </div>
    </div>`;
  }).join('');
}

function setBrandColor(hex) {
  document.getElementById('newBrandColor').value = hex;
}

function addBrand() {
  const name    = document.getElementById('newBrandName').value.trim();
  const initial = document.getElementById('newBrandInitial').value.trim().toUpperCase();
  const models  = document.getElementById('newBrandModels').value.trim() || 'Various models';
  const color   = document.getElementById('newBrandColor').value;
  const errEl   = document.getElementById('brandAddError');
  const succEl  = document.getElementById('brandAddSuccess');

  if (!name)    { errEl.textContent='Brand name is required.'; errEl.style.display='block'; return; }
  if (!initial) { errEl.textContent='Short code is required.'; errEl.style.display='block'; return; }
  if (brands.find(b => b.name.toLowerCase() === name.toLowerCase())) {
    errEl.textContent='This brand already exists.'; errEl.style.display='block'; return;
  }
  errEl.style.display = 'none';

  const newBrand = {
    id: 'b' + Date.now(),
    name, initial, models, color,
    gradient: `linear-gradient(135deg, ${color}, ${darkenColor(color)})`
  };
  brands.push(newBrand);
  saveBrands();
  populateAll();

  // Clear form
  document.getElementById('newBrandName').value = '';
  document.getElementById('newBrandInitial').value = '';
  document.getElementById('newBrandModels').value = '';
  document.getElementById('newBrandColor').value = '#e63312';

  succEl.style.display = 'block';
  setTimeout(() => { succEl.style.display='none'; }, 2500);

  // Refresh the cards grid
  const grid = document.getElementById('brandCardsGrid');
  if (grid) grid.innerHTML = renderBrandCards();
  document.querySelector('#adminBrandsList .aab-title:last-of-type').textContent = '';
  renderAdminBrands();
}

function deleteBrand(id) {
  const b = brands.find(x => x.id === id);
  if (!b) return;
  const count = products.filter(p => p.brand === b.name).length;
  const msg = count > 0
    ? `"${b.name}" has ${count} product(s). Deleting the brand will NOT delete those products. Continue?`
    : `Delete brand "${b.name}"?`;
  if (!confirm(msg)) return;
  brands = brands.filter(x => x.id !== id);
  saveBrands();
  populateAll();
  renderAdminBrands();
}

function editBrand(id) {
  const b = brands.find(x => x.id === id);
  if (!b) return;
  const card = document.getElementById(`bmcard-${id}`);
  if (!card) return;
  card.innerHTML = `
    <div style="flex:1;">
      <div class="form-row" style="margin-bottom:8px;">
        <div class="form-group" style="margin-bottom:0">
          <input type="text" id="eb-name-${id}" value="${b.name}" placeholder="Brand name"/>
        </div>
        <div class="form-group" style="margin-bottom:0">
          <input type="text" id="eb-init-${id}" value="${b.initial}" placeholder="Code" maxlength="3"/>
        </div>
      </div>
      <div class="form-group" style="margin-bottom:8px;">
        <input type="text" id="eb-models-${id}" value="${b.models}" placeholder="Models"/>
      </div>
      <input type="color" id="eb-color-${id}" value="${b.color}" style="width:40px;height:32px;border:none;background:none;cursor:pointer;border-radius:6px;"/>
    </div>
    <div class="bmc-actions">
      <button class="btn-save" onclick="saveBrandEdit('${id}')"><i class="fas fa-check"></i></button>
      <button class="btn-cancel-edit" onclick="renderAdminBrands()"><i class="fas fa-times"></i></button>
    </div>
  `;
  card.style.alignItems = 'flex-start';
}

function saveBrandEdit(id) {
  const b = brands.find(x => x.id === id);
  if (!b) return;
  b.name    = document.getElementById(`eb-name-${id}`).value.trim()  || b.name;
  b.initial = document.getElementById(`eb-init-${id}`).value.trim().toUpperCase() || b.initial;
  b.models  = document.getElementById(`eb-models-${id}`).value.trim() || b.models;
  b.color   = document.getElementById(`eb-color-${id}`).value;
  b.gradient = `linear-gradient(135deg, ${b.color}, ${darkenColor(b.color)})`;
  saveBrands();
  populateAll();
  renderAdminBrands();
}

// ===== ADMIN CATEGORIES TAB =====
function renderAdminCategories() {
  const el = document.getElementById('adminCategoriesList');
  const iconOptions = [
    'fas fa-oil-can','fas fa-circle-stop','fas fa-circle-dot','fas fa-gears',
    'fas fa-hard-hat','fas fa-bolt','fas fa-wrench','fas fa-star','fas fa-cog',
    'fas fa-tools','fas fa-shield-alt','fas fa-tachometer-alt','fas fa-fire',
    'fas fa-spray-can','fas fa-box','fas fa-motorcycle'
  ];

  el.innerHTML = `
    <!-- Add category form -->
    <div class="admin-add-box" id="addCategoryBox">
      <div class="aab-title"><i class="fas fa-plus-circle"></i> Add New Category</div>
      <div class="form-row">
        <div class="form-group">
          <label>Category Name *</label>
          <input type="text" id="newCatName" placeholder="e.g. Suspension Parts"/>
        </div>
        <div class="form-group">
          <label>Icon</label>
          <select id="newCatIcon">
            ${iconOptions.map(ic => `<option value="${ic}">${ic.replace('fas fa-','').replace(/-/g,' ')}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="form-group">
        <label>Color</label>
        <div class="color-row">
          <input type="color" id="newCatColor" value="#e63312" style="width:48px;height:40px;border:none;background:none;cursor:pointer;border-radius:8px;"/>
          <span class="color-presets">
            <span onclick="setCatColor('#e63312')" style="background:#e63312"></span>
            <span onclick="setCatColor('#f5a623')" style="background:#f5a623"></span>
            <span onclick="setCatColor('#27ae60')" style="background:#27ae60"></span>
            <span onclick="setCatColor('#3498db')" style="background:#3498db"></span>
            <span onclick="setCatColor('#9b59b6')" style="background:#9b59b6"></span>
            <span onclick="setCatColor('#1abc9c')" style="background:#1abc9c"></span>
            <span onclick="setCatColor('#e67e22')" style="background:#e67e22"></span>
            <span onclick="setCatColor('#f1c40f')" style="background:#f1c40f"></span>
          </span>
        </div>
      </div>
      <p id="catAddError" style="color:#e74c3c;font-size:13px;display:none;margin-bottom:8px;"></p>
      <button class="btn-primary" style="width:100%;justify-content:center;" onclick="addCategory()">
        <i class="fas fa-plus"></i> Add Category
      </button>
      <p id="catAddSuccess" style="color:var(--success);text-align:center;font-weight:600;display:none;margin-top:8px;">✓ Category added!</p>
    </div>

    <!-- Existing categories -->
    <div class="aab-title" style="margin-top:20px;"><i class="fas fa-list"></i> All Categories (${categories.length})</div>
    <div id="catCardsGrid" class="cat-mgmt-grid">
      ${renderCategoryCards()}
    </div>
  `;
}

function renderCategoryCards() {
  return categories.map(c => {
    const count = products.filter(p => p.category === c.name).length;
    return `
    <div class="cat-mgmt-card" id="cmcard-${c.id}">
      <div class="cmc-icon" style="background:${c.color}22;color:${c.color}"><i class="${c.icon}"></i></div>
      <div class="cmc-info">
        <div class="cmc-name">${c.name}</div>
        <span class="bmc-count">${count} product${count!==1?'s':''}</span>
      </div>
      <div class="bmc-actions">
        <button class="btn-edit" onclick="editCategory('${c.id}')"><i class="fas fa-pen"></i></button>
        <button class="btn-delete" onclick="deleteCategory('${c.id}')"><i class="fas fa-trash"></i></button>
      </div>
    </div>`;
  }).join('');
}

function setCatColor(hex) { document.getElementById('newCatColor').value = hex; }

function addCategory() {
  const name  = document.getElementById('newCatName').value.trim();
  const icon  = document.getElementById('newCatIcon').value;
  const color = document.getElementById('newCatColor').value;
  const errEl = document.getElementById('catAddError');
  const succEl= document.getElementById('catAddSuccess');

  if (!name) { errEl.textContent='Category name is required.'; errEl.style.display='block'; return; }
  if (categories.find(c => c.name.toLowerCase() === name.toLowerCase())) {
    errEl.textContent='This category already exists.'; errEl.style.display='block'; return;
  }
  errEl.style.display = 'none';

  const newCat = { id: 'c' + Date.now(), name, icon, color };
  categories.push(newCat);
  saveCategories();
  populateAll();

  document.getElementById('newCatName').value = '';
  document.getElementById('newCatColor').value = '#e63312';

  succEl.style.display = 'block';
  setTimeout(() => { succEl.style.display='none'; }, 2500);
  renderAdminCategories();
}

function deleteCategory(id) {
  const c = categories.find(x => x.id === id);
  if (!c) return;
  const count = products.filter(p => p.category === c.name).length;
  const msg = count > 0
    ? `"${c.name}" has ${count} product(s). Deleting the category will NOT delete those products. Continue?`
    : `Delete category "${c.name}"?`;
  if (!confirm(msg)) return;
  categories = categories.filter(x => x.id !== id);
  saveCategories();
  populateAll();
  renderAdminCategories();
}

function editCategory(id) {
  const c = categories.find(x => x.id === id);
  if (!c) return;
  const card = document.getElementById(`cmcard-${id}`);
  if (!card) return;
  const iconOptions = ['fas fa-oil-can','fas fa-circle-stop','fas fa-circle-dot','fas fa-gears','fas fa-hard-hat','fas fa-bolt','fas fa-wrench','fas fa-star','fas fa-cog','fas fa-tools','fas fa-shield-alt','fas fa-tachometer-alt','fas fa-fire','fas fa-spray-can','fas fa-box','fas fa-motorcycle'];
  card.innerHTML = `
    <div style="flex:1;">
      <div class="form-row" style="margin-bottom:8px;">
        <div class="form-group" style="margin-bottom:0">
          <input type="text" id="ec-name-${id}" value="${c.name}" placeholder="Category name"/>
        </div>
        <div class="form-group" style="margin-bottom:0">
          <select id="ec-icon-${id}">${iconOptions.map(ic=>`<option value="${ic}" ${ic===c.icon?'selected':''}>${ic.replace('fas fa-','').replace(/-/g,' ')}</option>`).join('')}</select>
        </div>
      </div>
      <input type="color" id="ec-color-${id}" value="${c.color}" style="width:40px;height:32px;border:none;background:none;cursor:pointer;border-radius:6px;"/>
    </div>
    <div class="bmc-actions">
      <button class="btn-save" onclick="saveCategoryEdit('${id}')"><i class="fas fa-check"></i></button>
      <button class="btn-cancel-edit" onclick="renderAdminCategories()"><i class="fas fa-times"></i></button>
    </div>
  `;
  card.style.alignItems = 'flex-start';
}

function saveCategoryEdit(id) {
  const c = categories.find(x => x.id === id);
  if (!c) return;
  c.name  = document.getElementById(`ec-name-${id}`).value.trim()  || c.name;
  c.icon  = document.getElementById(`ec-icon-${id}`).value;
  c.color = document.getElementById(`ec-color-${id}`).value;
  saveCategories();
  populateAll();
  renderAdminCategories();
}

// ===== UTILITY: darken a hex color =====
function darkenColor(hex) {
  hex = hex.replace('#','');
  const r = Math.max(0, parseInt(hex.substr(0,2),16) - 60);
  const g = Math.max(0, parseInt(hex.substr(2,2),16) - 60);
  const b = Math.max(0, parseInt(hex.substr(4,2),16) - 60);
  return '#' + [r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('');
}

// ===== RUN populateAll on startup =====
populateAll();

// ===== VEHICLE MODEL DATA =====
const vehicleModels = {
  'Honda':         ['Activa 3G','Activa 4G','Activa 5G','Activa 6G','Activa 125','CB Shine','CB Shine SP','CB Unicorn','CB Unicorn 160','CB Hornet 160R','CB200X','CB300R','CB300F','CB350','CB350RS','CB500F','CBR650R','Dio','Grazia','PCX160','X-Blade','SP125','Livo','Dream Yuga','Dream Neo','Navi'],
  'TVS':           ['Apache RTR 160','Apache RTR 160 4V','Apache RTR 180','Apache RTR 200 4V','Apache RR 310','Jupiter','Jupiter Classic','Jupiter 125','Ntorq 125','Star City+','Radeon','Sport','Victor','XL100','Ronin','Raider 125','iQube','Zest 110','Scooty Pep+','Scooty Zest'],
  'Bajaj':         ['Pulsar 125','Pulsar 150','Pulsar 150 Twin Disc','Pulsar 180','Pulsar 180F','Pulsar 200 NS','Pulsar 220F','Pulsar N160','Pulsar N250','Pulsar F250','Pulsar RS200','Dominar 250','Dominar 400','Avenger Street 160','Avenger Street 220','Avenger Cruise 220','CT100','CT110','CT110X','Platina 100','Platina 110','Chetak','Discover 110','Discover 125'],
  'Hero':          ['Splendor Plus','Splendor+','Splendor iSmart','HF Deluxe','HF 100','Passion Pro','Passion X Pro','Glamour','Glamour 125','Xtreme 125R','Xtreme 160R','Xtreme 200S','Xtreme 200R','Destini 125','Maestro Edge 110','Maestro Edge 125','Xoom 110','Pleasure+','Pleasure+ 110','Super Splendor','Achiever 150','Ignitor'],
  'Royal Enfield': ['Bullet 350','Bullet 500','Classic 350','Classic 500','Meteor 350','Thunderbird 350','Thunderbird 500','Himalayan','Himalayan 450','Scram 411','Hunter 350','Super Meteor 650','Interceptor 650','Continental GT 650','Guerrilla 450'],
  'Yamaha':        ['FZ-S V3','FZ25','FZS25','MT-15 V2','R15 V4','R15M','R15S','FZ-X','Aerox 155','Fascino 125','Ray ZR 125','Ray ZR Street Rally','SZ-RR','Saluto 125','Cygnus Ray-ZR','Vmax','YZF R3','MT-03'],
  'Universal':     ['All Models'],
};

function populateModelFilter() {
  const brand = document.getElementById('brandFilter')?.value || '';
  const sel = document.getElementById('modelFilter');
  if (!sel) return;
  sel.innerHTML = '<option value="">All Models</option>';
  const models = brand && vehicleModels[brand] ? vehicleModels[brand] : [];
  models.forEach(m => {
    const opt = document.createElement('option');
    opt.value = opt.textContent = m;
    sel.appendChild(opt);
  });
}

// Also add model filter to add-product form
function addModelFieldToForm() {
  const pBrand = document.getElementById('pBrand');
  if (!pBrand) return;
  // Already added?
  if (document.getElementById('pModels')) return;
  const div = document.createElement('div');
  div.className = 'form-group';
  div.id = 'pModelsWrapper';
  div.innerHTML = `<label>Compatible Models</label><div id="pModelsCheckboxes" style="display:flex;flex-wrap:wrap;gap:6px;max-height:120px;overflow-y:auto;padding:8px;background:var(--dark);border:1px solid var(--border);border-radius:10px;"></div><small style="color:var(--text-muted);font-size:12px;margin-top:4px;display:block;">Select all models this product fits</small>`;
  pBrand.closest('.form-row').after(div);
}

function refreshModelCheckboxes() {
  const brand = document.getElementById('pBrand')?.value;
  const box = document.getElementById('pModelsCheckboxes');
  if (!box) return;
  const models = brand && vehicleModels[brand] ? vehicleModels[brand] : [];
  box.innerHTML = models.length === 0
    ? '<span style="color:var(--text-muted);font-size:13px;">Select a brand first</span>'
    : models.map(m => `<label style="display:flex;align-items:center;gap:5px;font-size:12px;color:var(--text);background:rgba(255,255,255,0.04);padding:4px 8px;border-radius:6px;cursor:pointer;white-space:nowrap;"><input type="checkbox" value="${m}" style="accent-color:var(--primary);"/> ${m}</label>`).join('');
}

// Hook into pBrand onchange
document.addEventListener('DOMContentLoaded', () => {
  const pBrand = document.getElementById('pBrand');
  if (pBrand) {
    pBrand.addEventListener('change', () => {
      addModelFieldToForm();
      refreshModelCheckboxes();
    });
  }
});

// Override addProduct entirely to include models
addProduct = function() {
  const name     = document.getElementById('pName').value.trim();
  const price    = parseFloat(document.getElementById('pPrice').value);
  const brand    = document.getElementById('pBrand').value;
  const category = document.getElementById('pCategory').value;
  const desc     = document.getElementById('pDesc').value.trim();
  const partNo   = document.getElementById('pPartNo').value.trim();
  const stock    = parseInt(document.getElementById('pStock').value) || 0;
  const models   = Array.from(document.querySelectorAll('#pModelsCheckboxes input[type=checkbox]:checked')).map(cb => cb.value);

  if (!name || !price || !brand || !category) {
    alert('Please fill in all required fields (Name, Price, Brand, Category).');
    return;
  }

  const emojiMap = {
    'Oil & Lubricants':'🛢️','Brake Parts':'🔴','Tyres':'🔵',
    'Engine Parts':'⚙️','Helmets':'⛑️','Electrical':'💡',
    'Body Parts':'🏍️','Accessories':'🔧',
  };

  const newProduct = {
    id: nextId++,
    name, price, brand, category,
    desc: desc || `${name} for ${brand} two-wheelers.`,
    partNo: partNo || `${brand.substring(0,3).toUpperCase()}-${category.substring(0,3).toUpperCase()}-${String(nextId).padStart(3,'0')}`,
    stock, models,
    emoji: emojiMap[category] || '📦',
    featured: false,
  };

  products.unshift(newProduct);
  saveProducts();
  renderFeatured();
  updateBrandCounts();

  ['pName','pPrice','pDesc','pPartNo','pStock'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('pBrand').value = '';
  document.getElementById('pCategory').value = '';
  if (document.getElementById('pModelsCheckboxes')) document.getElementById('pModelsCheckboxes').innerHTML = '<span style="color:var(--text-muted);font-size:13px;">Select a brand first</span>';

  const succ = document.getElementById('addSuccess');
  succ.style.display = 'block';
  setTimeout(() => succ.style.display = 'none', 3000);
};

// ===== EXPANDED PRODUCT CATALOGUE =====
const extraProducts = [
  // ---- HONDA ACTIVA RANGE ----
  {id:201,name:'Honda Activa 6G Front Suspension Fork Set',brand:'Honda',category:'Body Parts',price:1850,desc:'OEM front fork assembly for Activa 6G. Absorbs road shocks smoothly.',partNo:'HND-BDY-A6G-FK',stock:18,emoji:'🏍️',models:['Activa 6G'],featured:false},
  {id:202,name:'Honda Activa 125 CVT Belt',brand:'Honda',category:'Engine Parts',price:420,desc:'Genuine CVT drive belt for Honda Activa 125 Fi BS6. Replace every 30,000 km.',partNo:'HND-ENG-A125-CVT',stock:35,emoji:'⚙️',models:['Activa 125'],featured:false},
  {id:203,name:'Honda Activa 5G Rear Shock Absorber',brand:'Honda',category:'Body Parts',price:980,desc:'OEM rear suspension for Activa 5G. Improved ride comfort.',partNo:'HND-BDY-A5G-RSA',stock:22,emoji:'🏍️',models:['Activa 5G','Activa 4G'],featured:false},
  {id:204,name:'Honda Dio Front Disc Brake Pad',brand:'Honda',category:'Brake Parts',price:280,desc:'Sintered disc brake pads for Honda Dio 110 BS6. High friction coefficient.',partNo:'HND-BRK-DIO-FDP',stock:55,emoji:'🔴',models:['Dio'],featured:false},
  {id:205,name:'Honda Grazia 125 Air Filter',brand:'Honda',category:'Engine Parts',price:210,desc:'OEM air filter for Honda Grazia 125 Fi. Protects engine from dust.',partNo:'HND-ENG-GRZ-AF',stock:40,emoji:'⚙️',models:['Grazia'],featured:false},
  {id:206,name:'Honda CB350 Engine Oil 10W-30 1L',brand:'Honda',category:'Oil & Lubricants',price:520,desc:'Honda Genuine oil for CB350 & CB350RS. Specially formulated for big singles.',partNo:'HND-OIL-CB350',stock:60,emoji:'🛢️',models:['CB350','CB350RS'],featured:false},
  {id:207,name:'Honda CB Unicorn 160 Chain Kit',brand:'Honda',category:'Engine Parts',price:780,desc:'OEM chain & sprocket kit for CB Unicorn 160. O-ring chain, 428 pitch.',partNo:'HND-ENG-U160-CHK',stock:28,emoji:'⛓️',models:['CB Unicorn 160'],featured:false},
  {id:208,name:'Honda Hornet 160R Exhaust Pipe',brand:'Honda',category:'Body Parts',price:2200,desc:'Genuine stainless steel exhaust for CB Hornet 160R. BS6 compatible.',partNo:'HND-BDY-H160-EXH',stock:12,emoji:'🏍️',models:['CB Hornet 160R'],featured:false},
  {id:209,name:'Honda SP125 Spark Plug (Iridium)',brand:'Honda',category:'Engine Parts',price:180,desc:'NGK Iridium spark plug for Honda SP125. 30,000 km long life.',partNo:'HND-ENG-SP125-SPK',stock:90,emoji:'⚡',models:['SP125','Livo','CB Shine'],featured:false},
  {id:210,name:'Honda CB500F Rear Tyre 160/60-17',brand:'Honda',category:'Tyres',price:3800,desc:'MRF Nylogrip rear tyre for CB500F. Tubeless, all-weather grip.',partNo:'HND-TYR-CB500F-R',stock:10,emoji:'🔵',models:['CB500F'],featured:false},

  // ---- TVS RANGE ----
  {id:211,name:'TVS Apache RTR 200 4V Oil Filter',brand:'TVS',category:'Engine Parts',price:180,desc:'OEM oil filter for Apache RTR 200 4V. Dual-channel ABS variant compatible.',partNo:'TVS-ENG-R200-OF',stock:65,emoji:'⚙️',models:['Apache RTR 200 4V'],featured:false},
  {id:212,name:'TVS Apache RR 310 Front Brake Disc',brand:'TVS',category:'Brake Parts',price:2800,desc:'320mm petal front disc rotor for TVS Apache RR 310. Track-grade stopping.',partNo:'TVS-BRK-RR310-FD',stock:10,emoji:'🔴',models:['Apache RR 310'],featured:false},
  {id:213,name:'TVS Ntorq 125 Race Edition Visor',brand:'TVS',category:'Accessories',price:650,desc:'Smoked racing visor for Ntorq 125 Race Edition XP. Anti-scratch coating.',partNo:'TVS-ACC-NTQ-VSR',stock:30,emoji:'⛑️',models:['Ntorq 125'],featured:false},
  {id:214,name:'TVS Jupiter 125 CVT Roller Set',brand:'TVS',category:'Engine Parts',price:320,desc:'Variator roller set (6 pcs) for Jupiter 125. Improves pickup and mileage.',partNo:'TVS-ENG-J125-RLRS',stock:48,emoji:'⚙️',models:['Jupiter 125','Jupiter'],featured:false},
  {id:215,name:'TVS Raider 125 Engine Oil 10W-40 1L',brand:'TVS',category:'Oil & Lubricants',price:360,desc:'TVS Genuine 4T oil for Raider 125 & Ronin. Semi-synthetic formula.',partNo:'TVS-OIL-RDR125',stock:80,emoji:'🛢️',models:['Raider 125','Ronin'],featured:false},
  {id:216,name:'TVS iQube Electric Brake Pad Set',brand:'TVS',category:'Brake Parts',price:480,desc:'CBS disc brake pads for TVS iQube Electric. Regen-friendly compound.',partNo:'TVS-BRK-IQUE-CBS',stock:25,emoji:'🔴',models:['iQube'],featured:false},
  {id:217,name:'TVS Scooty Pep+ Rear Tyre 90/90-10',brand:'TVS',category:'Tyres',price:780,desc:'Tubeless tyre for Scooty Pep+ & Scooty Zest. 10-inch rim fitment.',partNo:'TVS-TYR-SPP-R',stock:35,emoji:'🔵',models:['Scooty Pep+','Scooty Zest'],featured:false},
  {id:218,name:'TVS Apache RTR 160 4V Side Panel',brand:'TVS',category:'Body Parts',price:1100,desc:'Left & right side panel for Apache 160 4V BS6. Matte black.',partNo:'TVS-BDY-R160-SP',stock:20,emoji:'🏍️',models:['Apache RTR 160 4V','Apache RTR 160'],featured:false},

  // ---- BAJAJ RANGE ----
  {id:221,name:'Bajaj Pulsar N250 Oil Filter',brand:'Bajaj',category:'Engine Parts',price:220,desc:'OEM oil filter for Pulsar N250 & F250. Premium filtration for 250cc engine.',partNo:'BAJ-ENG-N250-OF',stock:45,emoji:'⚙️',models:['Pulsar N250','Pulsar F250'],featured:false},
  {id:222,name:'Bajaj Pulsar RS200 Fairing Set',brand:'Bajaj',category:'Body Parts',price:4500,desc:'Full fairing body set for Bajaj Pulsar RS200. Includes nose piece & side panels.',partNo:'BAJ-BDY-RS200-FS',stock:8,emoji:'🏍️',models:['Pulsar RS200'],featured:false},
  {id:223,name:'Bajaj Dominar 400 Chain Sprocket Kit',brand:'Bajaj',category:'Engine Parts',price:1200,desc:'MX chain & sprocket kit for Dominar 400. Sealed O-ring chain, 525 pitch.',partNo:'BAJ-ENG-D400-CSK',stock:20,emoji:'⛓️',models:['Dominar 400','Dominar 250'],featured:false},
  {id:224,name:'Bajaj Chetak Electric Tyre 90/80-12',brand:'Bajaj',category:'Tyres',price:1650,desc:'OEM tubeless tyre for Bajaj Chetak EV. 12-inch urban comfort compound.',partNo:'BAJ-TYR-CHT-EV',stock:18,emoji:'🔵',models:['Chetak'],featured:false},
  {id:225,name:'Bajaj Pulsar 150 Clutch Plate Set',brand:'Bajaj',category:'Engine Parts',price:480,desc:'6-piece friction plate set for Pulsar 150, 180, 180F. OEM spec.',partNo:'BAJ-ENG-P150-CPS',stock:55,emoji:'🔩',models:['Pulsar 150','Pulsar 180','Pulsar 180F'],featured:false},
  {id:226,name:'Bajaj Avenger 220 Cruise Handlebar',brand:'Bajaj',category:'Body Parts',price:850,desc:'Chrome handlebar for Avenger Cruise 220. Ergonomic cruiser-style sweep.',partNo:'BAJ-BDY-AV220-HB',stock:15,emoji:'🏍️',models:['Avenger Cruise 220'],featured:false},
  {id:227,name:'Bajaj CT110X Front Tyre 80/100-18',brand:'Bajaj',category:'Tyres',price:850,desc:'MRF Nylogrip off-road front tyre for CT110X. Block pattern for rough roads.',partNo:'BAJ-TYR-CT110X-F',stock:30,emoji:'🔵',models:['CT110X'],featured:false},
  {id:228,name:'Bajaj Pulsar 220F Exhaust Silencer',brand:'Bajaj',category:'Body Parts',price:1900,desc:'OEM exhaust muffler for Pulsar 220F. BS6 compliant with heat shield.',partNo:'BAJ-BDY-P220F-EX',stock:12,emoji:'🏍️',models:['Pulsar 220F'],featured:false},

  // ---- HERO RANGE ----
  {id:231,name:'Hero Xtreme 160R Front Fork Set',brand:'Hero',category:'Body Parts',price:2100,desc:'USD-style front forks for Hero Xtreme 160R. Upside-down setup for sporty feel.',partNo:'HRO-BDY-X160R-FK',stock:14,emoji:'🏍️',models:['Xtreme 160R','Xtreme 125R'],featured:false},
  {id:232,name:'Hero Maestro Edge 125 CVT Belt',brand:'Hero',category:'Engine Parts',price:390,desc:'Genuine drive belt for Hero Maestro Edge 125 Fi. Smooth and silent transmission.',partNo:'HRO-ENG-ME125-CVT',stock:38,emoji:'⚙️',models:['Maestro Edge 125','Maestro Edge 110'],featured:false},
  {id:233,name:'Hero Destini 125 Rear Brake Drum',brand:'Hero',category:'Brake Parts',price:550,desc:'OEM rear drum for Hero Destini 125 & Pleasure+ 110. BS6 compatible.',partNo:'HRO-BRK-DST125-RD',stock:25,emoji:'🔴',models:['Destini 125','Pleasure+'],featured:false},
  {id:234,name:'Hero Splendor Plus Engine Oil 5W-30 1L',brand:'Hero',category:'Oil & Lubricants',price:295,desc:'Hero Genuine mineral oil for Splendor Plus, HF Deluxe, Passion Pro. 100cc class.',partNo:'HRO-OIL-SPL-5W30',stock:150,emoji:'🛢️',models:['Splendor Plus','Splendor iSmart','HF Deluxe','Passion Pro'],featured:true},
  {id:235,name:'Hero Glamour 125 Disc Brake Pad',brand:'Hero',category:'Brake Parts',price:295,desc:'Sintered front disc brake pads for Hero Glamour 125 Fi & Xtreme 125R.',partNo:'HRO-BRK-GLM125-DP',stock:60,emoji:'🔴',models:['Glamour 125','Xtreme 125R'],featured:false},
  {id:236,name:'Hero Xoom 110 Tyre Set F+R',brand:'Hero',category:'Tyres',price:1850,desc:'Front + rear tyre combo for Hero Xoom 110 scooter. Tubeless 90/90-10.',partNo:'HRO-TYR-XOOM-SET',stock:20,emoji:'🔵',models:['Xoom 110'],featured:false},
  {id:237,name:'Hero HF 100 Piston Ring Set',brand:'Hero',category:'Engine Parts',price:380,desc:'Standard bore piston ring set for Hero HF 100 & HF Deluxe. Set of 3 rings.',partNo:'HRO-ENG-HF100-PRS',stock:42,emoji:'⚙️',models:['HF 100','HF Deluxe'],featured:false},

  // ---- ROYAL ENFIELD RANGE ----
  {id:241,name:'RE Classic 350 Fuel Tank (Black)',brand:'Royal Enfield',category:'Body Parts',price:6500,desc:'Genuine steel fuel tank for RE Classic 350 UCE & METEO platform. Matte black.',partNo:'RE-BDY-CL350-FT',stock:6,emoji:'🏍️',models:['Classic 350'],featured:false},
  {id:242,name:'RE Meteor 350 Engine Oil 15W-50 1L',brand:'Royal Enfield',category:'Oil & Lubricants',price:680,desc:'Royal Enfield Triton 15W-50 for Meteor 350, Hunter 350, Classic 350 J-platform.',partNo:'RE-OIL-MET350',stock:85,emoji:'🛢️',models:['Meteor 350','Hunter 350','Classic 350'],featured:false},
  {id:243,name:'RE Himalayan 411 Front Disc Pad',brand:'Royal Enfield',category:'Brake Parts',price:580,desc:'OEM front disc pads for RE Himalayan 411 & Scram 411. Dual-channel ABS.',partNo:'RE-BRK-HIM411-FDP',stock:30,emoji:'🔴',models:['Himalayan','Scram 411'],featured:false},
  {id:244,name:'RE Interceptor 650 Chain Kit',brand:'Royal Enfield',category:'Engine Parts',price:1800,desc:'OEM 520 chain & sprocket kit for Interceptor 650 & Continental GT 650.',partNo:'RE-ENG-INT650-CK',stock:16,emoji:'⛓️',models:['Interceptor 650','Continental GT 650'],featured:false},
  {id:245,name:'RE Bullet 350 Tyre 90/90-19 Front',brand:'Royal Enfield',category:'Tyres',price:1950,desc:'CEAT Secura front tyre for RE Bullet 350. 19-inch classic fitment.',partNo:'RE-TYR-BUL350-F',stock:22,emoji:'🔵',models:['Bullet 350'],featured:false},
  {id:246,name:'RE Super Meteor 650 Handlebar Grips',brand:'Royal Enfield',category:'Accessories',price:450,desc:'Rubber cruise handlebar grips for Super Meteor 650. Anti-vibration design.',partNo:'RE-ACC-SM650-HBG',stock:40,emoji:'🏎️',models:['Super Meteor 650'],featured:false},
  {id:247,name:'RE Himalayan 450 Air Filter',brand:'Royal Enfield',category:'Engine Parts',price:520,desc:'OEM air filter for RE Himalayan 450 (Sherpa 450 engine). Adventure-grade filtration.',partNo:'RE-ENG-HIM450-AF',stock:28,emoji:'⚙️',models:['Himalayan 450'],featured:false},

  // ---- YAMAHA RANGE ----
  {id:251,name:'Yamaha R15 V4 Oil Filter',brand:'Yamaha',category:'Engine Parts',price:195,desc:'Genuine Yamaha oil filter for R15 V4, R15M & MT-15 V2. VVA engine compatible.',partNo:'YAM-ENG-R15V4-OF',stock:70,emoji:'⚙️',models:['R15 V4','R15M','MT-15 V2'],featured:false},
  {id:252,name:'Yamaha FZ-S V3 Chain Sprocket Kit',brand:'Yamaha',category:'Engine Parts',price:890,desc:'OEM 428 chain & sprocket for FZ-S V3 & FZS25. Gold O-ring chain.',partNo:'YAM-ENG-FZS-CSK',stock:32,emoji:'⛓️',models:['FZ-S V3','FZ25','FZS25'],featured:false},
  {id:253,name:'Yamaha Aerox 155 Maxi-Scooter Tyre Set',brand:'Yamaha',category:'Tyres',price:3200,desc:'Front 100/80-14 & rear 120/70-14 tyre set for Yamaha Aerox 155.',partNo:'YAM-TYR-ARX155-SET',stock:14,emoji:'🔵',models:['Aerox 155'],featured:false},
  {id:254,name:'Yamaha Ray ZR 125 CVT Roller Set',brand:'Yamaha',category:'Engine Parts',price:310,desc:'Variator weight roller set for Ray ZR 125 & Street Rally. 6-piece set, 13g.',partNo:'YAM-ENG-RAYZR-RLRS',stock:50,emoji:'⚙️',models:['Ray ZR 125','Ray ZR Street Rally','Fascino 125'],featured:false},
  {id:255,name:'Yamaha MT-15 V2 Rear Shock Absorber',brand:'Yamaha',category:'Body Parts',price:2400,desc:'Monocross rear suspension for MT-15 V2. Adjustable preload.',partNo:'YAM-BDY-MT15-RSA',stock:12,emoji:'🏍️',models:['MT-15 V2','R15 V4'],featured:false},
  {id:256,name:'Yamaha FZ-X Front Brake Pad',brand:'Yamaha',category:'Brake Parts',price:320,desc:'OEM sintered front brake pads for Yamaha FZ-X retro-sport. 267mm disc.',partNo:'YAM-BRK-FZX-FBP',stock:44,emoji:'🔴',models:['FZ-X'],featured:false},
  {id:257,name:'Yamalube 10W-40 Fully Synthetic 1L',brand:'Yamaha',category:'Oil & Lubricants',price:520,desc:'Yamalube 4T fully synthetic for R15, MT-15, FZ25. High-rev engine protection.',partNo:'YAM-OIL-10W40-SYN',stock:100,emoji:'🛢️',models:['R15 V4','R15M','MT-15 V2','FZ25','FZS25'],featured:false},

  // ---- UNIVERSAL / HELMETS ----
  {id:261,name:'Studds Thunder D5 Full Face Helmet',brand:'Universal',category:'Helmets',price:2200,desc:'DOT & ISI certified full face helmet. Aerodynamic shell with UV visor.',partNo:'UNI-HLM-STD-D5',stock:30,emoji:'⛑️',models:['All Models'],featured:false},
  {id:262,name:'Vega Cruiser Open Face Helmet',brand:'Universal',category:'Helmets',price:1450,desc:'ISI certified open face for cruiser/touring. Large visor, padded chin.',partNo:'UNI-HLM-VEG-CRZ',stock:25,emoji:'⛑️',models:['All Models'],featured:false},
  {id:263,name:'Woscher 12V Universal Battery',brand:'Universal',category:'Electrical',price:950,desc:'12V 5Ah sealed maintenance-free battery. Fits 100–200cc bikes.',partNo:'UNI-ELC-BAT-12V',stock:55,emoji:'💡',models:['All Models'],featured:true},
  {id:264,name:'Motul 3100 4T 10W-30 1L',brand:'Universal',category:'Oil & Lubricants',price:580,desc:'Motul semi-synthetic engine oil. Suits all 4-stroke two-wheelers.',partNo:'UNI-OIL-MTL-3100',stock:90,emoji:'🛢️',models:['All Models'],featured:false},
  {id:265,name:'Castrol Power1 10W-40 1L',brand:'Universal',category:'Oil & Lubricants',price:490,desc:'Castrol Power1 for sport bikes. JASO MA2 certified for wet clutch use.',partNo:'UNI-OIL-CST-PW1',stock:110,emoji:'🛢️',models:['All Models'],featured:false},
  {id:266,name:'Shell Advance AX7 10W-40 1L',brand:'Universal',category:'Oil & Lubricants',price:460,desc:'Shell semi-synthetic for all scooters and motorcycles.',partNo:'UNI-OIL-SHL-AX7',stock:95,emoji:'🛢️',models:['All Models'],featured:false},
  {id:267,name:'Tubeless Tyre Puncture Repair Kit',brand:'Universal',category:'Accessories',price:220,desc:'10-piece tubeless tyre repair kit with plugs, cement and reamer. Universal fit.',partNo:'UNI-ACC-PNK-KIT',stock:200,emoji:'🔧',models:['All Models'],featured:false},
  {id:268,name:'Two-Wheeler Phone Mount (Universal)',brand:'Universal',category:'Accessories',price:349,desc:'360° adjustable handlebar phone mount. Fits 22–32mm bars. Vibration dampened.',partNo:'UNI-ACC-PHN-MNT',stock:120,emoji:'🔧',models:['All Models'],featured:false},
  {id:269,name:'Engine Flush Treatment 100ml',brand:'Universal',category:'Oil & Lubricants',price:150,desc:'Pre-oil-change engine flush. Removes sludge and varnish deposits.',partNo:'UNI-OIL-ENG-FLS',stock:180,emoji:'🛢️',models:['All Models'],featured:false},
  {id:270,name:'LED Headlight Bulb H4 35W Universal',brand:'Universal',category:'Electrical',price:680,desc:'6000K white LED H4 bulb. 3x brighter than halogen. Plug-and-play.',partNo:'UNI-ELC-LED-H4',stock:75,emoji:'💡',models:['All Models'],featured:true},
  {id:271,name:'Brake Bleeding Kit Universal',brand:'Universal',category:'Brake Parts',price:420,desc:'One-man vacuum brake bleeder kit. Works on all hydraulic disc brakes.',partNo:'UNI-BRK-BLD-KIT',stock:60,emoji:'🔴',models:['All Models'],featured:false},
  {id:272,name:'Brembo Brake Fluid DOT 4 250ml',brand:'Universal',category:'Brake Parts',price:280,desc:'Brembo DOT 4 synthetic brake fluid. High boiling point for disc brakes.',partNo:'UNI-BRK-BRM-DOT4',stock:90,emoji:'🔴',models:['All Models'],featured:false},
];

// Add extra products only if not already present
let existingIds = new Set(products.map(p => p.id));
extraProducts.forEach(p => {
  if (!existingIds.has(p.id)) {
    products.push(p);
  }
});
saveProducts();
renderFeatured();
updateBrandCounts();
if (document.getElementById('products')?.classList.contains('active')) renderProducts();
console.log('Total products:', products.length);