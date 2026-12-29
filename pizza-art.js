// Real Pexels photographs, used under https://www.pexels.com/license/.
// Hero: Yassir Abbas 12046657; items: 33917293, 5419283, 17518462, 5848296, 5848272, 36039447.
const pizzaShopName='Ember & Crust Pizza';
const pizzaNames=['Classic Pepperoni Pizza','Garden Vegetable Pizza','Fresh Basil Margherita','Pesto Shrimp & Zucchini Pizza','Pear & Gorgonzola Pizza','Classic Cheese Pizza'];
const pizzaArt = {
  hero: 'assets/pizza/store-cover-menu.webp',
  cover: 'assets/pizza/store-cover.webp',
  items: pizzaNames.map((_, i) => 'assets/pizza/signature-' + i + '-menu.webp'),
  details: pizzaNames.map((_, i) => 'assets/pizza/signature-' + i + '.webp'),
  logo: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20126%20126%22%3E%3Crect%20width%3D%22126%22%20height%3D%22126%22%20rx%3D%2228%22%20fill%3D%22%23f0e6d2%22%2F%3E%3Cg%20fill%3D%22%2387391e%22%20font-family%3D%22Georgia%2Cserif%22%20text-anchor%3D%22middle%22%3E%3Ctext%20x%3D%2263%22%20y%3D%2250%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%3EEMBER%3C%2Ftext%3E%3Ctext%20x%3D%2263%22%20y%3D%2272%22%20font-size%3D%2215%22%3E%26amp%3B%20CRUST%3C%2Ftext%3E%3Ctext%20x%3D%2263%22%20y%3D%2293%22%20font-size%3D%2211%22%20letter-spacing%3D%222%22%3EPIZZA%3C%2Ftext%3E%3C%2Fg%3E%3C%2Fsvg%3E"
};
