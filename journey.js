const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const regions = {
  KSA: {city: 'Riyadh', unit: 'KD', header: '#FFE41E'},
  QA: {city: 'Doha', unit: 'QR', header: '#FFE41E'},
  BR: {city: 'Sao Paulo', unit: 'R$', header: '#00D89B'},
  HK: {city: 'Hong Kong', unit: '$', header: '#FFE41E'}
};
const savedRegion = sessionStorage.getItem('keeta-region');
let region = Object.hasOwn(regions, savedRegion) ? savedRegion : 'KSA';
document.documentElement.dataset.region = region;
const currency = (market = region) => regions[market].unit;
// Qatar uses the QR abbreviation from the home design and two decimal places.
function money(fils, market = region) {
  if (market === 'HK' || market === 'QA') return (fils / 100).toFixed(2);
  return market === 'BR' ? (fils / 100).toFixed(2).replace('.', ',') : (fils / 1000).toFixed(3);
}
const kd = (fils, market = region) => currency(market) + (market === 'HK' ? '' : ' ') + money(fils, market);
const cityName = () => state.cities?.[region] || (region === 'KSA' && state.city) || regions[region].city;
const storeName = 'Biryani Pot - Savour';
const coffeeShopName = 'Café Verde';
const coffeeIds = ['coffeeLatte','coffeeTea'];
const coffeeDescriptions = {
  coffeeLatte: 'Espresso with steamed milk and a delicate layer of foam.',
  coffeeTea: 'Delicious Teavana green tea mixed with still lemonade and hand-shaken with ice. Allergens- NA'
};
const grillName = 'Saffron & Skewers';
const grillMenu = {
  prawn: ['Prawn Skewers', ...menuByMarket[region].prawn, 'grill/prawn.jpg'],
  salmon: ['Grilled Salmon Skewers', ...menuByMarket[region].salmon, 'grill/salmon.jpg'],
  dal: ['Spiced Lentil Curry & Jeera Rice', ...menuByMarket[region].dal, 'grill/dal.jpg'],
  paratha: ['Butter Stuffed Paratha', ...menuByMarket[region].paratha, 'grill/paratha.jpg'],
  biryani: ['Chicken Biryani', ...menuByMarket[region].biryani, 'pasta.jpg'],
  chickpeas: ['Chickpea Masala', ...menuByMarket[region].chickpeas, 'beans.jpg'],
  orangeSoda: ['Fanta Orange', ...menuByMarket[region].orangeSoda, 'orange']
};
const clubPrices = Object.fromEntries(['prawn','salmon','dal','paratha'].map(id =>
  [id, discounted(grillMenu[id][1], 20)]));
