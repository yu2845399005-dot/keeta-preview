// The search list and storefronts share the same product details and cart prices.
const searchResults = $('.search-results');
const resultList = $('.result-list');
const resultSort = $('.result-sort');
const sortSheet = $('#sort-sheet');
const sortOptions = sortSheet.querySelector('.sort-options');
const restaurantSortOptions = ['Recommended','Rating','Delivery time'];
const resultTabs = [...searchResults.querySelectorAll('.result-tabs button')];
const resultFilters = [...searchResults.querySelectorAll('[data-filter-by]')];
const storeProducts = {
  burger: ['classic', 'bbq', 'grilled', 'meal', 'fries', 'pie', 'cola'],
  grill: ['prawn', 'salmon', 'biryani', 'dal', 'chickpeas', 'orangeSoda'],
  pizza: ['pizzaSingle', 'pizza0', 'pizza2', 'pizzaDouble', 'pizzaDeal', 'pizza1'],
  coffee: ['coffeeLatte', 'coffeeTea']
};
const productArt = {
  'assets/home/ksa/pumpkin':'pumpkin-item', 'assets/home/ksa/lotus':'lotus-item',
  'assets/home/ksa/luqaimat':'luqaimat-item', 'assets/home/br/iced.png':'iced-item',
  'assets/home/ksa/combo':'combo', 'assets/home/ksa/wrap':'wrap',
  'assets/home/ksa/penne':'pasta', 'assets/home/br/cup':'cup-item',
  'assets/home/br/breakfast':'breakfast-item', 'assets/home/br/brigadeiro':'brigadeiro-item',
  'assets/home/br/iced':'iced-item', 'assets/home/br/feijoada':'brazilian',
  'assets/home/br/salad':'healthy', 'assets/home/br/coxinha':'penne',
  'assets/home/br/pro':'rice-bowl', 'assets/home/br/pro.png':'rice-bowl',
  'assets/home/hk/wrap':'wrap', 'assets/home/hk/combo':'hk-combo',
  'assets/home/hk/penne':'pasta', 'assets/home/hk/healthy.png':'healthy',
  'assets/home/ice-cream':'ice-cream', 'assets/home/healthy':'healthy',
  'assets/home/heytea':'heytea', 'assets/home/satay':'satay', 'assets/home/ksa/pizza':'pizza-hut',
  'assets/home/juice-food':'mango-drink', 'pasta':'pasta', 'cheese':'cheese',
  'bbq':'bbq', 'mushrooms':'mushrooms', 'sweets':'mango-cake', 'chinese':'noodles'
};
const orderableShops = Object.entries(storeProducts).map(([key, ids]) => ({
  ...restaurants.find(shop => shop.name === merchantNames[key]),
  logo: resultImage(merchantLogo(key)), route: merchantRoutes[key], pickup: true,
  keywords: {coffee:'coffee latte tea', grill:'kebab grill curry indian', burger:'burger meals', pizza:'pizza'}[key],
  products: ids.map(id => {
    const [name, price, old] = catalog[id];
    return {name, price, old, id};
  })
}));

