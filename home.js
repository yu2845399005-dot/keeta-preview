const homeFeed = $('.home-feed');
const restaurantList = $('.restaurant-list');
const homeSearch = $('.home-search input');
const homeArt = name => 'assets/home/hd/' + name + '.webp';
const categoryArt = {
  pizza:'pizza', japanese:'japanese', snacks:'snacks', chinese:'chinese',
  brazilian:'brazilian', sweets:'sweets', coffee:'coffee', 'ice-cream':'ice-cream',
  healthy:'healthy', steak:'steak', cake:'cake', coupons:'coupons', slices:'slices',
  burgers:'burgers', dessert:'cake', burger:'snacks', vouchers:'vouchers'
};
function categoryImage(image) {
  if (image.includes('.')) return previewAsset('assets/' + image);
  if (image === 'japanese' && region === 'BR') return homeArt('ramen');
  if (image === 'brazilian' && region === 'BR') return homeArt('feijoada');
  if (categoryArt[image]) return homeArt(categoryArt[image]);
  return previewAsset('assets/home/' + (region === 'HK' ? 'hk/' : '') + image + '.png');
}
const brazilCategories = [
  ['Coupons','coupons'], ['Pizza','slices'], ['Japanese','japanese'], ['Burgers','burgers'],
  ['Chinese','chinese'], ['Brazilian','brazilian'], ['Dessert','dessert'], ['Coffee','coffee'],
  ['Ice Cream','ice-cream'], ['Healthy','healthy']
];
const homeCategories = [
  ['Vouchers','vouchers'], ['Pizza','pizza'], ['Japanese','japanese'], ['Snacks','snacks'],
  ['Chinese','chinese'], ['Brazilian','brazilian'], ['Sweets','sweets'], ['Coffee','coffee'],
  ['Ice Cream','ice-cream'], ['Healthy','healthy']
];
const hkCategories = [
  ['Pickup','pickup'], ['Meal for one','meal'], ['Koupon','koupon'], ['Super Saver','saver'], ['Coffee','coffee'],
  ['Pizza','pizza'], ['Japanese','japanese'], ['Burgers','burger'], ['Healthy','healthy'], ['Desserts','dessert']
];
const categoryPages = [
  homeCategories,
  [['Steak','steak'], ['Cake','cake'], ['Chocolate','chocolate'], ['Burgers','snacks'], ['Noodles','chinese'],
    ['Fries','fries.png'], ['Cola','cola.png'], ['Sprite','sprite.png'], ['Orange','orange.png'], ['Apple Pie','pie.png']],
  [['Curry','extras/curry.png'], ['Brisket','extras/brisket.png'], ['Soup','extras/soup.png'], ['Curly Fries','curly.png'], ['Meals','meal.jpg'],
    ['Coffee','coffee'], ['Salads','healthy'], ['Sushi','japanese'], ['Desserts','sweets'], ['Vouchers','vouchers']]
];
const brands = [
  ['McDonald','mcdonald',20,'sample-mcdonald-s'], ['HEYTEA','heytea',20,'sample-heytea'],
  ["Let's Pizza spaghetti barbecue",'ksa/pizza',15,'sample-let-s-pizza-spaghetti-barbecue'], ['SATAY KING','satay',15,'sample-satay-king']
];
const brazilBrands = [
  ['Brilhantini','br/cupcake'], ['Pirus','br/satay'], ['Café São Paulo','br/cafe'],
  ['Pizza Hut','br/pizza'], ['M Grill','br/m'], ['Chicohamburger','br/chico']
];
const hkBrands = [
  ['The One Lemon Tea','hk/lemon',20], ['CHICHA s','hk/chicha',15],
  ['McDonald','hk/mcdonald',20,'sample-mcdonald-s'], ['HEYTEA','hk/heytea',20,'sample-heytea'],
  ["Let's Pizza spaghetti barbecue",'hk/pizza-logo',15,'sample-let-s-pizza-spaghetti-barbecue'], ['SATAY KING','hk/satay',15,'sample-satay-king']
];
const bannerRail = $('.banners');
const ksaBanners = bannerRail.innerHTML;
const restaurants = [
  {name:storeName, photo:'cover.png', rating:4.8, reviews:'500+', time:'15-30', cuisine:'Burgers',
    top:true, offer:'30% off'},
  {name:grillName, photo:'grill/prawn.jpg', rating:4.8, reviews:'500+', time:'15-30',
    distance:1.5, cuisine:'Indian', fee:true, offer:'Save more with Club'},
  {name:pizzaShopName, photo:'pizza', rating:4.8, reviews:'500+', time:'20-35',
    distance:1.9, cuisine:'Pizza', offer:'25% off selected pizzas'},
  {name:coffeeShopName, photo:'coffee-latte.png', rating:4.8, reviews:'500+', time:'10-20',
    distance:1.2, cuisine:'Coffee', offer:'50% off selected drinks'}
];
const cuisineButton = $('[data-cuisine]');
const sortButton = $('[data-sort]');
const brandButton = $('.brand-heading button');
const brandRail = $('.brands');
const homeFilter = {cuisine:'', sort:''};

