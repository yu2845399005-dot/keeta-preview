const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const money = fils => (fils / 1000).toFixed(3);
const kd = fils => 'KD ' + money(fils);
const storeName = 'Biryani Pot - Savour';
$('.store-title').textContent = storeName;
const catalog = {
  meal: ['Steakhouse Burger Meal Large Size + Apple Pie', 1500, 2000, 'meal'],
  double: ['Double Cheeseburger', 3938, 4854, 'double'],
  chicken: ['Spicy Chicken Burger', 3750, 4854, 'chicken'],
  bacon: ['BBQ Bacon Burger', 3750, 4854, 'bacon'],
  classic: ['Classic Cheeseburger', 2000, 0, 'double'],
  grilled: ['Grilled Chicken Burger', 2500, 5000, 'chicken'],
  bbq: ['BBQ Beef Burger', 2500, 5000, 'bacon'],
  fries: ['French Fries', 1000, 0, 'fries'],
  curly: ['Curly Fries', 1500, 0, 'curly'],
  pie: ['Apple Pie', 500, 0, 'pie'],
  cola: ['Coca Cola', 500, 0, 'cola'],
  sprite: ['Sprite', 500, 0, 'sprite'],
  orange: ['Coca Orange', 500, 0, 'orange'],
  curry: ['Beef Curry Brisket in a Large Large Brisket', 2375, 3392, 'extras/curry'],
  brisket: ['Beef Curry Brisket in a Large Large Brisket', 2000, 0, 'extras/brisket'],
  burger: ['Beef Curry Brisket', 2000, 0, 'extras/burger'],
  noodles: ['Beef Curry Brisket', 2000, 0, 'extras/noodles'],
  soup: ['Beef Curry Brisket', 2000, 0, 'extras/soup']
};
const menus = {
  promo: ['meal', 'double', 'chicken', 'bacon'],
  picks: ['grilled', 'bbq', 'chicken', 'double'],
  canteen: ['classic', 'meal', 'grilled', 'bbq', 'fries', 'curly', 'pie']
};
const menuInfo = [
  ['Frango desfiado com tempero da Van "Catupiry Original" Obs. 20cm', '#1 Best seller', '50% off after voucher', 'Customisable'],
  ['Escolha até 6 recheios e bom apetite!!', 'Ordered before', '40% off', 'Customisable'],
  ['Escolha até 6 recheios e bom apetite!!', 'Ordered before', '40% off', '1st order', 'Customisable'],
  ['Serve for 3 · Popular Toppings in One Bowl! · All Soup & Mixian default separated', '', '50% off after voucher'],
  ['Ingredients includ: (non-spicy Beef', '', '50% off KWD 5 +'],
  ['Ingredients includ: (non-spicy Beef'],
  ['Ingredients includ: (non-spicy Beef']
];
const content = $('.content');
const panel = $('.journey');
const extras = $('.extras');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const scrollPositions = new Map();
const cartButton = $('.store .checkout');
const categories = $$('.categories [data-section]');
const initialCart = [{id: 'classic', quantity: 1, unit: 2000}];
const state = JSON.parse(sessionStorage.getItem('keeta-demo') || 'null') || {
  cart: initialCart, orders: [], mode: 'Delivery', favorite: false, voucher: false,
  note: '', instructions: '', address: 'Mei Common Building, Namsan Street, Hong Kong',
  utensils: false, unavailable: false, payment: 'Visa •••• 1224'
};
let page = '';
let filter = 0;
let countdown;
let messageTimer;
let draftOrder = null;
const total = () => state.cart.reduce((sum, item) => sum + item.quantity * item.unit, 0);
const count = () => state.cart.reduce((sum, item) => sum + item.quantity, 0);
const saving = () => total() >= 3000 ? 2000 : total() >= 2000 ? 1000 : 0;
const discount = () => state.voucher ? saving() : 0;
const payAmount = () => total() - discount();
const amount = value => `<span class="total"><small>KD</small>${money(value)}</span>`;
const icon = name => `<img class="icon" src="${previewAsset(`assets/${name}.svg`)}" alt="">`;
const forward = `<span class="forward">${icon('chevron')}</span>`;
const status = () => '<div class="status" aria-hidden="true"></div>';
function updateTime() {
  const now = new Date();
  const time = now.getHours() + ':' + String(now.getMinutes()).padStart(2, '0');
  $$('.status time').forEach(node => { node.textContent = time; });
}
function setupStatus() {
  $$('.status:empty').forEach(node => {
    node.innerHTML = '<time></time>' + icon('cellular') + icon('wifi') + '<span class="battery"></span>';
  });
  updateTime();
}
setupStatus();
setInterval(updateTime, 1000);
document.addEventListener('visibilitychange', updateTime);
if (navigator.getBattery) {
  navigator.getBattery().then(battery => {
    function updateBattery() {
      document.documentElement.style.setProperty('--charge', battery.level * 100 + '%');
    }
    updateBattery();
    battery.addEventListener('levelchange', updateBattery);
  }).catch(() => {});
}
const modes = () => ['Delivery', 'Pickup'].map(mode => `<button data-mode="${mode}" aria-pressed="${mode === state.mode}">${mode}</button>`).join('');
function picture(id) {
  const image = catalog[id][3];
  if (['double', 'chicken', 'bacon'].includes(image)) return `<span class="photo ${image}"></span>`;
  return `<img class="photo" src="${previewAsset(`assets/${image === 'meal' ? 'meal.jpg' : image + '.png'}`)}" alt="">`;
}
function price(id) {
  const [, unit, old] = catalog[id];
  return `<p class="price"><small>KD</small>${money(unit)}${old ? '<s>' + money(old) + '</s>' : ''}</p>`;
}
function card(id, offer = '') {
  return `<article><button data-product="${id}" class="product-card">
    <span class="dish">${picture(id)}${offer ? '<span class="discount">' + offer + '</span>' : ''}</span>
    ${price(id)}<span class="product-name">${catalog[id][0]}</span>
  </button>${inlineQuantity(id)}</article>`;
}
function inlineQuantity(id) {
  return id === 'meal' ? '' : `<div class="inline-counter" data-counter="${id}" hidden>
    <button data-remove="${id}" aria-label="Decrease ${catalog[id][0]}">${icon('minus')}</button>
    <span></span>
    <button data-product="${id}" aria-label="Increase ${catalog[id][0]}">${icon('increase')}</button>
  </div>`;
}
function row(id, info = []) {
  const [description, ...tags] = info;
  return `<div class="row-wrap"><button class="menu-row" data-product="${id}">
    <span class="row-copy"><strong>${catalog[id][0]}</strong>
      ${description ? '<span class="muted">' + description + '</span>' : ''}
      ${price(id)}
      <span class="tags">${tags.filter(Boolean).map(tag => '<small>' + tag + '</small>').join('')}</span>
    </span>
    <span class="dish">${picture(id)}</span>
  </button>${inlineQuantity(id)}</div>`;
}
$('#catalog').innerHTML = categories.map(button => {
  const key = button.dataset.section;
  const items = menus[key];
  const list = key === 'canteen' ? items.map((id, i) => row(id, menuInfo[i])).join('') :
    `<div class="rail products ${key}">${items.map(id => card(id, key === 'promo' ? '30% off' : '50% off')).join('')}</div>`;
  return `<section id="${key}"><h2>${button.textContent}</h2>${list}</section>`;
}).join('');
$('.options').innerHTML = modes();
const details = $('.details').innerHTML;
const storeNav = $('.store-nav');
function fadeNavigation(nav, offset) {
  const distance = nav.offsetHeight * 0.55;
  const opacity = distance ? Math.min(1, Math.max(0, offset / distance)) : 0;
  nav.style.setProperty('--nav-opacity', opacity);
}
function updateNav() {
  fadeNavigation(storeNav, content.scrollTop);
  const threshold = $('.categories').getBoundingClientRect().bottom + 6;
  const current = categories.filter(b => $('#' + b.dataset.section).getBoundingClientRect().top <= threshold).pop() || categories[0];
  if (!current.classList.contains('active')) {
    categories.forEach(b => b.classList.toggle('active', b === current));
    const nav = $('.categories');
    nav.scrollTo({left: current.offsetLeft - (nav.clientWidth - current.offsetWidth) / 2, behavior: 'smooth'});
  }
}
content.addEventListener('scroll', updateNav, {passive: true});
function jump(id) {
  const height = storeNav.offsetHeight + $('.categories').offsetHeight;
  content.scrollTo({top: content.scrollTop + $('#' + id).getBoundingClientRect().top - content.getBoundingClientRect().top - height,
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
}
function toast(text) {
  const notice = $('.notice');
  notice.textContent = text;
  notice.classList.add('show');
  clearTimeout(messageTimer);
  messageTimer = setTimeout(() => notice.classList.remove('show'), 1600);
}
function updateStore() {
  $('.city-row span').textContent = state.city || 'Riyadh';
  if (!saving()) state.voucher = false;
  sessionStorage.setItem('keeta-demo', JSON.stringify(state));
  cartButton.setAttribute('aria-label', 'Cart (' + count() + ')');
  $('.store .total span').textContent = money(total());
  $('.store .quantity span').textContent = count();
  const progressLabel = total() >= 3000 ? '30% off coupon unlocked!' :
    `Add KD ${Number(money(3000 - total()))} to save <em>KD 2</em>`;
  for (const label of $$('.saving strong')) {
    if (label.innerHTML !== progressLabel) label.innerHTML = progressLabel;
  }
  if (extras.open) {
    extras.querySelector('.total span').textContent = money(total());
    extras.querySelector('.quantity span').textContent = count();
    extras.querySelector('.checkout').disabled = !count();
  }
  document.documentElement.style.setProperty('--progress', Math.min(100, total() / 3000 * 100) + '%');
  $('.store [data-like]').setAttribute('aria-pressed', state.favorite);
  $$('.options button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === state.mode));
  const deliveryDetails = $('.details');
  if (deliveryDetails.dataset.mode !== state.mode) {
    deliveryDetails.dataset.mode = state.mode;
    deliveryDetails.innerHTML = state.mode === 'Delivery' ? details :
      '<div><strong>15-30min</strong>Pickup</div><div><strong>Free</strong>Pickup</div><div><strong>Keeta</strong>Pickup</div>';
  }
  $$('[data-product]').forEach(button => {
    const qty = state.cart.filter(item => item.id === button.dataset.product).reduce((sum, item) => sum + item.quantity, 0);
    button.querySelector('.dish')?.setAttribute('data-count', qty || '');
  });
  $$('[data-counter]').forEach(counter => {
    const line = state.cart.find(item => item.id === counter.dataset.counter);
    counter.hidden = !line;
    counter.querySelector('span').textContent = line?.quantity || '';
  });
  if (!$('.store').hidden) updateNav();
}
function addProduct(item, previous) {
  if (previous) state.cart = state.cart.filter(line => line !== previous);
  const match = state.cart.find(line => line.id === item.id && line.preset === item.preset &&
    String(line.choices) === String(item.choices));
  if (match) match.quantity += item.quantity;
  else state.cart.push(item);
  updateStore();
  if (!reducedMotion.matches) {
    const badge = extras.open ? extras.querySelector('.quantity') : cartButton.querySelector('.quantity');
    badge.getAnimations().forEach(animation => animation.cancel());
    badge.animate([{scale: '1'}, {scale: '1.09'}, {scale: '1'}], {duration: 260, easing: 'ease-out'});
  }
}
function add(id) {
  if (id === 'meal') return openPage('meal');
  addProduct({id, unit: catalog[id][1], quantity: 1});
  if (page === 'cart' || page === 'basket') updateCart();
}
function changeLine(index, delta) {
  const line = state.cart[index];
  if (!line) return;
  line.quantity += delta;
  if (!line.quantity) state.cart.splice(index, 1);
  updateStore();
  if (page === 'cart' || page === 'basket') updateCart();
}
function updateCart() {
  if (page === 'basket') {
    const active = document.activeElement;
    const key = active?.hasAttribute('data-plus') ? 'plus' : active?.hasAttribute('data-minus') ? 'minus' : null;
    const index = key ? active.dataset[key] : null;
    const product = active?.closest('.basket-line')?.dataset.item;
    render();
    if (key && index != null) {
      const next = tabPanel.querySelector(`[data-${key}="${index}"]`);
      if (next?.closest('.basket-line')?.dataset.item === product) next.focus({preventScroll: true});
    }
    return;
  }
  const target = panel;
  const scroll = target.querySelector('.flow-scroll');
  if (!count() || !scroll.querySelector('.line')) return render();
  const list = scroll.querySelector('section') || scroll;
  const rows = [...list.querySelectorAll('.line')];
  const after = list.querySelector('.preferences, .order-actions');
  state.cart.forEach((item, index) => {
    let row = rows[index];
    if (!row || row.dataset.item !== item.id || row.querySelector('.muted')?.textContent !== item.description) {
      const template = document.createElement('template');
      template.innerHTML = lines([item], true);
      const next = template.content.firstElementChild;
      if (row) row.replaceWith(next);
      else list.insertBefore(next, after);
      row = next;
    }
    row.querySelector('[data-minus]').dataset.minus = index;
    row.querySelector('[data-plus]').dataset.plus = index;
    const edit = row.querySelector('[data-edit]');
    if (edit) edit.dataset.edit = index;
    row.querySelector('.counter span').textContent = item.quantity;
    row.querySelector('.line-price').textContent = kd(item.unit * item.quantity);
  });
  rows.slice(state.cart.length).forEach(row => row.remove());
  target.querySelector('.flow-total .total').innerHTML = '<small>KD</small>' + money(total());
  target.querySelector('.promo-strip strong').textContent = cartPromotion();
}
function lines(cart, editable = false) {
  return cart.map((item, index) => `<div class="line" data-item="${item.id}">
    ${picture(item.id)}
    <div><strong>${catalog[item.id][0]}</strong>
      ${item.description ? '<p class="muted">' + item.description + '</p>' : ''}
      <p class="line-price">${kd(item.unit * item.quantity)}</p>
    </div>
    ${editable ? `<div class="line-controls">
      <div class="counter">
        <button aria-label="Decrease" data-minus="${index}">${icon('minus')}</button><span>${item.quantity}</span>
        <button aria-label="Increase" data-plus="${index}">${icon('increase')}</button>
      </div>
      ${item.id === 'meal' ? '<button data-edit="' + index + '">Edit</button>' : ''}
    </div>` : '<span class="line-qty">' + icon('cross') + item.quantity + '</span>'}
  </div>`).join('');
}
function bar(title, action, value = total()) {
  return `<div class="flow-bar"><div class="flow-total">${amount(value)}
    <button data-action="${action}">${title}</button></div></div>`;
}
function heading(title, extra = '') {
  return `${status()}<header class="flow-title"><button aria-label="Back" data-back>${icon('chevron')}</button>
    <strong>${title}</strong>${extra}</header>`;
}
function cartPromotion() {
  return total() >= 3000 ? '30% off available at checkout' : 'Add KD ' + money(3000-total()) + ' to save KD 2';
}
function cartPage() {
  const empty = !count();
  const clear = empty ? '' : '<button class="clear" aria-label="Clear cart" data-action="clear">' + icon('trash') + '</button>';
  return heading(storeName, clear) + `<div class="flow-scroll">
    ${empty ? '<div class="empty">Cart is empty<button data-page="store">Add item</button></div>' : lines(state.cart, true)}
    ${empty ? '' : `<div class="preferences">
      <button data-toggle="utensils" aria-pressed="${state.utensils}">${icon('cutlery')}Include cutlery</button>
      <button data-toggle="unavailable" aria-pressed="${state.unavailable}">${icon('stock')}If out of stock</button>
      <button data-field="note">${icon('note')}Note to restaurant${state.note ? icon('check') : ''}</button>
    </div>`}
    <h2>Anything else?</h2>
    <div class="rail products">${['cola','sprite','curly','pie','fries'].map(id => card(id)).join('')}</div>
  </div>` + (empty ? '' : bar('Check out','checkout') + `<button class="promo-strip" data-page="extras">
    <img src="assets/voucher.svg" alt=""><strong>${cartPromotion()}</strong>
    <span>Add item</span></button>`);
}
const extraIds = ['curry','brisket','burger','noodles','soup','fries','cola','pie','sprite','curly','orange','meal','classic','double','chicken','bacon'];
function setupExtras() {
  const filters = ['Recommended', 'KWD 0 - KWD1', 'KWD 1 - KWD2', 'KWD 2+'];
  const items = extraIds.map(id => {
    const info = id === 'curry' ? ['Spicy Chili Oil Noodles, San Francisco'] : [];
    return row(id, info);
  });
  extras.innerHTML = `<div class="rail filters">${filters.map((label, i) =>
    `<button data-filter="${i}" aria-pressed="${i === 0}">${label}</button>`).join('')}</div>
    <div class="flow-scroll">${items.join('')}</div>
    <footer>
      <button class="checkout" data-action="cart" aria-label="Cart">
        <span class="total"><small>KD</small><span></span></span>
        <span class="quantity"><img src="assets/cart.svg" alt=""><span></span></span>
      </button>
      <button class="saving" data-back>
        <span class="saving-icon"><img src="assets/ticket.svg" alt=""></span>
        <strong></strong><span class="add">Add item <img src="assets/up.svg" alt=""></span>
      </button>
    </footer>`;
}
function filterExtras(index) {
  filter = index;
  const rail = extras.querySelector('.filters');
  const selected = rail.children[index];
  for (const button of rail.children) button.setAttribute('aria-pressed', button === selected);
  const scroll = extras.querySelector('.flow-scroll');
  for (const item of scroll.children) {
    const price = catalog[item.querySelector('[data-product]').dataset.product][1];
    item.hidden = index === 1 ? price > 1000 : index === 2 ? price <= 1000 || price > 2000 : index === 3 && price <= 2000;
  }
  scroll.scrollTop = 0;
  const left = selected.offsetLeft - rail.offsetLeft;
  if (!index) rail.scrollLeft = 0;
  else if (left < rail.scrollLeft || left + selected.offsetWidth > rail.scrollLeft + rail.clientWidth) {
    rail.scrollTo({left: left - (rail.clientWidth - selected.offsetWidth) / 2, behavior: reducedMotion.matches ? 'instant' : 'smooth'});
  }
  if (!reducedMotion.matches && extras.open) {
    scroll.animate([{opacity: .45, transform:'translateY(5px)'}, {opacity: 1, transform:'none'}], {duration: 170, easing: 'ease-out'});
  }
}
setupExtras();
function summary() {
  const original = state.cart.reduce((sum, item) => {
    const listPrice = item.id === 'meal' ? item.unit + 500 : catalog[item.id][2] || item.unit;
    return sum + listPrice * item.quantity;
  }, 0);
  const promotions = original - total();
  return `<section class="summary"><strong>Order total <span>${kd(payAmount())}</span></strong>
    <p>Items fee <span>${kd(original)}</span></p>
    ${promotions ? '<p>Promotions <em>−' + kd(promotions) + '</em></p>' : ''}
    ${discount() ? '<p>Voucher <em>−' + kd(discount()) + '</em></p>' : ''}
    ${state.mode === 'Delivery' ? '<p>Delivery Fee <span class="free"><s>KD 1.000</s> Free</span></p>' : ''}
  </section>`;
}
const cardLogo = () => icon(state.payment.startsWith('Visa') ? 'visa' : 'mastercard');
const arrival = '16:42 - 16:55';
function checkoutFooter() {
  const voucher = saving();
  const applied = discount() > 0;
  const label = applied ? 'Best voucher applied!' :
    voucher ? 'Save <em>' + kd(voucher) + '</em> with voucher' :
    'Add KD ' + money(2000-total()) + ' to save KD 1';
  return `<div class="flow-bar">
    <div class="flow-total">
      <span class="total">
        ${applied ? '<img src="assets/voucher/applied.png" alt="">' : ''}
        <small>KD</small>${money(payAmount())}
      </span>
      <button data-action="pay">Pay</button>
    </div>
  </div>
  <div class="promo-strip${applied ? ' applied' : ''}">
    <img class="voucher-mark" src="${previewAsset(`assets/voucher/${applied ? 'celebrate' : 'offer'}.png`)}" alt="">
    <strong aria-live="polite">${label}</strong>
    <button data-action="${voucher ? 'voucher' : 'extras'}">${applied ? 'Undo' : voucher ? 'Apply' : 'Add item'}</button>
  </div>`;
}
function celebrateVoucher() {
  if (reducedMotion.matches) return;
  const strip = panel.querySelector('.promo-strip');
  const ribbons = document.createElement('img');
  ribbons.className = 'voucher-ribbons';
  ribbons.src = previewAsset('assets/voucher/ribbons.png');
  ribbons.alt = '';
  strip.append(ribbons);
  const effect = ribbons.animate([
    {opacity: 0, transform: 'translateY(30%) scale(.86)'},
    {opacity: 1, transform: 'translateY(0) scale(1)', offset: .3},
    {opacity: 1, transform: 'translateY(-6%)', offset: .56},
    {opacity: 0, transform: 'translateY(36%)'}
  ], {duration: 1050, easing: 'ease-out'});
  effect.onfinish = () => ribbons.remove();
  strip.querySelector('.voucher-mark').animate([
    {transform:'scale(.7) rotate(-12deg)'}, {transform:'scale(1.18) rotate(5deg)'}, {transform:'none'}
  ], {duration: 360, easing: 'ease-out'});
}
function checkoutPage() {
  const delivery = state.mode === 'Delivery';
  const voucher = saving();
  return heading('Check out', '<div class="options">' + modes() + '</div>') + `<div class="flow-scroll">
    <section class="address">
      <button ${delivery ? 'data-field="address"' : 'disabled'}>${icon('pin')}<span>${delivery ? escapeText(state.address) : storeName}</span>${delivery ? forward : ''}</button>
      <div class="arrival">${icon('clock')}<span>Est. arrival ${arrival}</span></div>
      ${delivery ? '<button class="instructions" data-field="instructions"><span>' + (escapeText(state.instructions) || 'Delivery instructions') + '</span>' + icon('edit') + '</button>' : ''}
    </section>
    <section class="voucher-info"><button data-action="${voucher ? 'voucher' : 'extras'}">
      ${icon('voucher')}${discount() ? '30% off voucher applied' : '30% off voucher'}${forward}
    </button></section>
    ${summary()}
    <section class="payment-method">
      <button class="payment" data-action="payment"><strong>Payment method</strong>${forward}</button>
      <button class="card-number" data-action="payment">${cardLogo()}${escapeText(state.payment)}<span class="selected-card"></span></button>
    </section>
    <section><strong>${storeName}</strong>${lines(state.cart)}</section>
  </div>` + checkoutFooter();
}
function escapeText(text) {
  const node = document.createElement('span');
  node.textContent = text;
  return node.innerHTML;
}
function reviewPage() {
  draftOrder = {items: structuredClone(state.cart), mode: state.mode, address: state.address, payment: state.payment,
    total: payAmount(), saved: discount(), instructions: state.instructions, note: state.note};
  return status() + `<div class="flow-scroll review">
    <div class="saved">
      <img src="assets/payment-cards.png.webp" alt="">
      <h2>${discount() ? '<em>' + kd(discount()) + '</em><br>Saved' : kd(payAmount())}</h2>
      <p>${discount() ? 'Best voucher applied' : 'Order total'}</p>
    </div>
    <section><h2>Placing order…</h2>
      <div><strong>${state.mode === 'Delivery' ? 'Address' : 'Pickup'}</strong>
        <p>${state.mode === 'Delivery' ? escapeText(state.address) : storeName}</p>
        ${state.mode === 'Delivery' && state.instructions ? '<p>' + escapeText(state.instructions) + '</p>' : ''}
      </div>
      <div><strong>Est.arrival</strong><p>${arrival}</p></div>
      <div><strong>Payment</strong>
        <p class="review-payment">${cardLogo()}<span>****${escapeText(state.payment.slice(-4))}</span><span>${kd(payAmount())}</span></p>
      </div>
      <div><strong>Items</strong>
        ${state.cart.map(item => `<p>${item.quantity} × ${catalog[item.id][0]}</p>`).join('')}
        ${state.note ? '<p>' + escapeText(state.note) + '</p>' : ''}
      </div>
    </section>
  </div><div class="confirm"><button data-back>Go back</button><button data-action="confirm">Looking good (5s)</button></div>`;
}
function checkoutOrder() {
  if (!draftOrder || page !== 'review') return;
  clearInterval(countdown);
  state.orders.unshift({...draftOrder, date: new Date().toLocaleString('en-GB')});
  draftOrder = null;
  state.cart = [];
  state.voucher = false;
  state.note = '';
  state.instructions = '';
  updateStore();
  openPage('orders', true);
}
function searchPage() {
  return heading('Search') + '<input class="search" type="search" placeholder="Search" aria-label="Search"><div class="flow-scroll results"></div>';
}
function search(query = '') {
  $('.results').innerHTML = Object.keys(catalog).filter(id => catalog[id][0].toLowerCase().includes(query.trim().toLowerCase())).map(id => row(id)).join('');
}
function categoryPage() {
  return heading('Menu') + '<div class="flow-scroll profile">' + categories.map(b => `<button data-section="${b.dataset.section}">${b.textContent} ${forward}</button>`).join('') + '</div>';
}
const pages = {cart: cartPage, checkout: checkoutPage, review: reviewPage,
  orders: ordersPage, profile: profilePage, basket: basketPage, search: searchPage, categories: categoryPage};
function render(reset = false) {
  const isTab = tabRoutes.includes(page);
  const target = isTab ? tabPanel : panel;
  const scroll = target.querySelector('.flow-scroll');
  const position = reset ? scrollPositions.get(page)?.top || 0 : scroll?.scrollTop || 0;
  const rail = scroll?.querySelector('.rail');
  const horizontal = reset ? scrollPositions.get(page)?.left || 0 : rail?.scrollLeft || 0;
  const query = panel.querySelector('.search')?.value || '';
  target.className = (isTab ? 'tab-panel ' : 'journey ') + (page === 'checkout' ? 'checkout-page' : page);
  if (isTab && reset) target.classList.add('entering');
  target.setAttribute('aria-label', page);
  const markup = pages[page]();
  if (!reset && page === 'checkout') {
    const updated = document.createElement('template');
    updated.innerHTML = markup;
    for (const selector of ['.address', '.voucher-info', '.summary', '.payment-method', '.flow-bar', '.promo-strip']) {
      const old = target.querySelector(selector);
      const next = updated.content.querySelector(selector);
      if (!old.isEqualNode(next)) old.replaceWith(next);
    }
  } else target.innerHTML = markup;
  setupStatus();
  if (page === 'search') {
    $('.search').value = query;
    search(query);
  }
  if (!isTab && !panel.open) panel.showModal();
  const nextScroll = target.querySelector('.flow-scroll');
  nextScroll.scrollTop = position;
  const nextRail = nextScroll.querySelector('.rail');
  if (nextRail) nextRail.scrollLeft = horizontal;
  updateStore();
}
function showPage(route, editingItem = null) {
  const previous = page;
  const previousView = tabRoutes.includes(previous) ? tabPanel : panel;
  const previousScroll = previousView.querySelector('.flow-scroll');
  if (previousScroll && previousView.getAttribute('aria-label') === previous) {
    scrollPositions.set(previous, {top: previousScroll.scrollTop, left: previousScroll.querySelector('.rail')?.scrollLeft});
  }
  clearInterval(countdown);
  page = route;
  const showStore = ['store', 'meal', 'search', 'categories', 'extras'].includes(route) ||
    (['cart','checkout','review'].includes(route) && history.state?.fromStore);
  $('.home').hidden = showStore;
  $('.store').hidden = !showStore;
  if (showStore) updateNav();
  if (route === 'meal') return showMeal(editingItem);
  if (route === 'extras') {
    panel.close();
    if (!extras.open) {
      extras.showModal();
      filterExtras(0);
    }
    updateStore();
    if ($('.meal').open) hideMeal();
    return;
  }
  if (extras.open) extras.close();
  if ($('.meal').open) hideMeal();
  if (!route || tabRoutes.includes(route) || route === 'store') {
    panel.close();
    if (route === 'store') {
      if (!previous || tabRoutes.includes(previous)) enterScreen($('.store'));
      return;
    }
    selectTab(route);
    if (route && route !== 'home') render(true);
    else if (previous) enterScreen($('.home-feed'));
    return;
  }
  const changingPanel = panel.open && panel.getAttribute('aria-label') !== route;
  render(true);
  if (changingPanel && !reducedMotion.matches) {
    panel.animate([{opacity: .65, transform: 'translateX(4%)'}, {opacity: 1, transform: 'none'}],
      {duration: 230, easing: 'cubic-bezier(.22,.85,.23,1)'});
  }
  if (route === 'review') {
    let seconds = 5;
    countdown = setInterval(() => {
      seconds--;
      if (seconds === 0) checkoutOrder();
      else $('[data-action="confirm"]').textContent = 'Looking good (' + seconds + 's)';
    }, 1000);
  }
}
function enterScreen(screen) {
  if (reducedMotion.matches) return;
  screen.animate([{opacity: .6, transform: 'translateY(6px)'}, {opacity: 1, transform: 'none'}],
    {duration: 230, easing: 'cubic-bezier(.22,.85,.23,1)'});
}
function openPage(route, replace = false, editingItem = null) {
  if (route === page) return;
  if (tabRoutes.includes(route) && tabRoutes.includes(page)) replace = true;
  if (route === 'store' && page === 'cart' && history.state?.fromStore) return closePage();
  if (route === 'home') {
    history.replaceState(null, '', location.pathname);
    showPage('');
    return;
  }
  if (route === 'extras' && (!page || tabRoutes.includes(page))) openPage('store');
  if (!tabRoutes.includes(route)) scrollPositions.delete(route);
  const fromStore = page === 'store' || page === 'extras' || (panel.open && history.state?.fromStore);
  history[replace ? 'replaceState' : 'pushState']({route, fromStore}, '', '#' + route);
  showPage(route, editingItem);
}
function closePage() {
  if (history.state?.route) history.back();
  else showPage('');
}
window.addEventListener('popstate', () => {
  const route = history.state?.route;
  showPage(!count() && ['checkout','review'].includes(route) ? 'orders' : route || '');
});
panel.addEventListener('cancel', event => {
  event.preventDefault();
  closePage();
});
extras.addEventListener('cancel', event => {
  event.preventDefault();
  closePage();
});
extras.addEventListener('click', event => {
  if (event.target === extras && event.clientY < extras.getBoundingClientRect().top) closePage();
});
function chooseField(key) {
  const titles = {city: 'City', address: 'Address', note: 'Note to restaurant', instructions: 'Delivery instructions'};
  const entry = document.createElement('dialog');
  entry.className = 'entry';
  entry.innerHTML = `<form method="dialog"><strong>${titles[key]}</strong><textarea autofocus maxlength="240"></textarea>
    <div><button value="cancel">Cancel</button><button value="save">Done</button></div></form>`;
  entry.querySelector('textarea').value = key === 'city' ? state.city || 'Riyadh' : state[key];
  entry.addEventListener('close', () => {
    const value = entry.querySelector('textarea').value.trim();
    if (entry.returnValue === 'save' && (value || ['note','instructions'].includes(key))) {
      state[key] = value;
      updateStore();
      if (panel.open) render();
    }
    entry.remove();
  });
  document.body.append(entry);
  entry.showModal();
}
const actions = {
  clear() {
    state.cart = [];
    updateStore();
    render();
  },
  checkout() { openPage('checkout'); },
  cart() { openPage('cart', true); },
  extras() { openPage('extras'); },
  voucher() {
    state.voucher = !state.voucher;
    render();
    if (state.voucher) celebrateVoucher();
  },
  payment() {
    state.payment = state.payment.startsWith('Visa') ? 'Mastercard •••• 4321' : 'Visa •••• 1224';
    if (page === 'profile') {
      updateStore();
      toast(state.payment);
    } else render();
  },
  pay() { openPage('review'); },
  confirm: checkoutOrder
};
document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const data = button.dataset;
  if (data.page) openPage(data.page);
  else if ('back' in data) closePage();
  else if (data.product) add(data.product);
  else if (data.remove) changeLine(state.cart.findIndex(item => item.id === data.remove), -1);
  else if (data.action) actions[data.action]();
  else if (data.section) {
    if (panel.open) closePage();
    jump(data.section);
  } else if (data.mode) {
    state.mode = data.mode;
    if (page === 'checkout') render();
    else updateStore();
  } else if (data.filter) {
    if (filter !== Number(data.filter)) filterExtras(Number(data.filter));
  } else if (data.plus) changeLine(data.plus, 1);
  else if (data.minus) changeLine(data.minus, -1);
  else if (data.edit) {
    openPage('meal', false, state.cart[data.edit]);
  } else if (data.field) chooseField(data.field);
  else if (data.toggle) {
    state[data.toggle] = !state[data.toggle];
    button.setAttribute('aria-pressed', state[data.toggle]);
    updateStore();
  } else if (data.reorder) {
    for (const item of state.orders[data.reorder].items) addProduct(structuredClone(item));
    state.voucher = false;
    updateStore();
    openPage('cart');
  } else if ('like' in data) {
    state.favorite = !state.favorite;
    updateStore();
  } else if ('share' in data) {
    if (navigator.share) navigator.share({title: storeName, text: storeName}).catch(() => {});
    else navigator.clipboard?.writeText(storeName).then(() => toast(storeName));
  }
});
panel.addEventListener('input', event => {
  if (event.target.matches('.search')) search(event.target.value);
});
updateStore();
if (history.state?.route && history.state.route !== 'review') {
  window.addEventListener('DOMContentLoaded', () => showPage(history.state.route));
}
