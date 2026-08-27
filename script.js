/* ==========================================================
   SABOR DO LUCRIS — script.js
   Controla: cardápio, busca/filtros, monte seu prato, buffet,
   carrinho (com localStorage), checkout, troco e comprovante.
   ========================================================== */

/* ---------------------------------------------------------
   1. DADOS DO CARDÁPIO
   --------------------------------------------------------- */
const CATEGORY_LABELS = {
  cafe: '☀️ Café da manhã',
  lanches: '🍎 Lanches',
  almoco: '🍛 Almoço',
  jantar: '🌙 Jantar',
  bebidas: '🥤 Bebidas',
  sobremesas: '🍓 Sobremesas'
};

const MENU_ITEMS = [
  // ---- Café da manhã ----
  { id: 'cafe1', category: 'cafe', tags: ['vegetariano'], emoji: '🥣', name: 'Bowl de Iogurte com Granola', desc: 'Iogurte natural, granola caseira e frutas da estação.', price: 16.90 },
  { id: 'cafe2', category: 'cafe', tags: ['vegetariano'], emoji: '🍞', name: 'Torrada de Abacate', desc: 'Pão integral, abacate amassado, limão e sementes.', price: 15.50 },
  { id: 'cafe3', category: 'cafe', tags: [], emoji: '🍳', name: 'Omelete de Claras', desc: 'Claras, espinafre, tomate-cereja e queijo branco.', price: 18.00 },
  { id: 'cafe4', category: 'cafe', tags: ['vegetariano'], emoji: '🥞', name: 'Panqueca de Aveia e Banana', desc: 'Panquecas fit com mel e canela.', price: 17.90 },

  // ---- Lanches ----
  { id: 'lan1', category: 'lanches', tags: ['vegetariano'], emoji: '🥪', name: 'Sanduíche Natural de Frango', desc: 'Pão integral, frango desfiado, alface e cenoura.', price: 19.90 },
  { id: 'lan2', category: 'lanches', tags: [], emoji: '🌯', name: 'Wrap de Atum', desc: 'Tortilha integral, atum, rúcula e molho de iogurte.', price: 21.50 },
  { id: 'lan3', category: 'lanches', tags: ['vegetariano'], emoji: '🥙', name: 'Wrap Vegetariano', desc: 'Grão-de-bico, homus, legumes grelhados e folhas.', price: 20.00 },
  { id: 'lan4', category: 'lanches', tags: ['vegetariano'], emoji: '🍿', name: 'Mix de Castanhas', desc: 'Castanhas torradas sem sal, porção individual.', price: 9.90 },

  // ---- Almoço ----
  { id: 'alm1', category: 'almoco', tags: [], emoji: '🍗', name: 'Frango Grelhado', desc: 'Frango grelhado, arroz integral e legumes salteados.', price: 29.90 },
  { id: 'alm2', category: 'almoco', tags: [], emoji: '🐟', name: 'Salmão ao Forno', desc: 'Salmão, quinoa e brócolis no vapor.', price: 39.90 },
  { id: 'alm3', category: 'almoco', tags: ['vegetariano'], emoji: '🥗', name: 'Bowl de Grão-de-bico', desc: 'Grão-de-bico, batata-doce assada e folhas verdes.', price: 26.90 },
  { id: 'alm4', category: 'almoco', tags: [], emoji: '🥩', name: 'Carne Magra Grelhada', desc: 'Carne magra, purê de mandioquinha e vagem.', price: 32.90 },

  // ---- Jantar ----
  { id: 'jan1', category: 'jantar', tags: ['vegetariano'], emoji: '🍲', name: 'Sopa de Legumes', desc: 'Legumes frescos, ervas e um fio de azeite.', price: 22.90 },
  { id: 'jan2', category: 'jantar', tags: [], emoji: '🐟', name: 'Tilápia Grelhada', desc: 'Tilápia, arroz de couve-flor e salada verde.', price: 31.90 },
  { id: 'jan3', category: 'jantar', tags: ['vegetariano'], emoji: '🍜', name: 'Bowl de Tofu e Legumes', desc: 'Tofu grelhado, legumes salteados e molho leve.', price: 25.90 },

  // ---- Bebidas ----
  { id: 'beb1', category: 'bebidas', tags: ['vegetariano'], emoji: '💧', name: 'Água', desc: 'Água mineral 500ml.', price: 5.00 },
  { id: 'beb2', category: 'bebidas', tags: ['vegetariano'], emoji: '🍋', name: 'Água com Limão', desc: 'Água mineral com limão siciliano.', price: 6.00 },
  { id: 'beb3', category: 'bebidas', tags: ['vegetariano'], emoji: '🥥', name: 'Água de Coco', desc: 'Água de coco natural gelada.', price: 8.50 },
  { id: 'beb4', category: 'bebidas', tags: ['vegetariano'], emoji: '🍊', name: 'Suco de Laranja', desc: 'Suco natural espremido na hora.', price: 8.00 },
  { id: 'beb5', category: 'bebidas', tags: ['vegetariano'], emoji: '🍍', name: 'Suco de Abacaxi', desc: 'Suco natural de abacaxi com hortelã.', price: 8.00 },
  { id: 'beb6', category: 'bebidas', tags: ['vegetariano'], emoji: '🍇', name: 'Suco de Maracujá', desc: 'Suco natural de maracujá.', price: 8.00 },
  { id: 'beb7', category: 'bebidas', tags: ['vegetariano'], emoji: '🍓', name: 'Suco de Morango', desc: 'Suco natural de morango.', price: 8.50 },
  { id: 'beb8', category: 'bebidas', tags: ['vegetariano'], emoji: '🥭', name: 'Suco de Manga', desc: 'Suco natural de manga.', price: 8.50 },
  { id: 'beb9', category: 'bebidas', tags: ['vegetariano'], emoji: '🍌', name: 'Smoothie de Banana', desc: 'Banana, leite vegetal e canela.', price: 12.90 },
  { id: 'beb10', category: 'bebidas', tags: ['vegetariano'], emoji: '🍓', name: 'Smoothie de Morango', desc: 'Morango, iogurte e mel.', price: 12.90 },
  { id: 'beb11', category: 'bebidas', tags: ['vegetariano'], emoji: '🥭', name: 'Smoothie de Manga', desc: 'Manga, iogurte e gengibre.', price: 12.90 },
  { id: 'beb12', category: 'bebidas', tags: ['vegetariano'], emoji: '🍵', name: 'Chá Natural', desc: 'Chá gelado de ervas, sem açúcar.', price: 7.00 },

  // ---- Sobremesas ----
  { id: 'sob1', category: 'sobremesas', tags: ['vegetariano'], emoji: '🍇', name: 'Salada de Frutas', desc: 'Frutas frescas da estação.', price: 10.90 },
  { id: 'sob2', category: 'sobremesas', tags: ['vegetariano'], emoji: '🍨', name: 'Iogurte com Frutas', desc: 'Iogurte natural com frutas frescas.', price: 11.90 },
  { id: 'sob3', category: 'sobremesas', tags: ['vegetariano'], emoji: '🥣', name: 'Iogurte com Granola', desc: 'Iogurte natural com granola crocante.', price: 12.90 },
  { id: 'sob4', category: 'sobremesas', tags: ['vegetariano'], emoji: '🍌', name: 'Banana com Canela', desc: 'Banana grelhada com canela e mel.', price: 9.90 },
  { id: 'sob5', category: 'sobremesas', tags: ['vegetariano'], emoji: '🍮', name: 'Pudim de Chia', desc: 'Chia, leite vegetal e frutas vermelhas.', price: 13.90 },
  { id: 'sob6', category: 'sobremesas', tags: ['vegetariano'], emoji: '🍓', name: 'Bowl de Frutas', desc: 'Frutas picadas com coco ralado.', price: 11.90 },
  { id: 'sob7', category: 'sobremesas', tags: ['vegetariano'], emoji: '🍫', name: 'Mousse de Cacau', desc: 'Mousse leve de cacau 70%.', price: 13.90 }
];