// Local sample data for search terms that aren't on the demo stores' menus.
const burgerMenu = [
  ['BBQ Burger', 'bbq', 2798, 3996],
  ['Classic Cheeseburger', 'cheese', 2200],
  ['Mushroom Bites', 'mushrooms', 1200],
  ['French Fries', 'assets/fries', 900]
];
const shawarmaMenu = [
  ['Chicken Shawarma', 'shawarma.webp', 1500],
  ['Beef Kebab', 'kofta.jpg', 2100],
  ['Chicken Biryani', 'assets/pasta.jpg', 3000],
  ['Butter Paratha', 'assets/grill/paratha.jpg', 1300]
];
const sweetsMenu = [
  ['Mango Cake', 'sweets', 1200, 1600],
  ['Chocolate Cake', 'assets/home/chocolate', 1400],
  ['Vanilla Ice Cream', 'assets/home/ice-cream', 800],
  ['Apple Pie', 'assets/pie', 600]
];
const groceryMenu = [
  ['Coca Cola', 'assets/cola', 500], ['Sprite', 'assets/sprite', 500],
  ['Fanta Orange', 'assets/orange', 600], ['Chocolate', 'assets/home/chocolate', 900]
];
function resultImage(name) {
  if (productArt[name]) return homeArt(productArt[name]);
  if (name.startsWith('data:')) return name;
  const path = name.startsWith('assets/') ? name : 'assets/search/' + name;
  const file = path.includes('.') ? path : path + '.png';
  return typeof previewAsset === 'function' ? previewAsset(file) : file;
}
const sampleShops = [
  ['Walke shack No.7 St', 'walke', 'Ramen', '10-25', 1.2, 4.8, '35% off', [
    ['Creamy Pasta', 'pasta', 2798, 3996], ['Cheeseburger', 'cheese', 2400],
    ['BBQ Burger', 'bbq', 2798], ['Stuffed Mushrooms', 'mushrooms', 1600]
  ]],
  ['Walnut Kitchen', 'maraheb', 'Grill', '20-35', 2.4, 4.6, '20% off', shawarmaMenu],
  ['Shake Shack', 'shake-shack', 'Burgers', '20-30', 1.2, 4.8, '15% off', burgerMenu],
  ['Shawarma House', 'walke', 'Shawarma', '15-25', 1.8, 4.7, '25% off', shawarmaMenu],
  ['Big Bear Bar', 'burger-king', 'Burgers', '25-40', 3.1, 4.4, '', burgerMenu],
  ['Kebab Corner', 'mandi', 'Grill', '15-30', 1.5, 4.6, '20% off', shawarmaMenu],
  ['Rice Noodles & Co.', 'chinese', 'Chinese', '20-35', 2.1, 4.5, 'Buy 1 get 1', [
    ['Rice Noodles', 'rice-noodles.jpg', 1500, 3000], ['Chilli Noodles', 'chilli-noodles.jpg', 1900],
    ['Stuffed Mushrooms', 'mushrooms', 1200], ['Chicken Rice', 'assets/pasta.jpg', 2200]
  ]],
  ['Sweet Corner', 'sweets', 'Sweets', '15-25', 1.1, 4.7, '25% off', sweetsMenu],
  ['Shake & Scoop', 'sweets', 'Desserts', '20-30', 1.7, 4.6, '10% off', [
    ['Mango Shakes', 'assets/home/juice-food', 1200], ['Shaved ice', 'assets/home/ice-cream', 1000],
    ['Shakshuka', 'assets/beans.jpg', 1600], ['Chocolate Cake', 'assets/home/chocolate', 1300]
  ]],
  ['Pizza Hut', 'pizza-hut', 'Pizza', '20-35', 2.2, 4.7, '30% off', [
    ['Pepperoni Pizza', 'assets/pizza/signature-0-menu.webp', 1800], ['Margherita', 'assets/pizza/signature-2-menu.webp', 1600],
    ['Garlic Bread', 'assets/grill/paratha.jpg', 800], ['Coca Cola', 'assets/cola', 500]
  ]],
  ['Burger King', 'burger-king', 'Burgers', '15-25', 1.4, 4.6, '20% off', burgerMenu],
  ['Popeyes', 'popeyes', 'Chicken', '15-28', 1.8, 4.7, '15% off', burgerMenu],
  ['Jollibee', 'jollibee', 'Chicken', '20-30', 1.6, 4.5, 'Buy 1 get 1', burgerMenu],
  ['Texas Chicken', 'texas', 'Chicken', '20-32', 2.3, 4.4, '', burgerMenu],
  ['McDonald’s', 'mcdonald', 'Burgers', '15-34', 2.5, 4.6, '20% off', burgerMenu],
  ['HEYTEA', 'assets/home/heytea', 'Tea', '15-25', 1.4, 4.7, '', [
    ['Iced Green Tea & Lemonade', 'assets/coffee-tea.svg', 1300],
    ['Mango Shake', 'assets/home/juice-food', 1500],
    ['Caffè Latte', 'assets/coffee-latte', 1600],
    ['Mango Cake', 'sweets', 1200]
  ]],
  ['SATAY KING', 'assets/home/satay', 'Grill', '10-20', 1.2, 4.7, '', [
    ['Prawn Skewers', 'assets/grill/prawn.jpg', 2375],
    ['Beef Kebab', 'kofta.jpg', 2100],
    ['Chicken Biryani', 'assets/pasta.jpg', 3000],
    ['Butter Paratha', 'assets/grill/paratha.jpg', 1300]
  ]],
  ['Maraheb', 'maraheb', 'Grill', '20-35', 2.1, 4.8, '15% off', shawarmaMenu],
  ['Mandi Street', 'mandi', 'Rice', '20-37', 2.4, 4.5, '', shawarmaMenu],
  ['Walnut Market', 'assets/home/healthy', 'Grocery', '10-20', 0.9, 4.7, '', groceryMenu],
  ['Sham Market', 'assets/home/juice-food', 'Grocery', '15-25', 1.5, 4.5, '10% off', groceryMenu],
  ['Fresh Basket', 'chinese', 'Grocery', '20-35', 2.6, 4.4, '', [
    ['Rice Noodles', 'rice-noodles.jpg', 1100], ['Mango Cake', 'sweets', 900], ...groceryMenu
  ]]
].map(([name, logo, cuisine, time, distance, rating, offer, menu], index) => ({
  name, logo:resultImage(logo), cuisine, time, distance, rating, offer,
  reviews:index === 0 ? '1000+' : '500+', top:index === 0, pickup:index % 3 !== 1,
  fee:index % 4 === 1 ? .3 : 0,
  products:menu.map(([name, photo, price, old]) => ({
    name, price, old, image:resultImage(photo)
  }))
}));
const pizzaMenu = sampleShops.find(shop => shop.name === 'Pizza Hut');
sampleShops.push({...pizzaMenu, name:'Papa Johns', logo:'assets/search/papa.png', time:'15-29', offer:'20% off'});
const ksaShops = [
  ["Let's Pizza spaghetti barbecue", 'pizza', 'Pizza', [
    ['Penne Pink Sauce', 'penne', 44170, 58900],
    ['Pepperoni Pizza', 'assets/pizza/signature-0-menu.webp', 1800],
    ['Margherita', 'assets/pizza/signature-2-menu.webp', 1600]
  ]],
  ['Coffee House', 'pumpkin', 'Coffee', [
    ['Pumpkin cold brew', 'pumpkin', 23560, 42830],
    ['Arabic coffee', 'assets/home/br/iced.png', 18710, 26720],
    ['Caffè Latte', 'assets/coffee-latte', 1600]
  ]],
  ['Sweet Bites', 'lotus', 'Dessert', [
    ['Lotus Cheese Cake', 'lotus', 26500, 44170],
    ['Classic Luqaimat', 'luqaimat', 18710, 26720],
    ['Chocolate Cake', 'assets/home/chocolate', 1400]
  ]],
  ['Chicken Kitchen', 'combo', 'Chicken', [
    ['Keeta Exclusive Combo', 'combo', 27980, 39960],
    ['All English Wrap', 'wrap', 41130, 57180],
    ['Pro', 'assets/home/br/pro.png', 23400, 52000]
  ]]
].map(([name, logo, cuisine, menu]) => ({
  name, cuisine, time:'15-30', logo: ['pumpkin','lotus'].includes(logo)
    ? homeArt(logo + '-logo') : resultImage('assets/home/ksa/' + logo),
  market:'KSA', rating:4.7, reviews:'500+', pickup:true, fee:0, offer:'',
  products:menu.map(([name, image, price, old]) => ({
    name, price, old, photo:image.split('/').pop().split('.')[0],
    image:resultImage(image.startsWith('assets/') ? image : 'assets/home/ksa/' + image)
  }))
}));
const brazilShops = [
  ['Brilhantini', 'cupcake', 'Dessert', '20-30', [
    ['Fatia Café com chocolate meio amargo', 'cup', 2340, 5200],
    ['Mini Brigadeiro', 'brigadeiro', 1566, 1988]
  ]],
  ['Café São Paulo', 'cafe', 'Coffee', '15-25', [
    ['Café da Manhã Clássico', 'breakfast', 2750, 3900],
    ['Iced Coffee', 'iced', 1566, 1988]
  ]],
  ['Pirus', 'satay', 'Brazilian', '20-35', [
    ['Feijoada individual Para 2 Pessoas (Embalagem Selada)', 'feijoada', 2925, 4200],
    ['Fanis Salad', 'salad', 2853, 3620]
  ]],
  ['M Grill', 'm', 'Meals', '25-35', [
    ['Coxinhas recheadas', 'coxinha', 1626, 1966],
    ['Pro', 'pro', 2340, 5200]
  ]],
  ['Chicohamburger', 'chico', 'Burgers', '15-25', burgerMenu],
  ['New Shan e lahore Restaurant', 'assets/home/biryani', 'Indian', '10-25', shawarmaMenu],
  ["Hardee's SEFARAT", 'assets/home/hardees', 'Burgers', '10-25', burgerMenu],
  ['Joe and The Juice Ramada', 'assets/home/juice', 'Coffee', '30-40', [
    ['Mango Shake', 'assets/home/juice-food', 1200],
    ['Iced Green Tea & Lemonade', 'assets/coffee-tea.svg', 1300],
    ['Caffè Latte', 'assets/coffee-latte', 1600]
  ]],
  ['Turkey restaurant,Najma', 'assets/home/turkey', 'Turkish', '35-40', shawarmaMenu]
].map(([name, logo, cuisine, time, menu]) => ({
  name, cuisine, time, logo:resultImage(logo.startsWith('assets/') ? logo : 'assets/home/br/' + logo),
  market:'BR', rating:4.8, reviews:'500+', pickup:true, fee:0, offer:'',
  products:menu.map(([name, photo, price, old]) => ({
    name, price, old, photo, image:resultImage(productArt[photo] || photo.includes('/') || photo.includes('.')
      ? photo : 'assets/home/br/' + photo)
  }))
}));
const feedDetails = [
  {photo:'home/hd/feed-shan.webp', top:true, distance:1.9, reviews:'1000+', offer:'20% off R$80'},
  {photo:'home/hd/feed-hardees.webp', rank:'#9 Steak', distance:1.9, reviews:'1000+'},
  {photo:'home/hd/feed-joe.webp', rating:4.5, distance:3.6, offer:'15% off R$60', selection:'25% off select'},
  {photo:'home/hd/feed-turkey.webp', rating:4.2, distance:5.6, fee:3, rank:'#10 Steak', reviews:'1000+'}
];
const brazilFeed = brazilShops.slice(-feedDetails.length);
brazilFeed.forEach((shop, index) => Object.assign(shop, feedDetails[index]));
const hkDrinks = [
  ['Iced Green Tea & Lemonade', 'assets/coffee-tea.svg', 1300],
  ['Mango Shake', 'assets/home/juice-food', 1500],
  ['Caffè Latte', 'assets/coffee-latte', 1600]
];
const hkShops = [
  ['sen-ryo（MOKO）', 'sen-logo.jpg', 'Japanese', [
    ['Japanese Noodles', 'sen', 6800], ['Healthy Salad', 'assets/home/hk/healthy.png', 3200], ['Rice Noodles', 'assets/search/rice-noodles.jpg', 4800]
  ], {cover:'sen.png', distance:0.4, time:'30', tier:'$$$'}],
  ['Bushra', 'bushra-logo', 'Grill', [
    ['Spring Rolls', 'bushra.webp', 4800], ['Prawn Skewers', 'assets/grill/prawn.jpg', 6800]
  ], {cover:'bushra.webp', distance:0.4, time:'30', tier:'$$', fee:6}],
  ['The One Lemon Tea', 'lemon', 'Tea', hkDrinks],
  ['CHICHA s', 'chicha', 'Tea', hkDrinks],
  ['Hong Kong Desserts', 'dessert', 'Dessert', sweetsMenu],
  ['Breakfast House', 'wrap-logo', 'Meals', [
    ['All English Wrap', 'wrap', 4113, 5718], ['Caffè Latte', 'assets/coffee-latte', 1600]
  ]],
  ['Chicken Kitchen HK', 'combo-logo', 'Chicken', [
    ['Keeta Exclusive Combo', 'combo', 2798, 3996], ...burgerMenu
  ]],
  ['Pasta House', 'penne-logo', 'Italian', [
    ['Penne Pink Sauce', 'penne', 4417, 5890], ['Creamy Pasta', 'pasta', 2798],
    ['Pro', 'assets/home/br/pro.png', 2417, 5890]
  ]],
  ['DONYIN DINER', 'donyin-logo', 'Japanese', [
    ['Rice Noodles', 'assets/search/rice-noodles.jpg', 1500], ['Chilli Noodles', 'assets/search/chilli-noodles.jpg', 1900]
  ], {photo:'search/rice-noodles.jpg', time:'25', reviews:'1000+orders', distance:1.9, offer:'20% off $80', michelin:true}],
  ['Family Kitchen', 'diner-logo', 'Meals', shawarmaMenu,
    {photo:'home/hd/hk-diner.webp', time:'10', reviews:'500+orders', distance:1.9, isNew:true}],
  ['Spicy Hot Pot（Mong Kok Branch）', 'hotpot-logo', 'Chinese', [
    ['Spicy Hot Pot', 'hotpot', 5800], ['Chilli Noodles', 'assets/search/chilli-noodles.jpg', 1900]
  ], {photo:'home/hk/hotpot.png', time:'30', reviews:'1000+orders', rating:4.5, distance:3.6, offer:'15% off $60', selection:'25% off select', michelin:true}],
  ['YAKISSOBA ESTILO', 'yakisoba-logo', 'Japanese', [
    ['Chilli Noodles', 'assets/search/chilli-noodles.jpg', 1900], ['Rice Noodles', 'assets/search/rice-noodles.jpg', 1500]
  ], {photo:'search/chilli-noodles.jpg', time:'40', rating:4.2, reviews:'2000+orders', rank:'#2 Steak', distance:5.6, fee:6}]
].map(([name, logo, cuisine, menu, details]) => ({
  name, cuisine, market:'HK', logo:resultImage('assets/home/hk/' + logo),
  time:'15-25', rating:4.8, reviews:'100+orders', pickup:true, fee:0, offer:'', ...details,
  products:menu.map(([name, photo, price, old]) => ({
    name, price, old, photo, image:resultImage(['sen','bushra.webp','wrap','combo','penne','hotpot'].includes(photo)
      ? 'assets/home/hk/' + photo : photo)
  }))
}));
const hkFeed = hkShops.filter(shop => shop.photo);
const weekendShops = [
  ['Doces de Ouro Brasil', 'Dessert', 'cake', 'Coffee slice with dark chocolate', 2340, 5200, 60, 25],
  ['Buzz Café', 'Coffee', 'breakfast', 'Classic Breakfast', 2750, 3900, 45, 28],
  ['Feijoada Mooca (Feijão Preto)', 'Brazilian', 'feijoada', 'Individual Feijoada', 2925, 4200, 35, 36],
  ['Fanis Burguer - Hamburgueria Artesanal', 'Burgers', 'salad', 'Fanis Salad', 2853, 3620, 30, 36]
].map(([name, cuisine, photo, product, price, old, discount, time]) => ({
  name, cuisine, time:String(time), market:'BR', logo:'assets/home/weekend/' + photo + '-logo.webp',
  reviews:'500+', rating:4.8, fee:0, pickup:true, offer:discount + '% off',
  products:[
    {name:product, price, old, discount, image:resultImage('assets/home/br/' + (photo === 'cake' ? 'cup' : photo))},
    {name:'Coca Cola', price:500, image:resultImage('assets/cola')}
  ]
}));
// The KSA campaign uses the same four dishes, with prices stored in thousandths.
const ksaWeekendShops = weekendShops.map(shop => ({
  ...shop, market:'KSA',
  products:shop.products.map(item => ({
    ...item, price:item.price * 10, old:item.old ? item.old * 10 : 0
  }))
}));
// The Doha campaigns keep their own menu prices and cart IDs.
const qaArt = name => 'assets/home/qa/' + name;
const qaFeed = [
  ['New Shan e lahore Restaurant', 'shan', 'Indian', '10-25', 1.9, 4.8, '20% off QR 60', [
    ['Chicken Biryani','assets/pasta.jpg',2800], ['Beef Kebab','kofta.jpg',2400]
  ], {top:true, reviews:'1000+', tiers:[[6000,20,1200]]}],
  ["Hardee's SEFARAT", 'hardees', 'Burgers', '10-25', 1.9, 4.8, '', burgerMenu,
    {rank:'#9 Steak', reviews:'1000+'}],
  ['Joe and The Juice Ramada', 'joe', 'Coffee', '30-40', 3.6, 4.5, '15% off QR 60', [
    ['Mango Shake','assets/home/juice-food',1500], ['Caffè Latte','assets/coffee-latte',1600]
  ], {selection:'25% off select', tiers:[[6000,15,900]]}],
  ['KFC SHOPPING VAUTIER PREMIUM', 'premium', 'Chicken', '35-40', 5.6, 4.2, 'Up to 50% off items', [
    ['Chicken Salad',homeArt('feed-turkey'),2400,4800], ['French Fries','assets/fries',900]
  ], {fee:6, reviews:'1000+'}]
].map(([name, art, cuisine, time, distance, rating, offer, menu, details]) => ({
  name, market:'QA', cuisine, time, distance, rating, offer, reviews:'500+', pickup:true, fee:0,
  logo:qaArt(art + '.png'), photo:'home/hd/feed-' + (art === 'premium' ? 'turkey' : art) + '.webp',
  products:menu.map(([name, photo, price, old]) => ({name, image:resultImage(photo), price, old})),
  ...details
}));