let previousOffset = 0;
let scrollDirection = 0;
let travel = 0;
homeFeed.addEventListener('scroll', () => {
  const offset = Math.max(0, homeFeed.scrollTop);
  const delta = offset - previousOffset;
  previousOffset = offset;
  const fade = Math.min(1, offset / (homeFeed.clientWidth * .12));
  homeFeed.style.setProperty('--header-opacity', fade);
  if (!delta || homeFeed.classList.contains('discovering')) return;
  if (Math.sign(delta) !== scrollDirection) travel = 0;
  scrollDirection = Math.sign(delta);
  travel += Math.abs(delta);
  if (offset < homeFeed.clientWidth * .18 || (delta < 0 && travel >= 4)) {
    homeFeed.classList.remove('compact');
  } else if (delta > 0 && offset > homeFeed.clientWidth * .4 && travel >= 12) {
    homeFeed.classList.add('compact');
  }
}, {passive: true});
const categoryRail = $('.category-pages');
categoryRail.innerHTML = categoryPages.map(items => `<div class="category-grid">${items.map(([name, image]) =>
  `<button data-category="${name}"><span><img src="${categoryImage(image)}" alt=""></span>${name}</button>`
).join('')}</div>`).join('');
categoryRail.addEventListener('scroll', () => {
  const range = categoryRail.scrollWidth - categoryRail.clientWidth;
  $('.category-progress').style.setProperty('--offset', range ? categoryRail.scrollLeft / range : 0);
}, {passive: true});
// Touch uses native scrolling. Mouse dragging supports the desktop preview.
for (const rail of [categoryRail, bannerRail, brandRail, $('.br-vouchers'), $('.home-offers')]) {
  let start = null;
  let dragging = false;
  rail.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    const scroller = event.target.closest('.rail') || rail;
    if (scroller.scrollWidth <= scroller.clientWidth) return;
    start = {x: event.clientX, left: scroller.scrollLeft, scroller};
    dragging = false;
  });
  rail.addEventListener('pointermove', event => {
    if (!start || !event.buttons) return;
    const delta = event.clientX - start.x;
    if (!dragging && Math.abs(delta) < 6) return;
    if (!dragging) {
      dragging = true;
      rail.setPointerCapture(event.pointerId);
      rail.classList.add('dragging');
    }
    start.scroller.scrollLeft = start.left - delta;
  });
  function finishDrag() {
    start = null;
    rail.classList.remove('dragging');
  }
  rail.addEventListener('pointerup', finishDrag);
  rail.addEventListener('pointercancel', finishDrag);
  rail.addEventListener('click', event => {
    if (dragging && event.detail) event.stopPropagation();
    dragging = false;
  }, true);
}
function renderBrands(expanded = false) {
  const brazil = region === 'BR';
  const cards = region === 'HK' ? hkBrands : brazil ? brazilBrands : brands;
  brandRail.classList.toggle('expanded', expanded);
  brandButton.ariaExpanded = String(expanded);
  brandButton.firstChild.textContent = expanded ? 'View Less' : 'View More';
  const entries = cards.map(([name, image, time, route]) => ({
    name, time, route:route || searchShops.find(shop => shop.name === name).route,
    logo: ['mcdonald','heytea','satay','ksa/pizza','hk/mcdonald','hk/heytea','hk/satay'].includes(image)
      ? homeArt(image === 'ksa/pizza' ? 'pizza-hut' : image.split('/').pop())
      : 'assets/home/' + image + '.png'
  }));
  if (expanded) {
    entries.push(...orderableShops.filter(shop => !entries.some(entry => entry.route === shop.route)));
  }
  brandRail.innerHTML = entries.map(({name, logo, route, time}) =>
    `<button data-brand="${name}" data-page="${route}" aria-label="${name}">
      <img src="${logo}" alt="">
      ${brazil ? '' : `<span><strong>${name}</strong><small>${route === 'grill-store' ? deliveryAmount(currentPrices().delivery) : '<b>Free</b>'} · ${time} min</small></span>`}
    </button>`
  ).join('');
  brandRail.scrollLeft = 0;
}

