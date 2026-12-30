// Demo prices in each market's smallest displayed unit (KD 0.001, R$ 0.01, HK$ 0.01).
// Offer tiers are [minimum spend, percent off, maximum saving], highest tier first.
const marketPrices = {
  KSA: {
    burger: {classic: 2000, double: 4000, chicken: 3500, bacon: 4500, grilled: 3000, bbq: 3500,
      fries: 850, curly: 1150, pie: 650, cola: 500, sprite: 500, orange: 500},
    grill: {prawn: 4250, salmon: 5000, dal: 2000, paratha: 750, biryani: 2750, chickpeas: 1750, orangeSoda: 500},
    pizzas: [4000, 3500, 3500, 5000, 4500, 3500], ranch: 4500,
    pizzaSize: [0, 1000, 2000], crust: [0, 0, 0, 500, 650], toppings: [250, 500, 200, 200, 350, 200],
    sides: [1250, 1000, 2500, 750], drinks: [4000, 3000], cup: [0, 500, 1000],
    upgrades: [300, 400, 500], delivery: 1000, freeDeliveryAt: 2000, minimum: 500, filters: [1000, 2000],
    offers: {burger: [[3000, 30, 1200], [2500, 20, 800]], grill: [[2500, 20, 1000]],
      pizza: [[7500, 15, 1500]], coffee: [[2000, 20, 700]]},
    club: {fee: 299, oldFee: 3500, maxExtra: 1200}, pack: {fee: 290, maxVoucher: 1000}
  },
  QA: {
    burger: {classic: 2200, double: 3600, chicken: 2900, bacon: 3500, grilled: 2600, bbq: 3200,
      fries: 900, curly: 1200, pie: 700, cola: 600, sprite: 600, orange: 600},
    grill: {prawn: 4500, salmon: 5800, dal: 1800, paratha: 600, biryani: 2800, chickpeas: 1600, orangeSoda: 600},
    pizzas: [3800, 3200, 3200, 4800, 4400, 3200], ranch: 4200,
    pizzaSize: [0, 1000, 2000], crust: [0, 0, 0, 500, 700], toppings: [300, 500, 200, 200, 400, 200],
    sides: [1400, 1000, 2500, 800], drinks: [2800, 2400], cup: [0, 400, 800],
    upgrades: [300, 400, 500], delivery: 600, freeDeliveryAt: 3000, minimum: 500, filters: [1000, 2000],
    offers: {burger: [[3500, 30, 1200], [3000, 20, 800]], grill: [[3000, 20, 1000]],
      pizza: [[6000, 15, 1500]], coffee: [[2000, 20, 700]]},
    club: {fee: 300, oldFee: 3500, maxExtra: 1200}, pack: {fee: 290, maxVoucher: 1000}
  },
  BR: {
    burger: {classic: 2500, double: 4400, chicken: 3600, bacon: 4200, grilled: 3200, bbq: 3800,
      fries: 1200, curly: 1600, pie: 800, cola: 700, sprite: 700, orange: 700},
    grill: {prawn: 4900, salmon: 5900, dal: 2500, paratha: 900, biryani: 3300, chickpeas: 2200, orangeSoda: 700},
    pizzas: [4000, 3500, 3500, 5500, 4500, 3500], ranch: 4500,
    pizzaSize: [0, 1000, 2000], crust: [0, 0, 0, 600, 800], toppings: [300, 500, 200, 200, 400, 200],
    sides: [1600, 1200, 2900, 1000], drinks: [1600, 1400], cup: [0, 400, 800],
    upgrades: [400, 500, 600], delivery: 700, freeDeliveryAt: 2500, minimum: 500, filters: [1000, 2000],
    offers: {burger: [[3500, 30, 1500], [3000, 20, 1000]], grill: [[3000, 20, 1200]],
      pizza: [[7500, 15, 1500]], coffee: [[1600, 20, 600]]},
    club: {fee: 350, oldFee: 2500, maxExtra: 1200}, pack: {fee: 350, maxVoucher: 1000}
  },
  HK: {
    burger: {classic: 3800, double: 6800, chicken: 5600, bacon: 6400, grilled: 5000, bbq: 5800,
      fries: 1600, curly: 2100, pie: 1400, cola: 1200, sprite: 1200, orange: 1200},
    grill: {prawn: 8800, salmon: 10800, dal: 5200, paratha: 1800, biryani: 6800, chickpeas: 4800, orangeSoda: 1200},
    pizzas: [9000, 8000, 8000, 11500, 10000, 8000], ranch: 9800,
    pizzaSize: [0, 2500, 5000], crust: [0, 0, 0, 1200, 1500], toppings: [800, 1200, 500, 500, 1000, 500],
    sides: [2500, 2000, 4800, 1800], drinks: [3600, 2800], cup: [0, 600, 1200],
    upgrades: [500, 700, 1000], delivery: 1000, freeDeliveryAt: 5000, minimum: 1200, filters: [2000, 5000],
    offers: {burger: [[5500, 30, 2200], [4500, 20, 1500]], grill: [[6000, 20, 2000]],
      pizza: [[16000, 15, 3000]], coffee: [[3500, 20, 1000]]},
    club: {fee: 600, oldFee: 3900, maxExtra: 2000}, pack: {fee: 600, maxVoucher: 1500}
  }
};

