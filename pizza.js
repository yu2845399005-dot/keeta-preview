// Pizza-specific store and specification sheet; original assets and menu.
const pizzaFlow=document.createElement('dialog');
pizzaFlow.className='meal pizza-flow';
pizzaFlow.setAttribute('aria-label','Pizza menu');
document.body.append(pizzaFlow);
// Warm the first visible grid while the customer browses the pizza menu.
// Keep the larger drinks and sides images at low priority.
const pizzaPreloads = new Map();
function preloadPizzaSpecs(){
  for(const file of ['double-preview.webp','single-preview.webp','flavors-preview.webp','flavors.webp','close.svg','radio.svg','selected.svg','small.webp','medium.webp','large.webp','popular.svg','plus.svg','drinks.webp','sides.webp']){
    if(pizzaPreloads.has(file))continue;
    const image=new Image();
    image.fetchPriority=file.endsWith('-preview.webp')?'high':file.endsWith('.svg')||file==='flavors.webp'?'auto':'low';
    image.onerror=()=>pizzaPreloads.delete(file);
    image.src='assets/pizza/'+file;
    pizzaPreloads.set(file,image);
  }
}
function revealPizzaHero(){
  const image=pizzaFlow.querySelector('.meal-image');
  if(!image.closest('.single-hero,.double-hero,.store-deal-hero'))return;
  image.decode().then(()=>image.classList.add('loaded')).catch(()=>{});
}
function hidePizza(){
  closeDoubleCrust(true);
  if(!pizzaFlow.open)return;
  pizzaFlow.classList.remove('visible');
  if(reducedMotion.matches)pizzaFlow.close();
  else setTimeout(()=>{if(!pizzaFlow.classList.contains('visible'))pizzaFlow.close();},320);
}
pizzaFlow.addEventListener('cancel',e=>{e.preventDefault();closePage();});
/* Double Deal: the two pizza groups have independent required crust subpages. */
const doubleCrusts = ['Pan®', 'Crunchy Thin Crust', 'Handcrafted Sourdough', 'Stuffed Crust', 'Golden Crust™'];
const dealFlavors=["Triple Coriander Max Pizza with Honey & Coriander DIP","Hot Honey Lemon & Pepperoni","Handmade Pesto Chicken Pizza","Bulgogi Pizza","Hawaiian Paradise","Cheese Mania","Italian Pepperoni","Italian Delight","Margherita","Thousand Island Seafood","Supreme","Meat Lover Supreme","Green Supreme","Seafood Supreme"];
const dealDrinks=["Pepsi (330ml)","7up (330ml)","Pepsi Black (330ml)","Aka-Gold Passion Fruit Four Seasons Oolong","Iced Peach Oolong Tea with Milk Cap","Peach Oolong Tea with Milk Cap","Iced Peach Oolong Tea","Creamy Chicken Mushroom Soup","Nestea Lemon Tea 250ml","Authentic Tea House Dahongpao Oolong Tea (No Sugar) 250ml","Authentic Tea House Yinhao Jasmine Green Tea (No Sugar) 250ml","Healthworks Sugarcane Ri and Sea Coconut Drink 250ml","Asahi Super Dry (330ml)","Bonaqua Mineral Water 500ml","Soda Water (330ml)"];
const dealSides = ['French Fries with Truffle', 'Signature Garlic Bread', 'American BBQ Chicken Wing (8 pcs)', 'Fanta Laranja 600ml'];
const legacyDrinks=['cola','sprite','orange'];
const legacySides=['fries','curly','pie'];
const flavorNames=()=>doubleConfig.original?pizzaNames:dealFlavors;
const drinkNames=()=>doubleConfig.original?legacyDrinks.map(id=>catalog[id][0]):dealDrinks;
function sideOptions(original = doubleConfig.original) {
  return original ? legacySides.map(id => catalog[id]) : dealSides.map((name, index) => [name, currentPrices().sides[index]]);
}
let doubleDealId='pizzaDouble';
const dealPizzaCount=()=>doubleDealId==='pizzaDeal'?3:2;
const dealNeedsDrinks=()=>doubleDealId==='pizzaDouble';
const dealRoute=()=>doubleDealId==='pizzaDeal'?'pizza-grid':'pizza-double';
let doubleConfig=null,doubleEditing=null,doublePending=null,doubleCrustDraft=-1,doubleAutoNext=-1,doubleCrustClose=0;
const doubleCrustFlow=document.createElement('dialog');
doubleCrustFlow.className='meal pizza-crust';
doubleCrustFlow.setAttribute('aria-label','Choose pizza crust');
document.body.append(doubleCrustFlow);
function doubleNewConfig(item, id = doubleDealId) {
  const c=item?.choices||[],n=id==='pizzaDeal'?3:2,legacy=id==='pizzaDeal'&&c.length===3&&c.every(Number.isInteger);
  // Existing cart lines store numeric indices into the original menu.
  const original=id==='pizzaDeal'||(!!item && c[n+3]!=='double-v2');
  return {original,pizzas:Array.from({length:n},(_,i)=>legacy?[c[i],0]:Array.isArray(c[i])?c[i].slice():null),
    drinks:id==='pizzaDouble'?(Array.isArray(c[n])?c[n].slice():(original?legacyDrinks:dealDrinks).map(()=>0)):[],
    sides:Array.isArray(c[n+1])?c[n+1].slice():[],
    note:typeof c[n+2]==='string'?c[n+2]:'',quantity:item?.quantity||1};
}
function doubleDrinkCount(){return doubleConfig.drinks.reduce((n,q)=>n+q,0);}
function configuredDealUnit(id, config) {
  const crusts = config.pizzas.reduce((sum, pizza) => sum + (currentPrices().crust[pizza?.[1]] || 0), 0);
  const sides = sideOptions(config.original);
  return catalog[id][1] + crusts + config.sides.reduce((sum, i) => sum + (sides[i]?.[1] || 0), 0);
}
function doubleUnit() {
  return configuredDealUnit(doubleDealId, doubleConfig);
}
function pizzaDealUnit(item) {
  return configuredDealUnit(item.id, doubleNewConfig(item, item.id));
}
function doubleRequired(){return [...doubleConfig.pizzas.map(p=>!p),...(dealNeedsDrinks()?[doubleDrinkCount()!==2]:[])];}
// The MasterGo grids share one image per section. Position each tile at its
// source bounds and keep the interactive controls in the DOM.
function dealArtwork(type,index){
 const side=type==='sides';
 const x=side?32+229*index:33+237*(index%3);
 const rows=type==='flavors'?[133,503,843,1183,1523]:[133,473,846,1219,1592];
 const y=side?108:rows[Math.floor(index/3)];
 const size=side?205:213;
 const height=side?471:type==='flavors'?1870:1972;
 const preview=type==='flavors'?',url(assets/pizza/flavors.webp),url(assets/pizza/flavors-preview.webp)':'';
 const source=type==='flavors'?'flavors-hd':type;
 return '<span class="deal-art" style="background-image:url(assets/pizza/'+source+'.webp)'+preview+';background-size:'+750/size*100+'% '+height/size*100+'%;background-position:'+x/(750-size)*100+'% '+y/(height-size)*100+'%"></span>';
}
function doublePizzaGroup(group) {
  return '<section class="group pizza-choice-group double-group" data-double-group="'+group+'"><div class="required-heading"><h3>Choose '+(['1st','2nd','3rd'][group])+' pizza<span>Required</span></h3><p>Select 1</p></div><div class="pizza-options" role="radiogroup" aria-label="Choose '+(['first','second','third'][group])+' pizza">'+flavorNames().map((name,i)=>
    '<button class="pizza-tile double-pizza-tile" data-double-pizza="'+group+':'+i+'" role="radio" aria-checked="false" aria-label="'+name+'"><span class="pizza-tile-image">'+(doubleConfig.original?'<img src="'+pizzaArt.items[i]+'" alt="">':dealArtwork('flavors',i))+'<span class="pizza-radio"></span>'+(doubleConfig.original&&i<3?'<small class="pizza-popular">Popular</small>':'')+'</span><span class="pizza-tile-name"><span>'+name+'</span><small class="double-crust-value"></small></span></button>').join('')+'</div></section>';
}
function doubleCountCard(name,i,type){
 const isSide=type==='side',attr=isSide?'double-side':'double-drink';
 const counterClass=isSide?'inline-counter':'double-drink-counter';
 // The fourth side is cut off at the edge of the sprite.
 const art=doubleConfig.original ? picture((isSide?legacySides:legacyDrinks)[i]) :
  isSide && i===3 ? picture('orange') : dealArtwork(isSide?'sides':'drinks',i);
 return '<article class="double-count-card '+(isSide?'double-side-card':'double-drink')+'"><div class="pizza-tile-image">'+art+
  '<div class="'+counterClass+'" data-'+attr+'-count="'+i+'" data-open="false"><button data-'+attr+'="'+i+':-1" aria-label="Remove '+name+'" disabled>'+icon('minus')+'</button><span>0</span><button data-'+attr+'="'+i+':1" aria-label="Add '+name+'">'+icon('increase')+'</button></div>'+
  (doubleConfig.original&&!isSide&&i<2?'<small class="pizza-popular">Popular</small>':'')+'</div><span class="pizza-tile-name"><span>'+name+'</span></span>'+(isSide?'<small class="double-option-price">+'+kd(sideOptions()[i][1])+'</small>':'')+'</article>';
}
function doubleDrinkGroup(){
 return '<section class="group pizza-choice-group double-group" data-double-group="2" data-double-drinks><div class="required-heading"><h3>Selected Drink x 2<span>Required</span></h3><p>Select 2</p></div><div class="pizza-options">'+drinkNames().map((name,i)=>doubleCountCard(name,i,'drink')).join('')+'</div></section>';
}
function doubleSideGroup(){
 return '<section class="group pizza-choice-group double-group double-sides" data-double-sides><h3>Frequently ordered together</h3><div class="pizza-options">'+sideOptions().map(([name],i)=>doubleCountCard(name,i,'side')).join('')+'</div></section>';
}
function doubleMarkup(){
 return '<div class="meal-nav"><div class="status"></div><button class="close-meal" data-back aria-label="Close"><img src="assets/pizza/close.svg" alt=""></button><span class="double-nav-title">'+catalog[doubleDealId][0]+'</span></div>'+
  '<div class="meal-scroll"><div class="meal-hero pizza-grid-hero'+(doubleConfig.original?' store-deal-hero':' double-hero')+'"><img class="meal-image" src="'+(doubleConfig.original?pizzaArt.cover:'assets/pizza/double.webp')+'" alt="Two signature pizzas"></div>'+
  '<section class="intro pizza-intro"><h2>'+catalog[doubleDealId][0]+'</h2><p>'+ (dealNeedsDrinks() ? 'Two small pizzas and two drinks' : 'Three small pizzas') + ' · Extra crusts and sides priced separately</p></section>'+
  Array.from({length:dealPizzaCount()},(_,i)=>doublePizzaGroup(i)).join('')+(dealNeedsDrinks()?doubleDrinkGroup():'')+
  doubleSideGroup()+
  '<section class="group double-request"><h3>Special request</h3><textarea aria-label="Special request" data-double-note maxlength="70" placeholder="We will notify the restaurant of your request. If it cannot be fulfilled, the order cannot be cancelled or refunded.">'+escapeText(doubleConfig.note)+'</textarea><small class="double-note-count"></small></section></div>'+
  '<div class="meal-bar"><div class="stepper"><button aria-label="Decrease" data-double-qty="-1"><img src="assets/minus.svg" alt=""></button><output>1</output><button aria-label="Increase" data-double-qty="1"><img src="assets/increase.svg" alt=""></button></div><button class="meal-price" data-double-next><span class="next">Next</span><span><span class="total">'+currency()+' <span></span></span><s></s></span></button></div>';
}
function updateDoubleDeal(){
 if(!doubleConfig||!pizzaFlow.classList.contains('pizza-double'))return;
 let required=doubleRequired();
 pizzaFlow.querySelectorAll('[data-double-group]').forEach((group,i)=>{
  const done=!required[i];group.classList.toggle('ready',done);
  setMotionContent(group.querySelector('h3 span'),done?'Ready':'Required');
  setMotionContent(group.querySelector('p'),done?'Done':group.hasAttribute('data-double-drinks')?'Select 2'+(doubleDrinkCount()?' · '+doubleDrinkCount()+'/2':''):'Select 1');
 });
 pizzaFlow.querySelectorAll('[data-double-pizza]').forEach(b=>{
  const [g,i]=b.dataset.doublePizza.split(':').map(Number),sel=doubleConfig.pizzas[g],on=!!sel&&sel[0]===i;
  b.setAttribute('aria-checked',String(on));
  b.querySelector('.double-crust-value').textContent=on?doubleCrusts[sel[1]]:'';
 });
 pizzaFlow.querySelectorAll('[data-double-drink-count]').forEach(c=>{
  const i=Number(c.dataset.doubleDrinkCount),v=doubleConfig.drinks[i];
  c.dataset.open=String(v>0);let [minus,plus]=c.querySelectorAll('button');
  minus.disabled=v===0;minus.tabIndex=v?0:-1;minus.setAttribute('aria-hidden',String(!v));
  plus.disabled=doubleDrinkCount()>=2;
  setMotionContent(c.querySelector('span'),v);
 });
 pizzaFlow.querySelectorAll('[data-double-side-count]').forEach(c=>{
  const i=Number(c.dataset.doubleSideCount),v=doubleConfig.sides.filter(n=>n===i).length;
  c.dataset.open=String(v>0);let [minus,plus]=c.querySelectorAll('button');
  minus.disabled=v===0;minus.tabIndex=v?0:-1;minus.setAttribute('aria-hidden',String(!v));
  plus.disabled=doubleConfig.sides.length>=2;
  const value=c.querySelector('span');
  value.setAttribute('aria-hidden',String(!v));
  if(v) setMotionContent(value,v);
 });
 
 setMotionContent(pizzaFlow.querySelector('[data-double-next] .next'),required.some(Boolean)?'Next':'Add to cart');
 const q=doubleConfig.quantity,unit=doubleUnit();
 pizzaFlow.querySelector('[data-double-qty="-1"]').disabled=q<=1;
 pizzaFlow.querySelector('[data-double-qty="1"]').disabled=q>=99;
 pizzaFlow.querySelector('output').value=q;
 setMotionContent(pizzaFlow.querySelector('.meal-price .total span'),money(unit*q));
 setMotionContent(pizzaFlow.querySelector('.meal-price s'),kd(lineListPrice({id:doubleDealId, unit})*q));
 pizzaFlow.querySelector('.double-note-count').textContent=doubleConfig.note.length+'/70';
}
function doubleJump(group){let el=pizzaFlow.querySelector('[data-double-group="'+group+'"]');if(el)jumpToRequiredGroup(el);}
function showDoublePizza(editing=null,type=editing?.id||'pizzaDouble'){
 const already=pizzaFlow.open&&pizzaFlow.classList.contains('visible')&&pizzaFlow.classList.contains('pizza-double')&&doubleDealId===type;
 doubleDealId=type;
 closeDoubleCrust(false);
 if(already&&!editing){
  updateDoubleDeal();
  if(doubleAutoNext>=0){const g=doubleAutoNext;doubleAutoNext=-1;setTimeout(()=>{if(page===dealRoute())doubleJump(g);},reducedMotion.matches?0:250);}
  return;
 }
 doubleConfig=doubleNewConfig(editing);doubleEditing=editing;doublePending=null;doubleAutoNext=-1;
 pizzaFlow.classList.remove('pizza-single');pizzaFlow.classList.add('pizza-grid','pizza-double');pizzaFlow.innerHTML=doubleMarkup();revealPizzaHero();updateDoubleDeal();setupStatus();
 if(!pizzaFlow.open){pizzaFlow.showModal();pizzaFlow.getBoundingClientRect();}
 pizzaFlow.classList.add('visible');
 const scroll=pizzaFlow.querySelector('.meal-scroll'),nav=pizzaFlow.querySelector('.meal-nav');
 fadeNavigation(nav,0);scroll.addEventListener('scroll',()=>fadeNavigation(nav,scroll.scrollTop),{passive:true});
}
function showDoubleCrust(){
 if(!doublePending){openPage(dealRoute(),true);return;}
 clearTimeout(doubleCrustClose);
 const name=flavorNames()[doublePending.pizza];
 const prices=currentPrices().crust;
 const rows=doubleCrusts.map((label,i)=>`
   <button class="crust-row" data-crust-index="${i}" role="radio" aria-checked="false">
     <span class="crust-name">${label}</span>
     ${prices[i]?'<small>+'+kd(prices[i])+'</small>':''}
     <span class="pizza-radio" aria-hidden="true"></span>
   </button>`).join('');
 doubleCrustFlow.innerHTML=`
   <div class="crust-status"><div class="status"></div></div>
   <header class="crust-header">
     <button data-crust-close aria-label="Close crust selection"><img src="assets/pizza/close.svg" alt=""></button>
     <strong>${escapeText(name)}</strong>
   </header>
   <div class="crust-scroll">
     <section class="crust-group">
       <h3>Crust<span>Required</span></h3>
       <p aria-live="polite">Select 1</p>
       <div class="crust-options" role="radiogroup" aria-required="true" aria-label="Crust">${rows}</div>
     </section>
   </div>
   <footer class="crust-actions"><button data-crust-save>Save</button></footer>`;
 updateDoubleCrust();setupStatus();
 if(!doubleCrustFlow.open){doubleCrustFlow.showModal();doubleCrustFlow.getBoundingClientRect();}
 doubleCrustFlow.classList.add('visible');
}
function updateDoubleCrust(){
 doubleCrustFlow.querySelectorAll('[data-crust-index]').forEach(b=>b.setAttribute('aria-checked',String(Number(b.dataset.crustIndex)===doubleCrustDraft)));
 const ready=doubleCrustDraft>=0;
 doubleCrustFlow.querySelector('[data-crust-save]').setAttribute('aria-disabled',String(!ready));
 const group=doubleCrustFlow.querySelector('.crust-group');
 if(group){group.classList.toggle('ready',ready);setMotionContent(group.querySelector('h3 span'),ready?'Ready':'Required');setMotionContent(group.querySelector('p'),ready?'Done':'Select 1');}
}
function closeDoubleCrust(immediate=false){
 clearTimeout(doubleCrustClose);
 if(!doubleCrustFlow.open)return;
 doubleCrustFlow.classList.remove('visible');
 if(immediate||reducedMotion.matches)doubleCrustFlow.close();
 else doubleCrustClose=setTimeout(()=>{if(!doubleCrustFlow.classList.contains('visible')&&doubleCrustFlow.open)doubleCrustFlow.close();},250);
 doublePending=null;doubleCrustDraft=-1;
}
function saveDoubleDeal(){
 const choices=[...doubleConfig.pizzas.map(p=>p.slice()),doubleConfig.drinks.slice(),doubleConfig.sides.slice().sort((a,b)=>a-b),doubleConfig.note];
 if(!doubleConfig.original)choices.push('double-v2');
 const drinks=doubleConfig.drinks.flatMap((n,i)=>n?[drinkNames()[i]+(n>1?' ×'+n:'')]:[]);
 const desc=[...doubleConfig.pizzas.map(([i,j])=>flavorNames()[i]+' · '+doubleCrusts[j]),...drinks,...sideOptions().flatMap(([name],i)=>{const n=doubleConfig.sides.filter(x=>x===i).length;return n?[name+(n>1?' ×'+n:'')]:[];})].join(', ');
 addProduct({id:doubleDealId,choices,description:desc,unit:doubleUnit(),quantity:doubleConfig.quantity},doubleEditing);
 doubleEditing=null;closePage();toast('Added to cart');
}
function pizzaChoiceButton(target) {
  const button = target.closest('button');
  if (button || target.closest('[data-open]')) return button;
  return target.closest('.single-topping, .double-count-card')?.querySelector('[data-open] button:last-child:enabled');
}
pizzaFlow.addEventListener('click',e=>{
 const b=pizzaChoiceButton(e.target);if(!b||!pizzaFlow.classList.contains("visible")||!pizzaFlow.classList.contains('pizza-double'))return;const d=b.dataset;
 if('doublePizza' in d){
  const [group,pizza]=d.doublePizza.split(':').map(Number),previous=doubleConfig.pizzas[group];
  doublePending={group,pizza,wasEmpty:!previous};
  doubleCrustDraft=previous&&previous[0]===pizza?previous[1]:-1;
  openPage('pizza-crust'); 
 }else if('doubleDrink' in d){
  const [i,delta]=d.doubleDrink.split(':').map(Number);if(delta>0&&doubleDrinkCount()>=2||delta<0&&doubleConfig.drinks[i]===0)return;
  doubleConfig.drinks[i]+=delta;updateDoubleDeal();
 }else if('doubleSide' in d){
  const [i,delta]=d.doubleSide.split(':').map(Number),at=doubleConfig.sides.indexOf(i);
  if(delta>0){if(doubleConfig.sides.length>=2)return;doubleConfig.sides.push(i);}
  else{if(at<0)return;doubleConfig.sides.splice(at,1);}
  updateDoubleDeal();
 }else if('doubleQty' in d){doubleConfig.quantity=Math.min(99,Math.max(1,doubleConfig.quantity+Number(d.doubleQty)));updateDoubleDeal();}
 else if('doubleNext' in d){const i=doubleRequired().indexOf(true);if(i>=0)doubleJump(i);else saveDoubleDeal();}
});
pizzaFlow.addEventListener('input',e=>{if(e.target.matches('[data-double-note]')&&doubleConfig){doubleConfig.note=e.target.value;pizzaFlow.querySelector('.double-note-count').textContent=doubleConfig.note.length+'/70';}});
doubleCrustFlow.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(!doublePending||!doubleCrustFlow.classList.contains('visible'))return;
 if('crustIndex' in d){doubleCrustDraft=Number(d.crustIndex);updateDoubleCrust();}
 else if('crustClose' in d){closePage();}
 else if('crustSave' in d){
  if(doubleCrustDraft<0){
   const group=doubleCrustFlow.querySelector('.crust-group');
   group.querySelector('[data-crust-index]').focus({preventScroll:true});
   group.closest('.crust-scroll').scrollTo({top:0,behavior:reducedMotion.matches?'instant':'smooth'});
   setMotionContent(group.querySelector('p'),'Select 1 crust to continue');
   return;
  }
  const {group,pizza,wasEmpty}=doublePending;
  doubleConfig.pizzas[group]=[pizza,doubleCrustDraft];
  if(wasEmpty){const g=doubleRequired().indexOf(true);if(g>=0&&g>group)doubleAutoNext=g;}
  closePage();
 }
});
doubleCrustFlow.addEventListener('cancel',e=>{e.preventDefault();closePage();});

