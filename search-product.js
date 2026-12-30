// Search-only stores reuse the normal menu, cart, checkout and order history.
function configureSearchMerchant(shop) {
  registerSearchProducts(shop);
  const store = $('.store');
  const [first, second] = shop.products;
  store.style.setProperty('--sample-cover', 'url("' + first.image + '")');
  store.style.removeProperty('--sample-cover-size');
  store.classList.toggle('plate-cover', first.image.endsWith('/brazilian.webp') || first.image.endsWith('/healthy.webp'));
  $('.store .logo').src = shop.logo;
  $('.store .identity h1').firstChild.textContent = shop.name + ' ';
  $('.store-title').textContent = shop.name;
  $('.store .identity p').textContent = shop.cuisine + ' · ' + shop.time + 'min';
  const fee = shop.market === 'HK' ? '$' + shop.fee : kd(shop.fee * 1000);
  $('.store .identity p:last-child').textContent = shop.fee ? fee + ' delivery' : 'Free delivery';
  $('.store .photos img:first-child').src = second.image;
  const cover = $('.store .photos img:last-child');
  const fitCover = () => {
    if (cover.naturalWidth && cover.naturalWidth < 480 && !first.image.endsWith('.svg') && !store.classList.contains('plate-cover')) {
      store.style.setProperty('--sample-cover-size', 'min(100%, ' + cover.naturalWidth + 'px) auto');
    }
  };
  cover.src = first.image;
  if (cover.complete) fitCover();
  else cover.addEventListener('load', fitCover, {once:true});
  $('.store .offers').innerHTML = shop.offer ? '<div><img src="assets/offer.svg" alt=""><strong>' + shop.offer + '</strong></div>' : '';
  const ratingCount = shop.reviews.replace(/\s*orders$/i, '');
  $('.store .highlights > div:first-child').innerHTML = '<img src="assets/star.svg" alt="">' + shop.rating + ' <span>(' + ratingCount + ')</span>';
  $('.store .highlights > div:nth-child(2)').hidden = !shop.top;
  const labels = ['Popular', shop.cuisine === 'Grocery' ? 'Groceries' : 'Menu', 'More items'];
  categories.forEach((button, index) => {
    button.textContent = labels[index];
    button.classList.toggle('active', index === 0);
  });
  const items = shop.products.map(item => row(item.id, [productDescription(item.name)]));
  const split = Math.ceil(items.length / 2);
  $('#catalog').innerHTML = `<section id="promo"><h2>Popular</h2><div class="rail products promo">
    ${shop.products.map(item => card(item.id, item.old ? Math.round(100 - item.price / item.old * 100) + '% off' : '')).join('')}
  </div></section>
  <section id="picks"><h2>${labels[1]}</h2>${items.slice(0, split).join('')}</section>
  <section id="canteen"><h2>More items</h2>${items.slice(split).join('')}</section>`;
  details = burgerStoreSnapshot.details.replace('15-30min', shop.time + 'min');
  $('.details').dataset.mode = '';
  setupExtras();
}

const productDescriptions = {
  'Chicken Shawarma': 'Grilled chicken, garlic sauce and pickles wrapped in toasted flatbread.',
  'Beef Kebab': 'Chargrilled beef skewers with fresh tomatoes and herbs.',
  'Chicken Biryani': 'Fragrant basmati rice with chicken and spices.',
  'Butter Paratha': 'Flaky flatbread brushed with butter and served warm.',
  'Creamy Pasta': 'Pasta tossed in a creamy sauce with herbs and parmesan.',
  'BBQ Burger': 'Grilled beef, barbecue sauce, lettuce and tomato on a toasted bun.',
  'Cheeseburger': 'Grilled beef with melted cheese, lettuce and tomato.',
  'Classic Cheeseburger': 'Grilled beef with cheese, pickles and a toasted bun.',
  'Stuffed Mushrooms': 'Roasted mushrooms with a savory herb filling.',
  'Mushroom Bites': 'Roasted mushrooms with a savory herb filling.',
  'French Fries': 'Golden potatoes with a light sprinkling of salt.',
  'Mango Cake': 'Soft sponge cake with mango and cream.',
  'Chocolate Cake': 'Rich chocolate sponge with a smooth chocolate topping.',
  'Vanilla Ice Cream': 'Creamy vanilla ice cream served chilled.',
  'Apple Pie': 'Warm apple filling in a crisp pastry crust.',
  'Rice Noodles': 'Rice noodles with vegetables and a savory sauce.',
  'Chilli Noodles': 'Stir-fried noodles with vegetables and chilli.',
  'Chicken Rice': 'Steamed rice served with seasoned chicken.',
  'Mango Shakes': 'A chilled blend of mango and milk.',
  'Shaved ice': 'Finely shaved ice with a sweet fruit topping.',
  'Shakshuka': 'Eggs cooked in a lightly spiced tomato and pepper sauce.',
  'Pepperoni Pizza': 'Tomato sauce, mozzarella and pepperoni on a baked crust.',
  'Margherita': 'Tomato, mozzarella and fresh basil.',
  'Garlic Bread': 'Toasted bread with garlic butter.',
  'Coca Cola': 'Chilled cola · 330 ml',
  'Sprite': 'Lemon-lime soda · 330 ml',
  'Fanta Orange': 'Orange soda · 330 ml',
  'Chocolate': 'Milk chocolate · 100 g'
};
function productDescription(name) {
  return productDescriptions[name] || '';
}

