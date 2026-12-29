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
function orderCard(order, index) {
  const sample = !order.items;
  const multiple = sample ? order.photos.length > 1 : order.items.length > 1;
  const qty = sample ? order.photos.length : order.items.reduce((n, item) => n + item.quantity, 0);
  const title = qty > 1 ? qty + ' items' : '1 × ' + (sample ? 'Sour and Spicy Fish' : catalog[order.items[0].id][0]);
  const detail = sample ? (multiple ? '2 × Sour and Spicy Fish Roti...' : 'Sour and Spicy Fish Rice Combo')
    : qty === 1 ? order.items[0].description || order.mode
    : order.items.map(item => item.quantity + ' × ' + catalog[item.id][0]).join(', ');
  const photos = sample ? order.photos.map(photo => `<img src="${previewAsset(`assets/tabs/${photo}.png`)}" alt="">`)
    : order.items.slice(0, 3).map(item => picture(item.id));
  const offer = order.closed ? 'Closed · Opens at 10:30 AM' :
    'Latest Offer <em>' + (sample ? '40% off' : '30% off') + '</em> ' + (sample ? 'KD 2.400' : 'KD 2.000');
  return `<article class="order-card">
    <div class="order-main">
      <div class="order-store">
        <img src="${order.shop==='pizza' ? pizzaArt.logo : previewAsset(`assets/${sample ? 'tabs/' + order.logo + '.png' : 'home/biryani.png'}`)}" alt="">
        <div><strong>${order.name || storeName} ${forward}</strong><span>${offer}</span></div>
        ${order.arrival ? '' : '<small>Delivered</small>'}
      </div>
      <div class="order-summary">
        <div><span>${title}</span><small>${detail}</small></div>${photos.join('')}
      </div>
      <div class="order-bottom">${order.arrival ?
        '<span>Est arrival ' + order.arrival + '</span><strong class="arrival-code">5539</strong>' :
        `<div><strong>${kd(order.total)}</strong><small>${order.date || '2026/05/23 12:30'}</small></div>
        <button ${sample ? 'data-info="Order again"' : 'data-reorder="' + index + '"'}>Order again</button>`}
      </div>
    </div>
    ${order.arrival ? '' : `<div class="rating-row">Rate the store to help others
      <div>${[1,2,3,4,5].map(n => `<button aria-label="${n} stars" data-rating="${n}" data-order="${index}"
        aria-pressed="${n <= (order.rating || 0)}">${icon('star')}</button>`).join('')}</div></div>`}
  </article>`;
}
function ordersPage() {
  return status() + '<h1 class="tab-title">My orders</h1><div class="flow-scroll order-feed">' +
    (state.orders.length ? state.orders : sampleOrders).map(orderCard).join('') + '</div>';
}