/* ---------------------------------------------------------
   2. DADOS DO BUFFET
   --------------------------------------------------------- */
const BUFFET_PRICE_PER_KG = 69.90;
const BUFFET_LIVRE_PRICE = 49.90;

const BUFFET_CATEGORIES = {
  'Proteínas 🍗': ['Frango grelhado', 'Salmão', 'Tilápia', 'Carne magra', 'Ovo', 'Atum', 'Grão-de-bico', 'Tofu'],
  'Carboidratos 🍚': ['Arroz integral', 'Arroz branco', 'Quinoa', 'Batata-doce', 'Batata assada', 'Mandioca', 'Inhame', 'Feijão', 'Milho'],
  'Legumes 🥦': ['Brócolis', 'Cenoura', 'Abobrinha', 'Berinjela', 'Espinafre', 'Couve', 'Vagem', 'Couve-flor'],
  'Saladas 🥗': ['Alface', 'Rúcula', 'Pepino', 'Tomate', 'Beterraba', 'Repolho', 'Abacate'],
  'Molhos 🥑': ['Limão e ervas', 'Iogurte', 'Azeite e ervas', 'Mostarda', 'Abacate']
};

/* ---------------------------------------------------------
   3. DADOS — MONTE SEU PRATO
   --------------------------------------------------------- */