const qaDeals = [
  ['Bebax Coffee','pumpkin','Coffee','Pumpkin cold brew',2356,4283,'28','pumpkin-logo'],
  ['Damasco','lotus','Dessert','Lotus Cheese Cake',2650,4417,'25','lotus-logo'],
  ['Allo Luqaimat','luqaimat','Dessert','Classic Luqaimat',1871,2672,'36','allo.jpg'],
  ['Eight Grill','iced','Coffee','Arabic coffee',1871,2672,'33','iced'],
  ['McDonald’s','combo','Chicken','Keeta Exclusive Combo',2798,3996,'28','mcdonald.png'],
  ['KFC','wrap','Chicken','All English Wrap',4113,5718,'25','kfc.png'],
  ['Pizza Hut','penne','Pizza','Penne Pink Sauce',4417,5890,'36','pizza-hut.png',6]
].map(([name, photo, cuisine, product, price, old, time, logo, fee = 0]) => ({
  name, cuisine, time, market:'QA', fee, pickup:true, rating:4.7, reviews:'500+',
  logo:logo.includes('.') ? qaArt(logo) : homeArt(logo),
  offer:discountLabel(price, old),
  products:[
    {name:product, photo, price, old, image:photo === 'iced' ? homeArt('iced-item') :
      ['combo','wrap','penne'].includes(photo) ? qaArt(photo + '.png') : homeArt(photo + '-item')},
    cuisine === 'Coffee' ? {name:'Caffè Latte',price:1600,image:resultImage('assets/coffee-latte')} :
      {name:'Coca Cola',price:600,image:resultImage('assets/cola')}
  ]
}));
const qaBrands = [
  ['Berry','berry','Desserts',sweetsMenu], ['Fereej','fereej','Grill',shawarmaMenu]
].map(([name, logo, cuisine, menu]) => ({
  name, cuisine, logo:qaArt(logo + '.png'), market:'QA', time:'15-30', fee:0, pickup:true,
  rating:4.7, reviews:'500+', offer:'',
  products:menu.map(([name, photo, price, old]) => ({name, image:resultImage(photo), price, old}))
}));
sampleShops.push(...brazilShops, ...ksaShops, ...hkShops, ...weekendShops, ...ksaWeekendShops,
  ...qaFeed, ...qaDeals, ...qaBrands);