const productOptions = {
  'Chicken Shawarma': ['Garlic sauce', 'Chilli sauce', 'No sauce'],
  'Beef Kebab': ['Mild', 'Medium', 'Spicy'],
  'BBQ Burger': ['Original', 'No onions', 'No pickles'],
  'Classic Cheeseburger': ['Original', 'No onions', 'No pickles'],
  'Cheeseburger': ['Original', 'No onions', 'No pickles'],
  'French Fries': ['Regular salt', 'Less salt', 'No salt'],
  'Chicken Biryani': ['Mild', 'Medium', 'Spicy'],
  'Chilli Noodles': ['Mild', 'Medium', 'Spicy']
};

function showProductDetail(id, editing) {
  const [name, price, old] = catalog[id];
  const options = productOptions[name] || [];
  const dialog = document.createElement('dialog');
  dialog.className = 'meal product-detail';
  dialog.setAttribute('aria-label', name);
  dialog.innerHTML = `
    <div class="meal-nav"><div class="status"></div>
      <button class="close-meal" data-back aria-label="Close"><img src="assets/close.svg" alt=""></button>
      <strong class="double-nav-title">${name}</strong>
    </div>
    <div class="meal-scroll">
      <div class="meal-hero">${picture(id)}</div>
      <section class="intro">
        <h2>${name}</h2>
        <div class="product-merchant">${activeShopName()}</div>
        ${productDescription(name) ? '<p>' + productDescription(name) + '</p>' : ''}
        <div class="product-cost">${kd(price)}${old ? '<s>' + kd(old) + '</s>' : ''}</div>
      </section>
      ${options.length ? `<section class="group ready">
        <h3>${name === 'Chicken Shawarma' ? 'Sauce' : 'Options'}</h3>
        ${options.map((option, index) => `<label class="choice">
          <span>${option}</span><input type="radio" name="option" value="${option}" ${index === (editing?.choices?.[0] ?? 0) ? 'checked' : ''}>
        </label>`).join('')}
      </section>` : ''}
      <section class="group double-request">
        <h3>Special request</h3>
        <textarea aria-label="Special request" maxlength="70" placeholder="Add a note for the restaurant"></textarea>
        <small class="double-note-count"></small>
      </section>
    </div>
    <div class="meal-bar">
      <div class="stepper">
        <button aria-label="Decrease">${icon('minus')}</button><output></output>
        <button aria-label="Increase">${icon('increase')}</button>
      </div>
      <button class="meal-price"><span class="next">${editing ? 'Save' : 'Add to cart'}</span><span class="total"></span></button>
    </div>`;
  const note = dialog.querySelector('textarea');
  note.value = editing?.choices?.[1] || '';
  const [minus, plus] = dialog.querySelectorAll('.stepper button');
  let quantity = editing?.quantity || 1;
  const refresh = () => {
    dialog.querySelector('output').value = quantity;
    dialog.querySelector('.total').textContent = kd(price * quantity);
    dialog.querySelector('.product-cost').innerHTML = kd(price) + (old ? '<s>' + kd(old) + '</s>' : '');
    dialog.querySelector('.double-note-count').textContent = note.value.length + '/70';
    minus.disabled = quantity === 1;
    plus.disabled = quantity === 99;
  };
  dialog.refreshPrices = refresh;
  minus.onclick = () => { quantity--; refresh(); };
  plus.onclick = () => { quantity++; refresh(); };
  note.oninput = refresh;
  dialog.querySelector('.meal-price').onclick = () => {
    const choice = dialog.querySelector('input:checked')?.value;
    const request = note.value.trim();
    addProduct({id, unit:price, quantity, choices:[options.indexOf(choice), request],
      description:[choice, escapeText(request)].filter(Boolean).join(' · ')}, editing);
    closePage();
  };
  dialog.addEventListener('cancel', event => { event.preventDefault(); closePage(); });
  dialog.addEventListener('close', () => {
    placeRegionSwitch();
    dialog.remove();
  }, {once:true});
  const scroller = dialog.querySelector('.meal-scroll');
  const photo = dialog.querySelector('.meal-hero img');
  if (photo && !photo.src.endsWith('.svg')) {
    const fitPhoto = () => {
      if (photo.naturalWidth && photo.naturalWidth < 480) {
        photo.style.maxWidth = photo.naturalWidth + 'px';
        photo.classList.add('compact-photo');
      }
    };
    if (photo.complete) fitPhoto();
    else photo.addEventListener('load', fitPhoto, {once:true});
  }
  const nav = dialog.querySelector('.meal-nav');
  scroller.addEventListener('scroll', () => fadeNavigation(nav, scroller.scrollTop), {passive:true});
  document.body.append(dialog);
  setupStatus();
  refresh();
  dialog.showModal();
  placeRegionSwitch();
  dialog.getBoundingClientRect();
  dialog.classList.add('visible');
}
