const tabRoutes = ['home', 'orders', 'profile', 'basket'];
const tabPanel = document.querySelector('.tab-panel');
const nav = document.createElement('nav');
nav.className = 'bottom-tabs';
nav.setAttribute('aria-label', 'Main navigation');
nav.innerHTML = `<div>
  <button data-page="home" aria-label="Home" aria-current="page">
    <img src="assets/tabs/home-outline.svg" alt=""><img src="assets/home/home.svg" alt="">
  </button>
  <button data-page="orders" aria-label="My orders">
    <img src="assets/home/orders.svg" alt=""><img src="assets/tabs/orders-active.png" alt="">
  </button>
  <button data-page="profile" aria-label="Profile">
    <img src="assets/home/profile.png" alt=""><img src="assets/tabs/profile-active.svg" alt="">
  </button>
</div><button data-page="basket" aria-label="Cart"><img src="assets/home/cart.svg" alt=""></button>`;
document.querySelector('.home').append(nav);

function selectTab(route) {
  const active = route || 'home';
  for (const button of nav.querySelectorAll('button')) {
    if (button.dataset.page === active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  }
  $('.home-feed').hidden = active !== 'home';
  tabPanel.hidden = active === 'home';
}

const sampleOrders = [
  {name:'McDonald’s (Argyle Wong )', logo:'mcdonald', photos:['wrap'], arrival:'10:25-10:35'},
  {name:'Happy potato time', logo:'maestro', photos:['roti','milk','chocolate'], total:2900},
  {name:'Macau atack curry', logo:'macau', photos:['curry'], total:2900, closed:true}
];
// Derive progress from the order timestamp so backgrounding and reloads keep time.
const stageDuration = 120000;
let trackingTimer;
const orderClock = time => new Date(time).toLocaleTimeString('en-GB', {hour:'2-digit', minute:'2-digit'});
function arrivalWindow(end) {
  return orderClock(end - 60000) + ' – ' + orderClock(end);
}
function orderProgress(order, now = Date.now()) {
  const pickup = order.mode === 'Pickup';
  const stages = pickup
    ? ['Preparing your order', 'Ready for pickup', 'Order completed']
    : ['Preparing your order', 'Courier heading to store', 'Delivering to you', 'Order completed'];
  const elapsed = Math.max(0, now - order.placedAt) + (order.skippedTime || 0);
  const stage = order.placedAt ? Math.min(stages.length - 1, Math.floor(elapsed / stageDuration)) : stages.length - 1;
  const done = stage === stages.length - 1;
  const remaining = done ? 0 : stageDuration - elapsed % stageDuration;
  const seconds = Math.ceil(remaining / 1000);
  const eta = order.placedAt ? order.eta || order.placedAt + stageDuration * (stages.length - 1) : 0;
  const completedAt = eta ? order.placedAt + stageDuration * (stages.length - 1) - (order.skippedTime || 0) : 0;
  return {stage, done, pickup, label: stages[stage], remaining, elapsed,
    early: completedAt > 0 && completedAt < eta - 60000,
    timer: Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0'),
    arrival: arrivalWindow(eta), completedAt: completedAt ? orderClock(completedAt) : order.date};
}
function orderCard(order, index) {
  const sample = !order.items;
  const progress = sample ? null : orderProgress(order);
  const active = progress && !progress.done;
  const multiple = sample ? order.photos.length > 1 : order.items.length > 1;
  const qty = sample ? order.photos.length : order.items.reduce((n, item) => n + item.quantity, 0);
  const title = qty > 1 ? qty + ' items' : '1 × ' + (sample ? 'Sour and Spicy Fish' : catalog[order.items[0].id][0]);
  const detail = sample ? (multiple ? '2 × Sour and Spicy Fish Roti...' : 'Sour and Spicy Fish Rice Combo')
    : qty === 1 ? order.items[0].description ? itemDescription(order.items[0]) : order.mode
    : order.items.map(item => item.quantity + ' × ' + catalog[item.id][0]).join(', ');
  const photos = sample ? order.photos.map(photo => `<img src="${previewAsset(`assets/tabs/${photo}.png`)}" alt="">`)
    : order.items.slice(0, 3).map(item => picture(item.id));
  const [minimum, rate] = offerTiers(order.shop, order.market)[0];
  const offer = order.closed ? 'Closed · Opens at 10:30 AM' :
    'Latest offer <em>' + (sample ? '40' : rate) + '% off</em> ' + kd(sample ? 2400 : minimum, order.market);
  return `<article class="order-card" data-order-index="${index}" data-stage="${progress?.stage ?? ''}">
    <div class="order-main">
      <div class="order-store">
        <img src="${sample ? previewAsset('assets/tabs/' + order.logo + '.png') : merchantLogo(order.shop)}" alt="">
        <div><strong>${order.name || storeName} ${forward}</strong><span>${offer}</span></div>
        ${order.arrival ? '' : '<small>' + (active ? 'In progress' : progress?.pickup ? 'Picked up' : 'Delivered') + '</small>'}
        ${sample ? '' : '<button class="open-order" aria-label="View order" data-track="' + index + '"></button>'}
      </div>
      <div class="order-summary">
        <div><span>${title}</span><small>${detail}</small></div>${photos.join('')}
        ${sample ? '' : '<button class="open-order" aria-label="Order details" data-track="' + index + '"></button>'}
      </div>
      <div class="order-bottom">${active ?
        `<div><strong>${progress.label}</strong><small>${progress.pickup ? 'Pickup' : 'Est. arrival'} ${progress.arrival}</small></div>
        <button class="track-button" data-track="${index}">Track order</button>` : order.arrival ?
        '<span>Est arrival ' + order.arrival + '</span><strong class="arrival-code">5539</strong>' :
        `<div><strong>${kd(order.total, order.market)}</strong><small>${order.date || '2026/05/23 12:30'}</small></div>
        <button ${sample ? 'data-info="Order again"' : 'data-reorder="' + index + '"'}>Order again</button>`}
      </div>
    </div>
    ${active || order.arrival ? '' : `<div class="rating-row">Rate the store to help others
      <div>${[1,2,3,4,5].map(n => `<button aria-label="${n} stars" data-rating="${n}" data-order="${index}"
        aria-pressed="${n <= (order.rating || 0)}">${icon('star')}</button>`).join('')}</div></div>`}
  </article>`;
}
function ordersPage() {
  return status() + '<h1 class="tab-title">My orders</h1><div class="flow-scroll order-feed">' +
    (state.orders.length ? state.orders : sampleOrders).map(orderCard).join('') + '</div>';
}

function trackingBill(order) {
  const bill = order.bill;
  const amount = value => kd(value, order.market);
  const row = (label, value) => value ? `<p><span>${label}</span><span>${value < 0 ? '−' : ''}${amount(Math.abs(value))}</span></p>` : '';
  return `<details class="tracking-bill">
    <summary>Bill summary ${forward}</summary>
    ${bill ? row('Items fee', bill.items) + row('Delivery fee', bill.deliveryPaid) + row('Voucher', -bill.voucher) + row('Visa discount', -bill.visa)
      + row('Club discount', -bill.club) + (bill.fee ? row(bill.club ? 'Club fee' : 'Voucher pack', bill.fee) : '') : ''}
    <p><span>${escapeText(order.payment || '')}</span><strong>${amount(order.total)}</strong></p>
    <small>${order.date}</small>
  </details>`;
}
const trackingIcon = name => icon('track-' + name);
const stageSymbols = [
  'M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v17l-3-2-3 2-3-2-3 2-3-2-3 2z M7 7v2h10V7z M7 12v2h7v-2z',
  'M3 11h18l-1 6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z M1 10V8h22v2z M7 6 5 2h2l2 4z M13 6l-2-4h2l2 4z',
  'M2 6h7v7H2z M12 7h5l2 7h2v3h-4l-2-6h-2l-2 6H7v-3h3z M8 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M22 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  'M2 9 12 2l10 7v11q0 2-2 2H4q-2 0-2-2z M11 13v6h2v-6z'
];
function deliveryTracking(order, progress, logo) {
  const {stage, arrival, remaining} = progress;
  const heading = ['Confirming order', 'Heading to restaurant', 'Heading to you'][stage];
  const minutes = Math.ceil(remaining / 60000);
  const amount = currency(order.market) + ' 10';
  const deadline = arrival.split(' – ')[1];
  const count = order.items.reduce((sum, item) => sum + item.quantity, 0);
  const chat = (action, name) => `<button class="contact-icon" data-action="${action}" aria-label="Chat with ${name}">${trackingIcon('chat')}</button>`;
  const photos = order.items.flatMap(item => Array(Math.min(item.quantity, 4)).fill(picture(item.id))).slice(0, 4);
  return status() + `<div class="flow-scroll tracking-feed delivery-feed" data-stage="${stage}">
    <div class="delivery-map">
      <div class="map-actions">
        <button aria-label="Back" data-back>${icon('chevron')}</button>
        <button aria-label="Order assistance" data-action="trackingHelp">${trackingIcon('help')}</button>
      </div>
      ${stage < 2 ? '<img class="map-store" src="assets/track-shop.svg" alt="">' : '<img class="map-house" src="assets/track-house.png" alt="">'}
      <div class="map-position">
        <button class="map-caption" data-action="nextStage" aria-label="${heading} · Next stage">
          ${stage ? '' : '<img src="' + logo + '" alt="">'}
          <span><strong>${heading}</strong>${stage ? '<small>Arrives in <b class="stage-minutes">' + minutes + '</b> min</small>' : ''}</span>
        </button>
        ${stage ? '<img class="map-rider" src="assets/track-courier.png" alt="">' : ''}
      </div>
      <button class="map-center" data-action="centerMap" aria-label="Center map"><span></span></button>
    </div>
    <section class="arrival-card">
      <div class="arrival-heading"><div><strong>${arrival}</strong><small>Estimated arrival</small></div>
        ${stage ? '<button class="code-pill" data-action="showCode" aria-label="Delivery code ' + order.code + '">' + order.code + '</button>' : ''}
      </div>
      <button class="delivery-progress" data-action="nextStage" aria-label="${heading} · Next stage">
        ${stageSymbols.map((path, i) => `<span class="${i <= stage ? 'reached' : ''}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="white" fill-rule="evenodd" d="${path}"/></svg></span>`).join('')}
      </button>
      <button class="tracking-promise" data-action="trackingPromise">
        ${icon('checkout-promise')}<span>Get a <b>${amount}</b> voucher if delivered after ${deadline}</span>${forward}
      </button>
    </section>
    <div class="tracking-info">
      <h3>Order assistance</h3>
      <div class="assistance-actions">
        <button data-action="editOrderAddress">Edit address</button>
        <button data-action="remindOrder">Send reminders</button>
      </div>
      ${stage ? `<div class="tracking-courier"><img src="assets/track-courier.png" alt="">
        <div><strong>Hassan</strong><small>Motorcycle · 5645ABB</small></div>
        <button class="contact-icon" data-action="courierInfo" aria-label="Courier information">⋮</button>
        <button class="contact-icon" data-action="callCourier" aria-label="Call courier">${trackingIcon('call')}</button>
        ${chat('chatCourier','courier')}
      </div>` : ''}
      <div class="tracking-merchant"><img src="${logo}" alt="">
        <button data-action="showItems">${order.name} ${forward}</button>
        ${chat('chatStore','restaurant')}
      </div>
      <button class="tracking-photos" data-action="showItems" aria-label="View order items">
        ${photos.join('')}<span>${count}<small>${count === 1 ? 'item' : 'items'}</small></span>
      </button>
      <div class="tracking-address">${icon('checkout-pin')}<div><strong>To Home</strong>
        <p>${escapeText(order.address)}</p>
        <button data-action="editOrderInstructions" ${order.instructions ? 'translate="no"' : ''}>${escapeText(order.instructions || 'Add delivery instructions')} ${forward}</button></div>
        <button class="contact-icon" data-action="editOrderAddress" aria-label="Edit address">${trackingIcon('edit')}</button>
      </div>
      <div class="tracking-payment">${cardLogo(order.payment)}<div>${escapeText(order.payment)} · ${kd(order.total, order.market)}<small>${order.date}</small></div></div>
      ${trackingBill(order)}
    </div>
  </div>`;
}
function deliveredSummary(order, progress, logo) {
  const amount = value => kd(value, order.market);
  const count = order.items.reduce((sum, item) => sum + item.quantity, 0);
  const photos = order.items.flatMap(item => Array(Math.min(item.quantity, 4)).fill(picture(item.id))).slice(0, 4);
  const items = order.items.map(item => `<div class="delivered-item">
    ${picture(item.id)}<div>${catalog[item.id][0]}${item.description ? '<small>' + itemDescription(item) + '</small>' : ''}</div>
    <small>× ${item.quantity}</small></div>`).join('');
  const bill = order.bill;
  const row = (title, value, style = '') => `<p class="${style}"><span>${title}</span><span>${value}</span></p>`;
  const deduction = (title, value) => value ? row(title, '−' + amount(value), 'deduction') : '';
  const prices = bill ? row('Item total', amount(bill.items + (bill.promotions || 0))) +
    deduction('Discount', bill.promotions) + deduction('Voucher', bill.voucher) + deduction('Visa discount', bill.visa) +
    deduction('Club discount', bill.club) + (bill.delivery === 0 ? '' : row('Delivery fee', bill.deliveryPaid ? amount(bill.deliveryPaid) : '<s>' + amount(bill.delivery ?? 1000) + '</s> <b>Free</b>')) +
    (bill.fee ? row(bill.club ? 'Club fee' : 'Voucher pack', amount(bill.fee)) : '') : '';
  const number = order.number || String(order.placedAt || '');
  const details = `<div class="delivered-detail">${items}
    <div class="delivered-prices">${prices}${row('Total paid', amount(order.total), 'paid')}</div>
    <div class="delivered-meta">
      ${number ? row('Order No.', '<button data-action="copyOrderNumber" aria-label="Copy order number">' + number.match(/.{1,4}/g).join(' ') + ' ⧉</button>') : ''}
      ${row('Order time', order.date)}${row('Payment time', order.date)}
      ${row('Payment method', escapeText(order.payment || '') + ' ' + amount(order.total))}
      ${order.placedAt ? row('Expected time', progress.arrival) : ''}
    </div>
  </div>`;
  const single = order.items[0];
  const preview = count === 1 ? `<div class="delivered-item single-item">${picture(single.id)}
    <div>1 × ${catalog[single.id][0]}${single.description ? '<small>' + itemDescription(single) + '</small>' : ''}</div></div>`
    : `<div class="delivered-photos">${photos.join('')}<span>${count}<small>items</small></span></div>`;
  return `<div class="delivered-products">
    <div class="delivered-merchant"><img src="${logo}" alt="">
      <button data-action="togglePriceSummary">${order.name} ${forward}</button>
      <button class="contact-icon" data-action="chatStore" aria-label="Chat with restaurant">${trackingIcon('chat')}</button>
    </div>
    <div class="delivered-preview">${preview}</div>
    <div class="delivered-detail-container" hidden>${details}</div>
    <button class="price-summary" data-action="togglePriceSummary" aria-expanded="false">
      <span>Price summary ${forward}</span><strong>${order.market === 'BR' ? 'R$' + money(order.total, order.market) : amount(order.total)}</strong>
    </button>
  </div>`;
}
function deliveredPage(order, progress, logo, index) {
  const deadline = progress.arrival.split(' – ')[1];
  const onTime = order.placedAt ? 'Arrived ' + (progress.completedAt === deadline ? 'by ' : 'before ') + deadline : 'Delivered';
  const brazil = order.market === 'BR';
  const choices = [1, 3, 5, 'Others'];
  return status() + `<div class="flow-scroll tracking-feed delivered-feed" data-market="${order.market}" data-stage="${progress.stage}">
    <div class="delivered-hero">
      <div class="map-actions"><button aria-label="Back" data-back>${icon('chevron')}</button>
        <button aria-label="Order assistance" data-action="trackingHelp">${trackingIcon('help')}</button></div>
      <div class="delivered-art" aria-hidden="true">
        ${brazil ? '<img src="assets/delivered-br.png" alt="" width="750" height="1180">' : `
          <img src="assets/delivered-rider.png" alt="" width="573" height="984">
          <img class="delivered-glove" src="assets/delivered-glove.png" alt="">
          <img class="delivered-logo" src="assets/delivered-logo.svg" alt="">`}
      </div>
      <h2>${progress.early ? 'Order arrived<br>early!' : 'Order<br>completed'}</h2>
      <button class="delivered-promise" data-action="trackingPromise">
        ${icon('checkout-promise')}<span>${onTime}${brazil ? ' as<br>' : '<br>'}<span class="promise-end">${brazil ? '' : 'as '}promised ${forward}</span></span>
      </button>
    </div>
    <div class="delivered-card">
      ${deliveredSummary(order, progress, logo)}
      <div class="delivered-rating">
        <strong>How was the food?</strong>
        <div>${[1,2,3,4,5].map(n => `<button aria-label="${n} stars" data-rating="${n}" data-order="${index}" aria-pressed="${n <= (order.rating || 0)}">${trackingIcon('rating')}</button>`).join('')}</div>
        <button class="order-again" data-reorder="${index}">Order again</button>
      </div>
    </div>
    <div class="tracking-info delivered-info">
      <h3>Common issues</h3>
      <div class="assistance-actions"><button data-action="reportItem">Report Item Issue</button></div>
      <div class="tracking-courier"><img src="assets/track-courier.png" alt="">
        <div><strong>Hassan</strong><small>Motorcycle · 5645ABB</small></div>
        <button class="contact-icon" data-action="courierInfo" aria-label="Courier information">⋮</button>
        <button class="contact-icon" data-action="callCourier" aria-label="Call courier">${trackingIcon('call')}</button>
        <button class="contact-icon" data-action="chatCourier" aria-label="Chat with courier">${trackingIcon('chat')}</button>
      </div>
      <div class="courier-tips">${choices.map(value => `<button data-action="courierTip" data-tip="${value}">${typeof value === 'number' ? currency(order.market) + (brazil ? '' : ' ') + value : value}</button>`).join('')}</div>
      <div class="tracking-address">${icon('checkout-pin')}<div><strong>To Home</strong><p>${escapeText(order.address || '')}</p></div></div>
    </div>
  </div>`;
}
function trackingPage() {
  const index = history.state.orderIndex;
  const order = state.orders[index];
  const progress = orderProgress(order);
  const {stage, done, pickup, label, timer, arrival, completedAt} = progress;
  const logo = merchantLogo(order.shop);
  if (!pickup && !done) {
    const artwork = order.market === 'BR' ? ['br.png'] : ['rider.png', 'glove.png', 'logo.svg'];
    for (const name of artwork) {
      const image = new Image();
      image.src = 'assets/delivered-' + name;
    }
  }
  if (!pickup) return done ? deliveredPage(order, progress, logo, index) : deliveryTracking(order, progress, logo);
  return heading('Order details') + `<div class="flow-scroll tracking-feed" data-stage="${stage}" data-complete="${done}">
    <section class="tracking-status">
      ${done ? '<small>' + completedAt + '</small>' : ''}
      <h2 aria-live="polite">${label}</h2>
      ${done ? `<div class="tracking-rating">How was the food?
        <div>${[1,2,3,4,5].map(n => `<button aria-label="${n} stars" data-rating="${n}" data-order="${index}" aria-pressed="${n <= (order.rating || 0)}">${icon('star')}</button>`).join('')}</div>
      </div><button class="track-button" data-reorder="${index}">Order again</button>` : `
        <p>Estimated pickup <strong>${arrival}</strong></p>
        <div class="stage-control"><span class="stage-timer">${timer}</span><button data-action="nextStage">Next stage ${forward}</button></div>`}
    </section>
    <section class="tracking-address">
      <strong>Pickup</strong>
      <p>${escapeText(order.name)}</p>
    </section>
    <section class="tracking-items">
      <div class="tracking-merchant"><img src="${logo}" alt=""><strong>${order.name}</strong><strong>${kd(order.total, order.market)}</strong></div>
      ${order.items.map(item => `<div class="tracking-line">${picture(item.id)}<div>${item.quantity} × ${catalog[item.id][0]}
        ${item.description ? '<small>' + itemDescription(item) + '</small>' : ''}</div></div>`).join('')}
      ${trackingBill(order)}
    </section>
  </div>`;
}
const currentOrder = () => state.orders[history.state.orderIndex];
function trackingDialog(title, body, field, save) {
  const dialog = document.createElement('dialog');
  dialog.className = 'entry tracking-dialog';
  dialog.innerHTML = `<form method="dialog"><strong>${title}</strong>${body}
    ${field ? '<textarea aria-label="' + title + '" maxlength="240" autofocus></textarea>' : ''}
    <div><button value="cancel">${save ? 'Cancel' : 'Done'}</button>
    ${save ? '<button value="save">' + (field?.button || (field ? 'Save' : 'Next stage')) + '</button>' : ''}</div></form>`;
  const input = dialog.querySelector('textarea');
  if (input) input.value = field.value || '';
  dialog.addEventListener('close', () => {
    dialog.remove();
    if (dialog.returnValue === 'save' && page === 'tracking') save(input?.value.trim());
  });
  document.body.append(dialog);
  dialog.showModal();
}
function editOrderField(field, title) {
  const order = currentOrder();
  trackingDialog(title, '', {value:order[field]}, value => {
    if (orderProgress(order).done || (!value && field === 'address')) return;
    order[field] = value;
    updateStore();
    render(true);
  });
}
function demoChat(target) {
  const order = currentOrder();
  const messages = (order.messages?.[target] || []).map(text => '<p translate="no">' + escapeText(text) + '</p>').join('');
  trackingDialog(target + ' · Demo chat', messages, {value:''}, value => {
    if (!value) return;
    ((order.messages ||= {})[target] ||= []).push(value);
    updateStore();
    demoChat(target);
  });
}
const trackingActions = {
  togglePriceSummary() {
    const toggle = panel.querySelector('.price-summary');
    const expanded = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(expanded));
    panel.querySelector('.delivered-preview').hidden = expanded;
    panel.querySelector('.delivered-detail-container').hidden = !expanded;
    if (expanded) playMotion(panel.querySelector('.delivered-detail'), [{opacity:.4},{opacity:1}], 220);
    panel.querySelector('.delivered-products').scrollIntoView({block:'nearest'});
  },
  async copyOrderNumber() {
    const order = currentOrder();
    const number = order.number || String(order.placedAt);
    try {
      await navigator.clipboard.writeText(number);
      trackingDialog('Order number copied', '<p>' + number + '</p>');
    } catch {
      trackingDialog('Order number', '<p>' + number + '</p>');
    }
  },
  reportItem() {
    const order = currentOrder();
    trackingDialog('Report Item Issue', order.items.map(item => '<p>' + catalog[item.id][0] + '</p>').join(''),
      {value:order.issue, button:'Submit'}, value => {
        if (!value) return;
        order.issue = value;
        updateStore();
        trackingDialog('Issue recorded', '<p>Demo · <span translate="no">' + escapeText(value) + '</span></p>');
      });
  },
  courierTip(button) {
    const order = currentOrder();
    const choice = button.dataset.tip;
    const label = currency(order.market);
    const value = choice === 'Others' ? '' : choice;
    trackingDialog('Tip Hassan', '<p>Demo · ' + label + '</p>', {value, button:'Confirm'}, input => {
      const tip = Number(language === 'pt-BR' ? input.replace(',', '.') : input);
      if (!(tip > 0 && Number.isFinite(tip))) return;
      trackingDialog('Tip confirmed', '<p>Demo · ' + label + ' ' + tip + '</p>');
    });
  },
  trackingHelp() {
    if (orderProgress(currentOrder()).done) {
      trackingDialog('Order assistance', '<p>Report an item issue or contact your courier below the order summary.</p>');
      return;
    }
    trackingDialog('Order assistance', '<p>Use Edit address or Send reminders below the map.</p>', null, advanceTracking);
  },
  centerMap() {
    panel.querySelector('.tracking-feed').scrollTo({top:0, behavior:reducedMotion.matches ? 'instant' : 'smooth'});
    playMotion(panel.querySelector('.map-position'), [{scale:1},{scale:1.08},{scale:1}], 360);
  },
  showCode() {
    trackingDialog('Delivery code', '<h2>' + currentOrder().code + '</h2><p>Show this code when receiving your order.</p>');
  },
  trackingPromise() {
    const order = currentOrder();
    const deadline = orderProgress(order).arrival.split(' – ')[1];
    trackingDialog('On-time Promise', '<p>Get a ' + currency(order.market) + ' 10 voucher if delivered after ' + deadline + '.</p>');
  },
  editOrderAddress() { editOrderField('address', 'Edit address'); },
  editOrderInstructions() { editOrderField('instructions', 'Delivery instructions'); },
  remindOrder() {
    const order = currentOrder();
    order.remindedAt = Date.now();
    updateStore();
    trackingDialog('Reminder sent', '<p>Demo · ' + (orderProgress(order).stage ? 'Courier' : 'Restaurant') + ' reminded at ' + orderClock(order.remindedAt) + '.</p>');
  },
  chatCourier() { demoChat('Hassan'); },
  chatStore() { demoChat(currentOrder().name); },
  courierInfo() { trackingDialog('Hassan', '<p>Motorcycle · 5645ABB</p>'); },
  callCourier() { trackingDialog('Hassan', '<p>Demo call · 5645ABB</p>'); },
  showItems() {
    const order = currentOrder();
    trackingDialog(order.name, order.items.map(item => '<p>' + item.quantity + ' × ' + catalog[item.id][0] + '</p>').join('') + trackingBill(order));
  }
};
function refreshTracking() {
  if (page === 'orders') {
    let active = false;
    for (const card of tabPanel.querySelectorAll('[data-order-index]')) {
      const order = state.orders[card.dataset.orderIndex];
      if (!order?.placedAt) continue;
      const progress = orderProgress(order);
      if (Number(card.dataset.stage) !== progress.stage) card.outerHTML = orderCard(order, Number(card.dataset.orderIndex));
      if (!progress.done) active = true;
    }
    if (!active) clearInterval(trackingTimer);
    return;
  }
  const order = state.orders[history.state.orderIndex];
  const progress = orderProgress(order);
  const feed = panel.querySelector('.tracking-feed');
  if (Number(feed.dataset.stage) !== progress.stage) {
    const billOpen = feed.querySelector('.tracking-bill')?.open;
    render(true);
    const bill = panel.querySelector('.tracking-bill');
    if (bill) bill.open = billOpen;
    if (progress.done) panel.querySelector('.tracking-feed').scrollTop = 0;
    if (progress.done) clearInterval(trackingTimer);
  }
  const timer = panel.querySelector('.stage-timer');
  if (timer) timer.textContent = progress.timer;
  const delivery = panel.querySelector('.delivery-feed');
  if (delivery) {
    const fraction = (progress.elapsed % stageDuration) / stageDuration;
    delivery.style.setProperty('--travel', String(fraction));
    delivery.style.setProperty('--progress', String((progress.stage + fraction) / 3));
    const minutes = delivery.querySelector('.stage-minutes');
    if (minutes) minutes.textContent = Math.ceil(progress.remaining / 60000);
  }
}
function startTracking() {
  clearInterval(trackingTimer);
  trackingTimer = setInterval(refreshTracking, 1000);
  refreshTracking();
}
function advanceTracking() {
  const order = state.orders[history.state.orderIndex];
  if (!order || orderProgress(order).done) return;
  order.skippedTime = (order.skippedTime || 0) + orderProgress(order).remaining;
  updateStore();
  refreshTracking();
}

function basketLine(item, index) {
  const [name] = catalog[item.id];
  const original = lineListPrice(item);
  const hasOffer = original > item.unit;
  const originalTotal = original * item.quantity;
  const priceDetail = hasOffer ? (clubPrices[item.id] && state.grillMember
    ? clubPriceTag(item.id)
    : `<span class="basket-offer">${discountLabel(item.unit, original)}</span><s>${kd(originalTotal)}</s>`) : '';
  return `<div class="line basket-line" data-item="${item.id}">
    ${picture(item.id)}
    <div class="basket-line-copy"><strong>${name}</strong>
      ${item.description ? `<p class="muted">${itemDescription(item)}</p>` : ''}
      <div class="basket-line-bottom"><div class="basket-price"><span class="line-price">${kd(item.unit * item.quantity)}</span>${priceDetail}</div>
        <div class="line-controls"><div class="counter">
          <button aria-label="Decrease" data-minus="${index}">${icon('minus')}</button><span>${item.quantity}</span>
          <button aria-label="Increase" data-plus="${index}">${icon('increase')}</button>
        </div>${specificationRoute(item.id) ? `<button class="basket-edit" data-edit="${index}">Edit</button>` : ''}</div>
      </div>
    </div>
  </div>`;
}
function basketPage() {
  const carts=Object.entries(state.carts).filter(([shop,items])=>items.length && cartAvailable(shop))
    .map(([shop,items])=>({shop,items})).sort((a,b)=>a.shop.localeCompare(b.shop));
  const cards=carts.map(({shop,items})=>{
    const isPizza=shop==='pizza',name=merchantNames[shop],route=merchantRoutes[shop];
    const subtotal=items.reduce((n,item)=>n+item.unit*item.quantity,0);
    const itemSavings=items.reduce((sum,item)=>sum+Math.max(0, lineListPrice(item)-item.unit)*item.quantity,0);
    const fee = deliveryFee(shop, subtotal);
    const shipping = state.mode === 'Pickup' ? 'Pickup' : fee ? kd(fee) + ' delivery' : 'Free delivery';
    const benefits=[itemSavings?'Saved '+kd(itemSavings):'',shipping].filter(Boolean).join(' · ');
    return `<section class="basket-store" data-cart-shop="${shop}">
      <div class="basket-store-heading">
        <button class="basket-store-link" data-page="${route}"><strong>${name}</strong>${forward}</button>
        <span class="basket-eta">${icon('promise')}${state.mode==='Delivery'?(searchMerchants.get(shop)?.time || (shop==='coffee'?'10-20':isPizza?'20-35':'15-30'))+'min':'Pickup'}</span>
        <button class="basket-clear" aria-label="Clear store cart" data-action="clear">${icon('trash')}</button>
      </div>
      <div class="basket-items">${items.map(basketLine).join('')}</div>
      <div class="basket-store-total"><div><strong>${kd(subtotal)}</strong><small>${benefits}</small></div>
        <button class="basket-checkout" data-page="checkout">Check out</button></div>
    </section>`;
  }).join('')||'<section class="basket-store"><div class="empty">Cart is empty<button data-page="store">Add item</button></div></section>';
  return status() + `<header class="basket-title"><button aria-label="Back" data-page="home">${icon('nav-back')}</button><h1>Cart</h1></header><div class="flow-scroll basket-feed">${cards}</div>`;
}
function profilePage() {
  const rows = [
    ['Payment method','payment.svg','data-action="payment"'],
    ['Address book','address.svg','data-field="address"'],
    ['My favorites','favorite.svg','data-page="store"'],
    ['On-time Promise','promise.svg'], ['Delivery code','delivery.png'],
    ['Language','language.png','data-change-language'], ['Settings','settings.svg']
  ];
  return status() + `<div class="profile-tools">
    <button data-info="Scan"><img src="assets/tabs/scan.svg" alt="Scan"></button>
    <button data-info="Customer service"><img src="assets/tabs/support.svg" alt="Customer service"></button>
  </div><div class="flow-scroll">
    <button class="profile-name" data-info="Alex Smith">
      <span><strong>Alex Smith</strong>Show Profile${forward}</span>
      <img src="assets/tabs/avatar.png.webp" alt="">
    </button>
    <div class="profile-links">
      <button data-page="extras"><img src="assets/tabs/vouchers.png.webp" alt=""><strong>9 Vouchers</strong>
        <small>Up to <em>50%</em> off</small></button>
      <button data-info="Wallet"><img src="assets/tabs/wallet.png.webp" alt=""><strong>Wallet</strong><small>${kd(2500)}</small></button>
      <button data-page="orders"><img src="assets/tabs/orders.png.webp" alt=""><strong>Orders</strong></button>
    </div>
    <button class="referral" data-info="Refer & Earn 30% off">
      <span><strong>Refer &amp; Earn 30% off</strong>Rewards for friends too</span>
      <span>${[1,2,3].map(n => `<img src="${previewAsset(`assets/tabs/friend${n}.png`)}" alt="">`).join('')}</span>
    </button>
    <div class="profile-rows">${rows.map(([title, image, action]) =>
      `<button ${action || 'data-info="' + title + '"'}><img src="${previewAsset(`assets/tabs/${image}`)}" alt="">${title}
        ${title === 'Language' ? '<small translate="no">' + languageNames[language] + '</small>' : ''}${forward}</button>`).join('')}
    </div>
  </div>`;
}

document.addEventListener('click', event => {
  const star = event.target.closest('button[data-rating]');
  if (!star) return;
  const orders = state.orders.length ? state.orders : sampleOrders;
  orders[star.dataset.order].rating = Number(star.dataset.rating);
  for (const button of star.parentElement.children) {
    button.setAttribute('aria-pressed', Number(button.dataset.rating) <= Number(star.dataset.rating));
  }
  updateStore();
});
tabPanel.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const shop=button.closest('[data-cart-shop]')?.dataset.cartShop;
  if(shop)selectCartShop(shop);
  if (button.hasAttribute('data-change-language')) {
    showRegionOptions(true);
    regionOptions.querySelector('[data-language="' + language + '"]').focus({preventScroll:true});
    return;
  }
  const {info} = button.dataset;
  if (info) toast(info === 'Wallet' ? kd(2500) : info);
});
