//AQUI EL CARRITO//


const STORAGE_KEY = "ecommerce_cart_v1";

// Datos genéricos de prueba (luego se conectan a tu backend / catálogo real)
const MOCK_PRODUCTS = [
  { id: "p-1", name: "Termo Acero 20oz", price: 350, stock: 5 },
  { id: "p-2", name: "Tarjetero Metálico", price: 220, stock: 3 },
  { id: "p-3", name: "Llavero Grabado", price: 120, stock: 8 },
  { id: "p-4", name: "Pulsera Grabada", price: 300, stock: 10 }

  
];

const MOCK_COUPONS = {
  PROMO10: 0.10 // 10% de descuento
};

let state = loadState();

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  return { items: [], coupon: null };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function addToCart(productId) {
  const product = MOCK_PRODUCTS.find((p) => p.id === productId);
  if (!product || product.stock <= 0) return;

  const existing = state.items.find((item) => item.id === productId);
  if (existing) {
    if (existing.quantity < product.stock) {
      existing.quantity += 1;
    }
  } else {
    state.items.push({
      id: product.id,
      name: product.name,
      price: product.price,
      stock: product.stock,
      quantity: 1
    });
  }

  saveState();
  render();
}

function changeQuantity(productId, delta) {
  const item = state.items.find((i) => i.id === productId);
  if (!item) return;

  const nextQty = item.quantity + delta;
  if (nextQty <= 0) {
    state.items = state.items.filter((i) => i.id !== productId);
  } else if (nextQty <= item.stock) {
    item.quantity = nextQty;
  }

  saveState();
  render();
}

function removeItem(productId) {
  state.items = state.items.filter((i) => i.id !== productId);
  saveState();
  render();
}

function clearCart() {
  state = { items: [], coupon: null };
  saveState();
  render();
}

function applyCoupon() {
  const input = document.getElementById("input-cupon");
  const msg = document.getElementById("mensaje-cupon");
  const code = input.value.trim().toUpperCase();

  if (!code) {
    state.coupon = null;
    msg.className = "small mb-3 text-muted";
    msg.textContent = "Cupón removido.";
  } else if (MOCK_COUPONS[code]) {
    state.coupon = code;
    msg.className = "small mb-3 text-success";
    msg.textContent = `Cupón ${code} aplicado (${MOCK_COUPONS[code] * 100}% off).`;
  } else {
    state.coupon = null;
    msg.className = "small mb-3 text-danger";
    msg.textContent = "Cupón inválido.";
  }

  saveState();
  render();
}

function getTotals() {
  const subtotal = state.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountRate = state.coupon && MOCK_COUPONS[state.coupon] ? MOCK_COUPONS[state.coupon] : 0;
  const discount = subtotal * discountRate;
  const total = Math.max(0, subtotal - discount);
  return { subtotal, discount, total };
}

function renderCatalog() {
  const container = document.getElementById("catalogo-demo");
  container.innerHTML = MOCK_PRODUCTS.map(
    (p) => `
      <div class="col-md-6">
        <div class="card h-100">
          <div class="card-body d-flex flex-column justify-content-between">
            <div>
              <h3 class="h6 card-title">${p.name}</h3>
              <p class="card-text mb-1">$${p.price.toFixed(2)}</p>
              <small class="text-muted d-block mb-3">Stock disponible: ${p.stock}</small>
            </div>
            <button class="btn btn-sm btn-dark" onclick="addToCart('${p.id}')">
              Agregar al carrito
            </button>
          </div>
        </div>
      </div>
    `
  ).join("");
}

function renderCart() {
  const container = document.getElementById("carrito-items");
  const btnCheckout = document.getElementById("btn-realizar-compra");

  if (state.items.length === 0) {
    container.innerHTML = `<p class="text-muted small mb-0">Tu carrito está vacío.</p>`;
    btnCheckout.disabled = true;
  } else {
    btnCheckout.disabled = false;
    container.innerHTML = state.items
      .map(
        (item) => `
          <div class="d-flex justify-content-between align-items-center border-bottom py-2">
            <div>
              <div class="fw-semibold">${item.name}</div>
              <small class="text-muted">$${item.price.toFixed(2)} c/u · Máx: ${item.stock}</small>
            </div>
            <div class="d-flex align-items-center gap-1">
              <button class="btn btn-sm btn-outline-secondary" onclick="changeQuantity('${item.id}', -1)">-</button>
              <span class="px-2">${item.quantity}</span>
              <button class="btn btn-sm btn-outline-secondary" onclick="changeQuantity('${item.id}', 1)">+</button>
              <button class="btn btn-sm btn-outline-danger ms-1" onclick="removeItem('${item.id}')">×</button>
            </div>
          </div>
        `
      )
      .join("");
  }

  const { subtotal, discount, total } = getTotals();
  document.getElementById("subtotal").textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById("descuento").textContent = `-$${discount.toFixed(2)}`;
  document.getElementById("total").textContent = `$${total.toFixed(2)}`;
}

function render() {
  renderCatalog();
  renderCart();
}

document.getElementById("btn-vaciar").addEventListener("click", clearCart);
document.getElementById("btn-cupon").addEventListener("click", applyCoupon);
document.getElementById("btn-realizar-compra").addEventListener("click", () => {
  const totals = getTotals();
  alert(`Listo para pasar a Realizar compra -> Total: $${totals.total.toFixed(2)}`);
});

render();