function basketLine(item, index) {
  const [name, , original] = catalog[item.id];
  const hasOffer = original > item.unit;
  const originalTotal = original * item.quantity;
  const priceDetail = hasOffer ? `<span class="basket-offer">${Math.round((1 - item.unit / original) * 100)}% off</span><s>${kd(originalTotal)}</s>` : '';
  return `<div class="line basket-line" data-item="${item.id}">
    ${picture(item.id)}
    <div class="basket-line-copy"><strong>${name}</strong>
      ${item.description ? `<p class="muted">${item.description}</p>` : ''}
      <div class="basket-line-bottom"><div class="basket-price"><span class="line-price">${kd(item.unit * item.quantity)}</span>${priceDetail}</div>
        <div class="line-controls"><div class="counter">
          <button aria-label="Decrease" data-minus="${index}">${icon('minus')}</button><span>${item.quantity}</span>
          <button aria-label="Increase" data-plus="${index}">${icon('increase')}</button>
        </div>${['meal','pizzaDeal','pizzaDouble','pizzaSingle'].includes(item.id) ? `<button class="basket-edit" data-edit="${index}">Edit</button>` : ''}</div>
      </div>
    </div>
  </div>`;
}
function basketPage() {
  const carts=[{shop:state.cartShop,items:state.cart},{shop:state.cartShop==='pizza'?'burger':'pizza',items:state.otherCart}].filter(c=>c.items.length).sort((a,b)=>a.shop.localeCompare(b.shop));
  const cards=carts.map(({shop,items})=>{
    const isPizza=shop==='pizza',name=isPizza?pizzaShopName:storeName,route=isPizza?'pizza-store':'store';
    const subtotal=items.reduce((n,item)=>n+item.unit*item.quantity,0);
    const itemSavings=items.reduce((sum,item)=>sum+Math.max(0,(catalog[item.id][2]||0)-item.unit)*item.quantity,0);
    const benefits=[itemSavings?'Saved '+kd(itemSavings):'',state.mode==='Delivery'?'Free delivery':'Pickup'].filter(Boolean).join(' · ');
    return `<section class="basket-store" data-cart-shop="${shop}">
      <div class="basket-store-heading">
        <button class="basket-store-link" data-page="${route}"><strong>${name}</strong>${forward}</button>
        <span class="basket-eta">${icon('promise')}${state.mode==='Delivery'?(isPizza?'20-35min':'15-30min'):'Pickup'}</span>
        <button class="basket-clear" aria-label="Clear store cart" data-action="clear">${icon('trash')}</button>
      </div>
      <div class="basket-items">${items.map(basketLine).join('')}</div>
      <div class="basket-store-total"><div><strong>${kd(subtotal)}</strong><small>${benefits}</small></div>
        <button class="basket-checkout" data-page="checkout">Check out</button></div>
    </section>`;
  }).join('')||'<section class="basket-store"><div class="empty">Cart is empty<button data-page="store">Add item</button></div></section>';
  return status() + `<header class="basket-title"><button aria-label="Back" data-page="home">${icon('chevron')}</button><h1>Cart</h1></header><div class="flow-scroll basket-feed">${cards}</div>`;
}
function profilePage() {
  const rows = [
    ['Payment method','payment.svg','data-action="payment"'],
    ['Address book','address.svg','data-field="address"'],
    ['My favorites','favorite.svg','data-page="store"'],
    ['On-time Promise','promise.svg'], ['Delivery code','delivery.png'],
    ['Language','language.png'], ['Settings','settings.svg']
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
      <button data-info="Wallet"><img src="assets/tabs/wallet.png.webp" alt=""><strong>Wallet</strong><small>KD 2.500</small></button>
      <button data-page="orders"><img src="assets/tabs/orders.png.webp" alt=""><strong>Orders</strong></button>
    </div>
    <button class="referral" data-info="Refer & Earn 30% off">
      <span><strong>Refer &amp; Earn 30% off</strong>Rewards for friends too</span>
      <span>${[1,2,3].map(n => `<img src="${previewAsset(`assets/tabs/friend${n}.png`)}" alt="">`).join('')}</span>
    </button>
    <div class="profile-rows">${rows.map(([title, image, action]) =>
      `<button ${action || 'data-info="' + title + '"'}><img src="${previewAsset(`assets/tabs/${image}`)}" alt="">${title}
        ${title === 'Language' ? '<small>English</small>' : ''}${forward}</button>`).join('')}
    </div>
  </div>`;
}

tabPanel.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const shop=button.closest('[data-cart-shop]')?.dataset.cartShop;
  if(shop)selectCartShop(shop);
  const {info, rating, order} = button.dataset;
  if (info) toast(info === 'Wallet' ? 'KD 2.500' : info);
  if (rating) {
    const orders = state.orders.length ? state.orders : sampleOrders;
    orders[order].rating = Number(rating);
    for (const star of button.parentElement.children) {
      star.setAttribute('aria-pressed', Number(star.dataset.rating) <= Number(rating));
    }
    updateStore();
  }
});