const PRATO_STEPS = [
  { key: 'proteina', label: 'Escolha sua proteína', options: [
    { id: 'p1', name: 'Frango grelhado', price: 12.00 },
    { id: 'p2', name: 'Salmão', price: 18.00 },
    { id: 'p3', name: 'Tofu', price: 9.00 },
    { id: 'p4', name: 'Carne magra', price: 15.00 },
    { id: 'p5', name: 'Ovo', price: 6.00 }
  ]},
  { key: 'acompanhamento', label: 'Escolha seu acompanhamento', options: [
    { id: 'a1', name: 'Arroz integral', price: 5.00 },
    { id: 'a2', name: 'Quinoa', price: 7.00 },
    { id: 'a3', name: 'Batata-doce', price: 6.00 },
    { id: 'a4', name: 'Purê de mandioquinha', price: 6.50 }
  ]},
  { key: 'legumes', label: 'Escolha seus legumes', options: [
    { id: 'l1', name: 'Brócolis', price: 5.00 },
    { id: 'l2', name: 'Cenoura', price: 4.00 },
    { id: 'l3', name: 'Abobrinha', price: 4.50 },
    { id: 'l4', name: 'Espinafre', price: 5.00 }
  ]},
  { key: 'salada', label: 'Escolha sua salada', options: [
    { id: 's1', name: 'Alface e tomate', price: 4.00 },
    { id: 's2', name: 'Rúcula', price: 4.50 },
    { id: 's3', name: 'Abacate', price: 4.00 },
    { id: 's4', name: 'Sem salada', price: 0 }
  ]},
  { key: 'molho', label: 'Escolha seu molho', options: [
    { id: 'm1', name: 'Molho de iogurte', price: 2.50 },
    { id: 'm2', name: 'Azeite e ervas', price: 2.00 },
    { id: 'm3', name: 'Limão e ervas', price: 1.50 },
    { id: 'm4', name: 'Sem molho', price: 0 }
  ]}
];

/* ---------------------------------------------------------
   4. ESTADO GLOBAL
   --------------------------------------------------------- */
const DELIVERY_FEE = 5.00;

const state = {
  cart: JSON.parse(localStorage.getItem('lucrisCart') || '[]'),
  pratoSelection: {},          // { proteina: optionObj, ... }
  buffetSelection: new Set(),  // nomes dos itens escolhidos
  buffetMode: 'peso'           // 'peso' | 'livre'
};

const formatBRL = (v) => 'R$ ' + v.toFixed(2).replace('.', ',');

function saveCart() {
  localStorage.setItem('lucrisCart', JSON.stringify(state.cart));
}

/* ---------------------------------------------------------
   5. RENDER — CARDÁPIO / BUSCA / FILTROS
   --------------------------------------------------------- */
const categoryGroupsEl = document.getElementById('categoryGroups');
const emptyStateEl = document.getElementById('emptyState');
let activeFilter = 'todos';
let searchTerm = '';

function matchesFilter(item) {
  if (activeFilter === 'todos') return true;
  if (activeFilter === 'vegetariano') return item.tags.includes('vegetariano');
  return item.category === activeFilter;
}

function matchesSearch(item) {
  if (!searchTerm) return true;
  const haystack = (item.name + ' ' + item.desc).toLowerCase();
  return haystack.includes(searchTerm.toLowerCase());
}