function homeOfferGroup(flash, offers) {
  const brazil = region === 'BR';
  const hk = region === 'HK';
  const title = hk ? 'Gathering' : brazil ? (flash ? 'Flash friday' : 'Daily offers') : (flash ? 'Gathering offers' : 'Offers for you');
  const subtitle = brazil ? 'Starting from 4 pm' : 'Up to 50% off';
  const icon = brazil ? 'assets/home/br/flash.png' : homeArt('badge');
  const action = hk ? 'up to 40% off' : brazil ? (flash ? 'From <b>R$10</b>' : 'up to 60% off') : (flash ? '' : 'View More');
  const price = value => region === 'KSA' ? money(value).replace(/0$/, '') : money(value);
  const products = offers.map(([photo, percent, minutes, deliveryFee]) => {
    const shop = marketShops().find(shop => shop.products.some(item => item.photo === photo));
    const item = shop.products.find(item => item.photo === photo);
    const fee = deliveryFee || '<b>' + (flash && brazil ? 'Grátis' : 'Free') + '</b>';
    return `<button data-shop="${shop.route}" data-item="${item.id}">
      <span class="br-offer-art">
        <img loading="lazy" src="${flash ? homeArt(photo) : item.image}" alt="">
        ${flash || region !== 'KSA' || photo === 'pro' ? `<em>${percent}% ${flash && brazil ? 'OFF' : 'off'}</em>` : ''}
        ${flash || region === 'KSA' ? '' : `<img class="br-offer-logo" src="${shop.logo}" alt="">`}
      </span>
      <span class="br-offer-price"><small>${currency()}</small>${price(item.price)}<s>${currency()}${price(item.old)}</s></span>
      <span class="br-offer-name">${item.name}</span>
      <span class="br-offer-time">${fee} · ${minutes} min</span>
    </button>`;
  }).join('');
  const heading = `<h2>${flash ? '<img src="' + icon + '" alt="">' : ''}${title}
    ${flash ? '<small>' + subtitle + '</small>' : ''}</h2>`;
  const more = `${action}<img src="assets/chevron.svg" alt="">`;
  return `<section class="${flash ? 'featured-offers' : 'daily-offers'}">
    ${!hk && flash
      ? `<button class="brand-heading weekend-entry" data-page="weekend">${heading}<span>${more}</span></button>`
      : `<div class="brand-heading">${heading}<button data-show-offers aria-label="More ${title}">${more}</button></div>`}
    <div class="rail">${products}</div>
  </section>`;
}

function renderHongKongOffers() {
  bannerRail.innerHTML = ['gathering', 'tea'].map((photo, index) =>
    `<button data-claim-gathering class="hk-banner">
      <strong>Best for Gathering</strong><span>${index ? 'Happy' : 'happy'} hour deal</span>
      <span class="hk-claim">Claim Now</span><img src="assets/home/hk/${photo}.png" alt="">
    </button>`
  ).join('');
  const premium = hkShops.filter(shop => shop.cover).map(shop =>
    `<button data-page="${shop.route}">
      <span class="hk-premium-photo">
        <img src="assets/home/hk/${shop.cover}" alt=""><img src="${shop.logo}" alt="">
        <strong>${shop.name}</strong>
      </span>
      <span>★ <strong>${shop.rating}</strong> · ${shop.tier} · ${shop.reviews}</span>
      <span>${shop.fee ? '$' + shop.fee : '<b>Free</b>'} · ${shop.time} min · ${shop.distance} km</span>
    </button>`
  ).join('');
  $('.home-offers').innerHTML = `<section class="hk-premium">
    <div class="brand-heading">
      <h2><img src="assets/home/hk/premium.png" alt="Keeta Premium"></h2>
      <button data-show-offers>Exclusive Experience<img src="assets/chevron.svg" alt=""></button>
    </div>
    <div class="rail">${premium}</div>
  </section>` + homeOfferGroup(false, [
    ['combo',30,28], ['wrap',30,25], ['penne',25,36,'$6'], ['assets/home/br/pro.png',25,33]
  ]);
}

function renderHomeOffers() {
  const vouchers = $('.br-vouchers');
  const offers = $('.home-offers');
  vouchers.hidden = region !== 'BR';
  vouchers.replaceChildren();
  if (region === 'HK') {
    bannerRail.dataset.market = 'HK';
    renderHongKongOffers();
    return;
  }
  if (region === 'KSA') {
    offers.innerHTML = homeOfferGroup(true, [
      ['pumpkin',45,28], ['lotus',40,25], ['luqaimat',30,36], ['iced',30,33]
    ]) + homeOfferGroup(false, [
      ['combo',30,28], ['wrap',30,25], ['penne',25,36,'KD 0.600'], ['pro',25,33]
    ]);
    if (bannerRail.dataset.market !== 'KSA') bannerRail.innerHTML = ksaBanners;
    bannerRail.dataset.market = 'KSA';
    return;
  }
  bannerRail.dataset.market = 'BR';
  vouchers.innerHTML = Array.from({length:4}, () =>
    `<button data-use-voucher aria-label="20% off, minimum order R$ 250, browse restaurants"><strong>20% off</strong>
      <small>Min. order R$ 250</small><span>Use it</span></button>`
  ).join('');
  bannerRail.innerHTML = [
    ['world','Abertura da Copa do Mundo','sample-chicohamburger'],
    ['shops','Novas lojas selecionadas','sample-hardee-s-sefarat'],
    ['experience','Best Experience','sample-new-shan-e-lahore-restaurant']
  ].map(([art, label, route]) => `<button data-page="${route}">
    <img src="${homeArt('br-' + art)}" alt="${label}"></button>`).join('');
  offers.innerHTML = homeOfferGroup(true, [
    ['cup',45,28], ['breakfast',40,25], ['brigadeiro',30,36], ['iced',30,33]
  ]) + homeOfferGroup(false, [
    ['feijoada',30,28], ['salad',30,25], ['coxinha',25,36,'R$3'], ['pro',25,33]
  ]);
}