const searchShops = [...orderableShops, ...sampleShops];
const marketShops = () => searchShops.filter(shop => {
  if (shop.market) return shop.market === region;
  return region !== 'QA' || !qaDeals.some(deal => deal.name === shop.name);
});
for (const shop of sampleShops) {
  const prefix = shop.market === 'QA' ? 'sample-qa-' : ksaWeekendShops.includes(shop) ? 'sample-ksa-' : 'sample-';
  const key = prefix + shop.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  shop.route = key;
  shop.products = shop.products.map((item, index) => ({...item, id:key + '-' + index}));
  shop.ids = shop.products.map(item => item.id);
  merchantNames[key] = shop.name;
  merchantRoutes[key] = key;
  storeRoutes.push(key);
  searchMerchants.set(key, shop);
  if (state.carts[key]?.length || state.orders.some(order => order.shop === key)) registerSearchProducts(shop);
}
const ksaFeed = brazilFeed.map(shop => ({
  ...shop, offer:shop.offer.replace(/R\$\d+/, 'KD 6.000')
}));
function registerSearchProducts(shop) {
  if (catalog[shop.ids[0]]) return;
  for (const item of shop.products) catalog[item.id] = [item.name, item.price, item.old || 0, item.image];
}
let matchingShops = [];
let selectedTab = 'All';
let selectedSort = 'Recommended';