function renderMenu() {
  const filtered = MENU_ITEMS.filter((i) => matchesFilter(i) && matchesSearch(i));
  categoryGroupsEl.innerHTML = '';

  if (filtered.length === 0) {
    emptyStateEl.hidden = false;
    return;
  }
  emptyStateEl.hidden = true;

  const order = ['cafe', 'lanches', 'almoco', 'jantar', 'bebidas', 'sobremesas'];
  order.forEach((cat) => {
    const items = filtered.filter((i) => i.category === cat);
    if (items.length === 0) return;

    const group = document.createElement('div');
    group.className = 'category-group';
    group.innerHTML = `
      <h3 class="category-heading">${CATEGORY_LABELS[cat]}</h3>
      <div class="product-grid">
        ${items.map(productCardHTML).join('')}
      </div>`;
    categoryGroupsEl.appendChild(group);
  });

  // Reanexa os eventos dos botões "Adicionar"
  categoryGroupsEl.querySelectorAll('.add-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = MENU_ITEMS.find((i) => i.id === btn.dataset.id);
      addToCart({ name: item.name, price: item.price, meta: CATEGORY_LABELS[item.category] });
    });
  });
}

function productCardHTML(item) {
  return `
    <article class="product-card">
      <div class="product-photo" aria-hidden="true">${item.emoji}</div>
      <div class="product-body">
        <h4>${item.name}</h4>
        <p>${item.desc}</p>
        <div class="product-foot">
          <span class="product-price">${formatBRL(item.price)}</span>
          <button class="add-btn" data-id="${item.id}">Adicionar</button>
        </div>
      </div>
    </article>`;
}

document.getElementById('searchInput').addEventListener('input', (e) => {
  searchTerm = e.target.value.trim();
  renderMenu();
});

document.getElementById('filters').addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-chip');
  if (!btn) return;
  document.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('active'));
  btn.classList.add('active');
  activeFilter = btn.dataset.filter;
  renderMenu();
});

/* ---------------------------------------------------------
   6. MONTE SEU PRATO
   --------------------------------------------------------- */
const pratoStepsEl = document.getElementById('pratoSteps');
const pratoSummaryListEl = document.getElementById('pratoSummaryList');
const pratoTotalEl = document.getElementById('pratoTotal');

function renderPratoSteps() {
  pratoStepsEl.innerHTML = PRATO_STEPS.map((step, idx) => `
    <div class="prato-step">
      <p class="step-eyebrow">Etapa ${idx + 1}</p>
      <h4>${step.label}</h4>
      <div class="step-options" data-step="${step.key}">
        ${step.options.map((opt) => `
          <button type="button" class="step-option" data-step="${step.key}" data-opt="${opt.id}">
            ${opt.name} <span class="opt-price">${opt.price > 0 ? '+ ' + formatBRL(opt.price) : 'grátis'}</span>
          </button>`).join('')}
      </div>
    </div>`).join('');

  pratoStepsEl.querySelectorAll('.step-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      const stepKey = btn.dataset.step;
      const optId = btn.dataset.opt;
      const step = PRATO_STEPS.find((s) => s.key === stepKey);
      const option = step.options.find((o) => o.id === optId);
      state.pratoSelection[stepKey] = option;

      pratoStepsEl.querySelectorAll(`.step-option[data-step="${stepKey}"]`).forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      renderPratoSummary();
    });
  });
}

function renderPratoSummary() {
  const chosen = Object.values(state.pratoSelection);
  if (chosen.length === 0) {
    pratoSummaryListEl.innerHTML = '<li class="placeholder">Nenhum item escolhido ainda.</li>';
  } else {
    pratoSummaryListEl.innerHTML = chosen.map((o) => `
      <li><span>${o.name}</span><span>${o.price > 0 ? formatBRL(o.price) : 'grátis'}</span></li>`).join('');
  }
  const total = chosen.reduce((sum, o) => sum + o.price, 0);
  pratoTotalEl.textContent = formatBRL(total);
}

