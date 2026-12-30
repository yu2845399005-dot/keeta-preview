// The campaign shares the demo's store, product detail and basket routes.
const weekendMarkets = {
  BR: {shops:weekendShops, claimKey:'weekend-claims', minimum:'R$10', badge:'Até 60% OFF'},
  KSA: {shops:ksaWeekendShops, claimKey:'weekend-claims-ksa', minimum:'KWD 10', badge:'Up to 60% Off'}
};
for (const campaign of Object.values(weekendMarkets)) {
  campaign.filters = {sort:'', cuisine:'', offers:false, free:false};
  campaign.claims = new Set(JSON.parse(sessionStorage.getItem(campaign.claimKey) || '[]'));
}

function campaignPrice(value) {
  return region === 'KSA' ? money(value).slice(0, -1).replace('.', ',') : 'R$' + money(value);
}

function weekendPicks() {
  const {shops, filters:weekendFilters} = weekendMarkets[region];
  const picks = shops.filter(shop =>
    (!weekendFilters.cuisine || shop.cuisine === weekendFilters.cuisine) &&
    (!weekendFilters.offers || shop.offer) && (!weekendFilters.free || !shop.fee)
  );
  if (weekendFilters.sort === 'Delivery time') picks.sort((a, b) => a.time - b.time);
  if (weekendFilters.sort === 'Price') picks.sort((a, b) => a.products[0].price - b.products[0].price);
  return picks.map(shop => {
    const [item] = shop.products;
    registerSearchProducts(shop);
    const symbol = region === 'KSA' ? '<img src="assets/home/weekend/ksa-currency.svg" alt="KD">' : '';
    return `<article>
      <button class="weekend-item" data-weekend-product="${shop.route}">
        <span class="weekend-photo"><img src="${item.image}" alt=""><em>${item.discount}% off</em></span>
        <strong>${item.name}</strong>
        <span class="weekend-price">${symbol}${campaignPrice(item.price)}<s>${campaignPrice(item.old)}</s></span>
      </button>
      ${inlineQuantity(item.id, shop.route)}
      <button class="weekend-shop" data-page="${shop.route}">
        <img src="${shop.logo}" alt="">
        <span><span>${shop.name}</span><small><b>${region === 'KSA' ? 'Free' : 'Grátis'}</b> · ${shop.time} min</small></span>
        <img src="assets/chevron.svg" alt="">
      </button>
    </article>`;
  }).join('');
}

function weekendCart() {
  const carts = weekendMarkets[region].shops.filter(shop => state.carts[shop.route]?.length);
  if (!carts.length) return '';
  const items = carts.flatMap(shop => state.carts[shop.route]);
  const quantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.unit * item.quantity, 0);
  const route = carts.length === 1 ? 'cart' : 'basket';
  return `<button class="checkout" data-page="${route}" data-weekend-cart="${carts[0].route}" aria-label="Cart (${quantity})">
    <span class="total"><small>${currency()}</small>${money(subtotal)}</span>
    <span class="quantity"><img src="assets/cart.svg" alt="">${quantity}</span>
  </button>`;
}