/* Each single pizza has its own base price, with shared size upgrades. */
const singleSizes = [['Small','10”'], ['Medium','12”'], ['Large','14”']];
const singleCrusts = ['Pan','Thin N Crispy'];
const originalToppings = ['Sliced Mushrooms', 'Grilled Chicken', 'Fresh Cut Tomatoes', 'Green Jalapeño Peppers', 'Mozzarella Cheese', 'Peri Peri Drizzle'];
const ranchToppings = ['Sliced Jalapenos-S', 'Grilled Chicken', 'Fresh Cut Onions', 'Mozzarella', 'Tomatoes', 'Mushrooms', 'Fresh Garlic', 'Pizza Sauce'];
const toppingPrices = original => {
  const prices = currentPrices().toppings;
  return original ? prices : [prices[3], prices[1], prices[2], prices[4], prices[2], prices[0], prices[2], prices[5]];
};
let singleConfig=null,singleEditing=null;
const singleToppings = () => {
  const names = singleConfig.original ? originalToppings : ranchToppings;
  const prices = toppingPrices(singleConfig.original);
  return names.map((name, i) => [name, prices[i]]);
};
const singleToppingCount=()=>singleConfig.toppings.reduce((a,b)=>a+b,0);
const sizePrice = index => catalog[singleConfig.id][1] + currentPrices().pizzaSize[index];
function singlePizzaUnit(item) {
  const [size, , toppings = []] = item.choices || [];
  const prices = toppingPrices(toppings.length === originalToppings.length);
  return catalog[item.id][1] + (currentPrices().pizzaSize[size] || 0) +
    toppings.reduce((sum, q, i) => sum + q * (prices[i] || 0), 0);
}
const singleUnit = () => singlePizzaUnit({id:singleConfig.id, choices:[singleConfig.size, 0, singleConfig.toppings]});
function singleMarkup(){
 const {id}=singleConfig;
 const name=catalog[id][0];
 const ranch=id==='pizzaSingle';
 const photo=ranch?'assets/pizza/single.webp':pizzaArt.details[pizzaIds.indexOf(id)];
 const preview=ranch?'':' style="background-image:url('+pizzaArt.items[pizzaIds.indexOf(id)]+')"';
 const description=ranch?'Enjoy the best of both worlds with our Half &amp; Half Pizza, two flavors on one pizza, made just the way you like it.':'Freshly baked pizza';
 return '<div class="meal-nav"><div class="status"></div><button class="close-meal" data-back aria-label="Close"><img src="assets/pizza/close.svg" alt=""></button><span class="double-nav-title">'+name+'</span></div>'+
 '<div class="meal-scroll"><div class="meal-hero single-hero'+(ranch?'':' signature-hero')+'"'+preview+'><img class="meal-image" src="'+photo+'" alt="'+name+'"></div>'+
 '<section class="intro pizza-intro single-intro"><h2>'+name+'</h2><p>'+description+'</p></section>'+
 '<section class="group pizza-choice-group single-group"><h3>Size</h3><div class="pizza-options" role="radiogroup" aria-label="Size">'+singleSizes.map(([name,dimension],i)=>'<button class="single-option single-size" data-single-size="'+i+'" role="radio" aria-checked="false"><span class="pizza-radio"></span><span class="single-size-art"><img src="assets/pizza/'+name.toLowerCase()+'.webp" alt="'+dimension+'"></span><span class="single-option-name">'+name+'</span><small class="single-option-price">'+kd(sizePrice(i))+'</small></button>').join('')+'</div></section>'+
 '<section class="group pizza-choice-group single-group" data-single-crust-group><div class="required-heading"><h3>Crust<span>Required</span></h3><p>Select 1</p></div><div class="pizza-options" role="radiogroup" aria-label="Crust">'+singleCrusts.map((name,i)=>'<button class="single-option single-crust" data-single-crust="'+i+'" role="radio" aria-checked="false"><span class="pizza-radio"></span>'+(i===0?'<small class="single-popular">Popular</small>':'')+'<span class="single-option-name">'+name+'</span></button>').join('')+'</div></section>'+
 '<section class="group pizza-choice-group single-group" data-single-toppings><h3>Toppings and Pizza Drizzle<span>Optional</span></h3><p>Select up to 10</p><div class="pizza-options">'+singleToppings().map(([name,price],i)=>'<article class="single-option single-topping"><div class="double-drink-counter single-counter" data-single-topping-count="'+i+'" data-open="false"><button data-single-topping="'+i+':-1" aria-label="Remove '+name+'" disabled><img src="assets/minus.svg" alt=""></button><span>0</span><button data-single-topping="'+i+':1" aria-label="Add '+name+'"><img src="assets/increase.svg" alt=""></button></div><span class="single-option-name">'+name+'</span><small class="single-option-price">+'+kd(price)+'</small></article>').join('')+'</div></section>'+
 '<section class="group double-request"><h3>Special request</h3><textarea aria-label="Special request" data-single-note maxlength="200" placeholder="We will notify the restaurant of your request. If it cannot be fulfilled, the order cannot be cancelled or refunded.">'+escapeText(singleConfig.note)+'</textarea><small class="double-note-count"></small></section></div>'+
 '<div class="meal-bar"><div class="stepper"><button aria-label="Decrease" data-single-qty="-1"><img src="assets/minus.svg" alt=""></button><output>1</output><button aria-label="Increase" data-single-qty="1"><img src="assets/increase.svg" alt=""></button></div><button class="meal-price" data-single-next><span class="next">Next</span><span class="total">'+currency()+' <span></span></span></button></div>';
}
function refreshPizzaPrices() {
  if (!pizzaFlow.open) return;
  pizzaFlow.querySelector('.meal-price .total').firstChild.nodeValue = currency()+' ';
  if (pizzaFlow.classList.contains('pizza-single')) {
    pizzaFlow.querySelectorAll('[data-single-size]').forEach((item,i) => {
      item.querySelector('.single-option-price').textContent = kd(sizePrice(i));
    });
    pizzaFlow.querySelectorAll('.single-topping .single-option-price').forEach((item,i) => {
      item.textContent = '+'+kd(singleToppings()[i][1]);
    });
    updateSinglePizza();
  } else {
    pizzaFlow.querySelectorAll('.double-option-price').forEach((item,i) => {
      item.textContent = '+'+kd(sideOptions()[i][1]);
    });
    doubleCrustFlow.querySelectorAll('[data-crust-index] small').forEach(item => {
      item.textContent = '+'+kd(currentPrices().crust[item.closest('button').dataset.crustIndex]);
    });
    updateDoubleDeal();
  }
}
function updateSinglePizza(){
 if(!singleConfig||!pizzaFlow.classList.contains('pizza-single'))return;
 pizzaFlow.querySelectorAll('[data-single-size]').forEach(b=>b.setAttribute('aria-checked',String(Number(b.dataset.singleSize)===singleConfig.size)));
 pizzaFlow.querySelectorAll('[data-single-crust]').forEach(b=>b.setAttribute('aria-checked',String(Number(b.dataset.singleCrust)===singleConfig.crust)));
 const crustGroup=pizzaFlow.querySelector('[data-single-crust-group]'),ready=singleConfig.crust>=0;
 crustGroup.classList.toggle('ready',ready);setMotionContent(crustGroup.querySelector('h3 span'),ready?'Ready':'Required');setMotionContent(crustGroup.querySelector('p'),ready?'Done':'Select 1');
 const count=singleToppingCount();
 pizzaFlow.querySelectorAll('[data-single-topping-count]').forEach(c=>{
  const v=singleConfig.toppings[Number(c.dataset.singleToppingCount)];c.dataset.open=String(v>0);
  const [minus,plus]=c.querySelectorAll('button');minus.disabled=!v;minus.tabIndex=v?0:-1;minus.setAttribute('aria-hidden',String(!v));plus.disabled=count>=10;setMotionContent(c.querySelector('span'),v);
 });
 setMotionContent(pizzaFlow.querySelector('[data-single-toppings] p'),'Select up to 10'+(count?' · '+count+'/10':''));
 const q=singleConfig.quantity;pizzaFlow.querySelector('output').value=q;
 pizzaFlow.querySelector('[data-single-qty="-1"]').disabled=q<=1;pizzaFlow.querySelector('[data-single-qty="1"]').disabled=q>=99;
 setMotionContent(pizzaFlow.querySelector('.meal-price .total span'),money(singleUnit()*q));setMotionContent(pizzaFlow.querySelector('[data-single-next] .next'),ready?'Add to cart':'Next');
 pizzaFlow.querySelector('.double-note-count').textContent=singleConfig.note.length+'/200';
}
function showSinglePizza(editing=null,id='pizzaSingle'){
 if(specificationRoute(id)!=='pizza-single')id='pizzaSingle';
 closeDoubleCrust(true);
 pizzaFlow.classList.remove('pizza-double');pizzaFlow.classList.add('pizza-grid','pizza-single');
 const c=editing?.choices||[];singleEditing=editing;
 const original=!!editing&&c[2]?.length===originalToppings.length;
 singleConfig={id,original,size:Number.isInteger(c[0])&&singleSizes[c[0]]?c[0]:0,crust:Number.isInteger(c[1])&&singleCrusts[c[1]]?c[1]:-1,toppings:(original?originalToppings:ranchToppings).map((_,i)=>Math.max(0,Number(c[2]?.[i])||0)),note:typeof c[3]==='string'?c[3]:'',quantity:editing?.quantity||1};
 pizzaFlow.innerHTML=singleMarkup();revealPizzaHero();updateSinglePizza();setupStatus();
 if(!pizzaFlow.open){pizzaFlow.showModal();pizzaFlow.getBoundingClientRect();}
 pizzaFlow.classList.add('visible');
 const scroll=pizzaFlow.querySelector('.meal-scroll'),nav=pizzaFlow.querySelector('.meal-nav');fadeNavigation(nav,0);scroll.addEventListener('scroll',()=>fadeNavigation(nav,scroll.scrollTop),{passive:true});
}
pizzaFlow.addEventListener('click',e=>{
 const b=pizzaChoiceButton(e.target);if(!b||!pizzaFlow.classList.contains('visible')||!pizzaFlow.classList.contains('pizza-single'))return;const d=b.dataset;
 if('singleSize' in d){singleConfig.size=Number(d.singleSize);}
 else if('singleCrust' in d){singleConfig.crust=Number(d.singleCrust);}
 else if('singleTopping' in d){
  const [i,delta]=d.singleTopping.split(':').map(Number);if(delta>0&&singleToppingCount()>=10||delta<0&&!singleConfig.toppings[i])return;singleConfig.toppings[i]+=delta;
 }else if('singleQty' in d){singleConfig.quantity=Math.min(99,Math.max(1,singleConfig.quantity+Number(d.singleQty)));}
 else if('singleNext' in d){
  if(singleConfig.crust<0){jumpToRequiredGroup(pizzaFlow.querySelector('[data-single-crust-group]'));return;}
  const choices=[singleConfig.size,singleConfig.crust,singleConfig.toppings.slice(),singleConfig.note];
  const desc=[singleSizes[singleConfig.size][0]+' '+singleSizes[singleConfig.size][1],singleCrusts[singleConfig.crust],...singleToppings().flatMap(([name],i)=>singleConfig.toppings[i]?[name+(singleConfig.toppings[i]>1?' ×'+singleConfig.toppings[i]:'')]:[])].join(', ');
  addProduct({id:singleConfig.id,choices,description:desc,unit:singleUnit(),quantity:singleConfig.quantity},singleEditing);singleEditing=null;closePage();toast('Added to cart');return;
 }else return;
 updateSinglePizza();
});
pizzaFlow.addEventListener('input',e=>{if(e.target.matches('[data-single-note]')&&singleConfig){singleConfig.note=e.target.value;pizzaFlow.querySelector('.double-note-count').textContent=singleConfig.note.length+'/200';}});