document.getElementById('addPratoBtn').addEventListener('click', () => {
  const chosen = Object.values(state.pratoSelection);
  if (chosen.length < PRATO_STEPS.length) {
    alert('Escolha uma opção em cada etapa antes de adicionar o prato.');
    return;
  }
  const total = chosen.reduce((sum, o) => sum + o.price, 0);
  const description = chosen.map((o) => o.name).join(', ');
  addToCart({ name: 'Prato Personalizado', price: total, meta: description });

  // Reseta a montagem
  state.pratoSelection = {};
  pratoStepsEl.querySelectorAll('.step-option.selected').forEach((b) => b.classList.remove('selected'));
  renderPratoSummary();
});

/* ---------------------------------------------------------
   7. BUFFET
   --------------------------------------------------------- */
const buffetCategoriesEl = document.getElementById('buffetCategories');
const buffetWeightInput = document.getElementById('buffetWeight');
const buffetPriceDisplay = document.getElementById('buffetPriceDisplay');
const buffetWeightRow = document.getElementById('buffetWeightRow');

function renderBuffetCategories() {
  buffetCategoriesEl.innerHTML = Object.entries(BUFFET_CATEGORIES).map(([cat, items]) => `
    <div class="buffet-cat">
      <h4>${cat}</h4>
      <div class="buffet-items">
        ${items.map((name) => `
          <label class="buffet-item" data-name="${name}">
            <input type="checkbox" value="${name}"> ${name}
          </label>`).join('')}
      </div>
    </div>`).join('');

  buffetCategoriesEl.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const label = cb.closest('.buffet-item');
      if (cb.checked) { state.buffetSelection.add(cb.value); label.classList.add('selected'); }
      else { state.buffetSelection.delete(cb.value); label.classList.remove('selected'); }
    });
  });
}

function updateBuffetPrice() {
  if (state.buffetMode === 'livre') {
    buffetPriceDisplay.textContent = formatBRL(BUFFET_LIVRE_PRICE);
    buffetWeightRow.style.opacity = '0.4';
    buffetWeightInput.disabled = true;
  } else {
    buffetWeightRow.style.opacity = '1';
    buffetWeightInput.disabled = false;
    const kg = parseFloat(buffetWeightInput.value) || 0;
    buffetPriceDisplay.textContent = formatBRL(kg * BUFFET_PRICE_PER_KG);
  }
}

document.querySelectorAll('.buffet-price-toggle .toggle-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.buffet-price-toggle .toggle-chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    state.buffetMode = chip.dataset.mode;
    updateBuffetPrice();
  });
});

buffetWeightInput.addEventListener('input', updateBuffetPrice);

document.getElementById('addBuffetBtn').addEventListener('click', () => {
  if (state.buffetSelection.size === 0) {
    alert('Escolha ao menos um alimento do buffet antes de adicionar.');
    return;
  }
  const items = Array.from(state.buffetSelection).join(', ');
  let price, name;
  if (state.buffetMode === 'livre') {
    price = BUFFET_LIVRE_PRICE;
    name = 'Buffet Livre';
  } else {
    const kg = parseFloat(buffetWeightInput.value) || 0;
    if (kg <= 0) { alert('Informe o peso do prato.'); return; }
    price = kg * BUFFET_PRICE_PER_KG;
    name = `Buffet por peso (${kg.toFixed(3)} kg)`;
  }
  addToCart({ name, price, meta: items });

  state.buffetSelection.clear();
  buffetCategoriesEl.querySelectorAll('.buffet-item').forEach((l) => l.classList.remove('selected'));
  buffetCategoriesEl.querySelectorAll('input[type="checkbox"]').forEach((cb) => cb.checked = false);
});

/* ---------------------------------------------------------
   8. CARRINHO
   --------------------------------------------------------- */
const cartListEl = document.getElementById('cartList');
const cartEmptyMsgEl = document.getElementById('cartEmptyMsg');
const cartCountEl = document.getElementById('cartCount');
const fabCartCountEl = document.getElementById('fabCartCount');
const cartSubtotalEl = document.getElementById('cartSubtotal');
const cartDeliveryEl = document.getElementById('cartDelivery');
const cartTotalEl = document.getElementById('cartTotal');

function addToCart({ name, price, meta }) {
  const existing = state.cart.find((c) => c.name === name && c.meta === meta);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ cartId: 'c' + Date.now() + Math.random().toString(16).slice(2), name, price, meta, qty: 1 });
  }
  saveCart();
  renderCart();
  openCart();
}