const discounted = (amount, rate) => Math.round(amount * (100 - rate) / 100);
const marketRate = (amount, rate) => Math.round(amount * rate / 100);

function menuPrices(market) {
  const p = marketPrices[market];
  const items = {};
  for (const [id, value] of Object.entries(p.burger)) {
    items[id] = ['double','chicken','bacon','grilled','bbq'].includes(id)
      ? [discounted(value, 30), value] : [value, 0];
  }
  const meal = p.burger.classic + p.burger.fries + p.burger.cola + p.burger.pie;
  items.meal = [discounted(meal, 30), meal];
  for (const [id, value] of Object.entries(p.grill)) items[id] = [value, 0];
  p.pizzas.forEach((price, i) => { items['pizza' + i] = [price, 0]; });
  items.pizzaSingle = [p.ranch, 0];
  const standard = Math.min(...p.pizzas);
  const double = 2 * (standard + p.burger.cola);
  const triple = 3 * standard;
  items.pizzaDouble = [discounted(double, 20), double];
  items.pizzaDeal = [discounted(triple, 25), triple];
  items.coffeeLatte = [discounted(p.drinks[0], 50), p.drinks[0]];
  items.coffeeTea = [discounted(p.drinks[1], 50), p.drinks[1]];
  return items;
}

const menuByMarket = Object.fromEntries(Object.keys(marketPrices).map(market => [market, menuPrices(market)]));
const currentPrices = () => marketPrices[region];
// Item discounts and Club prices count towards the threshold. Checkout vouchers do not.
function deliveryFee(shop = state.cartShop, subtotal = total()) {
  if (state.mode !== 'Delivery') return 0;
  if (shop !== 'grill') {
    const merchant = searchMerchants.get(shop);
    return region === 'QA' && merchant ? merchant.fee * 100 : 0;
  }
  return subtotal < currentPrices().freeDeliveryAt ? currentPrices().delivery : 0;
}

function shopDeliveryLabel(shop) {
  if (shop.market === 'HK') return '$' + shop.fee;
  return region === 'QA' ? deliveryAmount(shop.fee * 100) : kd(shop.fee * 1000);
}

function deliveryAmount(value) {
  return kd(value).replace(/([.,]\d*?)0+$/, '$1').replace(/[.,]$/, '');
}

function deliveryOffer() {
  return deliveryAmount(currentPrices().delivery) + ' · Free at ' + deliveryAmount(currentPrices().freeDeliveryAt);
}
const sampleTiers = [[3000, 30, 900], [2000, 30, 600]];
const offerTiers = (shop = state.cartShop, market = region) =>
  marketPrices[market].offers[shop] || searchMerchants.get(shop)?.tiers || sampleTiers;

function eligibleOffer(subtotal) {
  return offerTiers().find(([minimum]) => subtotal >= minimum);
}

function lineListPrice(item) {
  const [base, original] = menuByMarket[region][item.id] || [];
  if (!base) return catalog[item.id][2] || item.unit;
  if (coffeeIds.includes(item.id)) return item.unit * 2;
  if (item.id === 'meal' || item.id === 'pizzaDouble' || item.id === 'pizzaDeal') {
    return item.unit + original - base;
  }
  return original || Math.max(base, item.unit);
}

function repriceItem(item) {
  if (!menuByMarket[region][item.id]) return;
  if (item.id === 'meal') {
    item.choices = (mealPresets[item.preset] || item.choices || []).slice(0, groups.length);
    item.unit = mealUnit(item.choices);
    item.description = mealDescription(item.choices);
  }
  else if (item.id === 'pizzaDouble' || item.id === 'pizzaDeal') item.unit = pizzaDealUnit(item);
  else if (item.id === 'pizzaSingle' || pizzaIds.includes(item.id)) item.unit = singlePizzaUnit(item);
  else if (coffeeIds.includes(item.id)) item.unit = coffeeUnit(item.id, item.choices?.[0]);
  else item.unit = clubUnit(item.id);
}

function applyMarketPrices() {
  const menu = menuByMarket[region];
  for (const [id, [price, original]] of Object.entries(menu)) {
    catalog[id][1] = price;
    catalog[id][2] = original;
  }
  for (const id of Object.keys(clubPrices)) clubPrices[id] = discounted(menu[id][0], 20);
  for (const shop of orderableShops) {
    for (const item of shop.products) {
      item.price = clubUnit(item.id);
      item.old = item.price < menu[item.id][0] ? menu[item.id][0] : menu[item.id][1];
    }
  }
  for (const cart of Object.values(state.carts)) cart.forEach(repriceItem);
}