function scrollToHomeSection(section) {
  const top = section.getBoundingClientRect().top - homeFeed.getBoundingClientRect().top;
  const header = homeFeed.querySelector('header').offsetHeight;
  const collapsed = $('.city-row').offsetHeight;
  homeFeed.scrollTo({
    top: homeFeed.scrollTop + top - header + collapsed - 12,
    behavior: reducedMotion.matches ? 'auto' : 'smooth'
  });
  section.querySelector('button')?.focus({preventScroll:true});
}
$('.br-vouchers').onclick = event => {
  if (event.target.closest('[data-use-voucher]')) scrollToHomeSection($('.home-filters'));
};
bannerRail.onclick = event => {
  if (event.target.closest('[data-claim-gathering]')) scrollToHomeSection($('.daily-offers'));
};

$('.home-offers').onclick = event => {
  const button = event.target.closest('button');
  if (!button || button.dataset.page) return;
  if (button.hasAttribute('data-show-offers')) {
    const rail = button.closest('section').querySelector('.rail');
    rail.scrollTo({left:rail.scrollLeft ? 0 : rail.scrollWidth, behavior:reducedMotion.matches ? 'auto' : 'smooth'});
    return;
  }
  openPage(button.dataset.shop);
  openPage('product-detail', false, null, button.dataset.item);
};

function restaurantCard(shop) {
  const isBurger = shop.name === storeName;
  const isPizza = shop.name === pizzaShopName;
  const isCoffee = shop.name === coffeeShopName;
  const isGrillShop = shop.name === grillName;
  const logo = shop.market === 'HK' ? '<img src="'+shop.logo+'" alt="">' : shop.route ? '' : isGrillShop ? '<img src="'+merchantLogo('grill')+'" alt="">' : isCoffee ? '<img src="assets/coffee-logo.svg" alt="">' : isBurger ? '<img src="assets/home/biryani.png.webp" alt="">' : isPizza ? '<img src="'+pizzaArt.logo+'" alt="">' : '';
  const fee = isGrillShop ? deliveryOffer() : shop.fee ? '<span data-delivery-fee></span>' : '<b>Free</b>';
  const offer = isGrillShop ? '<span class="restaurant-offers"><em class="club-listing"><img src="assets/grill/badge.svg" alt="">Save more with Club</em></span>' : shop.offer ? `<span class="restaurant-offers">
    <em>${shop.route || shop.selection || isBurger ? '<img src="assets/home/offer-ticket.png" alt="">' : ''}${shop.offer}
      ${isBurger ? kd(offerTiers('burger')[0][0]) + '+' : ''}${!shop.route && shop.selection ? '<span data-offer-amount></span>' : ''}</em>
    ${shop.selection ? '<em>' + shop.selection + '</em>' : ''}</span>` : '';
  return `<button class="restaurant" ${shop.route ? 'data-page="' + shop.route + '"' : isGrillShop ? 'data-page="grill-store"' : isCoffee ? 'data-page="coffee-store"' : isBurger ? 'data-page="store"' : isPizza ? 'data-pizza-shop data-page="pizza-store"' : 'data-preview'}>
    <span class="restaurant-photo"><img loading="lazy" src="${isPizza ? pizzaArt.hero : previewAsset(`assets/${shop.photo}`)}" alt="">${logo}</span>
    <span class="restaurant-info"><strong>${shop.name}</strong>
      <span><img class="rating-star" src="assets/home/rating-star.svg" alt="Rating"><b>${shop.rating}</b> ${shop.market === 'HK' ? shop.reviews : '(' + shop.reviews + ')'}
        ${shop.michelin ? ' · <b>MICHELIN</b>' : ''}
        ${shop.top ? ' · <img src="assets/home/top-badge.png" alt=""><b>TOP</b>' : ''}</span>
      ${shop.rank ? '<span><img src="assets/home/rank.png" alt="">' + shop.rank + ' <img class="rank-arrow" src="assets/chevron.svg" alt=""></span>' : ''}
      <span>${fee} · ${shop.time}min${shop.distance ? ' · ' + shop.distance + 'km' : ''}</span>
      ${offer}
    </span></button>`;
}

