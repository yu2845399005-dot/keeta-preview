// Pizza-specific store and specification sheet; original assets and menu.
const pizzaFlow=document.createElement('dialog');
pizzaFlow.className='meal pizza-flow';
pizzaFlow.setAttribute('aria-label','Pizza menu');
document.body.append(pizzaFlow);
let pizzaSelection=new Set(),pizzaQuantity=1,pizzaEditing=null,pizzaNeedsReset=true;
const pizzaGridHeading='Choose 1st pizza';
const pizzaDealPrice=1500;
function pizzaCartBadge(){
  return state.cart.reduce((n,item)=>n+item.quantity,0);
}
function pizzaGridMarkup(){
  return '<div class="meal-nav"><div class="status"></div><button class="close-meal" data-back aria-label="Close"><img src="assets/close.svg" alt=""></button></div>'+
  '<div class="meal-scroll"><div class="meal-hero pizza-grid-hero"><img class="meal-image" src="'+pizzaArt.hero+'" alt="Two signature pizzas"></div>'+
  '<section class="intro pizza-intro"><h2>Triple Pizza Deal</h2><p>Not applicable to Half &amp; Half Pizza</p></section>'+
  '<section class="group pizza-choice-group"><h3>'+pizzaGridHeading+'<span>Required</span></h3><p>Select 3</p><div class="pizza-options">'+pizzaNames.map((name,i)=>'<button class="pizza-tile" data-pizza-option="'+i+'" role="checkbox" aria-checked="false" aria-label="'+name+'"><span class="pizza-tile-image"><img src="'+pizzaArt.items[i]+'" alt=""><span class="pizza-checkbox"></span><small class="pizza-popular">Popular</small></span><span class="pizza-tile-name">'+name+'</span></button>').join('')+'</div></section></div>'+
  '<div class="meal-bar"><div class="stepper"><button aria-label="Decrease" data-pizza-qty="-1"><img src="assets/minus.svg" alt=""></button><output>1</output><button aria-label="Increase" data-pizza-qty="1"><img src="assets/increase.svg" alt=""></button></div><div class="meal-price"><div><div class="total"><small>KD</small><span>1.500</span></div><s>KD 2.000</s></div><button class="next" data-pizza-next>Next</button></div></div>';
}
function updatePizzaGrid(){
  const group=pizzaFlow.querySelector('.pizza-choice-group'); if(!group)return;
  const ready=pizzaSelection.size===3;
  group.classList.toggle('ready',ready);
  setMotionContent(group.querySelector('h3 span'),ready?'Ready':'Required');
  setMotionContent(group.querySelector('p'),ready?'Done':'Select 3'+(pizzaSelection.size?' · '+pizzaSelection.size+'/3':''));
  group.querySelectorAll('[data-pizza-option]').forEach(b=>{
    const on=pizzaSelection.has(Number(b.dataset.pizzaOption));
    b.setAttribute('aria-checked',on);
    b.setAttribute('aria-disabled',String(ready&&!on));
  });
  setMotionContent(pizzaFlow.querySelector('[data-pizza-next]'),ready?'Add to cart':'Next');
  pizzaFlow.querySelector('[data-pizza-qty="-1"]').disabled=pizzaQuantity<=1;
  pizzaFlow.querySelector('[data-pizza-qty="1"]').disabled=pizzaQuantity>=99;
  pizzaFlow.querySelector('output').value=pizzaQuantity;
  setMotionContent(pizzaFlow.querySelector('.meal-price .total span'),money(pizzaDealPrice*pizzaQuantity));
  setMotionContent(pizzaFlow.querySelector('.meal-price s'),kd(2000*pizzaQuantity));
}
function showPizza(route,editing=null){
  const wasOpen=pizzaFlow.open;
  closeDoubleCrust(true);
  pizzaFlow.classList.remove('pizza-double');
  pizzaFlow.classList.add('pizza-grid');
  if(pizzaNeedsReset||editing){pizzaSelection=new Set(editing?.choices||[]);pizzaQuantity=editing?.quantity||1;pizzaEditing=editing;pizzaNeedsReset=false;}
  pizzaFlow.innerHTML=pizzaGridMarkup();updatePizzaGrid();
  setupStatus();
  if(!wasOpen){pizzaFlow.showModal();pizzaFlow.getBoundingClientRect();pizzaFlow.classList.add('visible');}
  else enterScreen(pizzaFlow.querySelector('.meal-scroll'));
  const scroller=pizzaFlow.querySelector('.meal-scroll'), nav=pizzaFlow.querySelector('.meal-nav');
  fadeNavigation(nav,0);scroller.addEventListener('scroll',()=>fadeNavigation(nav,scroller.scrollTop),{passive:true});
}
function hidePizza(){
  closeDoubleCrust(true);
  if(pizzaFlow.open){pizzaFlow.classList.remove('visible');pizzaFlow.close();pizzaNeedsReset=true;pizzaEditing=null;}
}
pizzaFlow.addEventListener('cancel',e=>{e.preventDefault();closePage();});
pizzaFlow.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if('pizzaOption' in d){
    const v=Number(d.pizzaOption);
    if(pizzaSelection.has(v))pizzaSelection.delete(v);
    else if(pizzaSelection.size<3)pizzaSelection.add(v);
    else {toast('Choose up to 3 pizzas');return;}
    updatePizzaGrid();
  }else if('pizzaQty' in d){pizzaQuantity=Math.min(99,Math.max(1,pizzaQuantity+Number(d.pizzaQty)));updatePizzaGrid();}
  else if('pizzaNext' in d){
    if(pizzaSelection.size<3){pizzaFlow.querySelector('.pizza-choice-group').scrollIntoView({behavior:reducedMotion.matches?'instant':'smooth'});return;}
    const choices=[...pizzaSelection].sort((a,b)=>a-b);
    addProduct({id:'pizzaDeal',choices,description:choices.map(i=>pizzaNames[i]).join(', '),unit:pizzaDealPrice,quantity:pizzaQuantity},pizzaEditing);
    pizzaNeedsReset=true;closePage();toast('Added to cart');
  }else if('pizzaScroll' in d){
    pizzaFlow.querySelectorAll('[data-pizza-scroll]').forEach(a=>a.toggleAttribute('aria-current',a===b));
    pizzaFlow.querySelector('#pizza-'+d.pizzaScroll).scrollIntoView({behavior:reducedMotion.matches?'instant':'smooth'});
  }else if('pizzaPreset' in d){
    pizzaNeedsReset=false;pizzaSelection=new Set([Number(d.pizzaPreset)]);pizzaQuantity=1;pizzaEditing=null;openPage('pizza-grid');
  }
});