function changeQty(cartId, delta) {
  const item = state.cart.find((c) => c.cartId === cartId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) state.cart = state.cart.filter((c) => c.cartId !== cartId);
  saveCart();
  renderCart();
}

function removeFromCart(cartId) {
  state.cart = state.cart.filter((c) => c.cartId !== cartId);
  saveCart();
  renderCart();
}

function getSubtotal() {
  return state.cart.reduce((sum, c) => sum + c.price * c.qty, 0);
}

function getCurrentDeliveryFee() {
  const tipoSelecionado = document.querySelector('input[name="tipoEntrega"]:checked');
  const tipo = tipoSelecionado ? tipoSelecionado.value : 'entrega';
  return (state.cart.length > 0 && tipo === 'entrega') ? DELIVERY_FEE : 0;
}

function renderCart() {
  const totalQty = state.cart.reduce((s, c) => s + c.qty, 0);
  cartCountEl.textContent = totalQty;
  fabCartCountEl.textContent = totalQty;

  if (state.cart.length === 0) {
    cartEmptyMsgEl.hidden = false;
    cartListEl.innerHTML = '';
  } else {
    cartEmptyMsgEl.hidden = true;
    cartListEl.innerHTML = state.cart.map((c) => `
      <li class="cart-item">
        <span class="cart-item-name">${c.name}</span>
        <span class="cart-item-sub">${formatBRL(c.price * c.qty)}</span>
        <span class="cart-item-meta">${c.meta || ''}</span>
        <div class="qty-controls">
          <button class="qty-btn" data-action="dec" data-id="${c.cartId}">−</button>
          <span>${c.qty}</span>
          <button class="qty-btn" data-action="inc" data-id="${c.cartId}">+</button>
          <button class="qty-remove" data-action="remove" data-id="${c.cartId}">remover</button>
        </div>
      </li>`).join('');
  }

  const subtotal = getSubtotal();
  const delivery = getCurrentDeliveryFee();
  cartSubtotalEl.textContent = formatBRL(subtotal);
  cartDeliveryEl.textContent = formatBRL(delivery);
  cartTotalEl.textContent = formatBRL(subtotal + delivery);
}

cartListEl.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  const id = btn.dataset.id;
  if (btn.dataset.action === 'inc') changeQty(id, 1);
  if (btn.dataset.action === 'dec') changeQty(id, -1);
  if (btn.dataset.action === 'remove') removeFromCart(id);
});

/* Abrir / fechar carrinho */
const cartDrawer = document.getElementById('cartDrawer');
const overlay = document.getElementById('overlay');

function openCart() { cartDrawer.classList.add('open'); overlay.classList.add('active'); }
function closeCartFn() { cartDrawer.classList.remove('open'); overlay.classList.remove('active'); }

document.getElementById('cartToggle').addEventListener('click', openCart);
document.getElementById('fabCart').addEventListener('click', openCart);
document.getElementById('closeCart').addEventListener('click', closeCartFn);
document.getElementById('continueShopping').addEventListener('click', closeCartFn);
overlay.addEventListener('click', () => { closeCartFn(); closeCheckoutFn(); closeReceiptFn(); });

/* ---------------------------------------------------------
   9. MENU MOBILE
   --------------------------------------------------------- */
const mainNav = document.getElementById('mainNav');
const menuToggle = document.getElementById('menuToggle');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
mainNav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

/* ---------------------------------------------------------
   10. CHECKOUT
   --------------------------------------------------------- */
const checkoutOverlay = document.getElementById('checkoutOverlay');
const checkoutForm = document.getElementById('checkoutForm');
const enderecoFields = document.getElementById('enderecoFields');
const retiradaFields = document.getElementById('retiradaFields');
const trocoBlock = document.getElementById('trocoBlock');
const trocoValorBlock = document.getElementById('trocoValorBlock');
const trocoValorInput = document.getElementById('trocoValor');
const trocoResultEl = document.getElementById('trocoResult');
const formErrorEl = document.getElementById('formError');

function openCheckout() {
  if (state.cart.length === 0) {
    alert('Seu carrinho está vazio. Adicione itens antes de finalizar o pedido.');
    return;
  }
  closeCartFn();
  checkoutOverlay.classList.add('active');
}
function closeCheckoutFn() { checkoutOverlay.classList.remove('active'); }