function updateHomePrices() {
  updateStaticPrices(restaurantList);
  restaurantList.querySelectorAll('[data-delivery-fee]').forEach(node => {
    node.innerHTML = region === 'HK' ? '$6' : region==='BR' ? 'R$3' : '<img src="assets/home/delivery-fee.png" alt="SAR">6';
  });
  restaurantList.querySelectorAll('[data-offer-amount]').forEach(node => {
    node.innerHTML = region==='BR' ? ' R$ 60' : '<img src="assets/home/currency.png" alt="SAR">60';
  });
}

function refreshHomeRegion() {
  const brazil = region === 'BR';
  const hk = region === 'HK';
  $('[data-new]').ariaPressed = 'false';
  $('[data-free-delivery]').ariaPressed = 'false';
  $('[data-fast]').ariaPressed = $('[data-rated]').ariaPressed = 'false';
  $('.br-benefits').hidden = !brazil;
  renderHomeOffers();
  renderBrands();
  const offers = $('.home-offers');
  const brandHeading = brandButton.parentElement;
  if (hk) bannerRail.after(offers, brandHeading, brandRail);
  else bannerRail.after(brandHeading, brandRail, offers);
  cuisineButton.dataset.label = brazil ? 'Meal vouchers' : 'Cuisines';
  cuisineButton.firstChild.textContent = cuisineButton.dataset.label;
  cuisineButton.ariaPressed = 'false';
  homeFilter.cuisine = '';
  restaurantList.replaceChildren();
  if (!homeFeed.classList.contains('discovering') || homeFeed.classList.contains('showing-results')) displayRestaurants();
  $('.bottom-tabs [data-page="home"] img:last-child').src = brazil ? 'assets/home/br-home.svg' : 'assets/home/home.svg';
  $('.bottom-tabs [data-page="profile"] img:last-child').src = brazil ? 'assets/home/br-profile.svg' : 'assets/tabs/profile-active.svg';
  categoryRail.querySelectorAll('.category-grid:first-child button').forEach((button, i) => {
    const [name, image] = (hk ? hkCategories : brazil ? brazilCategories : homeCategories)[i];
    button.lastChild.textContent = button.dataset.category = name;
    button.querySelector('img').src = categoryImage(image);
  });
  bannerRail.scrollLeft = categoryRail.scrollLeft = 0;
  if (!homeFeed.classList.contains('discovering')) homeFeed.scrollTop = 0;
}

let searchScope = '';
function homeRestaurants() {
  const regionalFeed = region === 'HK' ? hkFeed : region === 'BR' ? brazilFeed : ksaFeed;
  return [...restaurants, ...regionalFeed];
}
function displayRestaurants(scope = searchScope) {
  searchScope = scope;
  const query = homeSearch.value.toLowerCase().trim();
  if (query && homeFeed.classList.contains('discovering')) {
    homeFeed.classList.remove('suggesting');
    homeFeed.classList.add('showing-results');
    suggestions.hidden = discovery.hidden = true;
    resetSearch.hidden = false;
    showSearchResults(query, scope);
    homeFeed.scrollTop = 0;
    return;
  }
  homeFeed.classList.remove('showing-results');
  $('.search-results').hidden = true;
  const matchesMenu = Object.keys(catalog).some(id => !id.startsWith('sample-') && !coffeeIds.includes(id) && !grillIds.includes(id) && matchesSearch(catalog[id][0], query));
  const feed = homeRestaurants();
  const filtered = feed.filter(shop => {
    if (scope === 'Grocery') return false;
    if (homeFilter.cuisine && (region === 'BR' ? !shop.offer.includes(homeFilter.cuisine) : homeFilter.cuisine !== shop.cuisine)) return false;
    if ($('[data-free-delivery]').ariaPressed === 'true' && shop.fee) return false;
    if ($('[data-fast]').ariaPressed === 'true' && Number(shop.time.split('-')[1]) > 30) return false;
    if ($('[data-rated]').ariaPressed === 'true' && shop.rating < 4) return false;
    if ($('[data-new]').ariaPressed === 'true' && !shop.isNew) return false;
    if (shop.name === grillName && ('indian grill club'.includes(query) || grillIds.some(id => matchesSearch(catalog[id][0], query)))) return true;
    if (shop.name === coffeeShopName && (shop.cuisine.toLowerCase().includes(query) || 'coffee'.includes(query) || coffeeIds.some(id=>matchesSearch(catalog[id][0], query)))) return true;
    return shop.name.toLowerCase().includes(query) || (shop.name === storeName && matchesMenu);
  });
  if (homeFilter.sort === 'Rating') filtered.sort((a,b) => b.rating - a.rating);
  if (homeFilter.sort === 'Delivery time') filtered.sort((a,b) => parseInt(a.time) - parseInt(b.time));
  const previous = [...restaurantList.children];
  const cards = filtered.map(shop => {
    const existing = previous.find(card => card.dataset.shop === shop.name);
    if (existing) return existing;
    const template = document.createElement('template');
    template.innerHTML = restaurantCard(shop);
    const card = template.content.firstElementChild;
    card.dataset.shop = shop.name;
    return card;
  });
  if (cards.length !== previous.length || cards.some((card, i) => card !== previous[i])) {
    restaurantList.replaceChildren(...cards);
    if (!cards.length) restaurantList.innerHTML = scope === 'Grocery' ? '<p>No grocery results found</p>' : '<p>No restaurants found</p>';
    if (!reducedMotion.matches && previous.length) {
      restaurantList.animate([{opacity: .65}, {opacity: 1}], {duration: 180, easing: 'ease-out'});
    }
  }
  updateHomePrices();
  $('.home-body').classList.toggle('grocery-results', scope === 'Grocery');
  $('.home-body').classList.toggle('searching', Boolean(query));
  homeFeed.classList.remove('suggesting');
  suggestions.hidden = true;
  resetSearch.hidden = !query;
  discovery.hidden = !homeFeed.classList.contains('discovering') || Boolean(query);
  if (query && homeFeed.scrollTop) homeFeed.scrollTop = 0;
}
function chooseHomeFilter(button, key, options, filters = homeFilter, refresh = displayRestaurants) {
  const dialog = document.createElement('dialog');
  dialog.className = 'entry home-choice';
  dialog.innerHTML = `<form method="dialog">${options.map(name =>
    `<button value="${name}">${name}</button>`).join('')}</form>`;
  dialog.addEventListener('close', () => {
    if (dialog.returnValue) {
      filters[key] = dialog.returnValue === options[0] ? '' : dialog.returnValue;
      button.firstChild.textContent = filters[key] || button.dataset.label;
      button.setAttribute('aria-pressed', Boolean(filters[key]));
      refresh();
    }
    dialog.remove();
  });
  document.body.append(dialog);
  dialog.showModal();
}
for (const button of [cuisineButton, sortButton]) button.dataset.label = button.textContent.trim();
sortButton.onclick = () => chooseHomeFilter(sortButton, 'sort', ['Recommended','Rating','Delivery time']);
cuisineButton.onclick = () => chooseHomeFilter(cuisineButton, 'cuisine', region === 'BR'
  ? ['All vouchers','20% off','15% off'] : ['All cuisines', ...new Set(homeRestaurants().map(shop => shop.cuisine))]);