function weekendPage() {
  const {claims:weekendClaims, filters:weekendFilters, minimum, badge} = weekendMarkets[region];
  const vouchers = [60, 50].map(percent => `<button data-weekend-claim="${percent}" ${weekendClaims.has(percent) ? 'disabled' : ''}>
    <strong>${percent}% off</strong><small>Min. order ${minimum}</small>
    <span>${weekendClaims.has(percent) ? 'Claimed' : 'Claim'}</span>
  </button>`).join('');
  return `<header class="weekend-nav">
    ${status()}
    <div>
      <button data-back aria-label="Back"><img src="assets/home/weekend/back.svg" alt=""></button>
      <strong aria-hidden="true">Weekend Drops</strong>
    </div>
  </header>
  <div class="flow-scroll">
    <div class="weekend-hero">
      <h1>Weekend<br>Drops</h1>
      <span class="weekend-badge"><img src="assets/home/weekend/${region === 'KSA' ? 'ksa-' : ''}badge.svg" alt="">${badge}</span>
      <div class="weekend-vouchers">${vouchers}</div>
    </div>
    <h2>Weekend top picks</h2>
    <div class="rail weekend-filters">
      <button data-label="Sort by" data-weekend-filter="sort" aria-pressed="${!!weekendFilters.sort}">${weekendFilters.sort || 'Sort by'}<img src="assets/up.svg" alt=""></button>
      <button data-label="Cuisines" data-weekend-filter="cuisine" aria-pressed="${!!weekendFilters.cuisine}">${weekendFilters.cuisine || 'Cuisines'}<img src="assets/up.svg" alt=""></button>
      <button data-weekend-filter="offers" aria-pressed="${weekendFilters.offers}">Offers</button>
      <button data-weekend-filter="free" aria-pressed="${weekendFilters.free}">Free delivery</button>
    </div>
    <div class="weekend-grid">${weekendPicks()}</div>
  </div><div class="weekend-cart">${weekendCart()}</div>`;
}

pages.weekend = weekendPage;

// The campaign scroll container is recreated when returning from a shop.
function setupWeekendNav(scroll) {
  const nav = panel.querySelector('.weekend-nav');
  const sync = () => nav.classList.toggle('scrolled', scroll.scrollTop > 12);
  scroll.addEventListener('scroll', sync, {passive:true});
  sync();
}

function filterWeekend(button) {
  const {shops, filters:weekendFilters} = weekendMarkets[region];
  const key = button.dataset.weekendFilter;
  if (key === 'free' || key === 'offers') {
    weekendFilters[key] = !weekendFilters[key];
    button.ariaPressed = String(weekendFilters[key]);
    refreshWeekendPicks();
    return;
  }
  const options = key === 'sort' ? ['Recommended', 'Price', 'Delivery time'] :
    ['All cuisines', ...new Set(shops.map(shop => shop.cuisine))];
  chooseHomeFilter(button, key, options, weekendFilters, refreshWeekendPicks);
}

function refreshWeekendPicks() {
  panel.querySelector('.weekend-grid').innerHTML = weekendPicks();
  syncInlineQuantities(panel);
  panel.querySelector('.weekend-cart').innerHTML = weekendCart();
}

panel.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (page !== 'weekend' || !button) return;
  const {weekendClaim, weekendFilter, weekendProduct, weekendCart:cartShop} = button.dataset;
  const counter = button.closest('[data-counter-shop]');
  if (cartShop && button.dataset.page === 'cart') {
    selectCartShop(cartShop);
    configureStore(cartShop);
  }
  if (weekendClaim) {
    const {claims:weekendClaims, claimKey} = weekendMarkets[region];
    weekendClaims.add(Number(weekendClaim));
    sessionStorage.setItem(claimKey, JSON.stringify([...weekendClaims]));
    button.disabled = true;
    button.querySelector('span').textContent = 'Claimed';
  } else if (weekendFilter) {
    filterWeekend(button);
  } else if (counter || weekendProduct) {
    const shop = searchMerchants.get(counter?.dataset.counterShop || weekendProduct);
    const item = shop.products[0];
    selectCartShop(shop.route);
    configureStore(shop.route);
    if (weekendProduct) return openPage('product-detail', false, null, item.id);
    // Campaign cards quick-add without opening the store's options screen.
    event.stopPropagation();
    if (counter.dataset.open === 'true') adjustProduct(item.id, button.hasAttribute('data-remove') ? -1 : 1);
    else addProduct({id:item.id, unit:item.price, quantity:1, choices:[-1, ''], description:''});
    if (page === 'weekend') panel.querySelector('.weekend-cart').innerHTML = weekendCart();
  }
});