function resultPhoto(item) {
  return item.image ? '<img class="photo" loading="lazy" decoding="async" src="' + item.image + '" alt="">' : picture(item.id);
}

function discountLabel(price, old) {
  return old > price ? Math.round((1 - price / old) * 100) + '% off' : '';
}

function resultProduct(item) {
  const discount = discountLabel(item.price, item.old);
  return `<button class="result-product" aria-label="${item.name}, ${kd(item.price)}">
    <span class="result-photo">${resultPhoto(item)}
      ${discount ? '<em>' + discount + '</em>' : ''}
    </span>
    <span class="result-price${discount ? ' discounted' : ''}">
      <small>${currency()}</small>${money(item.price)}
      ${discount ? '<s>' + kd(item.old) + '</s>' : ''}
    </span>
    <span class="result-name">${item.name}</span>
  </button>`;
}

function resultCard(shop) {
  const card = document.createElement('article');
  const fee = shop.route === 'grill-store' ? deliveryOffer() : !shop.fee ? '<b>Free</b>' : shopDeliveryLabel(shop);
  card.innerHTML = `<button class="result-shop">
    <img src="${shop.logo}" loading="lazy" decoding="async" alt="">
    <span class="result-info">
      <strong>${shop.name}</strong>
      <span><img src="assets/home/rating-star.svg" alt="Rating"> <b>${shop.rating}</b> (${shop.reviews}) <i></i>${shop.cuisine}
        ${shop.top ? '<i></i><img src="assets/home/top-badge.png" alt=""> <b>TOP</b>' : ''}
      </span>
      <span>${fee}<i></i>${shop.time}min${shop.distance ? '<i></i>' + shop.distance + 'km' : ''}</span>
      ${shop.offer ? '<em>' + shop.offer + (shop.top && shop.route.startsWith('sample-') ? ' ' + kd(10000) : '') + '</em>' : ''}
    </span>
  </button>
  <div class="rail result-products">${shop.products.map(resultProduct).join('')}</div>`;
  const openShop = item => {
    if (resultFilters[0].ariaPressed === 'true') state.mode = 'Pickup';
    openPage(shop.route);
    if (item) openPage(specificationRoute(item.id) || 'product-detail', false, null, item.id);
  };
  card.querySelector('.result-shop').onclick = () => openShop();
  card.querySelectorAll('.result-product').forEach((button, i) => {
    button.onclick = () => openShop(shop.products[i]);
  });
  return card;
}