for (const button of $$('[data-fast], [data-rated], [data-free-delivery], [data-new]')) {
  button.onclick = () => {
    button.ariaPressed = button.ariaPressed !== 'true';
    displayRestaurants();
  };
}
const discovery = $('.search-discovery');
const suggestions = $('.search-suggestions');
const resetSearch = $('.search-reset');
const suggestedTerms = ['Shawarma', 'Shakes', 'Shakshuka', 'Shaved ice', 'Burger', 'Pizza', 'Coffee', 'Sweets', 'Kebab', 'Chinese'];

function suggestionRow(term, kind = 'keyword', icon = 'assets/search/keyword.png') {
  const row = document.createElement('button');
  row.className = kind;
  row.dataset.term = term;
  const image = document.createElement('img');
  image.src = icon;
  image.alt = '';
  const label = document.createElement('span');
  row.append(image, label);
  suggestions.append(row);
  return label;
}

function suggestionKey(row) {
  if (row.dataset.scope) return row.dataset.scope;
  if (row.classList.contains('exact')) return 'exact';
  return row.className + ':' + row.dataset.term;
}

function revealSearchContent(element, distance = 10) {
  playMotion(element, [
    {opacity: .35, translate: '0 ' + distance + 'px'},
    {opacity: 1, translate: 'none'}
  ], 220, screenMotion);
}