/* Double Deal: the two pizza groups have independent required crust subpages. */
const doubleCrusts=[['Pan®',0],['Crunchy Thin Crust',0],['Handcrafted Sourdough',0],['Stuffed Crust',250],['Golden Crust™',350]];
const doubleDrinks=['cola','sprite','orange'];
const doubleSides=['fries','curly','pie'];
let doubleDealId='pizzaDouble';
const dealPizzaCount=()=>doubleDealId==='pizzaDeal'?3:2;
const dealNeedsDrinks=()=>doubleDealId==='pizzaDouble';
const dealRoute=()=>doubleDealId==='pizzaDeal'?'pizza-grid':'pizza-double';
let doubleConfig=null,doubleEditing=null,doublePending=null,doubleCrustDraft=-1,doubleAutoNext=-1,doubleCrustClose=0;
const doubleCrustFlow=document.createElement('dialog');
doubleCrustFlow.className='meal pizza-crust';
doubleCrustFlow.setAttribute('aria-label','Choose pizza crust');
document.body.append(doubleCrustFlow);
function doubleNewConfig(item) {
  const c=item?.choices||[],n=dealPizzaCount(),legacy=doubleDealId==='pizzaDeal'&&c.length===3&&c.every(Number.isInteger);
  return {pizzas:Array.from({length:n},(_,i)=>legacy?[c[i],0]:Array.isArray(c[i])?c[i].slice():null),
    drinks:dealNeedsDrinks()?(Array.isArray(c[n])?c[n].slice():doubleDrinks.map(()=>0)):[],
    sides:Array.isArray(c[n+1])?c[n+1].slice():[],
    note:typeof c[n+2]==='string'?c[n+2]:'',quantity:item?.quantity||1};
}
function doubleDrinkCount(){return doubleConfig.drinks.reduce((n,q)=>n+q,0);}
function doubleUnit(){return catalog[doubleDealId][1]+doubleConfig.pizzas.reduce((n,p)=>n+(p?doubleCrusts[p[1]][1]:0),0)+doubleConfig.sides.reduce((n,i)=>n+catalog[doubleSides[i]][1],0);}
function doubleRequired(){return [...doubleConfig.pizzas.map(p=>!p),...(dealNeedsDrinks()?[doubleDrinkCount()!==2]:[])];}
function doublePizzaGroup(group) {
  return '<section class="group pizza-choice-group double-group" data-double-group="'+group+'"><h3>Choose '+(['1st','2nd','3rd'][group])+' pizza<span>Required</span></h3><p>Select 1</p><div class="pizza-options" role="radiogroup" aria-label="Choose '+(['first','second','third'][group])+' pizza">'+pizzaNames.map((name,i)=>
    '<button class="pizza-tile double-pizza-tile" data-double-pizza="'+group+':'+i+'" role="radio" aria-checked="false" aria-label="'+name+'"><span class="pizza-tile-image"><img src="'+pizzaArt.items[i]+'" alt=""><span class="pizza-radio"></span>'+(i<3?'<small class="pizza-popular">Popular</small>':'')+'</span><span class="pizza-tile-name">'+name+'<small class="double-crust-value"></small></span></button>').join('')+'</div></section>';
}
function doubleCountCard(id,i,type,popular=false){
 const isSide=type==='side',name=catalog[id][0],attr=isSide?'double-side':'double-drink';
 return '<article class="double-count-card '+(isSide?'double-side-card':'double-drink')+'"><div class="pizza-tile-image">'+picture(id)+
  '<div class="double-drink-counter" data-'+attr+'-count="'+i+'" data-open="false"><button data-'+attr+'="'+i+':-1" aria-label="Remove '+name+'" disabled><img src="assets/minus.svg" alt=""></button><span>0</span><button data-'+attr+'="'+i+':1" aria-label="Add '+name+'"><img src="assets/increase.svg" alt=""></button></div>'+
  (popular?'<small class="pizza-popular">Popular</small>':'')+'</div><span class="pizza-tile-name">'+name+'</span>'+(isSide?'<small class="double-option-price">+KD '+money(catalog[id][1])+'</small>':'')+'</article>';
}
function doubleDrinkGroup(){
 return '<section class="group pizza-choice-group double-group" data-double-group="2" data-double-drinks><h3>Selected Drink x 2<span>Required</span></h3><p>Select 2</p><div class="pizza-options">'+doubleDrinks.map((id,i)=>doubleCountCard(id,i,'drink',i<2)).join('')+'</div></section>';
}
function doubleSideGroup(){
 return '<section class="group pizza-choice-group double-group double-sides" data-double-sides><h3>Frequently ordered together<span>Optional</span></h3><p>Select up to 2</p><div class="pizza-options">'+doubleSides.map((id,i)=>doubleCountCard(id,i,'side')).join('')+'</div></section>';
}
function doubleMarkup(){
 return '<div class="meal-nav"><div class="status"></div><button class="close-meal" data-back aria-label="Close"><img src="assets/close.svg" alt=""></button><span class="double-nav-title">'+catalog[doubleDealId][0]+'</span></div>'+
  '<div class="meal-scroll"><div class="meal-hero pizza-grid-hero"><img class="meal-image" src="'+pizzaArt.hero+'" alt="Two signature pizzas"></div>'+
  '<section class="intro pizza-intro"><h2>'+catalog[doubleDealId][0]+'</h2><p>Not applicable to Half &amp; Half Pizza</p></section>'+
  Array.from({length:dealPizzaCount()},(_,i)=>doublePizzaGroup(i)).join('')+(dealNeedsDrinks()?doubleDrinkGroup():'')+
  doubleSideGroup()+
  '<section class="group double-request"><h3>Special request</h3><textarea aria-label="Special request" data-double-note maxlength="200" placeholder="We will notify the restaurant of your request.">'+escapeText(doubleConfig.note)+'</textarea><small class="double-note-count"></small></section></div>'+
  '<div class="meal-bar"><div class="stepper"><button aria-label="Decrease" data-double-qty="-1"><img src="assets/minus.svg" alt=""></button><output>1</output><button aria-label="Increase" data-double-qty="1"><img src="assets/increase.svg" alt=""></button></div><div class="meal-price"><div><div class="total"><small>KD</small><span>2.000</span></div><s>KD 2.500</s></div><button class="next" data-double-next>Next</button></div></div>';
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
  b.querySelector('.double-crust-value').textContent=on?doubleCrusts[sel[1]][0]:'';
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
  setMotionContent(c.querySelector('span'),v);
 });
 const sidesGroup=pizzaFlow.querySelector('[data-double-sides]');
 setMotionContent(sidesGroup.querySelector('p'),'Select up to 2'+(doubleConfig.sides.length?' · '+doubleConfig.sides.length+'/2':''));
 setMotionContent(pizzaFlow.querySelector('[data-double-next]'),required.some(Boolean)?'Next':'Add to cart');
 const q=doubleConfig.quantity,unit=doubleUnit();
 pizzaFlow.querySelector('[data-double-qty="-1"]').disabled=q<=1;
 pizzaFlow.querySelector('[data-double-qty="1"]').disabled=q>=99;
 pizzaFlow.querySelector('output').value=q;
 setMotionContent(pizzaFlow.querySelector('.meal-price .total span'),money(unit*q));
 setMotionContent(pizzaFlow.querySelector('.meal-price s'),kd((unit+500)*q));
 pizzaFlow.querySelector('.double-note-count').textContent=doubleConfig.note.length+'/200';
}
function doubleJump(group){let el=pizzaFlow.querySelector('[data-double-group="'+group+'"]');if(el)el.scrollIntoView({behavior:reducedMotion.matches?'instant':'smooth',block:'start'});}
function showDoublePizza(editing=null,type=editing?.id||'pizzaDouble'){
 const already=pizzaFlow.open&&pizzaFlow.classList.contains('pizza-double')&&doubleDealId===type;
 doubleDealId=type;
 closeDoubleCrust(false);
 if(already&&!editing){
  updateDoubleDeal();
  if(doubleAutoNext>=0){const g=doubleAutoNext;doubleAutoNext=-1;setTimeout(()=>{if(page===dealRoute())doubleJump(g);},reducedMotion.matches?0:250);}
  return;
 }
 doubleConfig=doubleNewConfig(editing);doubleEditing=editing;doublePending=null;doubleAutoNext=-1;
 pizzaFlow.classList.remove('pizza-single');pizzaFlow.classList.add('pizza-grid','pizza-double');pizzaFlow.innerHTML=doubleMarkup();updateDoubleDeal();setupStatus();
 if(!pizzaFlow.open){pizzaFlow.showModal();pizzaFlow.getBoundingClientRect();}
 pizzaFlow.classList.add('visible');
 const scroll=pizzaFlow.querySelector('.meal-scroll'),nav=pizzaFlow.querySelector('.meal-nav');
 fadeNavigation(nav,0);scroll.addEventListener('scroll',()=>fadeNavigation(nav,scroll.scrollTop),{passive:true});
}
function showDoubleCrust(){
 if(!doublePending){openPage(dealRoute(),true);return;}
 clearTimeout(doubleCrustClose);
 const name=pizzaNames[doublePending.pizza];
 doubleCrustFlow.innerHTML='<div class="crust-status"><div class="status"></div></div><header class="crust-header"><button data-crust-close aria-label="Close crust selection"><img src="assets/close.svg" alt=""></button><strong>'+name+'</strong></header><div class="crust-scroll"><section class="crust-group"><h3>Crust<span>Required</span></h3><p>Select 1</p><div class="crust-options" role="radiogroup" aria-label="Crust">'+doubleCrusts.map(([label,extra],i)=>'<button class="crust-tile" data-crust-index="'+i+'" role="radio" aria-checked="false"><span class="pizza-radio"></span><span>'+label+'</span>'+(extra?'<small>+KD '+money(extra)+'</small>':'')+'</button>').join('')+'</div></section></div><footer class="crust-actions"><button data-crust-save>Save</button></footer>';
 updateDoubleCrust();setupStatus();
 if(!doubleCrustFlow.open){doubleCrustFlow.showModal();doubleCrustFlow.getBoundingClientRect();}
 doubleCrustFlow.classList.add('visible');
}
function updateDoubleCrust(){
 doubleCrustFlow.querySelectorAll('[data-crust-index]').forEach(b=>b.setAttribute('aria-checked',String(Number(b.dataset.crustIndex)===doubleCrustDraft)));
 const ready=doubleCrustDraft>=0;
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
 const drinks=doubleConfig.drinks.flatMap((n,i)=>n?[catalog[doubleDrinks[i]][0]+(n>1?' ×'+n:'')]:[]);
 const desc=[...doubleConfig.pizzas.map(([i,j])=>pizzaNames[i]+' · '+doubleCrusts[j][0]),...drinks,...doubleSides.flatMap((id,i)=>{const n=doubleConfig.sides.filter(x=>x===i).length;return n?[catalog[id][0]+(n>1?' ×'+n:'')]:[];})].join(', ');
 addProduct({id:doubleDealId,choices,description:desc,unit:doubleUnit(),quantity:doubleConfig.quantity},doubleEditing);
 doubleEditing=null;closePage();toast('Added to cart');
}
pizzaFlow.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||!pizzaFlow.classList.contains('pizza-double'))return;const d=b.dataset;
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
pizzaFlow.addEventListener('input',e=>{if(e.target.matches('[data-double-note]')&&doubleConfig){doubleConfig.note=e.target.value;pizzaFlow.querySelector('.double-note-count').textContent=doubleConfig.note.length+'/200';}});
doubleCrustFlow.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if('crustIndex' in d){doubleCrustDraft=Number(d.crustIndex);updateDoubleCrust();}
 else if('crustClose' in d){closePage();}
 else if('crustSave' in d){
  if(doubleCrustDraft<0){toast('Choose a crust first');return;}
  const {group,pizza,wasEmpty}=doublePending;
  doubleConfig.pizzas[group]=[pizza,doubleCrustDraft];
  if(wasEmpty){const g=doubleRequired().indexOf(true);if(g>=0&&g>group)doubleAutoNext=g;}
  closePage();
 }
});
doubleCrustFlow.addEventListener('cancel',e=>{e.preventDefault();closePage();});