function renderSearchResults() {
  const filters = resultFilters.filter(button => button.ariaPressed === 'true').map(button => button.dataset.filterBy);
  const visible = matchingShops.filter(shop => {
    if (selectedTab !== 'All' && (shop.cuisine === 'Grocery') !== (selectedTab === 'Grocery')) return false;
    if (filters.includes('pickup') && !shop.pickup) return false;
    if (filters.includes('free') && shop.fee) return false;
    return !filters.includes('offer') || shop.offer;
  });
  if (selectedSort === 'Rating') visible.sort((a, b) => b.rating - a.rating);
  if (selectedSort === 'Delivery time') visible.sort((a, b) => parseInt(a.time) - parseInt(b.time));
  resultList.replaceChildren(...visible.map(resultCard));
  resultList.querySelectorAll('img').forEach(image => {
    image.loading = 'lazy';
    image.decoding = 'async';
  });
  if (!visible.length) resultList.innerHTML = '<p>No results found</p>';
}

function showSearchResults(query, scope) {
  selectedTab = scope || 'All';
  selectedSort = 'Recommended';
  resultSort.firstChild.textContent = 'Sort by';
  resultSort.ariaPressed = 'false';
  resultTabs.forEach(button => button.ariaPressed = String(button.dataset.scope === selectedTab));
  resultFilters.forEach(button => button.ariaPressed = 'false');
  const matches = value => matchesSearch(value, query);
  const burger = searchKey(query) === searchKey(translateLabel('Burger')) || query === 'burger';
  const pickup = region === 'HK' && ['pickup',searchKey(translateLabel('Pickup'))].includes(searchKey(query));
  if (pickup) resultFilters.find(button => button.dataset.filterBy === 'pickup').ariaPressed = 'true';
  matchingShops = marketShops().filter(shop =>
    pickup || (burger && ['Burgers','Lanches'].includes(shop.cuisine)) || matches(shop.name) || matches(shop.cuisine) || matches(shop.offer || '') ||
    matches(shop.keywords || '') || shop.products.some(item => matches(item.name)) ||
    (shop.route === 'store' && Object.values(menus).flat().some(id => matches(catalog[id][0])))
  );
  matchingShops.sort((a, b) => Number(matches(b.name)) - Number(matches(a.name)));
  searchResults.hidden = false;
  renderSearchResults();
}