function showSuggestions() {
  const term = homeSearch.value.trim();
  const query = term.toLowerCase();
  homeFeed.classList.remove('showing-results');
  $('.search-results').hidden = true;
  const firstInput = suggestions.hidden;
  const previous = new Map();
  if (!firstInput && !reducedMotion.matches) {
    for (const row of suggestions.children) {
      previous.set(suggestionKey(row), row.getBoundingClientRect().top);
    }
  }
  suggestions.replaceChildren();
  suggestions.hidden = !query;
  homeFeed.classList.toggle('suggesting', Boolean(query));
  discovery.hidden = Boolean(query);
  resetSearch.hidden = !homeSearch.value;
  $('.home-body').classList.remove('searching');
  homeFeed.scrollTop = 0;
  if (!query) {
    if (!firstInput) revealSearchContent(discovery);
    return;
  }

  const matches = value => matchesSearch(value, query, true);
  const addKeyword = (value, history = false) => {
    const label = suggestionRow(value);
    const suffix = document.createElement('strong');
    const display = history ? value : translateLabel(value);
    const suggestion = searchKey(display).startsWith(searchKey(term)) ? display : value;
    label.parentNode.dataset.term = suggestion;
    label.translate = false;
    suffix.textContent = suggestion.slice(term.length);
    label.append(suggestion.slice(0, term.length), suffix);
    if (history) {
      const badge = document.createElement('small');
      badge.className = 'history';
      badge.textContent = 'History searched';
      label.parentNode.append(badge);
    }
  };
  const recent = recentSearches.filter(value => searchKey(value).startsWith(searchKey(query))).slice(0, 2);
  recent.forEach(value => addKeyword(value, true));
  marketShops().filter(shop => matches(shop.name)).slice(0, 2).forEach(shop => {
    const card = document.createElement('template');
    if (!shop.logo) card.innerHTML = restaurantCard(shop);
    const logo = shop.logo || card.content.querySelector('.restaurant-photo img:last-child').src;
    const label = suggestionRow(shop.name, 'merchant', logo);
    const name = document.createElement('strong');
    name.textContent = shop.name;
    const details = document.createElement('small');
    const delivery = document.createElement('b');
    delivery.textContent = shop.name === grillName ? deliveryOffer() : shop.fee ? kd(shop.fee * 1000) : 'Free';
    details.append(delivery, ' · ' + shop.time.replace('-', '–') + ' min');
    if (shop.distance) details.append(' · ' + shop.distance + ' km');
    label.append(name, details);
    const route = shop.route || card.content.firstElementChild?.dataset.page;
    if (route) label.parentNode.dataset.page = route;
  });
  for (const scope of ['Food', 'Grocery']) {
    const label = suggestionRow(term, 'scope');
    const subtitle = document.createElement('small');
    subtitle.textContent = 'in ' + scope;
    const input = document.createElement('span');
    input.translate = false;
    input.textContent = term;
    label.append(input, subtitle);
    label.parentNode.dataset.scope = scope;
  }
  const terms = new Set([...suggestedTerms, ...marketShops().flatMap(shop => shop.products.map(item => item.name))]);
  const used = new Set([query, ...recentSearches.map(value => value.toLowerCase())]);
  [...terms].filter(value => matches(value) && !used.has(value.toLowerCase())).slice(0, 3)
    .forEach(value => addKeyword(value));
  const exact = suggestionRow(term, 'exact');
  const keyword = document.createElement('strong');
  keyword.translate = false;
  keyword.textContent = '“' + term + '”';
  exact.append('Search for ', keyword);
  if (firstInput) {
    revealSearchContent(suggestions, 8);
  } else if (!reducedMotion.matches) {
    const rows = [...suggestions.children];
    const positions = rows.map(row => row.getBoundingClientRect().top);
    rows.forEach((row, index) => {
      const top = previous.get(suggestionKey(row));
      const offset = top == null ? 6 : top - positions[index];
      if (Math.abs(offset) < 1) return;
      playMotion(row, [
        {opacity: top == null ? .5 : 1, translate: '0 ' + offset + 'px'},
        {opacity: 1, translate: 'none'}
      ], 160);
    });
  }
}

resetSearch.onclick = () => {
  homeSearch.value = '';
  if (document.activeElement === homeSearch) showSuggestions();
  else homeSearch.focus();
};
resetSearch.addEventListener('pointerdown', event => event.preventDefault());
suggestions.onclick = event => {
  const row = event.target.closest('button');
  if (!row || row.dataset.page) return;
  if (row.classList.contains('merchant')) return submitHomeSearch(row.dataset.term);
  submitHomeSearch(row.dataset.term, row.dataset.scope);
};
const recentSection = $('.recent-searches');
const recentTerms = recentSection.querySelector('.search-terms');
const historyKey = 'keeta-search-history';
let recentSearches = JSON.parse(localStorage.getItem(historyKey) ?? 'null') ?? ['Shawarma', 'Burger', 'Big Bear Bar', 'Rice noodles'];
const searchBrands = [
  ['popeyes', 'Popeyes', 28], ['papa', 'Papa Johns', 29, 15],
  ['jollibee', 'Jollibee', 30], ['pizza-hut', 'Pizza Hut', 31, 16],
  ['texas', 'Texas Chicken', 32], ['papa-alt', 'Papa Johns', 33, 17],
  ['mcdonald', "McDonald’s", 34], ['maraheb', 'Maraheb', 35, 20],
  ['burger-king', 'Burger King', 36], ['mandi', 'Mandi Street', 37, 18],
  ['brand-11', '', 39], ['pizza-hut-alt', 'Pizza Hut', 40, 19]
];
function loadSearchBrands() {
  const rail = $('.search-brands');
  if (rail.childElementCount) return;
  rail.innerHTML = searchBrands.map(([logo, name, minutes, fee]) =>
    `<button aria-label="${name || 'Restaurant'}" data-brand-search="${name}">
      <img src="assets/search/${logo}.png" loading="lazy" decoding="async" alt="">
      ${fee ? '$' + fee : '<b>Free</b>'} · ${minutes}min
    </button>`
  ).join('');
}

