const coffeeFlow = document.createElement('dialog');
coffeeFlow.className = 'meal pizza-flow coffee-flow';
document.body.append(coffeeFlow);
const cupSizes = ['Tall', 'Grande', 'Venti'];
let coffeeChoice;
function coffeeUnit(id, size) {
  return catalog[id][1] + discounted(currentPrices().cup[size] || 0, 50);
}

function refreshCoffee() {
  const {id, size, quantity} = coffeeChoice;
  const unit = coffeeUnit(id, size);
  coffeeFlow.querySelectorAll('[data-cup-size]').forEach(button => {
    button.setAttribute('aria-checked', String(Number(button.dataset.cupSize) === size));
  });
  const options = coffeeFlow.querySelector('.coffee-options');
  options.classList.toggle('ready', size !== -1);
  options.querySelector('h3 span').textContent = size === -1 ? 'Required' : 'Ready';
  options.querySelector('p').textContent = size === -1 ? 'Select 1' : 'Done';
  coffeeFlow.querySelectorAll('.cup-extra').forEach((label, index) => {
    label.textContent = '+' + kd(coffeeUnit(id, index + 1) - catalog[id][1]);
  });
  coffeeFlow.querySelector('output').value = quantity;
  coffeeFlow.querySelector('[data-coffee-quantity="-1"]').disabled = quantity === 1;
  coffeeFlow.querySelector('[data-coffee-quantity="1"]').disabled = quantity === 99;
  coffeeFlow.querySelector('.next').textContent = size === -1 ? 'Next' : 'Add to cart';
  coffeeFlow.querySelector('.total span').textContent = kd(unit * quantity);
  coffeeFlow.querySelector('.total s').textContent = kd(unit * 2 * quantity);
  coffeeFlow.querySelector('.double-note-count').textContent = coffeeChoice.note.length + '/70';
}

function showCoffee(editing, id) {
  if (!coffeeIds.includes(id)) id = coffeeIds[0];
  const name = catalog[id][0];
  coffeeChoice = {id, editing, size: editing?.choices?.[0] ?? -1, note: editing?.choices?.[1] || '', quantity:editing?.quantity || 1};
  coffeeFlow.innerHTML = `
    <div class="meal-nav"><div class="status"></div>
      <button class="close-meal" data-back aria-label="Close"><img src="assets/pizza/close.svg" alt=""></button>
      <strong class="double-nav-title">${name}</strong>
    </div>
    <div class="meal-scroll">
      <div class="meal-hero coffee-hero">${picture(id)}</div>
      <section class="coffee-intro"><h2>${name}</h2><span>50% off</span><p>${coffeeDescriptions[id]}</p></section>
      <section class="group coffee-options">
        <h3>Size<span>Required</span></h3><p>Select 1</p>
        <div class="pizza-options" role="radiogroup" aria-label="Size">
          ${cupSizes.map((size, i) => `<button role="radio" data-cup-size="${i}" aria-checked="false">
            <img src="assets/coffee-${size.toLowerCase()}.png" alt=""><span class="pizza-radio"></span>
            <span>${size}</span>${i > 0 ? '<small class="cup-extra"></small>' : ''}
          </button>`).join('')}
        </div>
      </section>
      <section class="group double-request">
        <h3>Special request</h3>
        <textarea aria-label="Special request" maxlength="70" placeholder="We will notify the restaurant of your request. If it cannot be fulfilled, the order cannot be cancelled or refunded."></textarea>
        <small class="double-note-count"></small>
      </section>
    </div>
    <div class="meal-bar">
      <div class="stepper">
        <button aria-label="Decrease" data-coffee-quantity="-1">${icon('minus')}</button><output>1</output>
        <button aria-label="Increase" data-coffee-quantity="1">${icon('increase')}</button>
      </div>
      <button class="meal-price" data-coffee-next><span class="next">Next</span><span class="total"><span></span><s></s></span></button>
    </div>`;
  coffeeFlow.querySelector('textarea').value = coffeeChoice.note;
  refreshCoffee();
  setupStatus();
  if (!coffeeFlow.open) coffeeFlow.showModal();
  coffeeFlow.getBoundingClientRect();
  coffeeFlow.classList.add('visible');
  const scroll = coffeeFlow.querySelector('.meal-scroll');
  const nav = coffeeFlow.querySelector('.meal-nav');
  scroll.addEventListener('scroll', () => fadeNavigation(nav, scroll.scrollTop), {passive:true});
}

function hideCoffee() {
  if (!coffeeFlow.open) return;
  coffeeFlow.classList.remove('visible');
  setTimeout(() => {
    if (!coffeeFlow.classList.contains('visible')) coffeeFlow.close();
  }, reducedMotion.matches ? 0 : 320);
}

coffeeFlow.addEventListener('cancel', event => {
  event.preventDefault();
  closePage();
});
coffeeFlow.addEventListener('input', event => {
  if (!event.target.matches('textarea')) return;
  coffeeChoice.note = event.target.value;
  coffeeFlow.querySelector('.double-note-count').textContent = coffeeChoice.note.length + '/70';
});
coffeeFlow.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || !coffeeFlow.classList.contains('visible')) return;
  const data = button.dataset;
  if ('cupSize' in data) coffeeChoice.size = Number(data.cupSize);
  else if ('coffeeQuantity' in data) coffeeChoice.quantity += Number(data.coffeeQuantity);
  else if ('coffeeNext' in data) {
    const {id, size, note, quantity, editing} = coffeeChoice;
    if (size === -1) {
      coffeeFlow.querySelector('.coffee-options').scrollIntoView({behavior:reducedMotion.matches ? 'instant' : 'smooth',block:'start'});
      return;
    }
    addProduct({id, quantity, unit:coffeeUnit(id, size),
      description:[cupSizes[size], note.trim()].filter(Boolean).join(' · '), choices:[size, note]}, editing);
    closePage();
    return;
  } else return;
  refreshCoffee();
});