resultTabs.forEach(button => button.onclick = () => {
  selectedTab = button.dataset.scope;
  resultTabs.forEach(tab => tab.ariaPressed = String(tab === button));
  renderSearchResults();
});
resultFilters.forEach(button => button.onclick = () => {
  button.ariaPressed = String(button.ariaPressed !== 'true');
  renderSearchResults();
});
let filterTrigger;
let applyFilter;
function openFilterSheet(button, title, options, current, select) {
  filterTrigger = button;
  applyFilter = select;
  sortSheet.querySelector('h2').textContent = title;
  sortOptions.replaceChildren(...options.map(value => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'filter-option';
    input.value = value;
    input.checked = value === current;
    label.append(value, input);
    return label;
  }));
  sortSheet.showModal();
  sortSheet.scrollTop = 0;
  button.setAttribute('aria-expanded', 'true');
}
function openSortSheet(button, current, select) {
  openFilterSheet(button, 'Sort by', restaurantSortOptions, current, select);
}
resultSort.onclick = () => openSortSheet(resultSort, selectedSort, value => {
  if (selectedSort === value) return;
  selectedSort = value;
  resultSort.ariaPressed = String(selectedSort !== 'Recommended');
  resultSort.firstChild.textContent = selectedSort === 'Recommended' ? 'Sort by' : selectedSort;
  renderSearchResults();
});
sortSheet.querySelector('button').onclick = () => sortSheet.close();
sortSheet.addEventListener('click', event => {
  if (event.target !== sortSheet) return;
  const bounds = sortSheet.getBoundingClientRect();
  if (event.clientY < bounds.top || event.clientX < bounds.left || event.clientX > bounds.right) {
    sortSheet.close();
  }
});
sortSheet.addEventListener('close', () => {
  filterTrigger.setAttribute('aria-expanded', 'false');
  filterTrigger.focus({preventScroll:true});
});
sortOptions.addEventListener('click', event => {
  if (!event.target.matches('input')) return;
  applyFilter(event.target.value);
  sortSheet.close();
});
sortOptions.addEventListener('keydown', event => {
  if (event.key === 'Enter' && event.target.matches('input')) {
    event.preventDefault();
    event.target.click();
  }
});