document.getElementById('checkoutBtn').addEventListener('click', openCheckout);
document.getElementById('closeCheckout').addEventListener('click', closeCheckoutFn);

checkoutForm.querySelectorAll('input[name="tipoEntrega"]').forEach((r) => {
  r.addEventListener('change', () => {
    const isEntrega = r.value === 'entrega' && r.checked;
    enderecoFields.hidden = !isEntrega;
    retiradaFields.hidden = isEntrega;
    renderCart(); // atualiza taxa de entrega no carrinho
  });
});

document.getElementById('paymentRow').addEventListener('change', (e) => {
  if (e.target.name !== 'pagamento') return;
  trocoBlock.hidden = e.target.value !== 'dinheiro';
});

checkoutForm.querySelectorAll('input[name="precisaTroco"]').forEach((r) => {
  r.addEventListener('change', () => {
    trocoValorBlock.hidden = r.value !== 'sim' || !r.checked;
  });
});

trocoValorInput.addEventListener('input', () => {
  const subtotal = getSubtotal();
  const delivery = getCurrentDeliveryFee();
  const total = subtotal + delivery;
  const pago = parseFloat(trocoValorInput.value) || 0;
  const troco = pago - total;
  trocoResultEl.textContent = troco >= 0 ? `Troco: ${formatBRL(troco)}` : 'Valor insuficiente para o total do pedido.';
});

function showFormError(msg) {
  formErrorEl.textContent = msg;
  formErrorEl.hidden = false;
}

checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();
  formErrorEl.hidden = true;

  if (state.cart.length === 0) { showFormError('Seu carrinho está vazio.'); return; }

  const tipoEntrega = document.querySelector('input[name="tipoEntrega"]:checked').value;
  let nome, telefone;

  if (tipoEntrega === 'entrega') {
    nome = document.getElementById('cName').value.trim();
    telefone = document.getElementById('cPhone').value.trim();
    const rua = document.getElementById('cRua').value.trim();
    const numero = document.getElementById('cNumero').value.trim();
    const bairro = document.getElementById('cBairro').value.trim();
    const cidade = document.getElementById('cCity').value.trim();
    if (!nome) { showFormError('Informe seu nome.'); return; }
    if (!telefone) { showFormError('Informe seu telefone.'); return; }
    if (!rua || !numero || !bairro || !cidade) { showFormError('Endereço incompleto. Preencha rua, número, bairro e cidade.'); return; }
  } else {
    nome = document.getElementById('cNameR').value.trim();
    telefone = document.getElementById('cPhoneR').value.trim();
    if (!nome) { showFormError('Informe seu nome.'); return; }
    if (!telefone) { showFormError('Informe seu telefone.'); return; }
  }

  const pagamentoInput = document.querySelector('input[name="pagamento"]:checked');
  if (!pagamentoInput) { showFormError('Selecione uma forma de pagamento.'); return; }
  const pagamento = pagamentoInput.value;

  const subtotal = getSubtotal();
  const delivery = tipoEntrega === 'entrega' ? DELIVERY_FEE : 0;
  const total = subtotal + delivery;

  let trocoInfo = null;
  if (pagamento === 'dinheiro') {
    const precisaTroco = document.querySelector('input[name="precisaTroco"]:checked').value;
    if (precisaTroco === 'sim') {
      const pago = parseFloat(trocoValorInput.value) || 0;
      if (pago < total) { showFormError('O valor para troco deve ser maior ou igual ao total do pedido.'); return; }
      trocoInfo = { pago, troco: pago - total };
    }
  }

  const order = {
    number: getNextOrderNumber(),
    date: new Date(),
    nome, telefone, tipoEntrega,
    endereco: tipoEntrega === 'entrega' ? {
      cep: document.getElementById('cCep').value.trim(),
      cidade: document.getElementById('cCity').value.trim(),
      bairro: document.getElementById('cBairro').value.trim(),
      rua: document.getElementById('cRua').value.trim(),
      numero: document.getElementById('cNumero').value.trim(),
      complemento: document.getElementById('cComplemento').value.trim()
    } : null,
    pagamento, trocoInfo,
    items: JSON.parse(JSON.stringify(state.cart)),
    subtotal, delivery, total
  };

  closeCheckoutFn();
  showReceipt(order);

  // Limpa o carrinho e o formulário após finalizar
  state.cart = [];
  saveCart();
  renderCart();
  checkoutForm.reset();
  enderecoFields.hidden = false;
  retiradaFields.hidden = true;
  trocoBlock.hidden = true;
  trocoValorBlock.hidden = true;
});