/* Single pizza, from the 750×2484 Spicy Chicken Ranch specification.
   Verified Size 10/12/14, Pan and Thin N Crispy; remaining toppings are demo product data. */
const singleSizes=[['Small','10”',3300],['Medium','12”',5000],['Large','14”',7000]];
const singleCrusts=['Pan','Thin N Crispy'];
const singleToppings=[['Sliced Mushrooms',200],['Grilled Chicken',350],['Fresh Cut Tomatoes',150],['Green Jalapeño Peppers',150],['Mozzarella Cheese',300],['Peri Peri Drizzle',200]];
let singleConfig=null,singleEditing=null;
const singleToppingCount=()=>singleConfig.toppings.reduce((a,b)=>a+b,0);
const singleUnit=()=>singleSizes[singleConfig.size][2]+singleConfig.toppings.reduce((sum,q,i)=>sum+q*singleToppings[i][1],0);
function singleMarkup(){
 return '<div class="meal-nav"><div class="status"></div><button class="close-meal" data-back aria-label="Close"><img src="assets/close.svg" alt=""></button><span class="double-nav-title">'+catalog.pizzaSingle[0]+'</span></div>'+
 '<div class="meal-scroll"><div class="meal-hero single-hero"><img class="meal-image" src="assets/pizza-single-photo.svg" alt="Spicy Chicken Ranch pizza"></div>'+
 '<section class="intro pizza-intro single-intro"><h2>Spicy Chicken Ranch</h2><p>Enjoy the best of both worlds with our Half &amp; Half Pizza, two flavors on one pizza, made just the way you like it.</p></section>'+
 '<section class="group pizza-choice-group single-group"><h3>Size</h3><div class="pizza-options" role="radiogroup" aria-label="Size">'+singleSizes.map(([name,dimension,price],i)=>'<button class="single-option single-size" data-single-size="'+i+'" role="radio" aria-checked="false"><span class="pizza-radio"></span><span class="single-size-art"><span class="single-size-disc size-'+i+'"><img src="assets/pizza-single-photo.svg" alt=""><b>'+dimension+'</b></span></span><span class="single-option-name">'+name+'</span><small class="single-option-price">'+kd(price)+'</small></button>').join('')+'</div></section>'+
 '<section class="group pizza-choice-group single-group" data-single-crust-group><h3>Crust<span>Required</span></h3><p>Select 1</p><div class="pizza-options" role="radiogroup" aria-label="Crust">'+singleCrusts.map((name,i)=>'<button class="single-option single-crust" data-single-crust="'+i+'" role="radio" aria-checked="false"><span class="pizza-radio"></span>'+(i===0?'<small class="single-popular">Popular</small>':'')+'<span class="single-option-name">'+name+'</span></button>').join('')+'</div></section>'+
 '<section class="group pizza-choice-group single-group" data-single-toppings><h3>Toppings and Pizza Drizzle<span>Optional</span></h3><p>Select up to 10</p><div class="pizza-options">'+singleToppings.map(([name,price],i)=>'<article class="single-option single-topping"><div class="double-drink-counter single-counter" data-single-topping-count="'+i+'" data-open="false"><button data-single-topping="'+i+':-1" aria-label="Remove '+name+'" disabled><img src="assets/minus.svg" alt=""></button><span>0</span><button data-single-topping="'+i+':1" aria-label="Add '+name+'"><img src="assets/increase.svg" alt=""></button></div><span class="single-option-name">'+name+'</span><small class="single-option-price">+'+kd(price)+'</small></article>').join('')+'</div></section>'+
 '<section class="group double-request"><h3>Special request</h3><textarea aria-label="Special request" data-single-note maxlength="200" placeholder="We will notify the restaurant of your request.">'+escapeText(singleConfig.note)+'</textarea><small class="double-note-count"></small></section></div>'+
 '<div class="meal-bar"><div class="stepper"><button aria-label="Decrease" data-single-qty="-1"><img src="assets/minus.svg" alt=""></button><output>1</output><button aria-label="Increase" data-single-qty="1"><img src="assets/increase.svg" alt=""></button></div><div class="meal-price"><div><div class="total"><small>KD</small><span></span></div></div><button class="next" data-single-next>Next</button></div></div>';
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
 setMotionContent(pizzaFlow.querySelector('.meal-price .total span'),money(singleUnit()*q));setMotionContent(pizzaFlow.querySelector('[data-single-next]'),ready?'Add to cart':'Next');
 pizzaFlow.querySelector('.double-note-count').textContent=singleConfig.note.length+'/200';
}
function showSinglePizza(editing=null){
 closeDoubleCrust(true);
 pizzaFlow.classList.remove('pizza-double');pizzaFlow.classList.add('pizza-grid','pizza-single');
 const c=editing?.choices||[];singleEditing=editing;
 singleConfig={size:Number.isInteger(c[0])&&singleSizes[c[0]]?c[0]:0,crust:Number.isInteger(c[1])&&singleCrusts[c[1]]?c[1]:-1,toppings:singleToppings.map((_,i)=>Math.max(0,Number(c[2]?.[i])||0)),note:typeof c[3]==='string'?c[3]:'',quantity:editing?.quantity||1};
 pizzaFlow.innerHTML=singleMarkup();updateSinglePizza();setupStatus();
 if(!pizzaFlow.open){pizzaFlow.showModal();pizzaFlow.getBoundingClientRect();}
 pizzaFlow.classList.add('visible');
 const scroll=pizzaFlow.querySelector('.meal-scroll'),nav=pizzaFlow.querySelector('.meal-nav');fadeNavigation(nav,0);scroll.addEventListener('scroll',()=>fadeNavigation(nav,scroll.scrollTop),{passive:true});
}
pizzaFlow.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||!pizzaFlow.classList.contains('pizza-single'))return;const d=b.dataset;
 if('singleSize' in d){singleConfig.size=Number(d.singleSize);}
 else if('singleCrust' in d){singleConfig.crust=Number(d.singleCrust);}
 else if('singleTopping' in d){
  const [i,delta]=d.singleTopping.split(':').map(Number);if(delta>0&&singleToppingCount()>=10||delta<0&&!singleConfig.toppings[i])return;singleConfig.toppings[i]+=delta;
 }else if('singleQty' in d){singleConfig.quantity=Math.min(99,Math.max(1,singleConfig.quantity+Number(d.singleQty)));}
 else if('singleNext' in d){
  if(singleConfig.crust<0){pizzaFlow.querySelector('[data-single-crust-group]').scrollIntoView({behavior:reducedMotion.matches?'instant':'smooth',block:'start'});return;}
  const choices=[singleConfig.size,singleConfig.crust,singleConfig.toppings.slice(),singleConfig.note];
  const desc=[singleSizes[singleConfig.size][0]+' '+singleSizes[singleConfig.size][1],singleCrusts[singleConfig.crust],...singleToppings.flatMap(([name],i)=>singleConfig.toppings[i]?[name+(singleConfig.toppings[i]>1?' ×'+singleConfig.toppings[i]:'')]:[])].join(', ');
  addProduct({id:'pizzaSingle',choices,description:desc,unit:singleUnit(),quantity:singleConfig.quantity},singleEditing);singleEditing=null;closePage();toast('Added to cart');return;
 }else return;
 updateSinglePizza();
});
pizzaFlow.addEventListener('input',e=>{if(e.target.matches('[data-single-note]')&&singleConfig){singleConfig.note=e.target.value;pizzaFlow.querySelector('.double-note-count').textContent=singleConfig.note.length+'/200';}});