const grillIds = Object.keys(grillMenu);
const merchantNames = {burger:storeName, pizza:pizzaShopName, coffee:coffeeShopName, grill:grillName};
const merchantRoutes = {burger:'store', pizza:'pizza-store', coffee:'coffee-store', grill:'grill-store'};
const storeRoutes = Object.values(merchantRoutes);
const searchMerchants = new Map();
const merchantLogo = shop => searchMerchants.get(shop)?.logo || (shop === 'grill' ? 'assets/grill/logo.svg' : shop === 'coffee' ? 'assets/coffee-logo.svg' : shop === 'pizza' ? pizzaArt.logo : 'assets/home/biryani.png.webp');
$('.store-title').textContent = storeName;
const catalog = {
  ...grillMenu,
  coffeeLatte: ['Caffè Latte', ...menuByMarket[region].coffeeLatte, 'coffee-latte'],
  coffeeTea: ['Iced Green Tea & Lemonade', ...menuByMarket[region].coffeeTea, 'coffee-tea'],
  pizzaDeal: ['Triple Pizza Deal', ...menuByMarket[region].pizzaDeal, 'pizzaDeal'],
  pizzaDouble: ['Double Deal', ...menuByMarket[region].pizzaDouble, 'pizzaDouble'],
  pizzaSingle: ['Spicy Chicken Ranch', ...menuByMarket[region].pizzaSingle, 'pizzaSingle'],
  ...Object.fromEntries(pizzaNames.map((name,i)=>['pizza'+i,[name,...menuByMarket[region]['pizza'+i],'pizza'+i]])),
  meal: ['Steakhouse Burger Meal Large Size + Apple Pie', ...menuByMarket[region].meal, 'meal'],
  double: ['Double Cheeseburger', ...menuByMarket[region].double, 'double'],
  chicken: ['Spicy Chicken Burger', ...menuByMarket[region].chicken, 'chicken'],
  bacon: ['BBQ Bacon Burger', ...menuByMarket[region].bacon, 'bacon'],
  classic: ['Classic Cheeseburger', ...menuByMarket[region].classic, 'double'],
  grilled: ['Grilled Chicken Burger', ...menuByMarket[region].grilled, 'chicken'],
  bbq: ['BBQ Beef Burger', ...menuByMarket[region].bbq, 'bacon'],
  fries: ['French Fries', ...menuByMarket[region].fries, 'fries'],
  curly: ['Curly Fries', ...menuByMarket[region].curly, 'curly'],
  pie: ['Apple Pie', ...menuByMarket[region].pie, 'pie'],
  cola: ['Coca Cola', ...menuByMarket[region].cola, 'cola'],
  sprite: ['Sprite', ...menuByMarket[region].sprite, 'sprite'],
  orange: ['Coca Orange', ...menuByMarket[region].orange, 'orange'],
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
  ['Beef patty, cheddar, pickles and house sauce', '#1 Best seller'],
  ['Burger, fries, drink and apple pie', 'Customisable'],
  ['Grilled chicken, lettuce and tomato'],
  ['Beef patty, onions and BBQ sauce'],
  ['Classic salted fries'], ['Seasoned curly fries'], ['Warm apple filling']
];
const content = $('.content');
const panel = $('.journey');
const extras = $('.extras');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
// A pointer-driven dialog should not paint a persistent keyboard focus ring.
document.documentElement.dataset.inputMode = 'pointer';
document.addEventListener('pointerdown', () => { document.documentElement.dataset.inputMode = 'pointer'; }, {capture: true, passive: true});
document.addEventListener('keydown', event => {
  if (event.key === 'Tab' || ['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(event.key)) document.documentElement.dataset.inputMode = 'keyboard';
}, true);

const feedbackMotion = new WeakMap();
const screenMotion = new WeakMap();
const easeUi = 'cubic-bezier(.22,.8,.25,1)';
// Keep cart rows mounted by product + configuration identity, and animate their actual layout height.
const cartRowMotion=new WeakMap();
const cartLineKey=item=>encodeURIComponent(JSON.stringify([item.id,item.preset??null,item.choices??null]));
function expandCartRow(row) {
  if(reducedMotion.matches||!row.animate)return;
  const cs=getComputedStyle(row),height=row.getBoundingClientRect().height;
  if(!height)return;
  row.style.overflow='clip';
  const a=row.animate([
    {height:'0px',paddingTop:'0px',paddingBottom:'0px',borderBottomWidth:'0px',opacity:0},
    {height:height+'px',paddingTop:cs.paddingTop,paddingBottom:cs.paddingBottom,borderBottomWidth:cs.borderBottomWidth,opacity:1}
  ],{duration:320,easing:'cubic-bezier(.22,.8,.25,1)'});
  cartRowMotion.set(row,a);
  a.finished.catch(()=>{}).finally(()=>{if(cartRowMotion.get(row)===a){cartRowMotion.delete(row);row.style.removeProperty('overflow');}});
}
function collapseCartRow(row,onDone) {
  if(row.dataset.removing==='true')return;
  row.dataset.removing='true';
  row.setAttribute('aria-hidden','true');
  row.inert=true;
  if(reducedMotion.matches||!row.animate){row.remove();onDone();return;}
  const cs=getComputedStyle(row),height=row.getBoundingClientRect().height,pt=cs.paddingTop,pb=cs.paddingBottom,border=cs.borderBottomWidth,opacity=cs.opacity;
  cartRowMotion.get(row)?.cancel();
  row.style.overflow='clip';
  const a=row.animate([
    {height:height+'px',paddingTop:pt,paddingBottom:pb,borderBottomWidth:border,opacity},
    {height:'0px',paddingTop:'0px',paddingBottom:'0px',borderBottomWidth:'0px',opacity:0}
  ],{duration:280,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
  cartRowMotion.set(row,a);
  a.finished.then(()=>{if(cartRowMotion.get(row)===a&&row.dataset.removing==='true'){cartRowMotion.delete(row);row.remove();onDone();}}).catch(()=>{});
}
function restoreCartRow(row) {
  if(row.dataset.removing!=='true')return;
  const fromHeight=row.getBoundingClientRect().height,from=getComputedStyle(row);
  const fromPadTop=from.paddingTop,fromPadBottom=from.paddingBottom,fromBorder=from.borderBottomWidth,fromOpacity=from.opacity;
  cartRowMotion.get(row)?.cancel();
  cartRowMotion.delete(row);
  row.dataset.removing='false';row.removeAttribute('aria-hidden');row.inert=false;row.style.removeProperty('overflow');
  if(reducedMotion.matches||!row.animate)return;
  const toHeight=row.getBoundingClientRect().height,to=getComputedStyle(row);
  row.style.overflow='clip';
  const a=row.animate([{height:fromHeight+'px',paddingTop:fromPadTop,paddingBottom:fromPadBottom,borderBottomWidth:fromBorder,opacity:fromOpacity},{height:toHeight+'px',paddingTop:to.paddingTop,paddingBottom:to.paddingBottom,borderBottomWidth:to.borderBottomWidth,opacity:1}],{duration:260,easing:easeUi});
  cartRowMotion.set(row,a);a.finished.catch(()=>{}).finally(()=>{if(cartRowMotion.get(row)===a){cartRowMotion.delete(row);row.style.removeProperty('overflow');}});
}
function updateInlineCounter(counter,quantity) {
  const on=quantity>0,was=counter.dataset.open==='true';
  const first=counter.querySelector('button:first-child'),last=counter.querySelector('button:last-child'),value=counter.querySelector('span');
  counter.dataset.open=String(on);
  first.disabled=!on;first.tabIndex=on?0:-1;
  first.setAttribute('aria-hidden',String(!on));
  value.setAttribute('aria-hidden',String(!on));
  if(on){if(was)setMotionContent(value,quantity);else value.textContent=quantity;}
  last.setAttribute('aria-label',(on?'Increase ':'Add ')+catalog[counter.dataset.counter][0]);
}

const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
  (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

// WebKit can start zooming before focus fires. Limit only the initial transition,
// leaving an existing pinch zoom and the rest of the page alone.
if (isIOS) {
  const viewport = document.querySelector('meta[name="viewport"]');
  const normal = viewport.content;
  const editing = normal + ', maximum-scale=1';
  let restoreTimer;
  function restoreViewport() {
    clearTimeout(restoreTimer);
    if (viewport.content === editing) viewport.content = normal;
  }
  function prepareNote(event) {
    if (!event.target.matches?.('textarea') || window.visualViewport?.scale > 1.01) return;
    if (viewport.content === normal) viewport.content = editing;
    clearTimeout(restoreTimer);
    restoreTimer = setTimeout(restoreViewport, 1000);
  }
  document.addEventListener('pointerdown', prepareNote, {capture:true, passive:true});
  document.addEventListener('focus', prepareNote, true);
  document.addEventListener('blur', event => {
    if (event.target.matches?.('textarea')) restoreViewport();
  }, true);
  window.addEventListener('pagehide', restoreViewport);
}

// Embedded office-app webviews already own the top/bottom safe areas.
// Use the actual visual viewport rather than double-counting the system insets.
function syncViewportContext(){
  const ua=navigator.userAgent||'';
  const mobile=isIOS||/Android|Mobile/i.test(ua)||matchMedia('(pointer:coarse)').matches;
  const standalone=navigator.standalone===true||matchMedia('(display-mode:standalone)').matches;
  const officeHost=/neixin|elephant|daxiang|sankuai|meituan|workwx|wxwork|wecom|micromessenger|dingtalk|lark|feishu|mtwork/i.test(ua);
  const embedded=mobile&&!standalone&&(officeHost||(isIOS&&!/Version\/[^ ]+.*Safari\//i.test(ua))||(/Android/i.test(ua)&&/; wv\)|\bwv\b/i.test(ua)));
  document.documentElement.dataset.mobileContext=embedded?'embedded':standalone?'standalone':mobile?'browser':'desktop';
  const height=Math.min(window.innerHeight,window.visualViewport?.height||window.innerHeight);
  if(mobile) document.documentElement.style.setProperty('--mobile-view-height',Math.round(height)+'px');
  else document.documentElement.style.removeProperty('--mobile-view-height');
  if(embedded){
    document.documentElement.style.setProperty('--embedded-view-height',Math.round(height)+'px');
  }else document.documentElement.style.removeProperty('--embedded-view-height');
  if (mobile) syncNotePosition();
}
function syncNotePosition() {
  const field = document.activeElement;
  if (!field?.matches('.double-request textarea') || window.visualViewport?.scale > 1.01) return;
  const dialog = field.closest('.meal');
  if (!dialog) return;
  dialog.style.setProperty('--note-top', (window.visualViewport?.offsetTop || 0) + 'px');
  // The keyboard can shrink the dialog after the browser has already scrolled to the field.
  const overflow = field.getBoundingClientRect().bottom - dialog.querySelector('.meal-bar').getBoundingClientRect().top + 8;
  if (overflow > 0) field.closest('.meal-scroll').scrollTop += Math.ceil(overflow);
}
syncViewportContext();
window.addEventListener('resize',syncViewportContext,{passive:true});
window.visualViewport?.addEventListener('resize',syncViewportContext,{passive:true});
window.visualViewport?.addEventListener('scroll',syncNotePosition,{passive:true});
document.addEventListener('focusin', syncNotePosition);

// Fetch and decode the celebration asset before the first interaction.
const voucherRibbonAsset = new Image();
voucherRibbonAsset.src = 'assets/voucher/ribbons.svg';
voucherRibbonAsset.decode?.().catch(() => {});
let voucherCelebrationVersion = 0;
let voucherStripTimer;
const promotionTiers = new Map();
let unlockNotice, unlockTimer, promotionShop;
let voucherSuccessVisible = false;
function playMotion(element, frames, duration, map = feedbackMotion) {
  if (!element || reducedMotion.matches || !element.getClientRects().length || !element.animate) return;
  map.get(element)?.cancel();
  const animation = element.animate(frames, {duration, easing: easeUi});
  map.set(element, animation);
  return animation;
}
// State is updated immediately; only the visual arrival of the new value is eased.
function setMotionContent(element, value, html = false) {
  if (!element || element[html ? 'innerHTML' : 'textContent'] === String(value)) return false;
  element[html ? 'innerHTML' : 'textContent'] = value;
  playMotion(element, [{opacity: .42, translate: '0 3px'}, {opacity: 1, translate: 'none'}], 190);
  return true;
}
function replaceSectionSmooth(old, next) {
  if (old.isEqualNode(next)) return;
  const previousHeight = old.getBoundingClientRect().height;
  old.replaceWith(next);
  const height = next.getBoundingClientRect().height;
  if (!reducedMotion.matches && Math.abs(previousHeight-height) > 1) {
    next.style.overflow = 'clip';
    const animation = playMotion(next, [{height: previousHeight+'px', opacity: .86}, {height: height+'px', opacity: 1}], 260);
    if (animation) animation.finished.catch(()=>{}).finally(()=>{next.style.removeProperty('overflow');});
    else next.style.removeProperty('overflow');
  } else playMotion(next, [{opacity: .76}, {opacity: 1}], 180);
}
const scrollPositions = new Map();
const storePositions = new Map();
const cartButton = $('.store .checkout');
const categories = $$('.categories [data-section]');
const initialCart = [{id: 'classic', quantity: 1, unit: catalog.classic[1]}];
const state = JSON.parse(sessionStorage.getItem('keeta-demo') || 'null') || {
  cart: initialCart, orders: [], mode: 'Delivery', favorite: false, voucher: false,
  note: '', instructions: '', address: 'Merit Commercial Building, Nannan Street, Hong Kong',
  utensils: false, unavailable: false, payment: 'Visa •••• 1224'
};
// Migrate the original two-cart session once, retaining both baskets.
state.cartShop ||= 'burger';
state.carts ||= {burger:[], pizza:[], coffee:[]};
state.carts.grill ||= [];
if (state.otherCart) {
  state.carts[state.cartShop === 'pizza' ? 'burger' : 'pizza'] = state.otherCart;
  delete state.otherCart;
}
state.carts[state.cartShop] = state.cart;
for(const item of Object.values(state.carts).flat())if(item.id==='pizzaDeal'&&Array.isArray(item.choices)&&item.choices.every(Number.isInteger))item.description=item.choices.map(i=>pizzaNames[i]).filter(Boolean).join(', ');
const activeShopName = () => merchantNames[state.cartShop];
function cartAvailable(shop) {
  const market = searchMerchants.get(shop)?.market;
  return !market || market === region || (market !== 'QA' && region !== 'QA');
}
function selectCartShop(shop) {
  if(!shop || state.cartShop===shop)return;
  state.carts[state.cartShop]=state.cart;
  state.cart=state.carts[shop] ||= [];
  state.cartShop=shop;
  state.voucher=false;state.upsell='';voucherSuccessVisible=false;
  updateStore();
}
let page = '';
/* The system status bar/overscroll should follow the currently visible screen. */
const chromeMeta = document.querySelector('meta[name="theme-color"]');
function updateBrowserChrome(route = page) {
  const isHome = (!route || route === 'home') && !$('.home-feed').classList.contains('discovering');
  const scrolled = $('.home-feed').scrollTop > Math.max(10, $('.home-feed').clientWidth * .12);
  const color = isHome && !scrolled ? regions[region].header : '#ffffff';
  if (chromeMeta?.content !== color) chromeMeta.content = color;
  document.documentElement.dataset.chrome = isHome && !scrolled ? 'home' : 'light';
}
$('.home-feed').addEventListener('scroll', () => updateBrowserChrome(), {passive:true});

let filter = 0;
let countdown;
let messageTimer;
let draftOrder = null;
const total = () => state.cart.reduce((sum, item) => sum + item.quantity * item.unit, 0);
const count = () => state.cart.reduce((sum, item) => sum + item.quantity, 0);
const isGrill = () => state.cartShop === 'grill';
const clubUnit = id => state.grillMember && clubPrices[id] ? clubPrices[id] : catalog[id][1];
const memberSaving = () => isGrill() && state.grillMember
  ? state.cart.reduce((sum, item) => sum + (catalog[item.id][1] - item.unit) * item.quantity, 0) : 0;
const saving = () => {
  const subtotal = total();
  const tier = eligibleOffer(subtotal);
  return tier ? Math.min(tier[2], marketRate(subtotal, tier[1])) : 0;
};
const voucherRate = () => (eligibleOffer(total()) || offerTiers().at(-1))[1] + '%';
const regularDiscount=()=>state.voucher?saving():0;
const packBenefit=()=>Math.min(total(),currentPrices().pack.maxVoucher);
const clubBenefit=()=>Math.min(currentPrices().club.maxExtra,Math.max(0,total()-regularDiscount()-visaDiscount()));
const visaEligible = () => state.payment.startsWith('Visa') && total() > 0;
const visaDiscount = () => visaEligible() && !state.skipVisa ? marketRate(total() - storeDiscount(), 30) : 0;
const clubEligible = () => !isGrill() && !!regularDiscount() && clubBenefit() > currentPrices().club.fee;
const packEligible=()=>!isGrill() && !saving()&&packBenefit()>currentPrices().pack.fee;
const clubSelected=()=>state.upsell==='club'&&clubEligible();
const packSelected=()=>state.upsell==='pack'&&packEligible();
const clubExtra=()=>clubSelected()?clubBenefit():0;
const offerFee=()=>clubSelected()?currentPrices().club.fee:packSelected()?currentPrices().pack.fee:0;
const storeDiscount = () => regularDiscount() + (packSelected() ? packBenefit() : 0);
const visaSaving = () => Math.min(visaDiscount(), Math.max(0, total() - storeDiscount() - clubExtra()));
const discount = () => storeDiscount() + visaSaving();
const payAmount=()=>Math.max(0,total()-discount()-clubExtra()+offerFee()) + deliveryFee();
function sanitizePromotion(){
 if(!saving())state.voucher=false;
 if(state.upsell==='club'&&!clubEligible()||state.upsell==='pack'&&!packEligible())state.upsell='';
}
function promoTicket(kind = 'offer', cls = '') {
  const sources = {
    club: 'voucher/club', pack: 'voucher/pack', applied: 'voucher/celebrate',
    offer: 'saving'
  };
  return `<img class="promo-ticket ${cls}" src="${previewAsset(`assets/${sources[kind]}.svg`)}" alt="">`;
}
function offerIcon() {
  return `<span class="saving-icon" aria-hidden="true">${promoTicket()}<img src="assets/ticket.svg" alt=""></span>`;
}
const amount = value => `<span class="total"><small>${currency()}</small>${money(value)}</span>`;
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
  if (catalog[id]?.[3]?.startsWith('assets/')) return `<img class="photo" src="${catalog[id][3]}" alt="">`;
  if(id==='coffeeTea')return '<span class="photo coffee-tea"></span>';
  if(id==='pizzaDeal')return '<img class="photo" src="'+pizzaArt.hero+'" alt="">';
  if(id==='pizzaDouble'||id==='pizzaSingle')return '<img class="photo" src="assets/pizza/'+(id==='pizzaDouble'?'double':'single')+'-menu.webp" alt="">';
  if(/^pizza[0-5]$/.test(id))return '<img class="photo" src="'+pizzaArt.items[Number(id.slice(-1))]+'" alt="">';
  const image = catalog[id][3];
  if (image.endsWith('.jpg')) return `<img class="photo" src="assets/${image}" alt="">`;
  if (['double', 'chicken', 'bacon'].includes(image)) return `<span class="photo ${image}"></span>`;
  return `<img class="photo" src="${previewAsset(`assets/${image === 'meal' ? 'meal.jpg' : image + '.png'}`)}" alt="">`;
}
function price(id) {
  const unit = clubUnit(id);
  const old = unit < catalog[id][1] ? catalog[id][1] : catalog[id][2];
  return `<p class="price"><small>${currency()}</small>${money(unit)}${old ? '<s>' + money(old) + '</s>' : ''}</p>`;
}
const pizzaIds=pizzaNames.map((_,i)=>'pizza'+i);
function specificationRoute(id) {
  if (id.startsWith('sample-')) return 'product-detail';
  if (coffeeIds.includes(id)) return 'coffee-spec';
  if (id === 'meal') return 'meal';
  if (id === 'pizzaDeal') return 'pizza-grid';
  if (id === 'pizzaDouble') return 'pizza-double';
  if (id === 'pizzaSingle' || pizzaIds.includes(id)) return 'pizza-single';
  return null;
}
function card(id, offer = '') {
  return `<article><button data-product="${id}" class="product-card">
    <span class="dish">${picture(id)}${offer ? '<span class="discount">' + offer + '</span>' : ''}</span>
    ${price(id)}${clubPriceTag(id)}<span class="product-name">${catalog[id][0]}</span>
  </button>${inlineQuantity(id)}</article>`;
}
function inlineQuantity(id, shop = '') {
  return `<div class="inline-counter" data-counter="${id}" ${shop ? 'data-counter-shop="' + shop + '"' : ''} data-open="false">
    <button data-remove="${id}" aria-label="Decrease ${catalog[id][0]}" disabled tabindex="-1" aria-hidden="true">${icon('minus')}</button>
    <span aria-hidden="true"></span>
    <button data-product="${id}" aria-label="Add ${catalog[id][0]}">${icon('increase')}</button>
  </div>`;
}
function row(id, info = []) {
  const [description, ...tags] = info;
  return `<div class="row-wrap"><button class="menu-row" data-product="${id}">
    <span class="row-copy"><strong>${catalog[id][0]}</strong>
      ${description ? '<span class="muted">' + description + '</span>' : ''}
      ${price(id)}${clubPriceTag(id)}
      <span class="tags">${tags.filter(Boolean).map(tag => '<small>' + tag + '</small>').join('')}</span>
    </span>
    <span class="dish">${picture(id)}</span>
  </button>${inlineQuantity(id)}</div>`;
}
$('#catalog').innerHTML = categories.map(button => {
  const key = button.dataset.section;
  const items = menus[key];
  const list = key === 'canteen' ? items.map((id, i) => row(id, menuInfo[i])).join('') :
    `<div class="rail products ${key}">${items.map(id => card(id, '30% off')).join('')}</div>`;
  return `<section id="${key}"><h2>${button.textContent}</h2>${list}</section>`;
}).join('');
$('.options').innerHTML = modes();
let details = $('.details').innerHTML;
// Configure the existing merchant screen for either store. All visual components are shared.
function refreshMenuPrices(root) {
  root.querySelectorAll('[data-product] .price').forEach(node => {
    const id = node.closest('[data-product]').dataset.product;
    node.outerHTML = price(id);
  });
  root.querySelectorAll('[data-product] .club-price').forEach(node => {
    node.outerHTML = clubPriceTag(node.closest('[data-product]').dataset.product);
  });
}
function updateStaticPrices(root = document) {
  root.querySelectorAll('[data-market-price]').forEach(node => {
    node.textContent = kd(currentPrices()[node.dataset.marketPrice]);
  });
  root.querySelectorAll('[data-amount]').forEach(node => {
    node.textContent = (node.dataset.prefix || '') + kd(Number(node.dataset.amount));
  });
  root.querySelectorAll('[data-currency]').forEach(node => { node.textContent = currency(); });
}
updateStaticPrices();
$('.store .offers').innerHTML = storeOffers('burger');
const burgerStoreSnapshot = {
  logo: $('.store .logo').getAttribute('src'),
  headline: $('.store .identity h1').firstChild.textContent,
  description: $('.store .identity p').innerHTML,
  quote: $('.store .identity p:last-child').textContent,
  photoBack: $('.store .photos img:first-child').getAttribute('src'),
  photoFront: $('.store .photos img:last-child').getAttribute('src'),
  highlights: $('.store .highlights').innerHTML,
  categoryLabels: categories.map(b=>b.textContent),
  catalog: $('#catalog').innerHTML,
  details: details
};
let configuredShop='burger';
function clubPriceTag(id, quantity = 1) {
  if (!clubPrices[id]) return '';
  const amount = clubPrices[id] * quantity;
  return `<span class="club-price"><img src="assets/grill/badge.svg" alt="Club">
    ${state.grillMember ? 'Applied' : kd(amount)}</span>`;
}

function offerCard([minimum, rate, cap], voucher = false) {
  return `<div><img src="assets/${voucher ? 'voucher' : 'offer'}.svg" alt="">
    <p><strong>${rate}% off ${kd(minimum)}+</strong>Up to ${kd(cap)}</p></div>`;
}

function storeOffers(shop) {
  const tiers = offerTiers(shop);
  if (shop === 'grill') {
    const headline = state.grillMember ? 'Keeta Club active' : 'Save more with Keeta Club';
    return `<button class="club-offer" data-action="joinClub">
      <img src="assets/grill/offer.svg" alt=""><strong>${headline}</strong>
      <span>${state.grillMember ? 'Details' : 'Join'}</span>
    </button>${offerCard(tiers[0])}`;
  }
  return tiers.map((tier, index) => offerCard(tier, index === 0)).join('');
}

function grillSections() {
  const lastOrder = state.orders.find(order => order.shop === 'grill');
  const popular = lastOrder ? [...new Set(lastOrder.items.map(item => item.id))] : ['biryani', 'chickpeas', 'orangeSoda'];
  const rail = ids => `<div class="rail products">${ids.map(id => card(id, clubPrices[id] ? '20% off' : '')).join('')}</div>`;
  const descriptions = {
    prawn: 'Tandoori prawns with lime and coriander',
    salmon: 'Chargrilled salmon with fresh mint chutney',
    dal: 'Yellow lentils, cumin rice and fresh coriander',
    paratha: 'Flaky flatbread with melted butter',
    biryani: 'Saffron rice with marinated chicken',
    chickpeas: 'Chickpeas simmered in tomato and ginger',
    orangeSoda: 'Chilled orange soda'
  };
  return `<section id="promo"><h2>${categories[0].textContent}</h2>${rail(popular)}</section>
    <section id="picks" class="club-section">
      <div class="club-heading"><h2>Save more with <span>Club</span></h2>
        <button data-action="joinClub">${state.grillMember ? 'Member' : 'Join free'}</button></div>
      ${rail(Object.keys(clubPrices))}
    </section>
    <section id="canteen"><h2>Full menu</h2>
      ${grillIds.map(id => row(id, [descriptions[id]])).join('')}
    </section>`;
}

function clubEntry() {
  if (!isGrill()) return '';
  const potential = state.cart.reduce((sum, item) => {
    const discount = clubPrices[item.id] ? catalog[item.id][1] - clubPrices[item.id] : 0;
    return sum + discount * item.quantity;
  }, 0);
  const label = state.grillMember
    ? potential ? 'Club savings ' + kd(potential) : 'Keeta Club active'
    : potential ? 'Save ' + kd(potential) + ' with Club' : 'Keeta Club';
  return `<button class="club-entry" data-action="joinClub">
    <img src="assets/grill/offer.svg" alt=""><strong>${label}</strong>
    <span>${state.grillMember ? 'Details' : 'Join free'}</span>
  </button>`;
}

function updateClubEntry() {
  const entry = panel.querySelector('.club-entry');
  if (entry) entry.outerHTML = clubEntry();
}

function joinClub() {
  const entry = document.createElement('dialog');
  entry.className = 'entry grill-club-dialog';
  const joined = state.grillMember;
  const prices = Object.keys(clubPrices).map(id => `<li>
    <span>${catalog[id][0]}</span><strong>${kd(clubPrices[id])}</strong></li>`).join('');
  entry.innerHTML = `<form method="dialog">
    <img src="assets/grill/offer.svg" alt="">
    <h2>${joined ? 'Keeta Club active' : 'Join Keeta Club for free'}</h2>
    <p>Club prices apply to these dishes at ${grillName}, including items already in your cart.</p>
    <ul>${prices}</ul>
    <div><button value="cancel">${joined ? 'Done' : 'Cancel'}</button>
      <button value="change">${joined ? 'Leave Club' : 'Join free'}</button></div>
  </form>`;
  entry.addEventListener('close', () => {
    entry.remove();
    if (entry.returnValue !== 'change') return;
    state.grillMember = !joined;
    applyMarketPrices();
    $('.store .offers').innerHTML = storeOffers('grill');
    setMotionContent($('.club-heading button'), state.grillMember ? 'Member' : 'Join free');
    refreshMenuPrices($('.store'));
    updateStaticPrices($('.store'));
    setupExtras();
    updateStore();
    if (panel.open) render();
    toast(joined ? 'Club removed' : 'Club prices applied');
  });
  document.body.append(entry);
  entry.showModal();
}

function updateStoreRating(shop) {
  const rating = $('.store .highlights > div:first-child');
  rating.querySelector('img').nextSibling.textContent = shop.rating + ' ';
  rating.querySelector('span').textContent = '(' + shop.reviews.replace(/\s*orders$/i, '') + ')';
}

function configureStore(shop) {
  if(configuredShop===shop)return;
  configuredShop=shop;
  const isPizza=shop==='pizza', isCoffee=shop==='coffee', store=$('.store');
  const sample = searchMerchants.get(shop);
  store.classList.toggle('sample-merchant', Boolean(sample));
  store.classList.toggle('pizza-merchant',isPizza);
  store.classList.toggle('coffee-merchant',isCoffee);
  store.classList.toggle('grill-merchant', shop === 'grill');
  if (sample) {
    configureSearchMerchant(sample);
    return;
  }
  if (store.style.getPropertyValue('--sample-cover')) {
    $('.store .highlights').innerHTML = burgerStoreSnapshot.highlights;
    store.style.removeProperty('--sample-cover');
  }
  updateStoreRating(restaurants.find(restaurant => restaurant.name === merchantNames[shop]));
  if(isPizza)store.style.setProperty('--pizza-cover','url("'+pizzaArt.cover+'")');
  else store.style.removeProperty('--pizza-cover');
  $('.store .logo').src=shop==='burger'?burgerStoreSnapshot.logo:merchantLogo(shop);
  $('.store .identity h1').firstChild.textContent=shop==='burger'?burgerStoreSnapshot.headline:merchantNames[shop]+' ';
  $('.store-title').textContent=merchantNames[shop];
  $('.store .identity p').innerHTML=shop==='burger'?burgerStoreSnapshot.description:(shop==='grill'?'Indian, Grill':isCoffee?'Coffee, Tea':'Pizza, Italian')+' <span class="dot"></span> Min. <span data-market-price="minimum"></span>';
  $('.store .identity p:last-child').textContent=shop==='grill'?'"Grilled over charcoal"':isCoffee?'"Made fresh to order"':isPizza?'"Freshly baked, served hot!"':burgerStoreSnapshot.quote;
  $('.store .photos img:first-child').src=shop==='grill'?'assets/grill/salmon.jpg':isCoffee?'assets/coffee-grande.png':isPizza?pizzaArt.items[1]:burgerStoreSnapshot.photoBack;
  $('.store .photos img:last-child').src=shop==='grill'?'assets/grill/dal.jpg':isCoffee?'assets/coffee-latte.png':isPizza?pizzaArt.items[0]:burgerStoreSnapshot.photoFront;
  $('.store .offers').innerHTML = storeOffers(shop);
  const labels=shop==='grill'?[state.orders.some(order=>order.shop==='grill')?'Order again':'Picked for you','Save more with Club','Full menu']:isCoffee?['Promo items','Coffee','Tea']:isPizza?['Promo items','Picks for you','Signature pizzas']:burgerStoreSnapshot.categoryLabels;
  categories.forEach((b,i)=>{b.textContent=labels[i];b.classList.toggle('active',i===0)});
  if (shop === 'grill') {
    $('#catalog').innerHTML = grillSections();
  } else if(isCoffee){
    $('#catalog').innerHTML=`<section id="promo"><h2>Promo items</h2><div class="rail products promo">${coffeeIds.map(id=>card(id,'50% off')).join('')}</div></section>
      <section id="picks"><h2>Coffee</h2>${row('coffeeLatte',[coffeeDescriptions.coffeeLatte])}</section>
      <section id="canteen"><h2>Tea</h2>${row('coffeeTea',[coffeeDescriptions.coffeeTea])}</section>`;
  } else if(isPizza){
    preloadPizzaSpecs();
    const menu={promo:['pizzaDouble','pizzaDeal','pizzaSingle',...pizzaIds.slice(0,3)],picks:pizzaIds.slice(2),canteen:['pizzaDouble','pizzaSingle',...pizzaIds]};
    $('#catalog').innerHTML=categories.map(button=>{
      const key=button.dataset.section,items=menu[key];
      const list=key==='canteen'?items.map(id=>row(id,['Freshly baked pizza'])).join(''):'<div class="rail products '+key+'">'+items.map(id=>card(id,id==='pizzaDeal'?'25% off':id==='pizzaDouble'?'20% off':'')).join('')+'</div>';
      return '<section id="'+key+'"><h2>'+button.textContent+'</h2>'+list+'</section>';
    }).join('');
  } else $('#catalog').innerHTML=burgerStoreSnapshot.catalog;
  updateStaticPrices(store);
  refreshMenuPrices(store);
  details=isCoffee?burgerStoreSnapshot.details.replace('15-30min','10-20min'):isPizza?burgerStoreSnapshot.details.replace('15-30min','20-35min'):burgerStoreSnapshot.details;
  $('.details').dataset.mode='';
  setupExtras();
}

// Every merchant uses the same scroll container. Save the outgoing layout before
// replacing its menu and restore only once the incoming store is visible.
function displayStore(visible) {
  const store = $('.store');
  const changing = store.hidden || configuredShop !== state.cartShop;
  if (!store.hidden && (!visible || changing)) {
    storePositions.set(configuredShop, {
      top: content.scrollTop,
      rails: [...content.querySelectorAll('.rail')].map(rail => rail.scrollLeft),
      section: categories.find(button => button.classList.contains('active'))?.dataset.section
    });
  }
  if (visible) configureStore(state.cartShop);
  $('.home').hidden = visible;
  store.hidden = !visible;
  if (!visible) return;
  if (changing) {
    const position = storePositions.get(configuredShop);
    content.scrollTo({top: position?.top ?? 0, behavior: 'instant'});
    content.querySelectorAll('.rail').forEach((rail, index) => {
      rail.scrollTo({left: position?.rails[index] ?? 0, behavior: 'instant'});
    });
    const section = position?.section ?? categories[0].dataset.section;
    categories.forEach(button => button.classList.toggle('active', button.dataset.section === section));
  }
  updateNav();
}

const storeNav = $('.store-nav');
function fadeNavigation(nav, offset) {
  const distance = nav.offsetHeight * 0.55;
  const opacity = distance ? Math.min(1, Math.max(0, offset / distance)) : 0;
  nav.style.setProperty('--nav-opacity', opacity);
  if (nav === storeNav) nav.classList.toggle('light-background', opacity >= 0.5);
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
function syncInlineQuantities(root = document) {
  const totals = new Map();
  root.querySelectorAll('[data-counter]').forEach(counter => {
    const shop = counter.dataset.counterShop || state.cartShop;
    if (!totals.has(shop)) {
      const quantities = new Map();
      for (const {id, quantity} of state.carts[shop] || []) {
        quantities.set(id, (quantities.get(id) || 0) + quantity);
      }
      totals.set(shop, quantities);
    }
    updateInlineCounter(counter, totals.get(shop).get(counter.dataset.counter) || 0);
  });
}
function updateStore() {
  state.carts[state.cartShop] = state.cart;
  $('.city-row span').textContent = cityName();
  sanitizePromotion();
  sessionStorage.setItem('keeta-demo', JSON.stringify(state));
  cartButton.setAttribute('aria-label', 'Cart (' + count() + ')');
  setMotionContent($('.store .total span'), money(total()));
  setMotionContent($('.store .quantity span'), count());
  updateStorePromotion();
  if (extras.open) {
    setMotionContent(extras.querySelector('.total span'), money(total()));
    setMotionContent(extras.querySelector('.quantity span'), count());
    extras.querySelector('.checkout').disabled = !count();
  }
  $('.store [data-like]').setAttribute('aria-pressed', state.favorite);
  $$('.options button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === state.mode));
  const deliveryDetails = $('.details');
  if (deliveryDetails.dataset.mode !== state.mode) {
    deliveryDetails.dataset.mode = state.mode;
    deliveryDetails.innerHTML = state.mode === 'Delivery' ? details :
      '<div><strong>15-30min</strong>Pickup</div><div><strong>Free</strong>Pickup</div><div><strong>Keeta</strong>Pickup</div>';
  }
  updateStaticPrices(deliveryDetails);
  if ((isGrill() || (region === 'QA' && searchMerchants.has(state.cartShop))) && state.mode === 'Delivery') {
    const fee = deliveryDetails.querySelector('strong.free');
    const amount = deliveryFee();
    fee.classList.toggle('charged', !!amount);
    const label = amount ? kd(amount) : 'Free <s>' + kd(currentPrices().delivery) + '</s>';
    if (fee.innerHTML !== label) fee.innerHTML = label;
  }
  syncInlineQuantities();
  if (!$('.store').hidden) updateNav();
}
function addProduct(item, previous) {
  if (previous) state.cart = state.cart.filter(line => line !== previous);
  const match = state.cart.find(line => line.id === item.id && line.preset === item.preset &&
    JSON.stringify(line.choices) === JSON.stringify(item.choices));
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
  const route = specificationRoute(id);
  if (route) return openPage(route, false, null, id);
  const firstGrillItem = page === 'grill-store' && !count();
  addProduct({id, unit: clubUnit(id), quantity: 1});
  if (firstGrillItem) {
    const card = [...content.querySelectorAll(`[data-product="${id}"]`)]
      .find(button => button.getBoundingClientRect().top >= storeNav.offsetHeight);
    if (card) {
      const overflow = card.getBoundingClientRect().bottom - cartButton.getBoundingClientRect().top;
      if (overflow > 0) content.scrollBy({top: overflow + 16, behavior: reducedMotion.matches ? 'instant' : 'smooth'});
    }
  }
  if (page === 'cart' || page === 'basket') updateCart();
}
function adjustProduct(id, delta) {
  const index = state.cart.findIndex(item => item.id === id);
  if (index < 0) return;
  // A combined count can represent several recipes or notes. Let the customer pick the line.
  if (state.cart.some((item, i) => i !== index && item.id === id)) {
    if (page !== 'cart') openPage('cart');
    panel.querySelector(`.line[data-item="${id}"]`)?.scrollIntoView({block:'center'});
    return;
  }
  changeLine(index, delta);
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
    if(state.cartShop!=='burger'||Object.values(state.carts).some(items=>items!==state.cart && items.length)){render();return;}
    const active = document.activeElement;
    const key = active?.hasAttribute('data-plus') ? 'plus' : active?.hasAttribute('data-minus') ? 'minus' : null;
    const index = key ? active.dataset[key] : null;
    const product = active?.closest('.basket-line')?.dataset.item;
    const basketRows = [...tabPanel.querySelectorAll('.basket-line')];
    const sameRows = basketRows.length === state.cart.length && basketRows.length > 0 &&
      basketRows.every((row, i) => row.dataset.item === state.cart[i].id &&
        (row.querySelector('.muted')?.textContent || '') === (state.cart[i].description || ''));
    if (sameRows) {
      const template = document.createElement('template');
      template.innerHTML = basketPage();
      const updatedRows = [...template.content.querySelectorAll('.basket-line')];
      basketRows.forEach((row, i) => {
        setMotionContent(row.querySelector('.counter span'), updatedRows[i].querySelector('.counter span').textContent);
        setMotionContent(row.querySelector('.basket-price'), updatedRows[i].querySelector('.basket-price').innerHTML, true);
      });
      for (const selector of ['.basket-store-total strong', '.basket-store-total small']) {
        setMotionContent(tabPanel.querySelector(selector), template.content.querySelector(selector).textContent);
      }
      return;
    }
    const oldRects = new Map(basketRows.map(row => [row.dataset.item + '|' + (row.querySelector('.muted')?.textContent || ''), row.getBoundingClientRect()]));
    const footer = tabPanel.querySelector('.basket-store-total');
    const footerTop = footer?.getBoundingClientRect().top;
    render();
    for (const row of tabPanel.querySelectorAll('.basket-line')) {
      const previous = oldRects.get(row.dataset.item + '|' + (row.querySelector('.muted')?.textContent || ''));
      const shift = previous ? previous.top - row.getBoundingClientRect().top : 6;
      if (Math.abs(shift) > 1) playMotion(row, [{translate: '0 '+shift+'px', opacity: previous ? 1 : .55}, {translate:'none', opacity:1}], 260);
    }
    const nextFooter = tabPanel.querySelector('.basket-store-total');
    if (nextFooter && footerTop != null) {
      const shift = footerTop - nextFooter.getBoundingClientRect().top;
      if (Math.abs(shift)>1) playMotion(nextFooter, [{translate:'0 '+shift+'px'}, {translate:'none'}], 260);
    }
    if (key && index != null) {
      const next = tabPanel.querySelector(`[data-${key}="${index}"]`);
      if (next?.closest('.basket-line')?.dataset.item === product) next.focus({preventScroll: true});
    }
    return;
  }
  const target=panel;
  const scroll=target.querySelector('.flow-scroll');
  if(!scroll)return;
  const rows=[...scroll.querySelectorAll('.line')];
  if(!rows.length){
    render();
    if(count())panel.querySelectorAll('.line').forEach(expandCartRow);
    return;
  }
  const existing=new Map(rows.map(row=>[row.dataset.lineKey,row]));
  const after=scroll.querySelector('.club-entry, .preferences, .order-actions');
  const keys=new Set();
  state.cart.forEach((item,index)=>{
    const key=cartLineKey(item);keys.add(key);
    let row=existing.get(key);
    if(!row){
      const template=document.createElement('template');
      template.innerHTML=lines([item],true);
      row=template.content.firstElementChild;
      (after?.parentElement||scroll).insertBefore(row,after);
      expandCartRow(row);
    }else restoreCartRow(row);
    row.querySelector('[data-minus]').dataset.minus=index;
    row.querySelector('[data-plus]').dataset.plus=index;
    const edit=row.querySelector('[data-edit]');if(edit)edit.dataset.edit=index;
    setMotionContent(row.querySelector('.counter span'),item.quantity);
    setMotionContent(row.querySelector('.line-price'),cartLinePrice(item),true);
  });
  const settle=()=>{if(page==='cart'&&!count()&&panel.querySelector('.flow-scroll')===scroll)render();};
  for(const row of rows)if(!keys.has(row.dataset.lineKey))collapseCartRow(row,settle);
  const checkout=target.querySelector('[data-action="checkout"]');if(checkout)checkout.disabled=!count();
  setMotionContent(target.querySelector('.flow-total .total'),'<small>'+currency()+'</small>'+money(total()),true);
  updateCartPromotion(target.querySelector('.promo-strip'));
  if (isGrill()) updateClubEntry();
}
function cartLinePrice(item) {
  const old = lineListPrice(item);
  const current='<span class="cart-price-current"><small>'+currency()+'</small> '+money(item.unit*item.quantity)+'</span>';
  if(old<=item.unit)return current;
  const promo = item.id==='pizzaDeal' && item.unit===catalog.pizzaDeal[1] ? '<span class="cart-price-discount">25% off</span>' : '';
  return current+'<s>'+money(old*item.quantity)+'</s>'+promo+clubPriceTag(item.id, item.quantity);
}
function itemDescription(item) {
  if (item.id.startsWith('pizza')) {
    const note = item.id === 'pizzaDouble' || item.id === 'pizzaDeal'
      ? doubleNewConfig(item, item.id).note : item.choices?.[3];
    return escapeText(item.description) + (typeof note === 'string' && note.trim()
      ? ' · <span translate="no">' + escapeText(note) + '</span>' : '');
  }
  const request = item.choices?.[1];
  if (typeof request !== 'string' || !request) return escapeText(item.description);
  const option = item.description.split(' · ')[0];
  const prefix = item.description === request || item.description === escapeText(request) ? '' : escapeText(option) + ' · ';
  return prefix + '<span translate="no">' + escapeText(request) + '</span>';
}
function lines(cart, editable = false) {
  return cart.map((item, index) => `<div class="line" data-item="${item.id}" data-line-key="${cartLineKey(item)}">
    ${picture(item.id)}
    <div><strong>${catalog[item.id][0]}</strong>
      ${item.description ? '<p class="muted">' + itemDescription(item) + '</p>' : ''}
      <p class="line-price">${editable?cartLinePrice(item):kd(item.unit * item.quantity)}</p>
    </div>
    ${editable ? `<div class="line-controls">
      <div class="counter">
        <button aria-label="Decrease" data-minus="${index}">${icon('minus')}</button><span>${item.quantity}</span>
        <button aria-label="Increase" data-plus="${index}">${icon('increase')}</button>
      </div>
      ${specificationRoute(item.id) ? '<button data-edit="' + index + '">Edit</button>' : ''}
    </div>` : '<span class="line-qty">' + icon('cross') + item.quantity + '</span>'}
  </div>`).join('');
}
function bar(title, action, value = total()) {
  return `<div class="flow-bar"><div class="flow-total">${amount(value)}
    <button data-action="${action}">${title}</button></div></div>`;
}
function heading(title, extra = '') {
  return `${status()}<header class="flow-title"><button aria-label="Back" data-back>${icon('nav-back')}</button>
    <strong>${title}</strong>${extra}</header>`;
}
function storePromotion() {
  const subtotal = total();
  const threshold = currentPrices().freeDeliveryAt;
  const delivery = isGrill() && state.mode === 'Delivery';
  const earned = delivery && !deliveryFee();
  const tier = eligibleOffer(subtotal);
  const next = offerTiers().slice().reverse().find(([minimum]) => subtotal < minimum);
  if (delivery && (!earned || unlockNotice === 'delivery')) {
    return {
      delivery:true, unlocked:earned, progress:Math.min(100, subtotal / threshold * 100),
      label:earned ? 'You’ve got <em>Free delivery!</em>' :
        'Add ' + deliveryAmount(threshold - subtotal) + ' to get <em>Free delivery</em>'
    };
  }
  const unlocked = !next || (tier && unlockNotice === 'voucher');
  return {
    delivery:false, unlocked:!!unlocked, progress:unlocked ? 100 : subtotal / next[0] * 100,
    label:unlocked ? '<em>' + voucherRate() + ' off</em> coupon unlocked!' :
      'Add ' + kd(next[0] - subtotal) + ' for <em>' + next[1] + '% off</em>'
  };
}

function updateStorePromotion() {
  const shop = state.cartShop;
  const tier = eligibleOffer(total());
  const earned = isGrill() && state.mode === 'Delivery' && !deliveryFee();
  const previous = promotionTiers.get(shop);
  promotionTiers.set(shop, {tier, earned});
  const inStore = storeRoutes.includes(page) || ['cart','extras','meal','pizza-grid','pizza-double','pizza-crust','pizza-single','coffee-spec'].includes(page);
  const crossedDelivery = previous && earned && !previous.earned;
  const crossedVoucher = previous && tier && (!previous.tier || tier[0] > previous.tier[0]);
  if (!inStore || promotionShop !== shop || !previous || previous.earned !== earned || previous.tier !== tier) {
    promotionShop = shop;
    clearTimeout(unlockTimer);
    unlockNotice = null;
    if (inStore && (crossedDelivery || crossedVoucher)) {
      unlockNotice = crossedDelivery ? 'delivery' : 'voucher';
      unlockTimer = setTimeout(() => {
        unlockNotice = null;
        updateStorePromotion();
      }, reducedMotion.matches ? 900 : 1800);
    }
  }
  const promotion = storePromotion();
  for (const strip of $$('.saving')) {
    strip.dataset.delivery = String(promotion.delivery);
    strip.style.setProperty('--progress', promotion.progress + '%');
    const badge = strip.querySelector('.saving-icon');
    if (badge && !badge.querySelector('.promo-ticket')) badge.outerHTML = offerIcon();
    const label = strip.querySelector('strong');
    const wasUnlocked = strip.dataset.unlocked === 'true';
    const before = label.getBoundingClientRect();
    strip.dataset.unlocked = String(promotion.unlocked);
    setMotionContent(label, promotion.label, true);
    if (wasUnlocked !== promotion.unlocked && !reducedMotion.matches) {
      const after = label.getBoundingClientRect();
      const offset = before.left + before.width / 2 - after.left - after.width / 2;
      playMotion(label, [{opacity:.72, transform:'translateX(' + offset + 'px) scale(.97)'},
        {opacity:1, transform:'none'}], 360);
    }
    strip.disabled = promotion.unlocked && !strip.closest('.extras');
  }
  if (panel.open && panel.classList.contains('cart')) updateCartPromotion(panel.querySelector('.promo-strip'));
}

function cartPromotion(promotion) {
  const tier = eligibleOffer(total());
  if (promotion.delivery || !tier) return promotion.label;
  const available = '<em>' + voucherRate() + ' off</em> available at checkout';
  const next = offerTiers()[0];
  return tier === next ? available : available + '<small>Add ' + kd(next[0] - total()) +
    ' for ' + next[1] + '% off ' + icon('up') + '</small>';
}

function updateCartPromotion(strip) {
  if (!strip) return;
  const promotion = storePromotion();
  strip.dataset.delivery = String(promotion.delivery);
  strip.dataset.eligible = String(promotion.unlocked || !!saving());
  strip.disabled = promotion.unlocked && (promotion.delivery || eligibleOffer(total()) === offerTiers()[0]);
  strip.style.setProperty('--progress', promotion.progress + '%');
  setMotionContent(strip.querySelector('strong'), cartPromotion(promotion), true);
}

function emptyStoreCart() {
  const menu = history.state?.fromStore ? 'data-back' : 'data-page="' + merchantRoutes[state.cartShop] + '"';
  const picks = $$('#promo .product-card').slice(0, 3).map(button =>
    card(button.dataset.product, button.querySelector('.discount')?.textContent)
  );
  return heading(activeShopName()) + `<div class="flow-scroll empty-cart">
    <div class="empty">
      <img src="assets/home/cart.svg" alt="">
      <h2>Your cart is empty</h2>
      <button ${menu}>Add item</button>
    </div>
    <div class="cart-recs-panel">
      <h2>${categories[0].textContent}</h2>
      <div class="rail products">${picks.join('')}</div>
    </div>
  </div>`;
}
function cartPage() {
  if (!count()) return emptyStoreCart();
  const clear = '<button class="clear" aria-label="Clear cart" data-action="clear">' + icon('trash') + '</button>';
  return heading(activeShopName(), clear) + `<div class="flow-scroll">
    <div class="cart-items-panel">${lines(state.cart, true)}
    ${clubEntry()}
    <div class="preferences">
      <button data-toggle="utensils" aria-pressed="${state.utensils}">${icon('cutlery')}<span>Include cutlery</span><i class="preference-switch" aria-hidden="true"></i></button>
      <button data-toggle="unavailable" aria-pressed="${state.unavailable}"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 18h13M3 15.5a8 8 0 0 1 16-1.5M2 15.5h13M11 7.5V5.5M9.5 5.5h3M17 17l4 4M21 17l-4 4"/></svg><span>When unavailable</span><small class="availability-value">${state.unavailable?'Replace':'Refund'}</small>${forward}</button>
      <button data-field="note"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10 5.5 4h11L19 9.5M3 10c0 2.5 3.2 3.5 5 1.5 1.8 2 4.9 1 5-1.5 1 2 4 2.5 5.5.5M5 12v7h7M14 17l5-5 3 3-5 5-4 1z"/></svg><span>Note to restaurant</span>${state.note ? icon('check') : forward}</button>
    </div></div>
    <div class="cart-recs-panel"><h2>Anything else?</h2><div class="rail products">${(searchMerchants.get(state.cartShop)?.ids || (isGrill()?grillIds:state.cartShop==='coffee'?coffeeIds:state.cartShop==='pizza'?pizzaIds:['cola','sprite','curly','pie','fries'])).map(id=>card(id)).join('')}</div></div>
  </div>` + bar('Check out','checkout') + `<button class="promo-strip" data-page="extras">
    ${offerIcon()}<strong></strong>
    <span class="add">Add items <img src="assets/up.svg" alt=""></span></button>`;
}
const extraIds = ['fries','cola','pie','sprite','curly','orange','meal','classic','double','chicken','bacon'];
function extraFilters() {
  const [low, high] = currentPrices().filters;
  const label = value => currency() + (region === 'HK' ? '' : ' ') + Number(money(value).replace(',', '.'));
  return ['Recommended', label(0) + ' - ' + label(low), label(low) + ' - ' + label(high), label(high) + '+'];
}
function setupExtras() {
  const filters = extraFilters();
  const items = (searchMerchants.get(state.cartShop)?.ids || (isGrill()?['orangeSoda','paratha','chickpeas','dal','biryani','prawn','salmon']:state.cartShop==='coffee'?coffeeIds:state.cartShop==='pizza'?['pizzaSingle',...pizzaIds,'pizzaDeal','pizzaDouble']:extraIds)).map(id => {
    const info = id === 'curry' ? ['Spicy Chili Oil Noodles, San Francisco'] : [];
    return row(id, info);
  });
  extras.innerHTML = `<div class="rail filters">${filters.map((label, i) =>
    `<button data-filter="${i}" aria-pressed="${i === 0}">${label}</button>`).join('')}</div>
    <div class="flow-scroll">${items.join('')}</div>
    <footer>
      <button class="checkout" data-action="cart" aria-label="Cart">
        <span class="total"><small data-currency>${currency()}</small><span></span></span>
        <span class="quantity"><img src="assets/cart.svg" alt=""><span></span></span>
      </button>
      <button class="saving" data-back>
        ${offerIcon()}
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
    const price = clubUnit(item.querySelector('[data-product]').dataset.product);
    const [low, high] = currentPrices().filters;
    item.hidden = index === 1 ? price > low : index === 2 ? price <= low || price > high : index === 3 && price <= high;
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
const summaryValue=(amount,negative=false)=> (negative?'−':'')+'<small>'+currency()+'</small> <span>'+money(amount)+'</span>';
function itemPrices() {
  const items = state.cart.map(item => {
    const listPrice = lineListPrice(item);
    return {label: item.quantity + ' × ' + catalog[item.id][0], amount: listPrice * item.quantity,
      saving: (listPrice - (grillIds.includes(item.id) ? catalog[item.id][1] : item.unit)) * item.quantity};
  });
  return items;
}
function summary() {
  const items = itemPrices();
  const original = items.reduce((sum, item) => sum + item.amount, 0);
  const breakdown = (label, amount, negative = false) =>
    `<p><span>${escapeText(label)}</span><span>${summaryValue(amount, negative)}</span></p>`;
  const expand = '<span class="fee-arrow" aria-hidden="true"></span>';
  const promoDetails = items.filter(item => item.saving).map(item => breakdown(item.label, item.saving, true)).join('');
  const promotions=original-total()+clubExtra()-memberSaving(),club=clubSelected(),pack=packSelected();
  const clubBadge=promoTicket('club','summary-club');
  const clubInfo=`<button class="club-discount-info" data-action="clubInfo" aria-label="Club discount details">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 11v6" stroke-linecap="round"/>
      <circle cx="12" cy="7.5" r="1.25" fill="currentColor" stroke="none"/>
    </svg>
  </button>`;
  const reveal=(key,label,value,visible,details='')=>`<div class="summary-reveal${visible?' is-active':''}" data-summary-row="${key}" aria-hidden="${!visible}"><div class="summary-reveal-clip"><p><span>${label}</span>${value}</p>${details}</div></div>`;
  const promoToggle = '<button data-action="promoBreakdown" aria-expanded="false">Promotions '+expand+'</button>';
  return `<section class="summary" data-club="${club}">
    <strong class="summary-total-row">Order total <span class="summary-total" aria-live="polite">${summaryValue(payAmount())}</span></strong>
    <details class="fee-details">
      <summary><span>Items fee ${expand}</span><span class="summary-items-value">${summaryValue(original)}</span></summary>
      ${items.map(item => breakdown(item.label, item.amount)).join('')}
    </details>
    ${reveal('promotions',club?'Discount '+clubBadge+clubInfo:promoToggle,
      '<em>'+summaryValue(promotions,true)+'</em>',Boolean(promotions),
      club ? '' : '<div class="promo-breakdown" hidden>'+promoDetails+'</div>')}
    ${reveal('member','Club prices '+clubBadge,'<em>'+summaryValue(memberSaving(),true)+'</em>',!!memberSaving())}
    ${reveal('voucher','Voucher','<em>'+summaryValue(storeDiscount(),true)+'</em>',Boolean(storeDiscount()))}
    ${reveal('visa','Visa discount','<em>'+summaryValue(visaSaving(),true)+'</em>',Boolean(visaSaving()))}
    ${reveal('pack','Voucher pack','<span>'+summaryValue(currentPrices().pack.fee)+'</span>',pack)}
    ${reveal('delivery',club?'Free delivery '+clubBadge:'Delivery Fee',deliveryFee() ? '<span>'+summaryValue(deliveryFee())+'</span>' : club?'<span class="free"><s>−'+kd(currentPrices().delivery)+'</s></span>':'<span class="free"><s>'+kd(currentPrices().delivery)+'</s> Free</span>',state.mode==='Delivery')}
    ${reveal('club','Club fee','<span>'+summaryValue(currentPrices().club.fee)+'</span>',club)}
  </section>`;
}
const cardLogo = (payment = state.payment) => icon(payment.startsWith('Visa') ? 'visa' : 'mastercard');
const estimatedEnd = () => Date.now() + stageDuration * (state.mode === 'Pickup' ? 2 : 3);
const deliveryInstructions = () => state.instructions || 'Hand it to me';
const deliveryAddress = () => region === 'QA' ? state.qaAddress || 'West Bay, Doha, Qatar' : state.address;
const recipient = () => region === 'QA' ? state.qaRecipient ?? 'Ali +974 0000 0000' : state.recipient ?? 'Lee +1 404 2324 2434';
const checkoutArrow = '<img class="checkout-arrow" src="assets/checkout-arrow.svg" alt="">';
function checkoutPromoMode(){
 if (isGrill() && deliveryFee()) return 'delivery';
 if(clubSelected()||clubEligible()&&!voucherSuccessVisible)return 'club';
 if(packSelected()||packEligible())return 'pack';
 if(regularDiscount())return 'applied';
 return saving()?'available':'short';
}
function checkoutFooter() {
 const mode=checkoutPromoMode(),applied=mode==='applied',club=mode==='club',pack=mode==='pack',upsell=club||pack,selected=club?clubSelected():packSelected();
 const label = applied ? 'Best voucher applied!' :
   club ? 'Save extra '+kd(clubBenefit())+' with Club' :
   pack ? 'Buy coupon to save <em>'+kd(packBenefit())+'</em> now' :
   saving() ? 'Save <em>'+kd(saving())+'</em> with voucher' :
   storePromotion().label;
 const action=upsell?'upsell':saving()?'voucher':'extras';
 // The icon layers stay mounted for continuous crossfades.
 return `<div class="flow-bar">
    <div class="flow-total">
      <span class="total">
        <span class="pay-voucher-indicator${discount() || memberSaving() ? ' is-active' : ''}" aria-hidden="true"><img src="assets/checkout-voucher.svg" alt=""></span>
        <small>${currency()}</small><span class="pay-value">${money(payAmount())}</span>
      </span>
      <button data-action="pay">Pay</button>
    </div>
  </div>
  <button class="promo-strip${applied?' applied':''}" data-promo-mode="${mode}" data-delivery="${mode === 'delivery'}" data-selected="${upsell&&selected}" data-action="${action}" aria-pressed="${upsell&&selected}" aria-label="${upsell?(selected?'Remove ':'Add ')+(club?'Club':'voucher pack'):(applied?'Undo':saving()?'Apply':'Add item')}">
    <span class="voucher-mark-wrap" aria-hidden="true"><span class="promo-mark promo-mark-offer">${offerIcon()}</span><span class="promo-mark promo-mark-club">${promoTicket('club')}</span><span class="promo-mark promo-mark-pack">${promoTicket('pack')}</span><span class="promo-mark promo-mark-applied">${promoTicket("applied")}</span></span>
    <span class="promo-copy">
      <strong aria-live="polite">${label}</strong>
      <span class="pack-details" ${pack?'':'hidden'}>5 coupons: 1 for now, 4 for later</span>
    </span>
    <span class="promo-action"><span class="voucher-action-label">${upsell?'<span class="upsell-price">'+kd(club?currentPrices().club.fee:currentPrices().pack.fee)+(club?'<s>'+kd(currentPrices().club.oldFee)+'</s>':'')+'</span><span class="upsell-radio"></span>':applied?'Undo':saving()?'Apply':'Add item'}</span></span>
    <img class="voucher-ribbons" src="assets/voucher/ribbons.svg" alt="" aria-hidden="true" style="opacity:0" decoding="async">
  </button>`;
}
function voucherInfo(){
 const applied=storeDiscount()>0,club=clubSelected();
 const rate = voucherRate();
 const label=packSelected()?kd(packBenefit())+' off voucher applied':regularDiscount()?rate+' off voucher applied':saving()?rate+' off voucher available':'No voucher available now';
 return `<section class="voucher-info" data-voucher-status="${club?'club':applied?'applied':'outline'}"><button data-action="voucherDetails">
 <span class="voucher-info-icon-stack" aria-hidden="true"><img class="info-icon-standard" src="assets/checkout-voucher.svg" alt=""><img class="info-icon-club" src="assets/voucher/club-ticket.svg" alt=""></span><span class="voucher-info-label">${label}</span>${checkoutArrow}
 </button>
 ${visaEligible() ? `<button class="visa-offer" data-action="visaOffer" aria-pressed="${!state.skipVisa}">
   ${icon('visa')}<span class="voucher-info-label">30% off Visa voucher ${state.skipVisa?'available':'applied'}</span>${checkoutArrow}
 </button>` : ''}</section>`;
}
async function celebrateVoucher() {
  if (reducedMotion.matches) return;
  const strip = panel.querySelector('.promo-strip');
  if (!strip?.classList.contains('applied')) return;
  const ribbons = strip.querySelector('.voucher-ribbons');
  if (!ribbons) return;
  const version = ++voucherCelebrationVersion;
  ribbons.getAnimations().forEach(animation => animation.cancel());
  playMotion(strip.querySelector('.voucher-mark-wrap'), [
    {scale: .92}, {scale: 1.06, offset: .45}, {scale: 1}
  ], 300);
  // The first click on a cold cache must not run the animation while the SVG is still loading.
  try { if (ribbons.decode) await ribbons.decode(); } catch (_) { return; }
  if (version !== voucherCelebrationVersion || !ribbons.isConnected || !strip.classList.contains('applied')) return;
  ribbons.animate([
    {opacity: 0, transform: 'translateY(14%) scale(.97)'},
    {opacity: .86, transform: 'translateY(0) scale(1)', offset: .28},
    {opacity: .74, transform: 'translateY(-4%)', offset: .60},
    {opacity: 0, transform: 'translateY(-8%)'}
  ], {duration: 720, easing: easeUi});
}
function checkoutPage() {
  const delivery = state.mode === 'Delivery';
  const eta = estimatedEnd();
  return heading('Check out', '<div class="options">' + modes() + '</div>') + `<div class="flow-scroll">
    <section class="address">
      <button ${delivery ? 'data-field="address"' : 'disabled'}>
        ${icon('checkout-pin')}<span>${delivery ? escapeText(deliveryAddress()) : activeShopName()}
        ${delivery && recipient() ? '<small>' + escapeText(recipient()) + '</small>' : ''}</span>${delivery ? checkoutArrow : ''}
      </button>
      <div class="arrival">${icon('checkout-clock')}<div>Est. arrival ${arrivalWindow(eta)}
        ${delivery ? `<small class="delivery-promise"><img src="assets/checkout-promise.svg" alt="">
          <span>Get <b>${currency()} 10</b> voucher if later than ${orderClock(eta)}</span></small>` : ''}
      </div></div>
      ${delivery ? `<button class="instructions" data-field="instructions"><span>Delivery instructions<span translate="no"> : </span><span ${state.instructions ? 'translate="no"' : ''}>${escapeText(deliveryInstructions())}</span></span>${checkoutArrow}</button>` : ''}
    </section>
    ${voucherInfo()}
    ${clubEntry()}
    ${summary()}
    <section class="payment-method">
      <button class="payment" data-action="payment"><strong>Payment method</strong>${checkoutArrow}</button>
      <button class="card-number" data-action="payment">${cardLogo()}${escapeText(state.payment)}<span class="selected-card"></span></button>
    </section>
    <section class="checkout-items"><strong>${activeShopName()}</strong>${lines(state.cart)}</section>
  </div>` + checkoutFooter();
}
function escapeText(text) {
  const node = document.createElement('span');
  node.textContent = text;
  return node.innerHTML;
}
function reviewPage() {
  draftOrder = {name:activeShopName(), shop:state.cartShop, items: structuredClone(state.cart), mode: state.mode, address: deliveryAddress(), payment: state.payment,
    total: payAmount(), saved: discount() + memberSaving() + clubExtra() - offerFee(), market: region, eta: estimatedEnd(), bill: {
      deliveryPaid: deliveryFee(),
      items: total() + memberSaving(), delivery: state.mode === 'Delivery' ? currentPrices().delivery : 0,
      promotions: itemPrices().reduce((sum, item) => sum + item.saving, 0),
      voucher: storeDiscount(), visa: visaSaving(), club: clubExtra() + memberSaving(), fee: offerFee()
    }, instructions: state.mode === 'Delivery' ? deliveryInstructions() : '',
    recipient: state.mode === 'Delivery' ? recipient() : '', note: state.note};
  return status() + `<div class="flow-scroll review">
    <div class="saved">
      ${$('#payment-artwork').innerHTML}
      <h2>${draftOrder.saved ? 'Saved <em>' + kd(draftOrder.saved) + '</em>' : kd(draftOrder.total)}</h2>
      <p>${memberSaving() ? 'Club prices applied' : draftOrder.saved ? 'Best voucher applied' : 'Order total'}</p>
    </div>
    <section><h2>Placing order…</h2>
      <div><strong>${state.mode === 'Delivery' ? 'Address' : 'Pickup'}</strong>
        <p>${state.mode === 'Delivery' ? escapeText(deliveryAddress()) : activeShopName()}</p>
        ${state.mode === 'Delivery' && state.instructions ? '<p translate="no">' + escapeText(state.instructions) + '</p>' : ''}
      </div>
      <div><strong>Est.arrival</strong><p>${arrivalWindow(draftOrder.eta).replace('–', '-')}</p></div>
      <div><strong>Payment</strong>
        <p class="review-payment">${cardLogo()}<span>****${escapeText(state.payment.slice(-4))}</span><span>${kd(payAmount())}</span></p>
      </div>
      <div><strong>Items</strong>
        ${state.cart.map(item => `<p>${item.quantity} × ${catalog[item.id][0]}</p>`).join('')}
        ${state.note ? '<p translate="no">' + escapeText(state.note) + '</p>' : ''}
      </div>
    </section>
  </div><div class="confirm"><button data-back>Go back</button><button data-action="confirm">Looking good (5s)</button></div>`;
}
function checkoutOrder() {
  if (!draftOrder || page !== 'review') return;
  clearInterval(countdown);
  const placedAt = Date.now();
  state.orders.unshift({...draftOrder, placedAt, market: region, date: new Date(placedAt).toLocaleString('en-GB'),
    number: String(placedAt) + String(Math.floor(10000 + Math.random() * 90000)),
    code: String(1000 + Math.floor(Math.random() * 9000))});
  if (isGrill()) {
    categories[0].textContent = 'Order again';
    $('#catalog').innerHTML = grillSections();
  }
  state.skipVisa = false;
  draftOrder = null;
  state.cart = [];
  state.voucher = false;state.upsell='';voucherSuccessVisible=false;
  state.note = '';
  state.instructions = '';
  updateStore();
  openPage('orders', true);
  openPage('tracking', false, null, 0);
}
function searchPage() {
  return heading('Search') + '<input class="search" type="search" autofocus placeholder="Search" aria-label="Search"><div class="flow-scroll results"></div>';
}
function search(query = '') {
  const ids = searchMerchants.get(state.cartShop)?.ids || Object.keys(catalog).filter(id => !id.startsWith('sample-') && (isGrill()?grillIds.includes(id):state.cartShop==='coffee'?coffeeIds.includes(id):state.cartShop==='pizza'?id.startsWith('pizza'):!id.startsWith('pizza')&&!coffeeIds.includes(id)&&!grillIds.includes(id)));
  $('.results').innerHTML = ids.filter(id => matchesSearch(catalog[id][0], query.trim())).map(id => row(id)).join('');
  syncInlineQuantities($('.results'));
}
function categoryPage() {
  return heading('Menu') + '<div class="flow-scroll profile">' + categories.map(b => `<button data-section="${b.dataset.section}">${b.textContent} ${forward}</button>`).join('') + '</div>';
}
const pages = {cart: cartPage, checkout: checkoutPage, review: reviewPage,
  orders: ordersPage, tracking: trackingPage, profile: profilePage, basket: basketPage, search: searchPage, categories: categoryPage};
function patchCheckout(target, updated) {
  for (const selector of ['.address', '.payment-method']) replaceSectionSmooth(target.querySelector(selector), updated.querySelector(selector));
  // Retain the existing page layout and mounted totals; update currency styling in place.
  for (const selector of ['.summary-total','.summary-items-value'])setMotionContent(target.querySelector(selector),updated.querySelector(selector).innerHTML,true);
  for (const selector of ['.pay-value','.voucher-info-label'])setMotionContent(target.querySelector(selector),updated.querySelector(selector).textContent);
  const oldSummary=target.querySelector('.summary'),newSummary=updated.querySelector('.summary');
  const expanded = oldSummary.querySelector('.promo-breakdown:not([hidden])');
  oldSummary.dataset.club=newSummary.dataset.club;
  for (const selector of ['.fee-details', '[data-summary-row="promotions"] .summary-reveal-clip']) {
    const previous = oldSummary.querySelector(selector);
    const fresh = newSummary.querySelector(selector);
    if (previous.innerHTML !== fresh.innerHTML) previous.innerHTML = fresh.innerHTML;
  }
  if (expanded && oldSummary.querySelector('.promo-breakdown')) {
    oldSummary.querySelector('.promo-breakdown').hidden = false;
    oldSummary.querySelector('[data-action="promoBreakdown"]').setAttribute('aria-expanded', 'true');
  }
  const oldInfo=target.querySelector('.voucher-info'),newInfo=updated.querySelector('.voucher-info');
  if (isGrill()) {
    replaceSectionSmooth(target.querySelector('.checkout-items'), updated.querySelector('.checkout-items'));
    replaceSectionSmooth(target.querySelector('.club-entry'), updated.querySelector('.club-entry'));
  }
  oldInfo.dataset.voucherStatus=newInfo.dataset.voucherStatus;
  const visa = oldInfo.querySelector('.visa-offer');
  const nextVisa = newInfo.querySelector('.visa-offer');
  if (visa && nextVisa) {
    visa.setAttribute('aria-pressed',nextVisa.getAttribute('aria-pressed'));
    setMotionContent(visa.querySelector('.voucher-info-label'),nextVisa.querySelector('.voucher-info-label').textContent);
  } else if (nextVisa) oldInfo.append(nextVisa);
  else visa?.remove();
  for (const row of target.querySelectorAll('[data-summary-row]')) {
    const next = updated.querySelector(`[data-summary-row="${row.dataset.summaryRow}"]`);
    const visible = next.classList.contains('is-active');
    const wasVisible = row.classList.contains('is-active');
    if (visible) {
      const prev = row.querySelector('p');
      const fresh = next.querySelector('p');
      if (wasVisible) setMotionContent(prev, fresh.innerHTML, true);
      else prev.innerHTML = fresh.innerHTML;
    }
    // Keep the previous value visible while the row collapses; it is immediately hidden from assistive tech.
    row.classList.toggle('is-active', visible);
    row.setAttribute('aria-hidden', String(!visible));
  }
  const strip = target.querySelector('.promo-strip');
  const nextStrip = updated.querySelector('.promo-strip');
  const applied = nextStrip.classList.contains('applied');
  strip.classList.toggle('applied', applied);strip.classList.remove('is-dismissed');
  strip.dataset.delivery=nextStrip.dataset.delivery;
  strip.dataset.promoMode=nextStrip.dataset.promoMode;strip.dataset.selected=nextStrip.dataset.selected;
  setMotionContent(strip.querySelector('.voucher-action-label'),nextStrip.querySelector('.voucher-action-label').innerHTML,true);
  strip.querySelector('.pack-details').hidden=nextStrip.querySelector('.pack-details').hidden;
  strip.dataset.action = nextStrip.dataset.action;
  strip.setAttribute('aria-pressed', nextStrip.getAttribute('aria-pressed'));
  strip.setAttribute('aria-label', nextStrip.getAttribute('aria-label'));
  if (!applied) {
    voucherCelebrationVersion++;
    strip.querySelector('.voucher-ribbons')?.getAnimations().forEach(animation => animation.cancel());
  }
  setMotionContent(strip.querySelector('strong'), nextStrip.querySelector('strong').innerHTML, true);
  target.querySelector('.pay-voucher-indicator').classList.toggle('is-active', discount()>0 || !!memberSaving());
  oldInfo.querySelector('button').dataset.action = newInfo.querySelector('button').dataset.action;
}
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
    patchCheckout(target, updated.content);
  } else target.innerHTML = markup;
  setupStatus();
  if (page === 'search') {
    $('.search').value = query;
    search(query);
  }
  if (!isTab && !panel.open) panel.showModal();
  const nextScroll = target.querySelector('.flow-scroll');
  nextScroll.scrollTop = position;
  if (page === 'weekend') setupWeekendNav(nextScroll);
  const nextRail = nextScroll.querySelector('.rail');
  if (nextRail) nextRail.scrollLeft = horizontal;
  updateStore();
}
function showPage(route, editingItem = null, direction = 1) {
  if (route === 'weekend' && !weekendMarkets[region]) route = '';
  if (searchMerchants.has(route) && !cartAvailable(route)) route = '';
  const previous = page;
  const previousView = tabRoutes.includes(previous) ? tabPanel : panel;
  const previousScroll = previousView.querySelector('.flow-scroll');
  if (previousScroll && previousView.getAttribute('aria-label') === previous) {
    scrollPositions.set(previous, {top: previousScroll.scrollTop, left: previousScroll.querySelector('.rail')?.scrollLeft});
  }
  clearInterval(countdown);
  clearInterval(trackingTimer);
  clearTimeout(voucherStripTimer);
  if (route === 'checkout' && previous !== 'checkout') {
    voucherSuccessVisible = false;
    clearTimeout(unlockTimer);
    unlockNotice = null;
  }
  page = route;
  $('.browse-page').hidden = route !== 'browse';
  if (previous === 'browse-search' && route === 'browse') closeHomeSearch();
  if (route === 'tracking' && !state.orders[history.state?.orderIndex]) return showPage('orders');
  updateBrowserChrome(route);
  if (route === 'grill-store') selectCartShop('grill');
  if (searchMerchants.has(route)) selectCartShop(route);
  if (route === 'store') selectCartShop('burger');
  if (route === 'coffee-store' || route === 'coffee-spec') selectCartShop('coffee');
  const pizzaPage = ['pizza-grid','pizza-double','pizza-crust','pizza-single'].includes(route);
  if (route === 'pizza-store' || pizzaPage) selectCartShop('pizza');
  const showStore = storeRoutes.includes(route) || pizzaPage ||
    ['coffee-spec','meal','product-detail','search','categories','extras'].includes(route) ||
    (['cart','checkout','review'].includes(route) && history.state?.fromStore);
  displayStore(showStore);
  if(route==='pizza-crust') {
    if(!pizzaFlow.open||!pizzaFlow.classList.contains('pizza-double'))showDoublePizza();
    showDoubleCrust();return;
  }
  if(route==='pizza-single') {
    panel.close();if(extras.open)extras.close();if($('.meal').open)hideMeal();
    updateStore();
    showSinglePizza(editingItem, history.state?.pizzaId);return;
  }
  if(route==='pizza-double') {
    panel.close(); if(extras.open)extras.close(); if($('.meal').open)hideMeal();
    updateStore();
    showDoublePizza(editingItem);return;
  }
  if(route==='pizza-grid') {
    panel.close(); if(extras.open)extras.close(); if($('.meal').open)hideMeal();
    updateStore();
    showDoublePizza(editingItem,'pizzaDeal');return;
  }
  if(typeof hidePizza==='function')hidePizza();
  if (route !== 'coffee-spec' && typeof hideCoffee === 'function') hideCoffee();
  if (route !== 'product-detail') document.querySelector('.product-detail[open]')?.close();
  if (route === 'meal') return showMeal(editingItem);
  if (route === 'product-detail') return showProductDetail(history.state?.productId, editingItem);
  if (route === 'coffee-spec') return showCoffee(editingItem, history.state?.coffeeId);
  if (route === 'extras') {
    // Keep the originating page mounted under the add-items sheet.
    if (!panel.matches('.cart, .checkout-page')) panel.close();
    if (!extras.open) {
      filterExtras(0);
      extras.showModal();
    }
    updateStore();
    if ($('.meal').open) hideMeal();
    return;
  }
  if (extras.open) extras.close();
  if ($('.meal').open) hideMeal();
  if (previous === 'extras' && route === 'cart' && panel.open && panel.classList.contains('cart')) {
    updateCart();
    return;
  }
  if (route === 'browse' || route === 'browse-search') {
    panel.close();
    selectTab('home');
    if (route === 'browse-search') {
      if (!homeFeed.classList.contains('discovering')) openHomeSearch();
      return;
    }
    showBrowsePage(history.state?.browse, direction < 0);
    enterScreen($('.browse-page'), direction);
    return;
  }
  if (!route || tabRoutes.includes(route) || storeRoutes.includes(route)) {
    panel.close();
    if (storeRoutes.includes(route)) {
      updateStore();
      if (!previous || previous === 'browse' || tabRoutes.includes(previous)) enterScreen($('.store'), direction);
      return;
    }
    selectTab(route);
    if (route && route !== 'home') {
      render(true);
      if (route === 'orders') startTracking();
    } else if (previous) enterScreen($('.home-feed'), -1);
    return;
  }
  const changingPanel = panel.open && panel.getAttribute('aria-label') !== route;
  render(true);
  if (route === 'tracking') startTracking();
  if (changingPanel && !reducedMotion.matches) {
    playMotion(panel, [{opacity: .84, translate: (direction * 18)+'px 0'}, {opacity: 1, translate: 'none'}], 260, screenMotion);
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
function enterScreen(screen, direction = 1) {
  playMotion(screen, [{opacity: .86, translate: (direction * 12)+'px 0'}, {opacity: 1, translate: 'none'}], 260, screenMotion);
}
function openPage(route, replace = false, editingItem = null, productId = editingItem?.id) {
  if(route==='extras'&&(!page||tabRoutes.includes(page)))openPage(merchantRoutes[state.cartShop]);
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
  const fromStore = storeRoutes.includes(page) || page === 'product-detail' || page === 'coffee-spec' || page === 'extras' || page === 'pizza-grid' || page === 'pizza-double' || page === 'pizza-crust' || page === 'pizza-single' || (panel.open && history.state?.fromStore);
  const entry = {route, fromStore};
  if (route === 'browse') entry.browse = {category:productId, sort:'Recommended', offers:false, fast:false, region};
  if (storeRoutes.includes(route) && ['browse','browse-search','weekend'].includes(page)) entry.fromBrowse = true;
  if (route === 'pizza-single') entry.pizzaId = productId;
  if (route === 'coffee-spec') entry.coffeeId = productId;
  if (route === 'product-detail') entry.productId = productId;
  if (route === 'tracking') entry.orderIndex = productId;
  history[replace ? 'replaceState' : 'pushState'](entry, '', '#' + route);
  showPage(route, editingItem);
}
function closePage() {
  if (history.state?.route) history.back();
  else showPage('');
}
window.addEventListener('popstate', () => {
  const route = history.state?.route;
  showPage(!count() && ['checkout','review'].includes(route) ? 'orders' : route || '', null, -1);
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
    ${key === 'address' ? '<label>Recipient and phone<input maxlength="80"></label>' : ''}
    <div><button value="cancel">Cancel</button><button value="save">Done</button></div></form>`;
  const original = key === 'city' ? cityName() : key === 'address' ? deliveryAddress() : key === 'instructions' ? deliveryInstructions() : state[key];
  const defaultText = (key === 'instructions' && !state.instructions) || (key === 'city' && !state.cities?.[region]);
  const input = entry.querySelector('textarea');
  input.value = defaultText ? translateLabel(original) : original;
  if (key === 'address') entry.querySelector('input').value = recipient();
  entry.addEventListener('close', () => {
    const value = input.value.trim();
    if (entry.returnValue === 'save' && (value || ['note','instructions'].includes(key))) {
      if (key === 'city') (state.cities ||= {})[region] = defaultText && value === translateLabel(original) ? original : value;
      else if (key === 'address' && region === 'QA') {
        state.qaAddress = value;
        state.qaRecipient = entry.querySelector('input').value.trim();
      } else {
        state[key] = defaultText && value === translateLabel(original) ? '' : value;
        if (key === 'address') state.recipient = entry.querySelector('input').value.trim();
      }
      updateStore();
      if (panel.open) render();
    }
    entry.remove();
  });
  document.body.append(entry);
  entry.showModal();
}
const actions = {
  ...trackingActions,
  joinClub,
  visaOffer() {
    state.skipVisa = !state.skipVisa;
    render();
  },
  nextStage: advanceTracking,
  promoBreakdown() {
    const details = panel.querySelector('.promo-breakdown');
    details.hidden = !details.hidden;
    panel.querySelector('[data-action="promoBreakdown"]').setAttribute('aria-expanded', String(!details.hidden));
  },
  clear() {
    state.cart = [];
    updateStore();
    render();
  },
  checkout() { openPage('checkout'); },
  cart() {
    if (page === 'extras' && panel.open && panel.classList.contains('cart')) closePage();
    else openPage('cart', true);
  },
  extras() { openPage('extras'); },
  async voucher() {
    if(!saving())return;
    clearTimeout(voucherStripTimer);
    state.voucher=!state.voucher;state.upsell='';voucherSuccessVisible=state.voucher;
    render();
    if(page==='checkout'&&state.voucher){
      if(clubEligible())voucherStripTimer=setTimeout(()=>{
        if(page==='checkout'&&regularDiscount()&&clubEligible()&&!clubSelected()){
          voucherSuccessVisible=false;render();
        }
      },3400);
      await celebrateVoucher();
    }
  },
  upsell(){
    const mode=checkoutPromoMode();
    if(mode!=='club'&&mode!=='pack')return;
    state.upsell=state.upsell===mode?'':mode;
    render();
  },
  clubInfo(){toast('Extra Club discount '+kd(clubExtra())+' · Club fee '+kd(currentPrices().club.fee));},
  voucherDetails(){
    const regular=!!regularDiscount(),pack=packSelected();
    const entry=document.createElement('dialog');entry.className='entry voucher-details-sheet';
    const body=packEligible()?'5 coupons: 1 for now, 4 for later. '+kd(currentPrices().pack.fee)+' for the pack. '+kd(packBenefit())+' off this order.':regular?kd(regularDiscount())+' voucher applied':saving()?kd(saving())+' off available at checkout':'No voucher available now';
    entry.innerHTML='<form method="dialog"><strong>Voucher details</strong><p>'+body+'</p><div>'+(regular||pack?'<button value="undo">Undo</button>':'')+'<button value="done">Done</button></div></form>';
    entry.addEventListener('close',()=>{const undo=entry.returnValue==='undo';entry.remove();if(undo){if(regular)actions.voucher();else if(pack)actions.upsell();}});document.body.append(entry);entry.showModal();
  },
  payment() {
    state.payment = state.payment.startsWith('Visa') ? 'Mastercard •••• 4321' : 'Visa •••• 1224';
    state.skipVisa = false;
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
  if (data.track !== undefined) openPage('tracking', false, null, Number(data.track));
  else if (data.page === 'home' && history.state?.fromBrowse && button.closest('.store-nav')) closePage();
  else if (data.page) openPage(data.page);
  else if ('back' in data) closePage();
  else if (data.product && button.closest('[data-counter][data-open=true]')) adjustProduct(data.product, 1);
  else if (data.product) add(data.product);
  else if (data.remove) adjustProduct(data.remove, -1);
  else if (data.action) actions[data.action](button);
  else if (data.section) {
    if (panel.open) closePage();
    jump(data.section);
  } else if (data.mode) {
    state.mode = data.mode;
    updateStore();
    if (page === 'checkout') render();
  } else if (data.filter) {
    if (filter !== Number(data.filter)) filterExtras(Number(data.filter));
  } else if (data.plus) changeLine(data.plus, 1);
  else if (data.minus) changeLine(data.minus, -1);
  else if (data.edit) {
    const item=state.cart[data.edit];
    const route = specificationRoute(item?.id);
    if (route) openPage(route, false, item);
  } else if (data.field) chooseField(data.field);
  else if (data.toggle) {
    state[data.toggle] = !state[data.toggle];
    button.setAttribute('aria-pressed', state[data.toggle]);
    if(data.toggle==='unavailable'&&button.querySelector('.availability-value'))setMotionContent(button.querySelector('.availability-value'),state.unavailable?'Replace':'Refund');
    updateStore();
  } else if (data.reorder) {
    selectCartShop(state.orders[data.reorder].shop || 'burger');
    for (const item of state.orders[data.reorder].items) {
      const copy = structuredClone(item);
      repriceItem(copy);
      addProduct(copy);
    }
    state.voucher = false;
    updateStore();
    openPage('cart');
  } else if ('like' in data) {
    state.favorite = !state.favorite;
    updateStore();
  } else if ('share' in data) {
    if (navigator.share) navigator.share({title: activeShopName(), text: activeShopName()}).catch(() => {});
    else navigator.clipboard?.writeText(activeShopName()).then(() => toast(activeShopName()));
  }
});
panel.addEventListener('input', event => {
  if (event.target.matches('.search')) search(event.target.value);
});
updateStore();
updateBrowserChrome(history.state?.route || '');
if (history.state?.route && history.state.route !== 'review') {
  window.addEventListener('DOMContentLoaded', () => showPage(history.state.route));
}
