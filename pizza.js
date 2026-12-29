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