/* ---------------------------------------------------------
   11. NÚMERO DO PEDIDO
   --------------------------------------------------------- */
function getNextOrderNumber() {
  let seq = parseInt(localStorage.getItem('lucrisOrderSeq') || '1000', 10);
  seq += 1;
  localStorage.setItem('lucrisOrderSeq', String(seq));
  return seq;
}

/* ---------------------------------------------------------
   12. COMPROVANTE
   --------------------------------------------------------- */
const receiptOverlay = document.getElementById('receiptOverlay');
const receiptContent = document.getElementById('receiptContent');

const PAYMENT_LABELS = { pix: 'Pix', credito: 'Cartão de crédito', debito: 'Cartão de débito', dinheiro: 'Dinheiro' };

function showReceipt(order) {
  const dateStr = order.date.toLocaleDateString('pt-BR');
  const timeStr = order.date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  const itemsHTML = order.items.map((it) => `
    <div class="r-row"><span>${it.name} x${it.qty}</span><span>${formatBRL(it.price * it.qty)}</span></div>
  `).join('');

  const enderecoHTML = order.tipoEntrega === 'entrega' && order.endereco ? `
    <div class="r-row"><span>Endereço</span><span>${order.endereco.rua}, ${order.endereco.numero}</span></div>
    <div class="r-row"><span>Bairro / Cidade</span><span>${order.endereco.bairro} — ${order.endereco.cidade}</span></div>
  ` : '';

  const trocoHTML = order.trocoInfo ? `
    <div class="r-row"><span>Cliente paga</span><span>${formatBRL(order.trocoInfo.pago)}</span></div>
    <div class="r-row"><span>Troco</span><span>${formatBRL(order.trocoInfo.troco)}</span></div>
  ` : '';

  receiptContent.innerHTML = `
    <p class="r-title">SABOR DO LUCRIS</p>
    <p class="r-sub">Comida saudável, sabor que conquista.</p>
    <hr>
    <div class="r-row"><span>Pedido nº</span><span>#${String(order.number).padStart(6, '0')}</span></div>
    <div class="r-row"><span>Data</span><span>${dateStr}</span></div>
    <div class="r-row"><span>Horário</span><span>${timeStr}</span></div>
    <div class="r-row"><span>Cliente</span><span>${order.nome}</span></div>
    <div class="r-row"><span>Telefone</span><span>${order.telefone}</span></div>
    <div class="r-row"><span>Tipo</span><span>${order.tipoEntrega === 'entrega' ? 'Entrega' : 'Retirada'}</span></div>
    ${enderecoHTML}
    <hr>
    ${itemsHTML}
    <hr>
    <div class="r-row"><span>Subtotal</span><span>${formatBRL(order.subtotal)}</span></div>
    <div class="r-row"><span>Entrega</span><span>${formatBRL(order.delivery)}</span></div>
    <div class="r-row r-total"><span>TOTAL</span><span>${formatBRL(order.total)}</span></div>
    <hr>
    <div class="r-row"><span>Pagamento</span><span>${PAYMENT_LABELS[order.pagamento]}</span></div>
    ${trocoHTML}
    <div class="r-row"><span>Status</span><span>Pedido recebido</span></div>
    <hr>
    <p class="r-thanks">Obrigado por escolher o Sabor do Lucris!</p>
  `;

  receiptOverlay.classList.add('active');
}

function closeReceiptFn() { receiptOverlay.classList.remove('active'); }
document.getElementById('closeReceipt').addEventListener('click', closeReceiptFn);
document.getElementById('backToStart').addEventListener('click', () => {
  closeReceiptFn();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
document.getElementById('printReceipt').addEventListener('click', () => window.print());

/* ---------------------------------------------------------
   13. INICIALIZAÇÃO
   --------------------------------------------------------- */
renderMenu();
renderPratoSteps();
renderPratoSummary();
renderBuffetCategories();
updateBuffetPrice();
renderCart();