function showRecentSearches() {
  recentSection.hidden = !recentSearches.length;
  recentTerms.replaceChildren(...recentSearches.map(term => {
    const button = document.createElement('button');
    button.translate = false;
    button.textContent = term;
    return button;
  }));
}
function saveRecentSearches() {
  localStorage.setItem(historyKey, JSON.stringify(recentSearches));
  showRecentSearches();
}
showRecentSearches();
recentSection.querySelector('button').onclick = () => {
  recentSearches = [];
  saveRecentSearches();
};

let searchOrigin = 0;
function moveSearchField(before) {
  if (reducedMotion.matches) return;
  const field = homeSearch.parentElement;
  screenMotion.get(field)?.cancel();
  const after = field.getBoundingClientRect();
  const margin = parseFloat(getComputedStyle(field).marginRight);
  playMotion(field, [
    {
      translate: (before.left - after.left) + 'px ' + (before.top - after.top) + 'px',
      marginRight: (margin + after.width - before.width) + 'px'
    },
    {translate: 'none', marginRight: margin + 'px'}
  ], 260, screenMotion);
}

function openHomeSearch() {
  if (homeFeed.classList.contains('discovering')) {
    showSuggestions();
    return;
  }
  const before = homeSearch.parentElement.getBoundingClientRect();
  searchOrigin = homeFeed.scrollTop;
  homeFeed.classList.remove('compact');
  homeFeed.classList.add('discovering');
  loadSearchBrands();
  homeSearch.placeholder = 'Burger';
  showSuggestions();
  homeFeed.scrollTop = 0;
  moveSearchField(before);
  if (!discovery.hidden) revealSearchContent(discovery, 14);
  updateBrowserChrome();
}
function closeHomeSearch() {
  const before = homeSearch.parentElement.getBoundingClientRect();
  homeSearch.blur();
  homeFeed.classList.remove('discovering');
  homeSearch.placeholder = "McDonald's";
  homeSearch.value = '';
  displayRestaurants('');
  homeFeed.scrollTop = searchOrigin;
  moveSearchField(before);
  revealSearchContent($('.home-body'), 8);
  updateBrowserChrome();
}
function submitHomeSearch(term, scope = '') {
  homeSearch.value = term;
  recentSearches = [term, ...recentSearches.filter(value => value.toLowerCase() !== term.toLowerCase())].slice(0, 10);
  saveRecentSearches();
  displayRestaurants(scope);
  homeSearch.blur();
  revealSearchContent($('.search-results'), 8);
}
homeSearch.addEventListener('focus', openHomeSearch);
$('.home-search').onclick = event => {
  if (!event.target.closest('button')) homeSearch.focus();
};
$('.search-back').onclick = closeHomeSearch;
$('.search-row').onsubmit = event => {
  event.preventDefault();
  if (!homeFeed.classList.contains('discovering')) openHomeSearch();
  submitHomeSearch(homeSearch.value.trim() || homeSearch.placeholder);
};
discovery.onclick = event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.matches('[data-brand-search]')) {
    const brand = button.dataset.brandSearch;
    if (brand) submitHomeSearch(brand);
  } else if (button.closest('.search-terms')) {
    submitHomeSearch(button.textContent.trim());
  }
};
homeFeed.addEventListener('keydown', event => {
  if (event.key === 'Escape' && homeFeed.classList.contains('discovering')) closeHomeSearch();
});
homeSearch.addEventListener('input', showSuggestions);
brandButton.onclick = () => renderBrands(!brandRail.classList.contains('expanded'));
$('.home-categories').onclick = event => {
  const category = event.target.closest('button')?.dataset.category;
  if (category === 'Coupons') $('.br-vouchers').scrollIntoView({block:'center', behavior:'smooth'});
  else if (region === 'HK' && ['Koupon','Super Saver'].includes(category)) scrollToHomeSection($('.daily-offers'));
  else if (category && region !== 'KSA') {
    openHomeSearch();
    const terms = {'Meal for one':'Meals', Desserts:'Dessert', Healthy:'Salad'};
    submitHomeSearch(translateLabel(terms[category] || category));
  } else if (category === 'Vouchers') openPage('extras');
  else if (category === 'Coffee' || category === 'Cafeteria') openPage('coffee-store');
  else if (category === 'Curry') openPage('grill-store');
  else if (['Snacks','Burgers','Meals','Brisket','Soup'].includes(category)) openPage('store');
  else if (category) {
    homeSearch.value = category;
    displayRestaurants();
  }
};
restaurantList.onclick = event => {
  if (event.target.closest('[data-preview]')) toast('Restaurant unavailable in this demo');
};
